import ts from 'typescript';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [core, prometheus] = process.argv.slice(2);
if (!core || !prometheus) {
  throw new Error('Pass the Headlamp frontend/src and the shipped Prometheus plugin src directories.');
}
const sources = [
  { name: 'Headlamp v0.46.0', base: core, url: 'https://github.com/kubernetes-sigs/headlamp/blob/v0.46.0/frontend/src' },
  { name: 'Prometheus 0.9.1', base: prometheus, url: 'https://github.com/headlamp-k8s/plugins/blob/64c3725c710f56b5a55c76b9a2fa80b09839da93/prometheus/src' },
];
const omit = /^(?:test|tests|testhelpers|__.*__|stories|fixtures|mocks)$|(?:^|\.)(?:spec|test|stories|fixture|mock)\.|^setupTests\.|\.d\.ts$/i;
const materials = new Map();
const nativeTags = new Set();
const routes = [];
const views = [];

async function visitDirectory(source, relative = '') {
  const dir = path.join(source.base, relative);
  for (const child of (await readdir(dir, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name, 'en'))) {
    if (omit.test(child.name)) continue;
    const rel = path.posix.join(relative, child.name);
    if (child.isDirectory()) {
      await visitDirectory(source, rel);
    } else if (/\.[cm]?[jt]sx?$/.test(rel)) {
      scan(source, rel, await readFile(path.join(source.base, rel), 'utf8'));
    }
  }
}

function scan(source, rel, text) {
  const file = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true);
  const tags = new Set();
  const prop = (obj, name) => obj.properties.find(p => p.name?.getText(file) === name)?.initializer;
  function trackMui(name) {
    if (!/^[A-Z]/.test(name) || /(?:Props|ClassKey|Classes|Options)$/.test(name)) return;
    if (!materials.has(name)) materials.set(name, new Set());
    materials.get(name).add(source.name + '/' + rel);
  }
  function visit(n) {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const tag = n.tagName.getText(file);
      tags.add(tag);
      if (/^[a-z][\w-]*$/.test(tag)) nativeTags.add(tag);
    }
    if (ts.isJsxAttribute(n) && ['component', 'as'].includes(n.name.getText(file)) &&
        n.initializer && ts.isStringLiteral(n.initializer)) nativeTags.add(n.initializer.text);
    if (ts.isCallExpression(n) && ['styled', 'React.createElement', 'createElement'].includes(n.expression.getText(file)) &&
        n.arguments[0] && ts.isStringLiteral(n.arguments[0])) nativeTags.add(n.arguments[0].text);
    if (ts.isImportDeclaration(n) && ts.isStringLiteral(n.moduleSpecifier) && !n.importClause?.isTypeOnly) {
      const mod = n.moduleSpecifier.text;
      const direct = /^@mui\/(?:material|x-tree-view)\/([A-Z]\w*)$/.exec(mod);
      if (direct) trackMui(direct[1]);
      const bindings = n.importClause?.namedBindings;
      if (['@mui/material', '@mui/x-tree-view'].includes(mod) && bindings && ts.isNamedImports(bindings)) {
        for (const spec of bindings.elements) if (!spec.isTypeOnly) trackMui((spec.propertyName ?? spec.name).text);
      }
    }
    if (rel === 'lib/router/index.tsx' && ts.isVariableDeclaration(n) && n.name.getText(file) === 'defaultRoutes') {
      for (const entry of n.initializer.properties) {
        if (!ts.isPropertyAssignment(entry) || !ts.isObjectLiteralExpression(entry.initializer)) throw new Error('Unexpected route definition');
        const pattern = prop(entry.initializer, 'path');
        const cluster = prop(entry.initializer, 'useClusterURL')?.getText(file) !== 'false';
        routes.push([entry.name.getText(file), pattern?.text ?? pattern?.getText(file), cluster, prop(entry.initializer, 'disabled')?.getText(file)]);
      }
    }
    ts.forEachChild(n, visit);
  }
  visit(file);
  if (tags.size) views.push({ source, rel, tags: [...tags].sort() });
}
for (const source of sources) await visitDirectory(source);
if (!routes.length || !materials.size) throw new Error('Expected route and component definitions.');

const code = s => '`' + s + '`';
const lines = ['# UI ソース索引', '',
  'Headlamp v0.46.0 の Web フロントエンドと、公式イメージに同梱される Prometheus 0.9.1 を対象に、JSX タグ、MUI の import、標準ルートを構文解析した。テスト、Storybook、型定義は集計対象外。条件付きの要素も含む。画面での確認範囲は [UI 棚卸し](UI.md) に記載した。', '',
  `標準ルート ${routes.length} 件、MUI の部品名 ${materials.size} 種、JSX を持つファイル ${views.length} 本。`, '',
  '## 標準ルート', '', 'クラスタ列のパスはクラスタ接頭辞からの相対パス。標準ルートのほか、未登録パスは共通の 404 画面（NotFoundRoute）に入る。', '',
  '| ルート名 | パス | 範囲 |', '|---|---|---|',
  ...routes.map(([name, pattern, cluster, disabled]) => `| ${code(name)} | ${code(pattern)} | ${cluster ? 'クラスタ' : 'アプリ'}${disabled === '!isElectron()' ? '（デスクトップ専用）' : ''} |`), '',
  '## MUI 部品', '', '| 部品 | import 元のファイル数 |', '|---|---:|',
  ...[...materials].sort(([a],[b])=>a.localeCompare(b,'en')).map(([name,files])=>`| ${code(name)} | ${files.size} |`), '',
  '## 素の HTML・SVG 要素', '', [...nativeTags].sort().map(code).join('、'), '',
  '## 画面と部品の使用箇所', ''];
for (const source of sources) {
  lines.push(`### ${source.name}`, '', '| ソース | JSX で使用する要素 |', '|---|---|');
  for (const view of views.filter(v=>v.source===source)) {
    lines.push(`| [${view.rel}](${source.url}/${view.rel}) | ${view.tags.map(code).join('、')} |`);
  }
  lines.push('');
}
await writeFile(new URL('../UI-INDEX.md', import.meta.url), lines.join('\n'));
console.log(`${routes.length} routes, ${materials.size} MUI imports, ${views.length} JSX files`);
