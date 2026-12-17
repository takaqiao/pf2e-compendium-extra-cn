import {installEldamonRuleDisplay} from './eldamon-legends-rule-display-core.mjs';

const moduleId = 'pf2e-eidolon-helper';

// FlatModifier derives tendril-strike from the English label before constructing the modifier.
function installReachLabel() {
  const system = game.system.id;
  const enabled = () => ['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)
    && game.modules.get(moduleId)?.active && game.modules.get('pf2e-compendium-extra-cn')?.active;
  if (!enabled()) return;
  const classes = game.pf2e?.RuleElements?.all;
  const ItemClass = CONFIG.Item.documentClass;
  if (!ItemClass?.prototype.prepareRuleElements || !classes?.FlatModifier?.prototype.beforePrepareData
    || !classes?.Strike?.prototype.beforePrepareData) return;

  const reach = {
    sourceId: `Compendium.${moduleId}.${system}-eidolon-helper-effects.Item.qT7mVx2KpL9cRa4N`,
    itemType: 'effect',
    itemSlug: 'effect-increased-reach',
    ruleIndex: 1,
    rule: {
      key: 'FlatModifier',
      label: 'Tendril Strike',
      selector: 'attack-roll',
      value: 0,
      removeAfterRoll: [{or: [
        {and: ['action:strike', 'item:melee']}, 'action:disarm', 'action:shove', 'action:trip',
      ]}],
    },
    translation: '藤条打击',
  };
  installEldamonRuleDisplay({ItemClass, classes, sourceModule: moduleId, bindings: [reach], isEnabled: enabled});
}

Hooks.once('init', () => {
  if (['pf2e', 'sf2e'].includes(game.system?.id) && game.modules.get(moduleId)?.active) {
    Hooks.once('i18nInit', installReachLabel);
  }
});
