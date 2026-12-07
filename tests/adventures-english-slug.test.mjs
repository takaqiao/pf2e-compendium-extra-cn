import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createMockLibWrapper} from './support/libwrapper.mjs';
import {installAdventuresEnglishSlug} from '../scripts/adventures-english-slug.mjs';

const PRESENCE = 'Compendium.pf2e-team-plus-adventures.pf2e-misc.Item.uPInGuzLhxQuupJb';
const DEDICATION = 'Compendium.pf2e-team-plus-adventures.pf2e-items.Item.DqWssJG3zsXtI5Fi';
const CORE_FEAT = 'Compendium.pf2e.feats-srd.Item.0000000000000000';
let counter = 0;

// Released system bundles are not kept in this repository; each variable names a saved copy,
// identified by its file hash so the test cannot silently read a different build. 8.7.2 is the
// official release, not the copy on the server that carries the TPA IWR bridge and rest patch.
const builds = [
  {version: 'PF2e 8.6.1', env: 'PF2E_861_BUNDLE', sha256: 'a48f919b8b9a791868ff3eb4eb560b210855932847e8c861ee914e16e3448ed3'},
  {version: 'PF2e 8.7.0', env: 'PF2E_870_BUNDLE', sha256: 'c9a2f176c388b211ef62c4d39fa5061a3525feebad8ca7cf50a82d2e6e0c1da3'},
  {version: 'PF2e 8.7.2', env: 'PF2E_872_BUNDLE', sha256: '240314905987addc85a84833a94bbb5e93fbb98f51319bb52d92538e64fb8213'},
  {version: 'SF2e 1.7.2', env: 'SF2E_172_BUNDLE', sha256: '68bd7e18b23e486f873987691e3de3893ee2538a2918826424f074749f8a832d'},
];

// The shortest slice from `start` that compiles as a class body; a method that calls
// private members only compiles once their declarations are included.
function classBody(text, start) {
  assert.notEqual(start, -1);
  for (let end = text.indexOf('}', start); end !== -1 && end < start + 40000; end = text.indexOf('}', end + 1)) {
    const body = text.slice(start, end + 1);
    try { new Function(`return class extends Object {\n${body}\n};`); return body; }
    catch { /* The slice still ends inside a method. */ }
  }
  assert.fail(`no class body compiles from offset ${start}`);
}

// A member of one class: the first match after the class header, before the next class.
function member(text, className, signature) {
  const header = text.indexOf(`${className} = class extends `);
  assert.notEqual(header, -1, className);
  const start = text.indexOf(signature, header);
  const next = text.indexOf(' = class extends ', header + className.length + 20);
  assert.ok(start !== -1 && (next === -1 || start < next), `${className} ${signature}`);
  return classBody(text, start);
}

// Free names in the sliced source resolve through this scope: the named PF2e helpers
// given here, JavaScript globals, and otherwise the minifier's short names, which differ
// per build and on these paths only pass a collection through. BASE is the parameter
// holding the superclass and must not resolve through the scope.
const BASE = '__nativeBase';
function sandbox(named, stubbed) {
  const passThrough = Object.assign(value => Array.isArray(value) ? value : [], {*[Symbol.iterator]() {}});
  return new Proxy(named, {
    has: (target, key) => typeof key === 'string' && key !== BASE && (key in target || !(key in globalThis)),
    get: (target, key) => {
      if (key === Symbol.unscopables) return undefined;
      if (key in target) return target[key];
      stubbed.add(key);
      return passThrough;
    },
  });
}
const compile = (scope, Base, body) => new Function('scope', BASE, `with (scope) { return class extends ${BASE} {\n${body}\n}; }`)(scope, Base);

function nativeClasses(text) {
  const start = text.indexOf('\nfunction sluggify(');
  const declarations = text.lastIndexOf('\nvar ', start);
  assert.ok(declarations !== -1 && !text.slice(declarations + 1, start).includes('\n'), 'sluggify regex declarations');
  const end = text.indexOf('\nfunction ', start + 1);
  const sluggify = new Function('ErrorPF2e', `${text.slice(declarations, end)}\nreturn sluggify;`)(Error);

  const stubbed = new Set();
  const scope = sandbox({sluggify, ErrorPF2e: Error, objectHasKey: (object, key) => Object.hasOwn(object ?? {}, key),
    featCanHaveKeyOptions: () => false, foundry: {utils: {deepClone: structuredClone}}, CONFIG: {PF2E: {}},
    Math: Object.assign(Object.create(Math), {clamp: (value, min, max) => Math.min(Math.max(value, min), max)})}, stubbed);

  // RuleElementPF2e reduced to what the Aura constructor and afterPrepareData read.
  class RuleBase {
    constructor(source, {parent}) {
      Object.assign(this, {_source: source, item: parent, actor: parent.actor, invalid: false, slug: source.slug ?? null,
        radius: source.radius, level: source.level ?? null, effects: [], traits: source.traits ?? [],
        appearance: {border: {}, highlight: {}}, mergeExisting: source.mergeExisting ?? false});
    }
    test() { return true; }
    resolveValue(value, fallback) { return typeof value === 'number' ? value : fallback === undefined ? 10 : fallback; }
    resolveInjectedProperties(value) { return value; }
    failValidation(message) { throw new Error(message); }
  }
  // ItemPF2e's slug getter (`return this.system.slug;`) and sourceId for a world Item.
  class ItemBase {
    get slug() { return this.system.slug; }
    get sourceId() { return this._stats.duplicateSource ?? this._stats.compendiumSource; }
    isOfType(...types) { return types.includes(this.type); }
  }
  const Aura = compile(scope, RuleBase, member(text, 'AuraRuleElement', 'constructor(e, t) {')
    + '\n' + member(text, 'AuraRuleElement', 'afterPrepareData() {'));
  const Item = compile(scope, ItemBase, classBody(text, text.indexOf('getRollOptions(e = this.type, { includeGranter: t = !0 } = {}) {')));
  const Feat = compile(scope, Item, member(text, 'FeatPF2e', 'prepareActorData() {'));
  return {sluggify, Aura, Item, Feat, stubbed};
}

function character() {
  return {isOfType: type => type === 'character', rollOptions: {all: {}}, auras: new Map(), ancestry: null, itemTypes: {feat: []},
    system: {build: {languages: {max: 0, granted: []}, attributes: {keyOptions: []}}, proficiencies: {}, saves: {}, perception: {senses: []}}};
}

function feat(Feat, {name, source, slug = null, suppressed = false, flags = {}, actor = character()}) {
  return Object.assign(new Feat(), {id: 'feat', type: 'feat', name, flags, actor, suppressed, isFeature: false, grantedBy: null,
    specialOptions: [], _stats: {compendiumSource: source}, _source: {system: {slug}},
    system: {slug, level: {value: 1}, traits: {value: [], rarity: 'common', otherTags: []},
      subfeatures: {keyOptions: [], languages: {slots: 0, granted: []}, proficiencies: {}, senses: {}}}});
}

const auraKeys = (Aura, item, rule = {}) => {
  new Aura({key: 'Aura', radius: '5 + 5 * max(1, @actor.flags.pf2e.frustrated)', traits: ['aura'], ...rule}, {parent: item}).afterPrepareData();
  return [...item.actor.auras.keys()];
};
const featOptions = item => { item.prepareActorData(); return Object.keys(item.actor.rollOptions.all); };

for (const {version, env, sha256} of builds) {
  const path = process.env[env];
  test(`${version}: slugless Adventures+ Items take the English slug for auras and roll options`, {skip: path ? false : `${env} is not set`}, () => {
    const bytes = readFileSync(path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256);
    const {sluggify, Aura, Item, Feat, stubbed} = nativeClasses(bytes.toString('utf8'));
    const presence = () => feat(Feat, {name: "宿主威压 Vessel's Presence", source: PRESENCE, flags: {babele: {originalName: "Vessel's Presence"}}});
    const dedication = () => feat(Feat, {name: '宿主入门 Vessel Dedication', source: DEDICATION});

    // Native PF2e keys these by the whole bilingual name.
    assert.deepEqual(auraKeys(Aura, presence()), ['宿主威压-vessels-presence']);
    assert.deepEqual(featOptions(dedication()), ['feat:宿主入门-vessel-dedication']);

    const dispose = installAdventuresEnglishSlug({ItemClass: Item, FeatClass: Feat, AuraClass: Aura, sluggify, libWrapper: null});
    try {
      const item = presence();
      assert.deepEqual(auraKeys(Aura, item), ['vessels-presence']);
      assert.equal(item.slug, null);
      assert.equal(item._source.system.slug, null);
      // A rule's own slug and an Item's own slug are kept.
      assert.deepEqual(auraKeys(Aura, presence(), {slug: 'custom-aura'}), ['custom-aura']);
      assert.deepEqual(auraKeys(Aura, feat(Feat, {name: '怪物形态 Monster Form', source: PRESENCE, slug: 'monster-form'})), ['monster-form']);
      // Items from other packs, and copies without a source, keep the native slug.
      assert.deepEqual(auraKeys(Aura, feat(Feat, {name: '宿主威压 Vessel\'s Presence', source: CORE_FEAT})), ['宿主威压-vessels-presence']);
      assert.deepEqual(auraKeys(Aura, feat(Feat, {name: '宿主威压 Vessel\'s Presence', source: null})), ['宿主威压-vessels-presence']);

      assert.deepEqual(featOptions(dedication()), ['feat:宿主入门-vessel-dedication', 'feat:vessel-dedication']);
      assert.deepEqual(featOptions(feat(Feat, {name: '宿主入门 Vessel Dedication', source: DEDICATION, slug: 'vessel-dedication'})),
        ['feat:vessel-dedication']);
      assert.deepEqual(featOptions(feat(Feat, {name: '宿主入门 Vessel Dedication', source: CORE_FEAT})), ['feat:宿主入门-vessel-dedication']);
      assert.deepEqual(featOptions(feat(Feat, {name: '宿主入门 Vessel Dedication', source: DEDICATION, suppressed: true})), []);

      const options = dedication().getRollOptions('feat');
      for (const option of ['feat:宿主入门-vessel-dedication', 'feat:vessel-dedication', 'feat:slug:vessel-dedication']) {
        assert.ok(options.includes(option), option);
      }
      assert.ok(!feat(Feat, {name: '宿主入门 Vessel Dedication', source: CORE_FEAT}).getRollOptions('feat').includes('feat:vessel-dedication'));
    } finally { dispose(); }

    assert.deepEqual(auraKeys(Aura, presence()), ['宿主威压-vessels-presence']);
    assert.deepEqual(featOptions(dedication()), ['feat:宿主入门-vessel-dedication']);
    assert.ok(!dedication().getRollOptions('feat').includes('feat:vessel-dedication'));
    for (const name of stubbed) assert.match(name, /^[A-Za-z_$][\w$]?$/, `only minifier names are stubbed: ${name}`);
  });
}

// PF2e-shaped classes reduced to the three name fallbacks (pf2e.mjs 8.6.1 41568, 52426, 45389).
function shapes() {
  const sluggify = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  class Aura {
    constructor(source, item) { Object.assign(this, {_source: source, item, actor: item.actor, slug: source.slug ?? item.slug ?? sluggify(item.name)}); }
    afterPrepareData() { this.actor.auras.set(this.slug, {}); }
  }
  class Item {
    get slug() { return this.system.slug; }
    get sourceId() { return this._stats.compendiumSource; }
    getRollOptions(prefix = this.type) { return [`${prefix}:${this.slug ?? sluggify(this.name)}`]; }
  }
  class Feat extends Item {
    prepareActorData() { this.actor.rollOptions.all[`feat:${this.slug ?? sluggify(this.name)}`] = true; }
  }
  const name = `AdventuresEnglishSlug${++counter}`;
  globalThis[name] = {Aura, Item, Feat};
  const make = (name, source = DEDICATION) => Object.assign(new Feat(), {type: 'feat', name, flags: {}, system: {slug: null},
    _stats: {compendiumSource: source}, actor: {auras: new Map(), rollOptions: {all: {}}}});
  const observe = item => {
    new Aura({}, item).afterPrepareData();
    item.prepareActorData();
    return [...item.actor.auras.keys(), ...Object.keys(item.actor.rollOptions.all), ...item.getRollOptions()];
  };
  return {sluggify, Aura, Item, Feat, make, observe, path: key => `${name}.${key}`};
}

test('the three name fallbacks join libWrapper-managed chains and leave them on dispose', () => {
  const world = shapes();
  const mock = createMockLibWrapper();
  for (const key of ['Aura.prototype.afterPrepareData', 'Feat.prototype.prepareActorData', 'Item.prototype.getRollOptions']) {
    mock.libWrapper.register('other-module', world.path(key), (next, ...args) => next(...args), 'WRAPPER');
  }
  const dispose = installAdventuresEnglishSlug({ItemClass: world.Item, FeatClass: world.Feat, AuraClass: world.Aura,
    sluggify: world.sluggify, libWrapper: mock.libWrapper});
  assert.deepEqual(world.observe(world.make('宿主入门 Vessel Dedication')), ['vessel-dedication',
    'feat:宿主入门-vessel-dedication', 'feat:vessel-dedication', 'feat:宿主入门-vessel-dedication', 'feat:vessel-dedication', 'feat:slug:vessel-dedication']);
  dispose();
  assert.deepEqual(world.observe(world.make('宿主入门 Vessel Dedication')), ['宿主入门-vessel-dedication',
    'feat:宿主入门-vessel-dedication', 'feat:宿主入门-vessel-dedication']);
  assert.deepEqual(mock.registrations().filter(entry => entry.startsWith('other-module:')),
    ['other-module:afterPrepareData', 'other-module:prepareActorData', 'other-module:getRollOptions']);
});

test('an unavailable native entry fails before any change', () => {
  const world = shapes();
  delete world.Feat.prototype.prepareActorData;
  const before = [world.Aura.prototype.afterPrepareData, world.Item.prototype.getRollOptions];
  assert.throws(() => installAdventuresEnglishSlug({ItemClass: world.Item, FeatClass: world.Feat, AuraClass: world.Aura,
    sluggify: world.sluggify, libWrapper: null}));
  assert.deepEqual([world.Aura.prototype.afterPrepareData, world.Item.prototype.getRollOptions], before);
});

test('the i18nInit entry installs only in Chinese with Adventures+ active, and warns instead of half-installing', async () => {
  const previous = {Hooks: globalThis.Hooks, game: globalThis.game, CONFIG: globalThis.CONFIG};
  const warn = console.warn;
  const run = async ({lang = 'cn', system = 'pf2e', adventures = true, aura = true} = {}) => {
    const world = shapes(), callbacks = [], warnings = [];
    globalThis.Hooks = {once(name, callback) { if (name === 'i18nInit') callbacks.push(callback); }};
    globalThis.game = {system: {id: system}, i18n: {lang}, modules: new Map([['pf2e-team-plus-adventures', {active: adventures}]]),
      pf2e: {system: {sluggify: world.sluggify}, RuleElements: {builtin: aura ? {Aura: world.Aura} : {}}}};
    globalThis.CONFIG = {Item: {documentClass: world.Item}, PF2E: {Item: {documentClasses: {feat: world.Feat}}}};
    console.warn = (...args) => warnings.push(String(args[0]));
    await import(`../scripts/adventures-english-slug-register.mjs?case=${++counter}`);
    for (const callback of callbacks) callback();
    return {warnings: warnings.length, options: world.observe(world.make('宿主入门 Vessel Dedication')).includes('feat:vessel-dedication')};
  };
  try {
    assert.deepEqual(await run(), {warnings: 0, options: true});
    assert.deepEqual(await run({lang: 'zh-CN', system: 'sf2e'}), {warnings: 0, options: true});
    assert.deepEqual(await run({lang: 'en'}), {warnings: 0, options: false});
    assert.deepEqual(await run({adventures: false}), {warnings: 0, options: false});
    assert.deepEqual(await run({system: 'dnd5e'}), {warnings: 0, options: false});
    assert.deepEqual(await run({aura: false}), {warnings: 1, options: false});
  } finally {
    Object.assign(globalThis, previous);
    console.warn = warn;
  }
});
