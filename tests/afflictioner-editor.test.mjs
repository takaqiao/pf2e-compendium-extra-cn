import assert from 'node:assert/strict';
import test from 'node:test';

const hooks = new Map();
const register = (name, fn) => hooks.set(name, fn);
globalThis.Hooks = {once: register, on: register};
globalThis.game = {
  modules: new Map([['pf2e-afflictioner', {active: true}]]),
  system: {id: 'pf2e'}, i18n: {lang: 'cn'}, user: {isGM: true},
  users: new Map([['gm', {isGM: true}], ['player', {isGM: false}]]),
};
await import('../scripts/afflictioner-editor.mjs');
hooks.get('init')();

test('onset editor retains the selected unit, dice expression and any upstream replacement placeholder', () => {
  const app = {id: 'pf2e-afflictioner-editor'};
  const input = {placeholder: '1 or 1d6+6', value: '1d6+6'};
  const unit = {value: 'day', textContent: 'Day(s)', selected: true};
  const editor = {querySelector: () => input, querySelectorAll: () => [unit]};
  const render = hooks.get('renderAfflictionEditorDialog');
  render({id: 'other'}, editor);
  assert.equal(input.placeholder, '1 or 1d6+6');
  render(app, editor);
  assert.deepEqual(input, {placeholder: '1 或 1d6+6', value: '1d6+6'});
  assert.deepEqual(unit, {value: 'day', textContent: '天', selected: true});
  input.placeholder = '3 rounds';
  render(app, editor);
  assert.equal(input.placeholder, '3 rounds');
});

const roll = {
  isContentVisible: true, whisper: ['gm'], flavor: 'Malaria Onset Duration',
  content: '<div class="dice-roll"><div class="dice-result"><h4 class="dice-formula">1d6+6 day(s)</h4><div class="dice-total">8</div></div></div>',
};
function renderWhisper(message) {
  const title = {textContent: message.flavor}, formula = {textContent: '1d6+6 day(s)'};
  const nodes = {'.flavor-text': title, '.message-content .dice-formula': formula, '.message-content .dice-total': {textContent: '8'}};
  hooks.get('renderChatMessageHTML')(message, {querySelector: selector => nodes[selector]});
  return [title.textContent, formula.textContent];
}

test('only the rendered GM whisper changes, preserving the formula, total and source message', () => {
  const message = structuredClone(roll);
  assert.deepEqual(renderWhisper(message), ['Malaria的潜伏期', '1d6+6天']);
  assert.deepEqual(message, roll);
});

test('hidden messages, different recipients, stage rolls and changed templates keep their source text', () => {
  for (const patch of [{isContentVisible: false}, {whisper: []}, {whisper: ['gm', 'player']},
    {flavor: 'Malaria Stage 1 Duration'}, {content: roll.content.replace('dice-result', 'custom-result')}]) {
    const message = {...roll, ...patch};
    assert.deepEqual(renderWhisper(message), [message.flavor, '1d6+6 day(s)']);
  }
  game.i18n.lang = 'en';
  try {
    assert.deepEqual(renderWhisper(roll), [roll.flavor, '1d6+6 day(s)']);
  } finally { game.i18n.lang = 'cn'; }
});
