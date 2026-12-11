import {sha256} from './team-plus-presentation-core.mjs';

// The character server shares the manifest but keeps its own older compendiums.
export function translateDragonCoreField(source, translations) {
  if (!translations || (typeof source !== 'string' && !Array.isArray(source))) return undefined;
  const text = typeof source === 'string' ? source : JSON.stringify(source);
  return translations[sha256(text)];
}
