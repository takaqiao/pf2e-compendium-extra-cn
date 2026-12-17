import {translateRuleTexts} from './team-plus-rule-text.mjs';
import {translateSpellOverlays} from './team-plus-spell-overlays.mjs';

Hooks.once('babele.init', babele => {
  babele.registerConverters({
    'team-plus-rule-text': translateRuleTexts,
    'team-plus-spell-overlays': translateSpellOverlays,
  });
});
