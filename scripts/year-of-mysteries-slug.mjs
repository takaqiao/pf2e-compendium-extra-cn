const MODULE = 'battlezoo-ancestries-year-of-mysteries-pf2e';
const PACK = `Compendium.${MODULE}.heritages.Item.`;

// These seven slugless heritages are tested by the 12.0 feat predicates.
const heritages = new Map([
  ['7mjRNCdkuMRmku1m', ['违理谜灵 Impossible Enigmite', 'impossible-enigmite']],
  ['AmjXCbxbmejTIDj4', ['全视谜灵 Panoptic Enigmite', 'panoptic-enigmite']],
  ['FAhIcRqxKZUGnvS2', ['涌血谜灵 Sanguine Enigmite', 'sanguine-enigmite']],
  ['FoKmBY0xsaLuAZcg', ['锯齿地蜥人 Toothy Xulgath', 'toothy-xulgath']],
  ['etDFN6XpSaYlQQlV', ['多触谜灵 Tentaculiferous Enigmite', 'tentaculiferous-enigmite']],
  ['qi4T6QtbshfPVPr9', ['疣生谜灵 Verrucose Enigmite', 'verrucose-enigmite']],
  ['vyvWskEPjipydY1o', ['遍齿谜灵 Dentate Enigmite', 'dentate-enigmite']],
]);

function addHeritageOptions(item) {
  if (item.slug != null || typeof item.sourceId !== 'string' || !item.sourceId.startsWith(PACK)) return;
  const entry = heritages.get(item.sourceId.slice(PACK.length));
  if (!entry || item.name !== entry[0]) return;
  const flags = item.flags?.babele;
  if (!flags?.translated || flags.originalName !== entry[0].slice(entry[0].indexOf(' ') + 1)) return;

  const options = item.actor?.rollOptions?.all;
  if (!options || typeof options !== 'object' || Array.isArray(options)) return;
  options[`heritage:${entry[1]}`] = true;
  options[`self:heritage:${entry[1]}`] = true;
}

Hooks.once('i18nInit', () => {
  const module = game.modules.get(MODULE);
  if (game.system.id !== 'pf2e' || !module?.active
      || !['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)) return;
  const proto = CONFIG.PF2E?.Item?.documentClasses?.heritage?.prototype;
  const prepare = proto?.prepareActorData;
  if (typeof prepare !== 'function') return;
  proto.prepareActorData = function (...args) {
    const result = prepare.apply(this, args);
    if (game.modules.get(MODULE)?.active) addHeritageOptions(this);
    return result;
  };
});
