import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

const hooks = [];
globalThis.Hooks = {once(name, callback) {
  if (name === 'i18nInit') hooks.push(callback);
}};
await import('../inject-lang.js');
delete globalThis.Hooks;

const file = 'lang/external/item-piles.json';
const data = JSON.parse(await readFile(new URL('../' + file, import.meta.url), 'utf8'));
const delta = data['ITEM-PILES'];

test('Item Piles keeps the participants and amounts in transaction messages', () => {
  const fields = text => text.match(/\{\w+\}/g).sort();
  assert.deepEqual(fields(delta.Chat.Split), ['{num_players}']);
  assert.deepEqual(fields(delta.Chat.MerchantSold), ['{merchant}', '{name}']);
  assert.deepEqual(fields(delta.Trade.OfferLowered), ['{actor_name}', '{item_name}']);
  assert.deepEqual(fields(delta.Chat.SplitNotSplit), ['{currency}', '{names}']);
  for (const verb of ['Give', 'Deposit', 'Trade']) {
    assert.deepEqual(fields(delta.Dialogs.ItemHoldsMoney[verb + 'Question']), ['{item_name}', '{target_name}']);
  }
  assert.deepEqual(fields(delta.Dialogs.ItemHoldsMoney.Holds), ['{money}']);
});

test('the Item Piles delta replaces outdated community strings only for active Chinese clients', async t => {
  const foundry = {utils: {mergeObject(target, source) {
    for (const [key, value] of Object.entries(source)) {
      if (typeof value === 'object') this.mergeObject(target[key] ??= {}, value);
      else target[key] = value;
    }
  }}};
  globalThis.foundry = foundry;
  t.after(() => {
    delete globalThis.foundry;
    delete globalThis.game;
  });
  t.mock.method(console, 'log', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', async () => ({ok: true, json: async () => data}));
  for (const [system, lang, active, enabled] of [
    ['pf2e', 'cn', true, true],
    ['sf2e', 'zh-Hans', true, true],
    ['pf2e', 'en', true, false],
    ['pf2e', 'cn', false, false],
    ['dnd5e', 'cn', true, false],
  ]) {
    const entries = {Chat: {Split: '玩家平分', MerchantTraded: '购买'}, Errors: {NoSourceDrop: '物品栏'}};
    const before = structuredClone(entries);
    globalThis.game = {
      system: {id: system}, i18n: {lang, translations: {'ITEM-PILES': entries}},
      modules: new Map([['item-piles', {active}], ['pf2e-compendium-extra-cn', {active: true}]]),
    };
    fetch.mock.resetCalls();
    for (const hook of hooks) await hook();
    assert.equal(fetch.mock.callCount(), enabled ? 1 : 0);
    if (!enabled) {
      assert.deepEqual(entries, before);
      continue;
    }
    assert.equal(fetch.mock.calls[0].arguments[0], 'modules/pf2e-compendium-extra-cn/' + file);
    assert.match(entries.Chat.Split, /角色/);
    assert.match(entries.Errors.NoSourceDrop, /角色卡/);
    assert.equal(entries.Chat.MerchantTraded, '购买');
    assert.equal(entries.Settings.CurrencyHolders.Title, '货币容器');
  }
});
