const anchors = new Map();
for (const system of ['pf2e', 'sf2e']) {
  const journal = `Compendium.pf2e-team-plus-adventures.${system}-journals.JournalEntry.wKHOSd6WYx3q5L0A.JournalEntryPage`;
  anchors.set(`${journal}.e9nykXPZit7kJXIP`, {'never-die': '永不死亡'});
  anchors.set(`${journal}.wEU33reFF9oFHwJO`, {
    dangers: '险情', inclemencies: '恶劣环境', navigations: '导航',
    discoveries: '发现', abundances: '丰饶', 'special-events': '特殊事件',
  });
}

export function installAdventuresJournalAnchors({PageSheetClass, isEnabled}) {
  const onRender = PageSheetClass.prototype._onRender;
  PageSheetClass.prototype._onRender = async function (...args) {
    const result = await onRender.apply(this, args);
    if (!isEnabled() || !this.isView || !this.options.includeTOC) return result;
    const page = this.page, names = anchors.get(page.uuid);
    if (!names || page.type !== 'text' || !this.toc) return result;
    // Native links keep the English fragment; sidebar enumeration keeps only the translated heading.
    let toc;
    for (const [slug, name] of Object.entries(names)) {
      const heading = this.toc[name];
      if (slug in this.toc || heading?.text !== name || heading.level !== 2
          || !page.text.content.includes(`<h2>${name}</h2>`)) continue;
      toc ??= {...this.toc};
      Object.defineProperty(toc, slug, {value: heading});
    }
    if (toc) this.toc = toc;
    return result;
  };
}
