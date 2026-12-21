import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

let ready;
globalThis.Hooks = {once(name, fn) {if (name === 'ready') ready = fn;}};
const {translateSpellbook} = await import('../scripts/unified-spellbook-area.mjs');
delete globalThis.Hooks;

function area(tooltip, text) {
  const size = {textContent: text};
  return {dataset: {tooltip}, size, querySelector: () => size};
}

function spellTab(areas, badges, groups) {
  const filters = {matches: selector => selector === '.usb-filter-bar', querySelectorAll: () => groups};
  const list = {previousElementSibling: filters, querySelectorAll: selector => selector.includes('badge') ? badges : areas};
  return {querySelector: selector => selector === 'ol.unified-spell-list' ? list : null};
}

test('the unified list changes only known area, save and filter labels', () => {
  const areas = [area('20-ft Burst', '20 ft.'), area('10-ft Line', '5 ft.'),
    area('20-ft Custom', '20 ft.'), area('15-ft Cone', '15 ft.')];
  const badges = ['基础Ref', 'Fort', 'Will', 'AC', 'Ref +2'].map(textContent => ({textContent}));
  badges.push({textContent: 'Fort', childElementCount: 1});
  const attrs = {'aria-label': 'Minimum Range', 'data-filter-range': '90'};
  const group = {getAttribute: name => attrs[name], setAttribute(name, value) {attrs[name] = value;}};
  const tab = spellTab(areas, badges, [group]);
  assert.equal(translateSpellbook({querySelector: () => null}), false);
  for (let i = 0; i < 2; i++) assert.equal(translateSpellbook(tab), true);
  assert.deepEqual(areas.map(a => [a.dataset.tooltip, a.size.textContent]), [
    ['20尺爆发', '20尺'], ['10-ft Line', '5 ft.'], ['20-ft Custom', '20 ft.'], ['15尺锥形', '15尺'],
  ]);
  assert.deepEqual(badges.map(b => b.textContent), ['基础反射', '强韧', '意志', 'AC', 'Ref +2', 'Fort']);
  assert.deepEqual(attrs, {'aria-label': '最短射程', 'data-filter-range': '90'});
});

function sheetListener(t, {version, active = true, lang = 'cn', system = 'pf2e', id = 'pf2e-unified-spellbook'}) {
  let render;
  globalThis.Hooks = {on(name, fn) {assert.equal(name, 'renderActorSheetPF2e'); render = fn;}};
  globalThis.game = {modules: new Map([['pf2e-unified-spellbook', {id, version, active}]]),
    i18n: {lang}, system: {id: system}};
  t.after(() => {delete globalThis.game; delete globalThis.Hooks;});
  ready();
  return render;
}

test('only Chinese character sheets with the active spellbook use the adapter', t => {
  for (const options of [{active: false}, {id: 'another-module'}, {lang: 'en'}, {system: 'dnd5e'}]) {
    assert.equal(sheetListener(t, {version: '2.7.0', ...options}), undefined);
  }
  const render = sheetListener(t, {version: '2.7.0'});
  render({actor: {type: 'npc'}}, {querySelector: () => assert.fail('NPC sheet queried')});
});

test('the filtered list works on later releases with the same markup', t => {
  for (const version of ['2.7.0', '2.7.1', '3.0.0']) {
    const badge = {textContent: '基础Ref'};
    const group = {getAttribute: () => 'Custom', setAttribute: () => assert.fail('unknown filter changed')};
    const tab = spellTab([], [badge], [group]);
    const render = sheetListener(t, {version});
    render({actor: {type: 'character'}}, [{querySelector: selector => selector === '.tab.known-spells' ? tab : null}]);
    assert.equal(badge.textContent, '基础反射');
  }
});

test('the 2.6.1 list without filters and unfamiliar layouts stay untouched', t => {
  for (const [version, sibling] of [['2.6.1', null], ['3.0.0', {matches: () => false}],
    ['3.0.0', {matches: () => true, querySelectorAll: () => []}]]) {
    const list = {previousElementSibling: sibling, querySelectorAll: () => assert.fail('unrecognized list queried')};
    const tab = {querySelector: () => list};
    const render = sheetListener(t, {version});
    render({actor: {type: 'character'}}, {querySelector: () => tab});
  }
});

test('the spell list header is a literal dotted key alongside the upstream filter label', async () => {
  const file = new URL('../lang/external/pf2e-unified-spellbook.json', import.meta.url);
  const strings = JSON.parse(await readFile(file, 'utf8'));
  assert.equal(strings['pf2e-unified-spellbook.Area'], '区域');
});
