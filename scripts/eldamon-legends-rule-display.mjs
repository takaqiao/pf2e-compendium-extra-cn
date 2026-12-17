import {ELDAMON_RULE_DISPLAY_BINDINGS} from './eldamon-legends-rule-display-data.mjs';
import {installEldamonRuleDisplay} from './eldamon-legends-rule-display-core.mjs';

function installLegendsDisplay() {
  const enabled = () => game.system?.id === 'pf2e'
    && ['cn', 'zh-CN', 'zh-Hans'].includes(game.i18n.lang)
    && ['battlezoo-eldamon-legends-pf2e', 'pf2e-compendium-extra-cn', 'babele']
      .every(id => game.modules.get(id)?.active);
  if (!enabled()) return;
  const rules = game.pf2e?.RuleElements?.all;
  installEldamonRuleDisplay({
    ItemClass: CONFIG.Item.documentClass,
    classes: {FlatModifier: rules?.FlatModifier, Strike: rules?.Strike},
    bindings: ELDAMON_RULE_DISPLAY_BINDINGS,
    isEnabled: enabled,
  });
}

// The NPC and BoB adapters register i18nInit listeners when their modules load.
// Capture the resulting Strike and FlatModifier methods before actors prepare.
Hooks.once('init', () => {
  Hooks.once('i18nInit', installLegendsDisplay);
});
