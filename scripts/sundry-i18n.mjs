const EXTRA_ID = 'pf2e-compendium-extra-cn';
const SUNDRY_ID = 'sundry';
const languagePath = new URL('../lang/external/sundry.json', import.meta.url).href;

// Sundry ships its own cn.json. This file only carries the keys that cn.json lacks, so the
// two never set the same key and their load order does not matter.
Hooks.once('init', () => {
  const system = game.system?.id;
  const extra = game.modules.get(EXTRA_ID);
  if (!['pf2e', 'sf2e'].includes(system) || !extra?.active
      || !game.modules.get(SUNDRY_ID)?.active) return;

  for (const lang of ['cn', 'zh-CN', 'zh-Hans']) {
    if ([...extra.languages].some(entry => entry.lang === lang && entry.path === languagePath
        && entry.module === SUNDRY_ID)) continue;
    extra.languages.add({lang, name: '简体中文', path: languagePath,
      system, module: SUNDRY_ID, flags: {}});
  }
});
