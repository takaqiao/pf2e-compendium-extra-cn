const FRAMEWORK = 'trigger-animations';
const TROVE = 'pf2e-trigger-animations-trove';
const cn = () => ['pf2e', 'sf2e'].includes(game.system.id)
  && ['cn', 'zh-CN', 'zh-Hans', 'zh_Hans'].includes(game.i18n.lang);

const byId = {
  '6SW915z6VBxcBUUF': ['Damaged Shake', '受伤震动', FRAMEWORK],
  aggumzuuzp85Pz16: ['Fireball', '火球术', FRAMEWORK],
  KlN1gwp9NN7DSxmW: ['Handler: Attack Roll', '处理攻击检定', TROVE],
  ziN4nTWUHjCv9tn0: ['Handler: Attack Roll', '处理攻击检定', TROVE],
  tz4iXaZWW4zGNqj6: ['Critical Hit', '重击', TROVE],
  ZyJnR8lWbwgC4Bfo: ['Balance', '保持平衡', TROVE],
  ZMIL56jdqhOX8Fog: ['Identify Magic', '辨识魔法', TROVE],
  d3hjyhbyONclPT6X: ['Treat Wounds', '治疗伤势', TROVE],
  LITKMb5ug2jNsJJ8: ['Share Rage', '分享狂暴', TROVE],
  jAvpYRVaxsSgRa0y: ['Blur', '朦胧术', TROVE],
  mcjI1U2IHPRz3WpH: ['Body', '躯击', TROVE],
  wsLRT138X3GaxdRD: ['Icicle', '冰柱', TROVE],
  PbBZKyggmIutI4e7: ['Stinger', '针刺', TROVE],
  QtVFOznzqW7bmyv8: ['Temple Bell', '寺钟', TROVE],
  PrrBHpKgqbztmZRQ: ['Demoralize', '挫败士气', TROVE],
  RtcHjS6wrMiyRCfA: ['Tumble Through', '翻滚', TROVE],
  RpnuRIMKweCRCZms: ['Rage', '狂暴', TROVE],
  vFCIeZe6RurTVqOn: ['Disruptive Stance', '打断架势', TROVE],
  ePuhQ7qG0smaZG2H: ['Fire Breath', '火焰吐息', TROVE],
  ZuqswdkUKfuE2101: ['See Invisibility', '识破隐形', TROVE],
  gxgEQtbRtp4GonRo: ['See The Unseen', '识破无形', TROVE],
  hpyOySajzz9hUnkL: ['Dimension Door', '次元门', TROVE],
  m8qkpx3aq9fzPO5O: ['Translocate', '次元移位', TROVE],
  mJ0cUmISsEdGoCHc: ['Polar Ray', '极冰射线', TROVE],
  dwll9RZINJD87nuD: ['Massacre', '大屠杀', TROVE],
  p4v9kIY7oLmX1Fvy: ['Harmonize Self', '抱元守一', TROVE],
  Q358f5d6YUihiI7Z: ['Wholeness of Body', '混元体', TROVE],
};
const troveActive = () => game.modules.get(TROVE)?.active && game.settings.menus.has(TROVE + '.force-trigger-refresh-menu');
const animationName = ([en, zh]) => `${zh} ${en}`;
const graphLabels = {
  Name: '名称', Sources: '来源', Targets: '目标', Target: '目标', 'Is Reroll': '是否重掷',
  'Base Item': '基础物品', 'Weapon Group': '武器组', Item: '物品', Options: '选项', Outcome: '结果',
  Slug: '标识符', 'RO Slug': '掷骰选项标识符', 'Trove Name': '动画库名称', Formatted: '格式化结果',
  Skill: '技能', Traits: '特征', arcana: '奥法', nature: '自然', religion: '宗教', occultism: '神秘',
  criticalSuccess: '大成功', success: '成功', criticalFailure: '大失败', failure: '失败', Template: '模板',
  Source: '来源', Point: '位置点', 'Item Name': '物品名称', 'Item UUID': '物品 UUID', Persistent: '持续',
  Crosshair: '准星', Distance: '距离', 'Position Name': '位置名称', Range: '射程', Rank: '环级',
  Scale: '缩放比例', 'Snap Position': '吸附位置', Texture: '纹理', Width: '宽度',
};

const example = (text, keywords) => `<p>${text}</p><p><strong>Keywords:</strong> ${keywords}</p><p><em>Example Animation from Trigger Animations by @MrVauxs.</em></p>`;
const exampleCN = (text, keywords) => `<p>${text}</p><p><strong>关键词：</strong> ${keywords}</p><p><em>Trigger Animations 示例动画，作者为 @MrVauxs。</em></p>`;
const descriptions = new Map([
  [example('Animates when a token is damaged.', 'damage:*'), exampleCN('指示物受到伤害时播放。', 'damage:*')],
  [example('Animates on Fireball template placement. Has different animation quality variants.', 'fireball'),
    exampleCN('放置火球术模板时播放，可按动画质量使用不同版本。', 'fireball')],
  ['<p>Created by @Chasarooni</p>', '<p>作者为 @Chasarooni</p>'],
  ['<p>Created by @Chasarooni</p><p></p><p>Also handles Intimidating Glare</p>', '<p>作者为 @Chasarooni</p><p></p><p>也适用于金刚怒目。</p>'],
  ['<p>Rewritten by @Chasarooni</p><p>Original Animation from @MrVauxs</p>', '<p>由 @Chasarooni 改写</p><p>原动画作者为 @MrVauxs</p>'],
  ['<p>Generated from Massacre (Scene.pmB2ToOT5BvoDRSH.Token.BfaDoB8iBg51Pab1.Actor.g1ms3xQfS6Ws7KGD.Item.4CEJayeml26kCcJh).</p><p><strong>Trigger: <code>trove-template:massacre</code></strong></p>',
    '<p>根据大屠杀（Scene.pmB2ToOT5BvoDRSH.Token.BfaDoB8iBg51Pab1.Actor.g1ms3xQfS6Ws7KGD.Item.4CEJayeml26kCcJh）生成。</p><p><strong>触发器：<code>trove-template:massacre</code></strong></p>'],
]);

const options = {
  persist: {'': ['No', '否'], persist: ['Until Ended', '持续到结束'], untilUpdate: ['Until Moved', '持续到移动']},
  waveform: {sine: ['Sine', '正弦波'], triangle: ['Triangle', '三角波'], square: ['Square', '方波']},
  wallType: {sight: ['Sight', '视线'], sound: ['Sound', '声音'], move: ['Movement', '移动'], light: ['Light', '光照']},
  easeOut: {'': ['Same as Ease', '与去程缓动相同']},
};
const inputErrors = {
  ' needs a Duration above 0.': '的持续时间必须大于 0。',
  ' has no Destination.': '缺少目的地。',
  ' needs an Offset, or a Distance and Direction.': '需要偏移量，或同时指定距离和方向。',
  ' needs an Amplitude on at least one axis.': '至少需要在一个轴上设置振幅。',
  ' has no Color.': '缺少颜色。',
};

function localizeInputs(Node, key) {
  const getter = Object.getOwnPropertyDescriptor(Node, 'defineInputs')?.get;
  if (!getter) return;
  Object.defineProperty(Node, 'defineInputs', {configurable: true, get() {
    const inputs = getter.call(this);
    if (!Array.isArray(inputs)) return inputs;
    return inputs.map(input => {
      if (input?.key !== key || !Array.isArray(input.field?.options)) return input;
      const choices = input.field.options.map(choice => {
        const pair = options[key][choice?.value];
        return pair && choice.label === pair[0] ? {...choice, label: pair[1]} : choice;
      });
      return {...input, field: {...input.field, options: choices}};
    });
  }});
}

function localizeErrors(Node) {
  const apply = Node.prototype.apply;
  if (typeof apply !== 'function') return;
  Node.prototype.apply = async function (...args) {
    try {
      return await apply.apply(this, args);
    } catch (error) {
      if (error?.constructor?.name === 'MotionInputError') {
        const prefix = this.nodeName;
        for (const [en, zh] of Object.entries(inputErrors)) {
          if (error.message === prefix + en) error.message = prefix + zh;
        }
        for (const [field, label] of [[' Waypoints', '路径点'], [' Return Waypoints', '返回路径点']]) {
          if (error.message === prefix + field + ' is not valid JSON.') error.message = `${prefix}的${label}不是有效的 JSON。`;
          if (error.message === prefix + field + ' must be a JSON array.') error.message = `${prefix}的${label}必须是 JSON 数组。`;
        }
      }
      throw error;
    }
  };
}

function localizeState(Node) {
  const title = Object.getOwnPropertyDescriptor(Node.prototype, 'title')?.get;
  if (!title) return;
  Object.defineProperty(Node.prototype, 'title', {configurable: true, get() {
    const original = title.call(this);
    const name = this.localize('title');
    const label = this.localize('states', this.state);
    return label && original === name + ' (' + this.state + ')' ? name + '（' + label + '）' : original;
  }});
}

function graphTranslation(trigger) {
  const row = byId[trigger?.id];
  return trigger?.locked && row && trigger.name === row[0] && (row[2] === FRAMEWORK || troveActive()) ? row : null;
}

function localizeTeleportTarget(app) {
  const node = app.nodes.get('cross-appearance')?.prototype;
  const getInput = node?.getInputValue;
  if (typeof getInput !== 'function' || typeof app.getTriggersSetting !== 'function') return;
  node.getInputValue = async function (key, ...args) {
    const value = await getInput.call(this, key, ...args);
    if (key !== 'label' || value !== 'Teleport Location' || this.triggerName !== 'Translocate'
        || this.triggerPath !== 'trigger-animations:anim-trigger:m8qkpx3aq9fzPO5O' || this.id !== 'bdjOQQpX4yR3Gkdp') return value;
    const sources = app.getTriggersSetting()?.sources;
    return Array.isArray(sources) && !sources.some(source => source.id === 'm8qkpx3aq9fzPO5O') ? '传送目的地' : value;
  };
}

const basicAnimations = new Set(['ebxZUGnHWMSfzTrA','6SW915z6VBxcBUUF','aggumzuuzp85Pz16',
  'zydrP4NhKT1JPzru','dhZEFFSgSqJMSamh','pgkx2VNlK16IPC07','SmIs83kSp6MDYdWT']);
function hasBasicFolder(blueprint) {
  return blueprint?.triggers?.some?.(trigger => trigger.locked && basicAnimations.has(trigger.id)
    && trigger.folder === 'Basic Animations' && blueprint.getFolder?.(trigger) === trigger.folder);
}

function labelText(container, original) {
  if (container instanceof foundry.canvas.containers.PreciseText && container.text === original) return container;
  for (const child of container.children ?? []) {
    const label = labelText(child, original);
    if (label) return label;
  }
}

function translateGraph(blueprint) {
  const trigger = blueprint.trigger;
  if (!graphTranslation(trigger)) return;
  for (const node of blueprint.nodes?.children ?? []) {
    for (const entry of [...(node.inputs ?? []), ...(node.outputs ?? []), ...(node.outs ?? [])]) {
      if (!entry.isCustom && !trigger.data?.variables?.[entry.id] && !node.variableId) continue;
      const translated = graphLabels[entry.label];
      if (!translated) continue;
      const text = labelText(entry, entry.label);
      if (text) text.text = translated;
      Object.defineProperty(entry, 'label', {configurable: true, value: translated});
    }
  }
}

function replaceText(el, from, to) {
  for (const text of el?.childNodes ?? []) {
    if (text.nodeType === 3 && text.textContent.trim() === from) text.textContent = text.textContent.replace(from, to);
  }
}

Hooks.once('setup', () => {
  if (!cn() || !game.modules.get(FRAMEWORK)?.active) return;
  const maskKey = 'trigger-animations.anim-trigger.node.effect.visibility.io.masks.tooltip';
  const masks = {
    'Tokens, tiles or regions the effect is masked to. Each entry adds a mask.':
      '将效果限制在指定的指示物、图块或区域内。每项各添加一个遮罩。',
    'Tokens, tiles, regions or PIXI Shapes the effect is masked to. Each entry adds a mask.':
      '将效果限制在指定的指示物、图块、区域或 PIXI 形状内。每项各添加一个遮罩。',
  };
  const mask = masks[game.i18n.localize(maskKey)];
  if (mask) foundry.utils.setProperty(game.i18n.translations, maskKey, mask);
  const menu = game.settings.menus.get('trigger-animations.anim-trigger-menu')?.type.prototype;
  const app = menu?.application;
  if (app?.applicationKey !== 'trigger-animations:anim-trigger' || !app.nodes?.get?.('motion') || typeof menu._prepareContext !== 'function') return;
  for (const [type, key] of [['motion', 'persist'], ['motion-oscillate', 'waveform'], ['pixi-shape', 'wallType'],
    ...['move', 'rotate', 'fade', 'scale', 'tint'].map(type => ['motion-' + type, 'easeOut'])]) {
    const Node = app.nodes.get(type);
    if (!Node) continue;
    localizeInputs(Node, key);
    if (['motion-move', 'motion-rotate', 'motion-fade', 'motion-scale', 'pixi-shape'].includes(type)) localizeState(Node);
    if (type.startsWith('motion-')) localizeErrors(Node);
  }
  const prepare = menu._prepareContext;
  menu._prepareContext = async function (...args) {
    if (!this.blueprint?.triggers?.[Symbol.iterator]) return prepare.apply(this, args);
    for (const trigger of this.blueprint.triggers) {
      const row = graphTranslation(trigger);
      if (!row || Object.hasOwn(trigger, 'label')) continue;
      Object.defineProperty(trigger, 'label', {value: animationName(row)});
      const html = descriptions.get(trigger.description);
      if (html) Object.defineProperty(trigger, 'enrichedDescription', {
        get: () => foundry.applications.ux.TextEditor.implementation.enrichHTML(html),
      });
    }
    translateGraph(this.blueprint);
    const context = await prepare.apply(this, args);
    if (graphTranslation(context?.trigger) && Array.isArray(context.variables)) {
      for (const variable of context.variables) variable.label = graphLabels[variable.label] ?? variable.label;
    }
    const tag = context?.tags?.list?.find?.(entry => entry.value === 'Basic Animations');
    if (tag && hasBasicFolder(this.blueprint)) tag.label = '基础动画';
    return context;
  };
  Hooks.on('renderSettingBlueprintApplication', (sheet, html) => {
    if (sheet.application !== app || !hasBasicFolder(sheet.blueprint)) return;
    const label = html.querySelector('[data-folder="Basic Animations"] [data-action="toggle-folder"]');
    replaceText(label, 'Basic Animations', '基础动画');
  });
  if (troveActive()) {
    localizeTeleportTarget(app);
    Hooks.on('renderDialogV2', translateTroveDialog);
  }
});

const templates = {
  'trove-teleport': ['Trove: Teleport', '动画库：传送',
    'Prompt teleport location, then effect on Source token and quality gated effect on landing location',
    '提示选择传送目的地，在来源指示物上播放效果，并根据动画质量设置在目的地播放相应效果。'],
  'trove-ontoken-source-to-target': ['Trove: On-Token (Source -> Target)', '动画库：来源与目标指示物',
    'Effect on the source token and on all targets; compatible with Trigger Animation Trove', '在来源指示物和所有目标上播放效果，兼容 Trigger Animation Trove。'],
  'trove-template-burst-emanation': ['Trove: Template (Burst/Cone/Emanation/Line)', '动画库：范围模板（爆发、锥形、弥漫、线形）',
    'Effect on the template compatible with Trigger Animation Trove', '在范围模板上播放效果，兼容 Trigger Animation Trove。'],
};
const triggerNames = {
  'Damage Roll': '伤害掷骰', 'Effect / Condition Badge Update': '更新效果或状态徽记',
  'Exploration Activity': '探索活动', 'Recall Knowledge': '回忆知识', Reload: '装填',
  'Roll Option Update': '更新掷骰选项', 'Skill Checks Actions': '技能检定动作', 'Spell Message': '法术消息',
  'Turn Start Condition': '回合开始状态',
};

function translateTroveDialog(dialog, html) {
  if (dialog.title === 'Trigger Animations – New Template') {
    const help = html.querySelector('.trigger-anims-template .ta-help');
    replaceText(help, 'Click a suggestion to add or remove it. Comma-separated.', '点击推荐名称即可添加或移除。多个名称用逗号分隔。');
    replaceText(help, 'marks names from other modules.', '表示该名称来自其他模组。');
    for (const chip of html.querySelectorAll('.trigger-anims-template .ta-chip[data-tooltip-html]')) {
      const source = '<em>Suggested by Trigger Animations Trove</em>';
      if (chip.dataset.tooltipHtml.endsWith(source)) {
        chip.dataset.tooltipHtml = chip.dataset.tooltipHtml.slice(0, -source.length) + '<em>推荐来源为 Trigger Animations Trove</em>';
      }
    }
    for (const option of html.querySelectorAll('.trigger-anims-template select[name="template"] option')) {
      const row = templates[option.value];
      if (!row) continue;
      replaceText(option.querySelector('.ta-opt-label'), row[0], row[1]);
      replaceText(option.querySelector('.ta-opt-hint'), row[2], row[3]);
    }
  } else if (dialog.title === 'Trigger Animation Trove - Enable New Triggers') {
    const intro = [...html.querySelectorAll('p')].find(el => el.textContent === 'Do you want to enable the following new triggers?');
    if (!intro) return;
    replaceText(html.querySelector('.window-title'), dialog.title, '动画库：启用新触发器');
    replaceText(intro, intro.textContent, '要启用以下新触发器吗？');
    for (const name of html.querySelectorAll('li b')) {
      for (const text of name.childNodes) {
        const original = text.nodeValue?.trim();
        if (!original?.startsWith('[Trove] ')) continue;
        const translated = triggerNames[original.slice(8)];
        if (translated) text.nodeValue = text.nodeValue.replace(original, `${translated} ${original}`);
      }
    }
  } else if (dialog.title === 'Trigger Animation Trove - Enable New Animations' && html.classList.contains('trigger-animation-trove-animation-enable-dialog')) {
    replaceText(html.querySelector('.window-title'), dialog.title, '动画库：启用新动画');
    for (const p of html.querySelectorAll('p')) {
      replaceText(p, 'Do you want to enable the following new trigger animations?', '要启用以下新触发动画吗？');
      const header = p.querySelector('b');
      const text = p.nextSibling;
      if (!header || text?.nodeType !== 3) continue;
      const folder = {Handlers: '处理程序', 'Basic Actions': '基本动作', Feats: '专长', Spells: '法术',
        Attacks: '攻击', 'Class Features': '职业特性', 'Creature Actions': '生物动作'}[header.textContent];
      if (folder) replaceText(header, header.textContent, folder);
      const rows = Object.values(byId).filter(row => row[2] === TROVE);
      text.textContent = text.textContent.split(' • ').map(name => {
        const row = rows.find(([en]) => en === name);
        return row ? animationName(row) : name;
      }).join(' • ');
    }
  }
}
