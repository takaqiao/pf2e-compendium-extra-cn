const EXTRA_ID = 'pf2e-compendium-extra-cn';

const MODULES = [
  '3ds-atlas',
  'eskie-macros',
  'sundry',
  'cinematic-cut-ins',
  'bbmm',
  'pf2e-alchemist-remaster-ducttape',
  'pf2e-dailies',
  'pf2e-runesmith-assistant',
  'pf2e-summons-assistant',
  'pf2e-trigger-animations-trove',
  'pf2e-trigger-trove',
  'pf2e-unified-spellbook',
  'tokenizer-2',
  'trigger-animations',
  'visual-novel-maker',
];

Hooks.once('init', () => {
  const system = game.system?.id;
  const extra = game.modules.get(EXTRA_ID);
  if (!['pf2e', 'sf2e'].includes(system) || !extra?.active) return;

  for (const module of MODULES.filter(id => game.modules.get(id)?.active)) {
    const path = new URL(`../lang/external/${module}.json`, import.meta.url).href;
    for (const lang of ['cn', 'zh-CN', 'zh-Hans']) {
      if ([...extra.languages].some(entry => entry.lang === lang && entry.path === path
          && entry.module === module)) continue;
      extra.languages.add({lang, name: '简体中文', path, system, module, flags: {}});
    }
  }
});
