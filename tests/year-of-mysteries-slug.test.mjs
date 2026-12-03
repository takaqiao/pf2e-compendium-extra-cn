import assert from 'node:assert/strict';
import {test} from 'node:test';

const moduleId = 'battlezoo-ancestries-year-of-mysteries-pf2e';
let sequence = 0;

async function setup({version = '12.0', active = true, system = 'pf2e', lang = 'cn', withClass = true} = {}) {
  class Heritage {
    prepareActorData(result) {
      return result;
    }
  }
  const installed = {version, active};
  globalThis.game = {system: {id: system}, i18n: {lang}, modules: new Map([[moduleId, installed]])};
  globalThis.CONFIG = withClass ? {PF2E: {Item: {documentClasses: {heritage: Heritage}}}} : {};
  globalThis.Hooks = {once: (hook, callback) => { assert.equal(hook, 'i18nInit'); callback(); }};
  await import(`../scripts/year-of-mysteries-slug.mjs?test=${sequence++}`);
  const item = Object.assign(new Heritage(), {
    name: '遍齿谜灵 Dentate Enigmite', slug: null,
    sourceId: `Compendium.${moduleId}.heritages.Item.vyvWskEPjipydY1o`,
    flags: {babele: {translated: true, originalName: 'Dentate Enigmite'}},
    actor: {rollOptions: {all: {'native-option': true}}}
  });
  return {item, installed};
}

test('prepares both heritage predicates when the source matches, including a manifest-only update', async () => {
  for (const version of ['12.0', '12.0.1']) {
    const {item} = await setup({version});
    assert.equal(item.prepareActorData('native result'), 'native result');
    assert.deepEqual(item.actor.rollOptions.all, {
      'native-option': true, 'heritage:dentate-enigmite': true, 'self:heritage:dentate-enigmite': true
    });
    assert.equal(item.slug, null);
  }
});

test('respects native or custom identities and module settings', async () => {
  for (const override of [
    {slug: 'my-heritage'}, {name: '私人传承'},
    {sourceId: `Compendium.other.heritages.Item.vyvWskEPjipydY1o`},
    {flags: {}}, {flags: {babele: {translated: true, originalName: 'Other Heritage'}}}
  ]) {
    const {item} = await setup();
    Object.assign(item, override);
    item.prepareActorData();
    assert.deepEqual(item.actor.rollOptions.all, {'native-option': true});
  }
  for (const config of [{active: false}, {lang: 'en'}, {system: 'sf2e'}, {withClass: false}]) {
    const {item} = await setup(config);
    item.prepareActorData();
    assert.deepEqual(item.actor.rollOptions.all, {'native-option': true});
  }
  const {item, installed} = await setup();
  installed.active = false;
  item.prepareActorData();
  assert.deepEqual(item.actor.rollOptions.all, {'native-option': true});
});

test('leaves preparation to PF2e when the actor roll option record is unavailable', async () => {
  for (const actor of [null, {}, {rollOptions: {all: []}}]) {
    const {item} = await setup();
    const snapshot = structuredClone(actor);
    item.actor = actor;
    assert.equal(item.prepareActorData(42), 42);
    assert.deepEqual(item.actor, snapshot);
  }
});
