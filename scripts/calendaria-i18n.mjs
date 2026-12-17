// Calendaria includes the localized unit in {value} for years, months and days.
Hooks.once('ready', () => {
  if (!['pf2e', 'sf2e'].includes(game.system?.id)
      || !['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang)
      || !game.modules.get('calendaria')?.active
      || typeof globalThis.CALENDARIA?.api?.yearsBetween !== 'function') return;

  const tooltip = game.i18n.translations?.CALENDARIA?.Enricher?.Tooltip;
  if (tooltip?.DaysBetween === '{from}和{to}之间有{value}天') {
    tooltip.DaysBetween = '{from}和{to}相隔{value}';
  }
});
