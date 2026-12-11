const pages = new Set(['journals', 'sf2e-journals'].map(pack =>
  `Compendium.pf2e-team-plus-magic.${pack}.JournalEntry.2ywfGZz3We3np1MB.JournalEntryPage.pdY48Mzk1dqMCQW2`));
const id = 'YFusnK3S1rkhfy55';
const target = `Compendium.pf2e-team-plus-witches.pf2e-items.${id}`;
const label = '拘禁字符';

export async function showLegacyHoldingGlyph(page, element, game) {
  if (!pages.has(page?.uuid) || game.modules.get('pf2e-team-plus-witches')?.active
    || !game.modules.get('witches-remaster')?.active || !page.text.content.includes(`@UUID[${target}]{${label}}`)) return;
  const pack = game.packs.get('witches-remaster.witches-remaster-focus-spells');
  if (!pack?.testUserPermission(game.user, 'OBSERVER')) return;
  const link = element.querySelector(`.journal-page-content a.content-link.broken[data-uuid="${target}"]:not([data-link])`);
  if (link?.textContent.trim() !== label) return;
  const spell = await pack.getDocument(id);
  if (spell?.type === 'spell' && spell.testUserPermission(game.user, 'OBSERVER')) {
    link.replaceWith(spell.toAnchor({name: label}));
  }
}
