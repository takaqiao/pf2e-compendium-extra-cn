import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import test from 'node:test';

const EXTRA_ID = 'pf2e-compendium-extra-cn';
const SUNDRY_ID = 'sundry';
const languagePath = new URL('../lang/external/sundry.json', import.meta.url).href;
const hooks = new Map();
globalThis.Hooks = {once(name, callback) {
  const callbacks = hooks.get(name) ?? [];
  callbacks.push(callback);
  hooks.set(name, callbacks);
}};
await import('../inject-lang.js');
delete globalThis.Hooks;

function environment({system = 'pf2e', extra = true, sundry = true, languages = []} = {}) {
  const module = {active: extra, languages: new Set(languages)};
  const modules = new Map([[EXTRA_ID, module]]);
  if (sundry !== null) modules.set(SUNDRY_ID, {active: sundry});
  globalThis.game = {system: {id: system}, modules,
    get i18n() {throw new Error('Client language is not initialized during init');},
  };
  return {module, init() {
    for (const callback of hooks.get('init') ?? []) callback();
  }};
}

const sundryEntries = module => [...module.languages].filter(entry => entry.module === SUNDRY_ID);

test('Chinese language files for Sundry are registered on Extra before localization loads', () => {
  const runtime = environment();
  runtime.init();
  assert.deepEqual(sundryEntries(runtime.module).map(({lang, path, system}) => ({lang, path, system})), [
    {lang: 'cn', path: languagePath, system: 'pf2e'},
    {lang: 'zh-CN', path: languagePath, system: 'pf2e'},
    {lang: 'zh-Hans', path: languagePath, system: 'pf2e'},
  ]);
});

test('missing or disabled Sundry, a disabled Extra and other systems register nothing for Sundry', () => {
  for (const options of [{extra: false}, {sundry: false}, {sundry: null}, {system: 'dnd5e'}]) {
    const runtime = environment(options);
    runtime.init();
    assert.equal(sundryEntries(runtime.module).length, 0, JSON.stringify(options));
  }
});

test('repeated registration keeps existing entries without duplicating Sundry', () => {
  const unrelated = {lang: 'cn', path: 'modules/other/cn.json', module: 'other'};
  const runtime = environment({languages: [unrelated]});
  runtime.init();
  runtime.init();
  assert.equal(sundryEntries(runtime.module).length, 3);
  assert.ok(runtime.module.languages.has(unrelated));
});

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const leaves = (node, prefix = '') => Object.entries(node).flatMap(([key, value]) =>
  value && typeof value === 'object' ? leaves(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]]);

test('the language file only holds Chinese strings under the Sundry namespace', async () => {
  const data = await readJson(new URL(languagePath));
  assert.deepEqual(Object.keys(data), [SUNDRY_ID]);
  const values = leaves(data).map(([, value]) => value);
  assert.ok(values.length > 0);
  assert.ok(values.every(value => typeof value === 'string' && /[一-鿿]/.test(value)));
});

// SUNDRY_MODULE_ROOT names an installed Sundry; its language files are not kept here.
test('the file holds exactly the English keys that Sundry\'s own cn.json lacks', {
  skip: !process.env.SUNDRY_MODULE_ROOT && 'set SUNDRY_MODULE_ROOT to an installed Sundry',
}, async () => {
  const root = process.env.SUNDRY_MODULE_ROOT;
  const keys = async path => leaves(await readJson(path)).map(([key]) => key);
  const english = await keys(resolve(root, 'languages/en.json'));
  const chinese = new Set(await keys(resolve(root, 'languages/cn.json')));
  assert.deepEqual((await keys(new URL(languagePath))).sort(), english.filter(key => !chinese.has(key)).sort());
});
