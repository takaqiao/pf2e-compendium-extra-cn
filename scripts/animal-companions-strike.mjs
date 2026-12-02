import {installEldamonRuleDisplay} from './eldamon-legends-rule-display-core.mjs';

const moduleId = 'pf2e-animal-companions';
const mandible = 'PF2E.BattleForm.Attack.Mandible';

// This Strike has no slug. PF2e derives it from the localized label, so the missing
// i18n key must stay untouched while PF2e prepares the attack and its roll options.
const dragonfly = {
  sourceId: 'Compendium.pf2e-animal-companions.AC-Ancestries-and-Class.Item.0vPoztJIf2GiscEe',
  itemType: 'ancestry',
  itemSlug: 'cu-sith',
  ruleIndex: 7,
  rule: {
    category: 'unarmed',
    damage: {base: {damageType: 'piercing', dice: 1, die: 'd6'}},
    group: 'brawling',
    key: 'Strike',
    label: mandible,
    range: null,
    traits: ['unarmed'],
    img: 'icons/creatures/invertebrates/spider-mandibles-brown.webp',
  },
  translation: '虫颚',
};

function installDragonflyStrike() {
  const enabled = () => game.system?.id === 'pf2e' && game.modules.get(moduleId)?.active
    && ['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)
    && !game.i18n.has(mandible);
  if (!enabled()) return;
  const classes = game.pf2e?.RuleElements?.all;
  const ItemClass = CONFIG.Item.documentClass;
  if (!ItemClass?.prototype.prepareRuleElements || !classes?.Strike?.prototype.beforePrepareData
    || !classes?.FlatModifier?.prototype.beforePrepareData) return;
  installEldamonRuleDisplay({ItemClass, classes, bindings: [dragonfly], sourceModule: moduleId, isEnabled: enabled});
}

// Extra's NPC and BoB adapters register i18nInit listeners during module loading.
// Capture their final Strike method before Foundry prepares the world's actors.
Hooks.once('init', () => {
  if (game.system?.id === 'pf2e' && game.modules.get(moduleId)?.active) {
    Hooks.once('i18nInit', installDragonflyStrike);
  }
});
