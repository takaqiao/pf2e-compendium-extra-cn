import './stealthy-effect-display.mjs';

const EXTRA_ID = 'pf2e-compendium-extra-cn';
const STEALTHY_ID = 'pf2e-stealthy';
const languagePath = new URL('../lang/external/pf2e-stealthy.json', import.meta.url).href;

// Native localization waits for these files before Stealthy caches setting labels in setup.
Hooks.once('init', () => {
  const system = game.system?.id;
  const extra = game.modules.get(EXTRA_ID);
  if (!['pf2e', 'sf2e'].includes(system) || !extra?.active
      || !game.modules.get(STEALTHY_ID)?.active) return;

  for (const lang of ['cn', 'zh-CN', 'zh-Hans']) {
    if ([...extra.languages].some(entry => entry.lang === lang && entry.path === languagePath
        && entry.module === STEALTHY_ID)) continue;
    extra.languages.add({lang, name: '简体中文', path: languagePath,
      system, module: STEALTHY_ID, flags: {}});
  }
});

// Older combat dialogs use these same keys to explain why Stealth cannot yet be resolved.
const olderCombatPrompts = [
  ['unrolled1', '{name} needs to roll initiative before stealth can be evaluated',
    '{name}需要进行先攻检定。', '{name}需要先进行先攻检定，才能判定隐秘状态。'],
  ['unrolled2', '{name1} and {name2} need to roll initiative before stealth can be evaluated',
    '{name1}和{name2}需要进行先攻检定。', '{name1}和{name2}需要先进行先攻检定，才能判定隐秘状态。'],
  ['unrolled', '{count} needs to roll initiative before stealth can be evaluated',
    '{count}名参战者需要进行先攻检定。', '{count}名参战者需要先进行先攻检定，才能判定隐秘状态。'],
  ['choice', '{message}<p>Do you wish to proceed with combat start?</p>',
    '{message}<p>仍要开始战斗吗？</p>', '{message}<p>是否继续开始战斗？</p>'],
];

Hooks.once('i18nInit', () => {
  if (!['cn', 'zh-CN', 'zh-Hans'].includes(game.i18n.lang)
      || !['pf2e', 'sf2e'].includes(game.system?.id)
      || !game.modules.get(EXTRA_ID)?.active || !game.modules.get(STEALTHY_ID)?.active) return;
  const english = game.i18n._fallback?.[STEALTHY_ID]?.startCombat;
  const chinese = game.i18n.translations?.[STEALTHY_ID]?.startCombat;
  if (!english || !chinese) return;
  for (const [key, original, current, previous] of olderCombatPrompts) {
    if (english[key] === original && chinese[key] === current) chinese[key] = previous;
  }
});
