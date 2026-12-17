import {sha256} from './team-plus-presentation-core.mjs';

/** Only override descriptions belong to translations. Range, time and damage are spell data. */
export function translateSpellOverlays(overlays, texts, document, compendium) {
  if (!overlays || document?.type !== 'spell' || typeof texts?.sourceUuid !== 'string') return overlays;
  const match = /^Compendium\.(pf2e-team-plus-magic\.(?:sf2e-)?items)\.Item\.([A-Za-z0-9]{16})$/.exec(texts.sourceUuid);
  if (!match || document._id !== match[2] || (compendium?.collection && compendium.collection !== match[1])) return overlays;
  let translated = overlays;
  for (const [id, text] of Object.entries(texts.descriptions ?? {})) {
    if (!Object.hasOwn(overlays, id)) continue;
    const overlay = overlays[id];
    const value = overlay?.system?.description?.value;
    if (overlay?.overlayType !== 'override' || typeof value !== 'string'
        || typeof text?.translation !== 'string' || !text.translation || sha256(value) !== text.sha256) continue;
    if (translated === overlays) translated = structuredClone(overlays);
    translated[id].system.description.value = text.translation;
  }
  return translated;
}
