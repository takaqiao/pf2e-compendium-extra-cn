const moduleId = 'pf2e-season-of-ghosts';
const sceneMarker = /@MMScene\[Scene\.[A-Za-z0-9]{16} caption=false\]/g;

export function translateSceneText(source, translation) {
  if (typeof source !== 'string' || typeof translation !== 'string') return undefined;
  // Earlier adventure releases use the same journal pages without scene embeds.
  return translation.replace(sceneMarker, marker => source.includes(marker) ? marker : '');
}
translateSceneText.extract = source => typeof source === 'string' ? source : undefined;

Hooks.once('babele.init', babele => {
  babele.registerConverters({'sog-scene-text': translateSceneText});
});

Hooks.on('renderJournalEntrySheet', (sheet, element) => {
  if (sheet.document.getFlag('core', 'sheetClass') !== moduleId + '.MetaMorphicJournalEntrySheet'
    || !/^(?:cn|zh(?:[-_]|$))/i.test(game.i18n.lang)) return;
  for (const [action, english, chinese] of [
    ['metamorphicActivateScene', 'Activate Scene ', '激活场景：'],
    ['metamorphicViewScene', 'View Scene ', '查看场景：'],
  ]) {
    for (const button of element.querySelectorAll(`.metamorphic-scene-embed [data-action="${action}"]`)) {
      const tooltip = button.dataset.tooltipText;
      if (tooltip?.startsWith(english)) button.dataset.tooltipText = chinese + tooltip.slice(english.length);
    }
  }
});
