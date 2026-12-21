const moduleId = 'pf2e-unified-spellbook';
const groupLabels = new Map([
  ['Casting Time', '施法时间'], ['Defense', '防御'], ['Minimum Range', '最短射程'], ['Intent', '法术用途'],
]);
const saves = new Map([['Fort', '强韧'], ['Ref', '反射'], ['Will', '意志']]);
const shapes = new Map([
  ['Burst', '爆发'], ['Cone', '锥形'], ['Cube', '立方体'], ['Cylinder', '圆柱体'],
  ['Emanation', '弥漫'], ['Line', '线形'], ['Square', '方格'],
]);

export function translateSpellbook(tab) {
  const list = tab.querySelector('ol.unified-spell-list');
  if (!list) return false;
  // The older template has the same list but no filter bar. Once the list exists, stop observing.
  const filters = list.previousElementSibling;
  if (!filters?.matches('.usb-filter-bar')) return true;
  const groups = filters.querySelectorAll('.usb-filter-pills > .usb-pill-group[role="group"][aria-label]');
  if (!groups.length) return true;
  for (const group of groups) {
    const label = groupLabels.get(group.getAttribute('aria-label'));
    if (label) group.setAttribute('aria-label', label);
  }
  for (const badge of list.querySelectorAll('li.spell > .usb-defense-cell > span.usb-defense-badge')) {
    if (badge.childElementCount) continue;
    const match = /^(基础)?(Fort|Ref|Will)$/.exec(badge.textContent);
    if (match) badge.textContent = (match[1] ?? '') + saves.get(match[2]);
  }
  for (const area of list.querySelectorAll('li.spell > .area[data-tooltip]')) {
    const match = /^(\d+)-ft ([A-Z][a-z]+)$/.exec(area.dataset.tooltip);
    if (!match || !shapes.has(match[2])) continue;
    const size = area.querySelector('.usb-area-value > span');
    if (size?.textContent !== match[1] + ' ft.' || size.childElementCount) continue;
    size.textContent = match[1] + '尺';
    area.dataset.tooltip = size.textContent + shapes.get(match[2]);
  }
  return true;
}

Hooks.once('ready', () => {
  const book = game.modules.get(moduleId);
  if (!book?.active || book.id !== moduleId || !['pf2e', 'sf2e'].includes(game.system.id)
      || !['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)) return;
  Hooks.on('renderActorSheetPF2e', (sheet, html) => {
    if (sheet.actor?.type !== 'character') return;
    const tab = (html[0] ?? html).querySelector('.tab.known-spells');
    if (!tab || translateSpellbook(tab)) return;
    // The module inserts the list after awaiting its Handlebars template.
    const observer = new MutationObserver(() => {
      if (translateSpellbook(tab)) observer.disconnect();
    });
    observer.observe(tab, {childList: true, subtree: true});
  });
});
