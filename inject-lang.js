import './scripts/stealthy-i18n.mjs';
import './scripts/stylish-shop-i18n.mjs';
import './scripts/module-language-files.mjs';
import './scripts/unified-spellbook-area.mjs';
import './scripts/calendaria-i18n.mjs';
import './scripts/eskie-autorec-display.mjs';
import './scripts/trigger-animations-display.mjs';
import './scripts/animal-companions-strike.mjs';
import './scripts/eidolon-reach.mjs';
import './scripts/afflictioner-editor.mjs';

/**
 * Inject external module i18n strings into game.i18n.translations.
 *
 * Why this is needed: a few PF2e community modules (notably
 * pf2e-team-plus-magic and pf2e-team-plus-oracles-remastered) ship a
 * `lang/en.json` that defines i18n keys used by their compendium
 * content (e.g. `PF2E.TEAMPLUS.ORACLES.Prompt.Cursebound`). Babele only
 * translates compendium documents, not these system-style keys — so
 * tooltips, choice prompts, and rule-element prompts that reference
 * those keys never get localized through babele.
 *
 * Foundry's normal auto-loading via `module.json`'s `languages` field
 * only loads files belonging to *this* module. To translate keys
 * defined elsewhere, we have to merge them into `game.i18n.translations`
 * ourselves. The `i18nInit` hook is the right time: translations are
 * already fetched and indexed, but UI rendering hasn't happened yet.
 *
 * Usage: drop the original module's `lang/en.json` into
 * `lang/external/<moduleId>.json` here, then later replace each value
 * with its Chinese translation. Keys must stay identical.
 */

const MODULE_ID = 'pf2e-compendium-extra-cn';
const AV_LANG_SOURCES = new Set([
  'pf2e-abomination-vaults',
  'abomination-vaults-expanded',
]);
const AV_CHINESE_LANGS = new Set(['cn', 'zh-CN', 'zh_Hans', 'zh-Hans']);

// Source modules whose i18n keys we want to override. Add an entry here
// (and a file at lang/external/<moduleId>.json) to support more.
// Files contain raw English source by default — replace values with
// translations as work proceeds.
const EXTERNAL_LANG_SOURCES = [
  'pf2e-playtest-data',
  'fist-of-the-ruby-phoenix-addons',
  // abomination-vaults-expanded keeps its journal prose in its own languages/cn.json
  // (the Babele pack's page bodies are just @Localize pointers). That file was upstreamed
  // to the module author, so a module update overwrites any local edit - overriding it
  // here is what keeps the Chinese ours.
  'abomination-vaults-expanded',
  // pf2e-abomination-vaults ships only lang/en.json, so the importer dialog and the two
  // bridge macros render in English no matter the world language. Babele cannot reach
  // these - they are i18n keys, not compendium documents.
  'pf2e-abomination-vaults',
  // Oracles+ defines 103 i18n keys its own compendium content references
  // (cursebound prompts, curio rule-element labels, Foundry notes); Magic+
  // defines two rule-element labels. Babele translates documents, not keys,
  // so without these the prompts render in English whatever the world language.
  'pf2e-team-plus-oracles-remastered',
  'pf2e-team-plus-magic',
  'pf2e-team-plus-adventures',
  'pf2e-team-plus-alchemists',
  // Battlezoo checkpoint: only the six modules included in this release.
  'battlezoo-ancestries-demigods',
  'battlezoo-ancestries-year-of-mysteries-pf2e',
  'battlezoo-dragons-core-pf2e',
  'battlezoo-dragons-leshy-dragons-pf2e',
  'battlezoo-immortals',
  'battlezoo-release-the-kraken-pf2e',
  'battlezoo-ancestries-living-legends-pf2e',
  'battlezoo-bestiary-es-pf2e',
  'battlezoo-dragons-battle-dragons-pf2e',
  'battlezoo-dragons-fairy-dragons-pf2e',
  'battlezoo-dragons-misfit-dragons-pf2e',
  'battlezoo-eldamon-pf2e',
  'battlezoo-eldamon-legends-pf2e',
  // Item Piles 3.4 changes the drop warning and split summary already supplied by zzz_mod_chn.
  'item-piles',
  // zzz_mod_chn carries most Stylish Shop strings and Foundry merges its cn.json after Extra's
  // own language files (game.modules order). The keys zzz lacks live in stylish-shop.json,
  // registered by scripts/stylish-shop-i18n.mjs. The few keys whose English changed in 2.1,
  // and the DMG labels zzz leaves in English, are merged here instead: i18nInit runs after
  // every language file, so they replace zzz.
  'stylish-shop',
];
// Sources whose file under lang/external/ is not named after the module.
const EXTERNAL_LANG_FILES = {'stylish-shop': 'stylish-shop-overrides'};
const PF2_CHINESE_SOURCES = new Set([
  'pf2e-team-plus-adventures', 'pf2e-team-plus-alchemists', 'pf2e-team-plus-magic',
  'battlezoo-ancestries-year-of-mysteries-pf2e', 'item-piles', 'stylish-shop',
]);

Hooks.once('i18nInit', async () => {
  let totalKeys = 0;
  let loadedModules = 0;
  for (const sourceModule of EXTERNAL_LANG_SOURCES) {
    if (!game.modules.get(sourceModule)?.active) continue;
    if (PF2_CHINESE_SOURCES.has(sourceModule)
      && (!['pf2e', 'sf2e'].includes(game.system?.id)
        || !['cn', 'zh-CN', 'zh_Hans', 'zh-Hans'].includes(game.i18n.lang))) continue;
    if (AV_LANG_SOURCES.has(sourceModule)
      && (game.system?.id !== 'pf2e' || !AV_CHINESE_LANGS.has(game.i18n.lang))) continue;
    try {
      const file = EXTERNAL_LANG_FILES[sourceModule] ?? sourceModule;
      const url = `modules/${MODULE_ID}/lang/external/${file}.json`;
      const response = await fetch(url);
      if (!response.ok) continue;
      const translations = await response.json();
      foundry.utils.mergeObject(game.i18n.translations, translations);
      const leafCount = countLeaves(translations);
      totalKeys += leafCount;
      loadedModules++;
      console.log(`[${MODULE_ID}] merged ${leafCount} i18n keys from ${sourceModule}`);
    } catch (err) {
      console.warn(`[${MODULE_ID}] failed loading external lang for ${sourceModule}:`, err);
    }
  }
  console.log(`[${MODULE_ID}] external lang injection: ${totalKeys} keys from ${loadedModules} modules`);
});

function countLeaves(obj) {
  if (typeof obj !== 'object' || obj === null) return typeof obj === 'string' ? 1 : 0;
  let n = 0;
  for (const v of Object.values(obj)) n += countLeaves(v);
  return n;
}
