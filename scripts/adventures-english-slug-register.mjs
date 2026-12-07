import {installAdventuresEnglishSlug} from './adventures-english-slug.mjs';

const CHINESE_LANGS = ['cn', 'zh-CN', 'zh_Hans', 'zh-Hans'];

// World Items prepare after i18nInit, the first point where the client language
// is known. Copies already in a world keep their bilingual names whatever
// Babele's mode, so the mode is not checked.
Hooks.once('i18nInit', () => {
  if (!['pf2e', 'sf2e'].includes(game.system?.id) || !CHINESE_LANGS.includes(game.i18n?.lang)
    || game.modules.get('pf2e-team-plus-adventures')?.active !== true) return;
  try {
    installAdventuresEnglishSlug({ItemClass: CONFIG.Item.documentClass, FeatClass: CONFIG.PF2E?.Item?.documentClasses?.feat,
      AuraClass: game.pf2e?.RuleElements?.builtin?.Aura, sluggify: game.pf2e?.system?.sluggify});
  } catch (error) {
    console.warn('pf2e-compendium-extra-cn | Adventures+ Items keep the slugs PF2e derives from their Chinese names', error);
  }
});
