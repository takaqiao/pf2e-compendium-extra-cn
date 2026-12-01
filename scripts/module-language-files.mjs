const EXTRA_ID = 'pf2e-compendium-extra-cn';

// lang/external/<id>.json holds only the keys that no other Chinese file sets: Sundry's own
// cn.json and zzz_mod_chn's Cinematic Cut-Ins strings both lack them. With no key in common,
// the order in which Foundry merges these language files does not matter.
const MODULES = ['sundry', 'cinematic-cut-ins'];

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
