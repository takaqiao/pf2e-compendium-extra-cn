import {englishNameSlug, installPlans, planMethod} from './npc-english-slug-core.mjs';

const SOURCE = 'Compendium.pf2e-team-plus-adventures.';

/**
 * Most Team+ Adventures Items have no slug, so PF2e falls back to
 * `sluggify(name)`: Babele's 「宿主威压 Vessel's Presence」 becomes
 * `宿主威压-vessels-presence`, while Adventures' rules and its Trigger Engine
 * triggers test `vessels-presence`. For a slugless Item copied from an
 * Adventures pack, three of these fallbacks also produce the English client's
 * slug: an Aura rule's key, the `feat:`/`feature:` option a feat sets on its
 * actor, and the Item's own roll options. The aura key is replaced; the roll
 * options are added beside the native ones. Item data and rule sources are
 * never written. Returns a dispose function.
 */
export function installAdventuresEnglishSlug({ItemClass, FeatClass, AuraClass, sluggify, libWrapper = globalThis.libWrapper}) {
  if (typeof sluggify !== 'function') throw new Error('PF2e sluggify is unavailable.');
  // Plan every entry before the first change, so a missing one changes nothing.
  const aura = planMethod(AuraClass?.prototype, 'afterPrepareData', libWrapper);
  const feat = planMethod(FeatClass?.prototype, 'prepareActorData', libWrapper);
  const options = planMethod(ItemClass?.prototype, 'getRollOptions', libWrapper);

  let active = true;
  const slugs = new WeakMap();
  // The native name fallback and its English counterpart, or null when they agree.
  function fallback(item) {
    if (!item || item.slug != null || typeof item.sourceId !== 'string' || !item.sourceId.startsWith(SOURCE)) return null;
    const original = item.flags?.babele?.originalName;
    let entry = slugs.get(item);
    if (entry?.name !== item.name || entry.original !== original) {
      const native = sluggify(item.name), english = englishNameSlug(item, sluggify);
      entry = {name: item.name, original, native, english: english !== native ? english : null};
      slugs.set(item, entry);
    }
    return entry.english ? entry : null;
  }

  const disposers = [];
  try {
    disposers.push(installPlans([aura], function (next, ...args) {
      // The constructor set `slug ??= item.slug ?? sluggify(item.name)`; a rule's own slug is kept.
      const entry = active && this._source?.slug == null ? fallback(this.item) : null;
      if (entry && this.slug === entry.native) this.slug = entry.english;
      return next(...args);
    }, libWrapper));
    disposers.push(installPlans([feat], function (next, ...args) {
      const result = next(...args);
      const entry = active ? fallback(this) : null;
      const all = this.actor?.rollOptions?.all;
      const prefix = this.isFeature ? 'feature' : 'feat';
      // Suppressed feats set no option, so only add one beside the native option.
      if (entry && all?.[`${prefix}:${entry.native}`]) all[`${prefix}:${entry.english}`] = true;
      return result;
    }, libWrapper));
    disposers.push(installPlans([options], function (next, ...args) {
      const result = next(...args);
      const entry = active && Array.isArray(result) ? fallback(this) : null;
      const prefix = args[0] ?? this.type;
      if (!entry || !result.includes(`${prefix}:${entry.native}`)) return result;
      return [...result, `${prefix}:${entry.english}`, `${prefix}:slug:${entry.english}`];
    }, libWrapper));
  } catch (error) {
    for (const dispose of disposers.reverse()) dispose();
    throw error;
  }
  return () => {
    active = false;
    for (const dispose of disposers.splice(0).reverse()) dispose();
  };
}
