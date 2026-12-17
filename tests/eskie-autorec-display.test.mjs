import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const labels = JSON.parse(read('lang/external/eskie-macros.json')).EMP;
const calendarText = '{from}和{to}之间有{value}天';

function fixture({lang = 'cn', system = 'pf2e', active = true, effects = true, years = true, text = calendarText} = {}) {
  const hooks = new Map();
  const Hooks = {on: (name, fn) => hooks.set(name, fn), once: (name, fn) => hooks.set(name, fn)};
  const entry = Object.freeze({
    label: 'Guidance', metaData: {name: 'Eskie Macro Pack'},
    macro: {name: 'Compendium.eskie-macros.eskie-aa-integration.AA | Target', args: '{\n  animation: eskie.effect.guidance\n}'},
  });
  const menu = {range: [entry], version: '1'};
  const modules = new Map([
    ['eskie-macros', {active, api: {adapter: {autoanimations: {menu}}}}],
    ['autoanimations', {active: true}], ['eskie-effects', {active: effects}], ['calendaria', {active}],
  ]);
  const tooltip = {DaysBetween: text};
  const translations = {EMP: labels, CALENDARIA: {Enricher: {Tooltip: tooltip}}};
  const translated = new Map([['autoanimations.colors.gold', '原有金色']]);
  const i18n = {lang, translations, has: key => translated.has(key), localize: key => labels.effects[key.split('.').at(-1)]};
  const game = {system: {id: system}, modules, i18n};
  const foundry = {utils: {setProperty: (_, key, value) => translated.set(key, value)}};
  runInNewContext(read('scripts/eskie-autorec-display.mjs'), {game, Hooks, foundry});
  runInNewContext(read('scripts/calendaria-i18n.mjs'), {game, Hooks, CALENDARIA: {api: {yearsBetween: years ? () => 5 : null}}});
  hooks.get('setup')();
  hooks.get('ready')();
  return {hooks, tooltip, menu, entry, translated};
}

test('Eskie review changes visible names only for the original AA menu', () => {
  const {hooks, menu, entry, translated} = fixture();
  const render = hooks.get('renderAutorecUpdateApp');
  const title = {textContent: 'Guidance'};
  const chip = {title: 'Guidance', querySelector: () => title};
  const html = {querySelectorAll: () => [chip]};
  render({id: 'empAutorecUpdateMenu', autorec: {...menu}}, html);
  assert.equal(title.textContent, 'Guidance');
  render({id: 'empAutorecUpdateMenu', autorec: menu}, html);
  assert.equal(chip.title, '神导术 Guidance');
  assert.equal(title.textContent, chip.title);
  assert.equal(entry.label, 'Guidance');
  title.textContent = chip.title = 'Guidance (custom)';
  render({id: 'empAutorecUpdateMenu', autorec: menu}, html);
  assert.equal(chip.title, 'Guidance (custom)');
  assert.equal(translated.get('autoanimations.colors.gold'), '原有金色');
  assert.equal(translated.get('autoanimations.animations.eskie_grappling_hook'), 'Eskie · 爪钩');
  assert.equal(fixture({effects: false}).translated.size, 1);
});

test('the calendar tooltip accepts units supplied by Calendaria and keeps other translations', () => {
  assert.equal(fixture().tooltip.DaysBetween, '{from}和{to}相隔{value}');
  assert.equal(fixture({text: '自定义'}).tooltip.DaysBetween, '自定义');
  assert.equal(fixture({years: false}).tooltip.DaysBetween, calendarText);
  for (const options of [{lang: 'en'}, {system: 'dnd5e'}, {active: false}]) {
    const {hooks, tooltip, translated} = fixture(options);
    assert.equal(hooks.has('renderAutorecUpdateApp'), false);
    assert.equal(tooltip.DaysBetween, calendarText);
    assert.equal(translated.size, 1);
  }
});
