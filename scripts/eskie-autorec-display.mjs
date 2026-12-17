// Eskie fills missing AA translations from its asset database when AA is ready.
function registerAssetLabels() {
  if (!game.modules.get('autoanimations')?.active || !game.modules.get('eskie-effects')?.active) return;
  const database = game.i18n.translations?.EMP?.database;
  for (const bucket of ['animations', 'variants', 'colors', 'menuTypes']) {
    for (const [key, value] of Object.entries(database?.[bucket] ?? {})) {
      const path = `autoanimations.${bucket}.${key}`;
      if (!game.i18n.has(path)) foundry.utils.setProperty(game.i18n.translations, path, value);
    }
  }
}

Hooks.once('setup', () => {
  if (!['pf2e', 'sf2e'].includes(game.system.id)
      || !['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)
      || !game.modules.get('eskie-macros')?.active) return;

  registerAssetLabels();

  // Eskie builds its AA entries before language files load. Both the updater and
  // the stored recognition rules match by label, so only the rendered chips change.
  Hooks.on('renderAutorecUpdateApp', (app, html) => {
    const menu = game.modules.get('eskie-macros')?.api?.adapter?.autoanimations?.menu;
    if (!menu || app.id !== 'empAutorecUpdateMenu' || app.autorec !== menu) return;

    const labels = new Map();
    for (const entries of Object.values(menu)) {
      if (!Array.isArray(entries)) continue;
      for (const entry of entries) {
        if (entry.metaData?.name !== 'Eskie Macro Pack'
            || !entry.macro?.name?.startsWith('Compendium.eskie-macros.eskie-aa-integration.AA | ')) continue;
        const key = entry.macro.args?.match?.(/^  animation: eskie\.effect\.(\w+)(?:\.effect)?,?$/m)?.[1];
        if (!key) continue;
        const name = game.i18n.localize(`EMP.effects.${key}`);
        if (name.endsWith(' ' + entry.label) && /[一-鿿]/.test(name)) labels.set(entry.label, name);
      }
    }

    for (const chip of html.querySelectorAll('.eskie-aa-update-card:is(.added, .updated) .eskie-aa-chip')) {
      const node = chip.querySelector('.eskie-chip-item-name');
      const name = labels.get(chip.title);
      if (!name || node?.textContent !== chip.title) continue;
      node.textContent = chip.title = name;
    }
  });
});
