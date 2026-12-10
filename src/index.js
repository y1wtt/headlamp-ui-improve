import css from './sidebar.css';
import contentCss from './content.css';
import sharedCss from './shared.css';
import font from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2';

const style = document.createElement('style');
style.id = 'headlamp-sidebar-style';
style.textContent = `
  @font-face {
    font-family: 'Sidebar Geist';
    src: url("${font}") format('woff2');
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
  }
  ${sharedCss}
  ${css}
  ${contentCss}
`;
document.head.append(style);

function styleEntry(entry) {
  const icon = GLYPH_DATA[SIDEBAR_GLYPHS[entry.name]] ?? entry.icon;
  return {
    ...entry,
    icon,
    'data-hl-row': '',
    'data-hl-branch': entry.subList?.length ? 'true' : undefined,
  };
}

// Use the same local Iconify store as the host, including lazily opened menus.
for (const [name, glyph] of Object.entries(ACTION_GLYPHS)) {
  window.pluginLib.Iconify.addIcon('mdi:' + name, GLYPH_DATA[glyph]);
}
window.pluginLib.registerSidebarEntryFilter(styleEntry);
window.pluginLib.registerHomeSidebarEntryFilter(styleEntry);

// Headlamp keeps the leading data column when a table becomes narrow.
window.pluginLib.registerResourceTableColumnsProcessor(({ id, columns }) => {
  if (id !== 'headlamp-workloads') return columns;
  const name = columns.find(column => column === 'name' || column?.id === 'name');
  return name ? [name, ...columns.filter(column => column !== name)] : columns;
});
