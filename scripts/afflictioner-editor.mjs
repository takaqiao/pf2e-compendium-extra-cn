const units = new Map([['round', '轮'], ['minute', '分钟'], ['hour', '小时'], ['day', '天'], ['week', '周']]);
const chinese = () => ['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang);

function duration(text) {
  const match = /^(\d+(?:d\d+(?:[+-]\d+)?)?) (round|minute|hour|day|week)\(s\)$/i.exec(text);
  return match && match[1] + units.get(match[2].toLowerCase());
}

function editor(app, element) {
  if (!chinese() || app.id !== 'pf2e-afflictioner-editor') return;
  const input = element.querySelector('input.onset-value[name="onset.value"]');
  if (input?.placeholder !== '1 or 1d6+6') return;
  input.placeholder = '1 或 1d6+6';
  for (const option of element.querySelectorAll('select[name="onset.unit"] option')) {
    const unit = option.value;
    if (units.has(unit) && option.textContent === unit[0].toUpperCase() + unit.slice(1) + '(s)') {
      option.textContent = units.get(unit);
    }
  }
}

function manager(app, element) {
  if (!chinese() || app.id !== 'pf2e-afflictioner-manager') return;
  for (const icon of element.querySelectorAll('.affliction-details .stage-info[data-tooltip]')) {
    const match = /^Onset: (.+) - No effects yet$/.exec(icon.dataset.tooltip);
    const time = match && duration(match[1]);
    if (time) icon.dataset.tooltip = '潜伏期：' + time + '，尚未生效';
  }
}

function edits(app, element) {
  if (!chinese() || app.id !== 'pf2e-afflictioner-edited-manager') return;
  for (const label of element.querySelectorAll('.edit-details span > strong')) {
    const node = label.nextSibling;
    if (label.textContent !== 'Onset:' || node?.nodeType !== 3) continue;
    const time = duration(node.data.trim());
    if (!time) continue;
    label.textContent = '潜伏期：';
    node.data = time;
  }
}

function conflicts(app, element) {
  if (!chinese() || app.id !== 'pf2e-afflictioner-conflict-resolution') return;
  const onset = game.i18n.localize('PF2E_AFFLICTIONER.CONFLICT.ONSET');
  for (const row of element.querySelectorAll('.comparison-table tbody tr')) {
    if (row.cells[0]?.querySelector('strong')?.textContent !== onset) continue;
    for (const cell of [...row.cells].slice(1)) {
      const time = duration(cell.textContent.trim());
      if (time && !cell.childElementCount) cell.textContent = time;
    }
  }
}

// A duration roll has no module flag. Match the complete GM whisper and limit edits to plain text.
function onsetRoll(message, element) {
  if (!chinese() || !game.user.isGM || !message.isContentVisible || !message.flavor?.endsWith(' Onset Duration')
    || !message.whisper?.length || !message.whisper.every(id => game.users.get(id)?.isGM)) return;
  const title = element.querySelector('.flavor-text');
  const formula = element.querySelector('.message-content .dice-formula');
  const total = element.querySelector('.message-content .dice-total')?.textContent;
  if (!title || title.childElementCount || title.textContent.trim() !== message.flavor || !formula
    || formula.childElementCount || !/^\d+$/.test(total)) return;
  const time = duration(formula.textContent);
  if (!time || !/^\d+d\d+/i.test(formula.textContent)) return;
  const expected = '<div class="dice-roll"><div class="dice-result"><h4 class="dice-formula">'
    + formula.textContent + '</h4><div class="dice-total">' + total + '</div></div></div>';
  if (message.content !== expected) return;
  title.textContent = message.flavor.slice(0, -' Onset Duration'.length) + '的潜伏期';
  formula.textContent = time;
}

Hooks.once('init', () => {
  if (!['pf2e', 'sf2e'].includes(game.system?.id) || !game.modules.get('pf2e-afflictioner')?.active) return;
  Hooks.on('renderAfflictionEditorDialog', editor);
  Hooks.on('renderAfflictionManager', manager);
  Hooks.on('renderEditedAfflictionsManager', edits);
  Hooks.on('renderConflictResolutionDialog', conflicts);
  Hooks.on('renderChatMessageHTML', onsetRoll);
});
