import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import test from 'node:test';

const EXTRA_ID = 'pf2e-compendium-extra-cn';
// Each module's file and the namespace its keys live under.
const NAMESPACES = {
  '3ds-atlas': 'ATLAS', 'eskie-macros': 'EMP',
  sundry: 'sundry', 'cinematic-cut-ins': 'CINEMATIC', 'pf2e-trigger-trove': 'TRIGGERTROVE',
  'visual-novel-maker': 'FI', 'pf2e-alchemist-remaster-ducttape': 'ardt',
};
const MODULES = [
  ...Object.keys(NAMESPACES),
  'bbmm', 'pf2e-dailies', 'pf2e-runesmith-assistant', 'pf2e-summons-assistant',
  'pf2e-trigger-animations-trove', 'trigger-animations',
  'pf2e-unified-spellbook', 'tokenizer-2',
];
const languagePath = module => new URL(`../lang/external/${module}.json`, import.meta.url).href;
const hooks = new Map();
globalThis.Hooks = {once(name, callback) {
  const callbacks = hooks.get(name) ?? [];
  callbacks.push(callback);
  hooks.set(name, callbacks);
}};
await import('../inject-lang.js');
delete globalThis.Hooks;

function environment({system = 'pf2e', extra = true, installed = MODULES, active = MODULES, languages = []} = {}) {
  const module = {active: extra, languages: new Set(languages)};
  const modules = new Map([[EXTRA_ID, module],
    ...installed.map(id => [id, {active: active.includes(id)}])]);
  globalThis.game = {system: {id: system}, modules,
    get i18n() {throw new Error('Client language is not initialized during init');},
  };
  return {module, init() {
    for (const callback of hooks.get('init') ?? []) callback();
  }};
}

const entriesFor = (module, id) => [...module.languages].filter(entry => entry.module === id);

test('Chinese language files are registered on Extra before localization loads', () => {
  const runtime = environment();
  runtime.init();
  for (const id of MODULES) {
    assert.deepEqual(entriesFor(runtime.module, id).map(({lang, path, system}) => ({lang, path, system})), [
      {lang: 'cn', path: languagePath(id), system: 'pf2e'},
      {lang: 'zh-CN', path: languagePath(id), system: 'pf2e'},
      {lang: 'zh-Hans', path: languagePath(id), system: 'pf2e'},
    ], id);
  }
});

test('the registered language files also resolve for SF2e', async () => {
  const runtime = environment({system: 'sf2e'});
  runtime.init();
  for (const id of MODULES) {
    const [entry] = entriesFor(runtime.module, id);
    assert.equal(entry.system, 'sf2e', id);
    const data = JSON.parse(await readFile(new URL(entry.path), 'utf8'));
    assert.ok(Object.keys(data).length, id);
  }
});

test('a missing or disabled module, a disabled Extra and other systems register nothing for it', () => {
  for (const id of MODULES) {
    const others = MODULES.filter(other => other !== id);
    for (const options of [{extra: false}, {active: others}, {installed: others}, {system: 'dnd5e'}]) {
      const runtime = environment(options);
      runtime.init();
      assert.equal(entriesFor(runtime.module, id).length, 0, `${id} ${JSON.stringify(options)}`);
    }
  }
});

test('repeated registration keeps existing entries without duplicating any module', () => {
  const unrelated = {lang: 'cn', path: 'modules/other/cn.json', module: 'other'};
  const runtime = environment({languages: [unrelated]});
  runtime.init();
  runtime.init();
  for (const id of MODULES) assert.equal(entriesFor(runtime.module, id).length, 3, id);
  assert.ok(runtime.module.languages.has(unrelated));
});

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const leaves = (node, prefix = '') => Object.entries(node).flatMap(([key, value]) =>
  value && typeof value === 'object' ? leaves(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]]);
const keys = async path => leaves(await readJson(path)).map(([key]) => key);

test('each file only holds Chinese strings under its module\'s namespace', async () => {
  for (const [id, namespace] of Object.entries(NAMESPACES)) {
    const data = await readJson(new URL(languagePath(id)));
    assert.deepEqual(Object.keys(data), [namespace], id);
    const values = leaves(data).map(([, value]) => value);
    assert.ok(values.length > 0, id);
    assert.ok(values.every(value => typeof value === 'string' && /[一-鿿]/.test(value)), id);
  }
});

// SUNDRY_MODULE_ROOT names an installed Sundry; its language files are not kept here.
test('the Sundry file holds exactly the English keys that Sundry\'s own cn.json lacks', {
  skip: !process.env.SUNDRY_MODULE_ROOT && 'set SUNDRY_MODULE_ROOT to an installed Sundry',
}, async () => {
  const root = process.env.SUNDRY_MODULE_ROOT;
  const english = await keys(resolve(root, 'languages/en.json'));
  const chinese = new Set(await keys(resolve(root, 'languages/cn.json')));
  assert.deepEqual((await keys(new URL(languagePath('sundry')))).sort(),
    english.filter(key => !chinese.has(key)).sort());
});

// zzz_mod_chn loads after Extra, so a key it also translates would hide ours. The roots name
// installed copies of each module and of zzz_mod_chn.
for (const [id, title, rootVariable] of [
  ['3ds-atlas', '3DS:ATLAS', 'ATLAS_MODULE_ROOT'],
  ['cinematic-cut-ins', 'Cinematic Cut-Ins', 'CUT_INS_MODULE_ROOT'],
  ['visual-novel-maker', 'Visual Novel Maker', 'VNM_MODULE_ROOT'],
]) {
  test(`the ${title} file only holds English keys that zzz_mod_chn lacks`, {
    skip: !(process.env[rootVariable] && process.env.ZZZ_MOD_CHN_ROOT)
      && `set ${rootVariable} and ZZZ_MOD_CHN_ROOT to installed modules`,
  }, async () => {
    const english = new Set(await keys(resolve(process.env[rootVariable], 'lang/en.json')));
    const zzz = new Set(await keys(resolve(process.env.ZZZ_MOD_CHN_ROOT, 'cn.json')));
    for (const key of await keys(new URL(languagePath(id)))) {
      assert.ok(english.has(key) && !zzz.has(key), key);
    }
  });
}

test('Eskie labels fill gaps in the published EMP and AA dictionaries', {
  skip: !(process.env.ESKIE_MODULE_ROOT && process.env.AA_MODULE_ROOT && process.env.ZZZ_MOD_CHN_ROOT)
    && 'set ESKIE_MODULE_ROOT, AA_MODULE_ROOT and ZZZ_MOD_CHN_ROOT to installed modules',
}, async () => {
  const emp = new Set(await keys(resolve(process.env.ESKIE_MODULE_ROOT, 'lang/en.json')));
  const aa = new Set(await keys(resolve(process.env.AA_MODULE_ROOT, 'lang/en.json')));
  const zzz = new Set(await keys(resolve(process.env.ZZZ_MOD_CHN_ROOT, 'cn.json')));
  const {EMP: {database, ...labels}} = await readJson(new URL(languagePath('eskie-macros')));
  for (const [key] of leaves({EMP: labels})) assert.ok(emp.has(key) && !zzz.has(key), key);
  for (const [key] of leaves({autoanimations: database})) assert.ok(!aa.has(key) && !zzz.has(key), key);
});
