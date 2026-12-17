import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const hooks = new Map();
globalThis.Hooks = {once: (name, fn) => hooks.set(name, fn)};
await import('../scripts/eidolon-reach.mjs');

for (const system of ['pf2e', 'sf2e']) {
  test(system + ' increased reach translates the prepared modifier without changing the source rule or slug', () => {
    const pack = 'pf2e-eidolon-helper.' + system + '-eidolon-helper-effects';
    const source = JSON.parse(readFileSync(new URL('../compendium/' + pack + '.json', import.meta.url)));
    const id = 'qT7mVx2KpL9cRa4N';
    assert.deepEqual(Object.keys(source.entries[id]).sort(), ['description', 'name']);

    class Item {
      prepareRuleElements() {return this.rules;}
    }
    class Strike {beforePrepareData() {}}
    class FlatModifier {
      static cleanData(data) {return data;}
      getReducedLabel() {return this.label;}
      beforePrepareData() {
        const label = this.getReducedLabel();
        const slug = label.toLowerCase().replaceAll(' ', '-');
        this.actor.synthetics.modifiers['attack-roll'].push(() => ({slug, label, rule: this}));
      }
    }
    const modules = new Map(['pf2e-compendium-extra-cn', 'pf2e-eidolon-helper'].map(key => [key, {active: true}]));
    globalThis.game = {system: {id: system}, i18n: {lang: 'cn'}, modules, pf2e: {RuleElements: {all: {FlatModifier, Strike}}}};
    globalThis.CONFIG = {Item: {documentClass: Item}};
    hooks.get('init')();
    hooks.get('i18nInit')();
    const actor = {items: new Map(), synthetics: {modifiers: {'attack-roll': []}}};
    const raw = {
      key: 'FlatModifier', selector: 'attack-roll', label: 'Tendril Strike', value: 0,
      removeAfterRoll: [{or: [{and: ['action:strike', 'item:melee']}, 'action:disarm', 'action:shove', 'action:trip']}],
    };
    const src = {system: {slug: 'effect-increased-reach', rules: [{}, raw]}, _stats: {compendiumSource: 'Compendium.' + pack + '.Item.' + id}};
    const before = structuredClone(src);
    const item = Object.assign(new Item(), {id: 'embedded', actor, parent: actor, _source: src, system: src.system, type: 'effect'});
    actor.items.set(item.id, item);
    const rule = Object.assign(new FlatModifier(), raw, {item, actor, parent: item, sourceIndex: 1});
    item.rules = [rule];
    item.prepareRuleElements();
    rule.beforePrepareData();
    const mod = actor.synthetics.modifiers['attack-roll'][0]();
    assert.equal(mod.label, '藤条打击');
    assert.equal(mod.slug, 'tendril-strike');
    assert.deepEqual(src, before);
    raw.value = 2;
    assert.equal(mod.label, 'Tendril Strike');
    raw.value = 0;
    src._stats.compendiumSource = 'Compendium.unrelated.effects.Item.' + id;
    assert.equal(mod.label, 'Tendril Strike');
  });
}
