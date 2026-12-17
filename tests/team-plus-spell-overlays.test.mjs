import assert from 'node:assert/strict';
import test from 'node:test';
import {sha256, dynamicCandidate} from '../scripts/team-plus-presentation-core.mjs';
import {translateSpellOverlays} from '../scripts/team-plus-spell-overlays.mjs';
import {translateRuleTexts} from '../scripts/team-plus-rule-text.mjs';

const spell = {type: 'spell', _id: 'u8BuGKcF9VYk9TZi'};
const variant = 'tIe3nH8iqGkyDHMB';
const source = '<p>Single action</p>';
const translation = '<p>单动作</p>';

for (const pack of ['items', 'sf2e-items']) test(`Magic+ ${pack} only translates the matching override description`, () => {
  const collection = 'pf2e-team-plus-magic.' + pack;
  const sourceUuid = `Compendium.${collection}.Item.${spell._id}`;
  const overlays = {[variant]: {overlayType: 'override', sort: 1, system: {
    description: {value: source, gm: 'private'}, time: {value: '1'}, damage: {hit: {formula: '2d4'}},
  }}};
  const texts = {sourceUuid, descriptions: {[variant]: {sha256: sha256(source), translation}}};
  const result = translateSpellOverlays(overlays, texts, spell, {collection});
  const expected = structuredClone(overlays);
  expected[variant].system.description.value = translation;
  assert.deepEqual(result, expected);
  assert.equal(overlays[variant].system.description.value, source);
  assert.equal(translateSpellOverlays(overlays, texts, spell, {collection: 'another.items'}), overlays);
  assert.equal(translateSpellOverlays(overlays, texts, {...spell, _id: 'other'}), overlays);
  assert.equal(translateSpellOverlays(undefined, texts, spell), undefined);
  overlays[variant].system.description.value = 'custom';
  assert.equal(translateSpellOverlays(overlays, texts, spell, {collection}), overlays);
});

test('mastered spell text must match the chosen variant and source', () => {
  const uuid = `Compendium.pf2e-team-plus-magic.items.Item.${spell._id}`;
  const row = {uuid, presentation: {overlays: {[variant]: {description: {sha256: sha256(source)}}}}};
  const item = {uuid, flags: {'pf2e-team-plus-magic': {mastered: true}}, variantId: variant, system: {description: {value: source}}};
  assert.equal(dynamicCandidate(item, [row]), row);
  assert.equal(dynamicCandidate({...item, variantId: 'other'}, [row]), null);
  assert.equal(dynamicCandidate({...item, flags: {}}, [row]), null);
  item.system.description.value = 'changed';
  assert.equal(dynamicCandidate(item, [row]), null);
});

test('Enhanced Aid changes only the Secrets Lore skill label and retains the selection value', () => {
  const rules = [{key: 'ChoiceSet', label: 'Enhanced Aid', flag: 'skill', choices: [{label: 'Secrets Lore', value: 'secrets-lore'}]}];
  const texts = [{path: [0, 'choices', 0, 'label'], source: 'Secrets Lore', translation: '秘密学识'}];
  assert.deepEqual(translateRuleTexts(rules, texts)[0].choices, [{label: '秘密学识', value: 'secrets-lore'}]);
  rules[0].choices[0].value = 'lore';
  assert.equal(translateRuleTexts(rules, texts), rules);
});
