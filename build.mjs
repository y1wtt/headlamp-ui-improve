import { build } from 'esbuild';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { icons } from '@iconify-json/lucide';

const glyphs = {
  home: 'house', cluster: 'hexagon', map: 'map', workloads: 'layers-2',
  storage: 'database', network: 'network', gatewayapi: 'signpost',
  security: 'shield', config: 'sliders-horizontal', devices: 'cpu',
  scheduling: 'calendar-clock', crds: 'braces', settings: 'settings-2',
  notifications: 'bell',
};
const actions = {
  account: 'user-round', cog: 'settings', settings: 'settings', 'cog-box': 'settings-2',
  bell: 'bell', 'bell-off-outline': 'bell-off', search: 'search', magnify: 'search',
  menu: 'menu', 'more-vert': 'ellipsis-vertical', 'dots-vertical': 'ellipsis-vertical',
  'open-in-new': 'external-link', logout: 'log-out', filter: 'list-filter',
  'chevron-down': 'chevron-down', 'chevron-left': 'chevron-left', 'chevron-up': 'chevron-up',
  'chevron-right': 'chevron-right', 'arrow-left': 'arrow-left', close: 'x', minus: 'minus',
  'content-copy': 'copy', 'content-paste': 'clipboard-paste', download: 'download', upload: 'upload',
  pencil: 'pencil', 'code-tags': 'code-xml', console: 'terminal', 'book-open-page-variant': 'book-open',
  eye: 'eye', 'eye-off': 'eye-off', refresh: 'refresh-cw', fullscreen: 'maximize',
  'fullscreen-exit': 'minimize', plus: 'plus', 'keyboard-settings-outline': 'keyboard',
  'dock-left': 'panel-left', 'dock-right': 'panel-right', 'dock-top': 'panel-top',
  'dock-bottom': 'panel-bottom', 'dock-window': 'panels-top-left',
};
const glyphData = {};
for (const glyph of new Set([...Object.values(glyphs), ...Object.values(actions)])) {
  if (!icons.icons[glyph]) throw new Error(`Unknown Lucide icon: ${glyph}`);
  glyphData[glyph] = { width: icons.width, height: icons.height, ...icons.icons[glyph] };
}

await mkdir('dist', { recursive: true });
await build({
  entryPoints: ['src/index.js'],
  outfile: 'dist/main.js',
  format: 'iife',
  bundle: true,
  loader: { '.css': 'text', '.woff2': 'dataurl' },
  define: {
    GLYPH_DATA: JSON.stringify(glyphData),
    SIDEBAR_GLYPHS: JSON.stringify(glyphs),
    ACTION_GLYPHS: JSON.stringify(actions),
  },
});
const { name, version, description } = JSON.parse(await readFile('package.json', 'utf8'));
// Headlamp reads this field in the distributed manifest to check API compatibility.
const manifest = { name, version, description, devDependencies: { '@kinvolk/headlamp-plugin': '0.13.1' } };
await writeFile('dist/package.json', JSON.stringify(manifest, null, 2));
await copyFile('node_modules/@fontsource-variable/geist/LICENSE', 'dist/Geist-LICENSE');
await copyFile('Lucide-LICENSE', 'dist/Lucide-LICENSE');
