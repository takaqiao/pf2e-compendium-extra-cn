# PF2e 第三方合集中文翻译 / PF2e Compendium Extra (CN)

[![GitHub release](https://img.shields.io/github/v/release/takaqiao/pf2e-compendium-extra-cn?style=flat-square&label=release&logo=github)](https://github.com/takaqiao/pf2e-compendium-extra-cn/releases/latest)
[![Foundry version](https://img.shields.io/endpoint?url=https%3A%2F%2Ffoundryshields.com%2Fversion%3Furl%3Dhttps%3A%2F%2Fgithub.com%2Ftakaqiao%2Fpf2e-compendium-extra-cn%2Freleases%2Flatest%2Fdownload%2Fmodule.json&style=flat-square)](https://foundryvtt.com/packages/pf2e-compendium-extra-cn)
[![Total downloads](https://img.shields.io/github/downloads/takaqiao/pf2e-compendium-extra-cn/total?style=flat-square&label=downloads&color=brightgreen)](https://github.com/takaqiao/pf2e-compendium-extra-cn/releases)
[![Latest downloads](https://img.shields.io/github/downloads/takaqiao/pf2e-compendium-extra-cn/latest/total?style=flat-square&label=latest)](https://github.com/takaqiao/pf2e-compendium-extra-cn/releases/latest)
[![Pathfinder 2e](https://img.shields.io/badge/system-PF2e-c1272d?style=flat-square)](https://foundryvtt.com/packages/pf2e)
[![Babele](https://img.shields.io/badge/Babele-required-7b3f99?style=flat-square)](https://foundryvtt.com/packages/babele)

为 Foundry VTT 上 PF2e 系统的常见**第三方合集模组**提供中文翻译，依赖 Babele 加载。

涵盖范围（持续扩充）：
- pf2e-jb2a-macros、pf2e-toolbelt、pf2e-hud、pf2e-visioner、xdy-pf2e-workbench
- abomination-vaults 系列冒险与社区附加包
- 多个 homebrew 模组（traits / weapons / feats 注入）
- Hero Action Deck：52 张英雄行动牌、52 张中文卡面、29 条界面文字
- Adventures+：宿主、诡术师、旅行、首领、生物图鉴与房规

## 幻灵与模组界面（v1.0.90）

- 补译幻灵的「灵敏形态」「龙息」和「能量之心」，并为「能量之心」补上选择无武装攻击的提示。
- 补译炼金术士助手的「凝血免疫」效果和治疗未生效时的提示。
- 补译统一法术书的区域、豁免和筛选标签。角色卡上的显示适配按筛选栏和法术列表的结构识别，兼容沿用相同布局的后续版本。
- 补译 Tokenizer 2 的装饰品选择、故障排查和设置重置界面。

## 第三方模组跟版（v1.0.89）

- Magic+ 1.5.2 补译精质施法的动作选择和层面融合。PF2e 与 SF2e 的 25 道法术按所选变体显示说明、射程、目标和持续时间。
- Adventures+ 1.3.1 补译旅行提示，六类旅行事件的规则链接可跳到对应的中文标题。
- PF2e《爱达梦传奇》6.0 补入《冰》日志、图鉴、12 种形态及相关威能和装备。另更新 Battlezoo 的「雄辩演讲」、族裔专长先决条件、「恶魔之魂」和「蛙跳」。
- 补译幻灵助手的「延伸触及」效果，以及病痛编辑器和 GM 密语中的潜伏期骰式。Item Piles 的货币容器、交易提示和分配界面也有了中文。
- 补译「私掠者军械库」的 21 件物品、Eskie 的 38 个独立宏名称和动画选项、Trigger Animations 的节点与模板推荐提示，以及动画宝库的新蓝图名称。
- 补译 ATLAS 的赞助提示，修正 Calendaria 日期间隔的单位。《肆季鬼志》14.2.0 更新旧伐木营地的两处马厩名称，已导入的场景无需为此重导整本冒险。

## 英雄行动牌（v1.0.88）

- 点击空位即可补满队伍手牌。打出按钮和聊天消息标明费用为 1 点英雄点。没有英雄点时，提示会说明取消可保留手牌，弃牌会移除这张牌。
- GM 设置中明确区分抽牌堆、队伍手牌和弃牌堆，并说明聊天栏会显示哪些操作。

## 第三方模组跟版（v1.0.87）

- Magic+ 1.5.0 补译可塑准备的施法开关与《精质施法》日志。在使用旧版 Witches+ 的世界，有阅读权限的玩家仍可从日志打开《拘禁字符》。
- 更新 PF2e《经典生物》13.5.3 和龙族核心 1.3 的专长、装备和效果译文。龙族核心按已安装合集的原文选择译文，兼容 1.2 的附法龙爪伤害选项。
- 补译召唤助手的「约束力场」与 Workbench 的「灵光：颂歌」，两者均收录 PF2e 和 SF2e 合集译文。
- 补译 Trigger Animation Trove 1.1.0 的 JB2A 提示、17 项动画名称、传送模板和目标准星。

## 第三方模组跟版（v1.0.86）

- Adventures+ 1.3.0 为 PF2e 和 SF2e 各补齐 11 个宿主威压效果，补译压制开关、通知和每日准备选项。
- 中文客户端现在能按英文标识匹配 Adventures+ 的宿主光环和检定选项。仅处理来自该合集且没有自设 slug 的物品，保留原有检定选项。要使用新版压制开关，已有角色还需要刷新「宿主威压」的规则。
- 补译 Stealthy 1.8.0 的掩蔽来源、Trigger Trove 2.6 的触发器说明和 Visual Novel Maker 1.7.0 的新增界面。Stealthy 的旧开关不会自动迁移，GM 可在世界设置中重新选择掩蔽来源。

## 第三方模组跟版（v1.0.85）

- Team+ 跟进 Adventures+、Magic+、Alchemists+、Archetypes+ 和 Barbarians+ 的 PF2e、SF2e 合集与界面。宿主防护补入三种装备来源，层面崩解改为反应，另补药剂的五种口味、烟火法术链接和 SF2e 的 57 个泉源涌动结果。
- Battlezoo《谜团之年》12.0 加入地蜥人、谜灵及其专长、传承、日志和场景名称。中文传承名下，六种谜灵的特殊打击和锯齿地蜥人的噬咬特性均可生效。
- 《肆季鬼志》14.1.0 的合集日志保留新版场景入口，并补上查看、激活场景的提示和 E11 的「次等滋补清洁书卷」。已经导入世界的日志和书架仍需 GM 按本团进度更新。
- 补译模组管理器手册、每日准备、召唤助手、符文选择，以及 Trigger Animations 编辑器和动画宝库的新增文字。

## 第三方模组跟版（v1.0.84）

- Stealthy 1.5.0 至 1.7.0 的新增界面已有中文，涵盖探索隐秘判定、开战确认、传奇潜行者，以及让玩家始终选中一个指示物的设置。
- Adventures+ 1.2.1 的两套合集都补入「压抑恐惧」「受骗温顺」，移除上游撤回的「狡黠反应」。SF2e 补回「负担计数器」。两套译文均跟随各自的规则与链接，科学家按原文选择对应版本的祝福。出发前的空队伍提醒、旅行耐力公式及其说明均有中文。SF2e 的模组管理器仍受社区合集汉化只声明支持 PF2e 的限制。
- Sundry 1.13.1：语音活动、探索活动图标等 12 条新界面文字。Sundry 自带 cn.json，`lang/external/sundry.json` 只收它没有的键。
- Stylish Shop 2.2.0：库存池的掷骰公式与按公式定价共 13 条。商品属性栏和显示属性窗口里的 DMG，zzz_mod_chn 留着英文，改为「伤害」，放在 `stylish-shop-overrides.json`。
- Animal Companions 7.8 增加巨蜻蜓、犬妖精、独角兽及其支援增益和进阶战技，共九个条目。「蜻蜓俯冲」「毁灭忧患」「激励贵人」采用《妖精国度》对应伙伴条目的译名。巨蜻蜓角色卡的攻击栏显示「虫颚」，掷骰沿用原包的攻击标识和伤害。Babele 将这九项按文档 ID 合并到社区汉化的三个合集。
- Cinematic Cut-Ins 3.0.5：对决设置新增的「角色限在各自一侧」开关和说明。对决面板其余文字 zzz_mod_chn 也没有，仍是英文。

Sundry 和 Cinematic Cut-Ins 的文件由 `scripts/module-language-files.mjs` 在 `init` 时登记到 Extra 的语言文件，更新后需刷新客户端。

回归测试：`node --test tests/stealthy-i18n.test.mjs tests/adventures-chat.test.mjs tests/adventures-description.test.mjs tests/module-language-files.test.mjs tests/stylish-shop-i18n.test.mjs tests/animal-companions.test.mjs`。对照真实上游的几项要设环境变量才跑：`ADVENTURES_113_DIST`、`ADVENTURES_121_DIST`、`SUNDRY_MODULE_ROOT`、`CUT_INS_MODULE_ROOT` 加 `ZZZ_MOD_CHN_ROOT`、`BABELE_MODULE_ROOT`。

## Stylish Shop 补译（v1.0.82、v1.0.83）

v1.0.82 补上 Stylish Shop 2.1.1 新增的 61 条界面文字：古玩店主题的文字字段、未鉴定物品上架、按物品类型限制出售、窗口模式、显示属性公式和图标选择器。

v1.0.83 补齐 zzz_mod_chn 从 2.0.2 起就没有的 382 条：商店设置窗口的导航和分区标题、画面文字字段、预设、装饰商店、背景图片、自动补货、待审结算和物品数量路径。另有 7 条的英文在 2.1 改过，zzz_mod_chn 还是旧译，按新原文重译。

其余中文来自 zzz_mod_chn（Translation: 中文 [Mod]）。Foundry 按 `game.modules` 的顺序（服务器下发的模组列表）合并各模组的语言文件，zzz_mod_chn 排在 Extra 之后，同一个键以 zzz_mod_chn 为准。所以 `lang/external/stylish-shop.json` 只收 zzz_mod_chn 没有的键；那 7 条重译放在 `lang/external/stylish-shop-overrides.json`，到 `i18nInit` 才合并，这时所有语言文件都已加载完，能盖过 zzz_mod_chn。语言文件在注册设置前加载，更新 Extra 后需刷新客户端。

回归测试：`node --test tests/stylish-shop-i18n.test.mjs`。

## PF2e 8.7.0 与 Adventures+ 1.1.2 兼容（v1.0.75）

PF2e 8.7.0 下「创建爱达梦」完成后的聊天提示、Adventures+ 1.1.2 下「X needs N Endurance and not to be fatigued to …」通知重新显示中文。两处原先按上游方法的源码哈希放行，上游每次构建都会改压缩短名，哈希随之失配、显示退回英文。现在改按源码形状比较（`scripts/source-shape.mjs`）：只差压缩短名的构建照常放行，属性名、文字、运算或变量对应关系变了仍不放行，退回上游原文。Adventures+ 的 17 条通知全部改用这种比较。已核对的上游构建：PF2e 8.5.0、8.5.1、8.6.0、8.6.1、8.7.0，Adventures+ 1.0.0、1.0.1、1.0.2、1.1.2。

回归测试：`node --test tests/source-shape.test.mjs tests/adventures-chat.test.mjs tests/core-version-labels.test.mjs`。

## Stealthy 汉化（v1.0.74）

加入 Stealthy 1.2.0 的设置、指示物菜单、战斗开始对话框、聊天操作与隐秘效果译文。语言文件由 Foundry 原生加载器在注册设置前加载，更新 Extra 后需刷新客户端。

已有英文隐秘效果会在客户端准备时显示中文名称、说明与徽记；自定义内容保留，不改写已保存的效果数据、状态数值或规则。使用时需启用 Extra、Stealthy 及其依赖，并将语言设为简体中文。

回归测试：`node --test tests/stealthy-i18n.test.mjs tests/stealthy-effect-display.test.mjs`。

## Adventures+ 1.0.1 增量与 AV 审校合并（v1.0.71）

补齐 Adventures+ 1.0.1 的钓鱼动作与地点、英雄命运与命运转折、关系奖励、活体地城及相应特征说明，PF2e 和 SF2e 合集同步更新，并修复动作卡上的房规特征标签仍显示英文的问题。科学家（Scientist）的宿主祝福按实际英文原文选择译文，兼容 1.0.0 和 1.0.1 的不同条件。

将此前已审校使用的 AV、AV Expanded、AV Addons 及相关商店、地图译文纳入正式发行包，包含规则条件、动作数、持续时间、照明范围和地图楼层等纠错。共享索引从当前全部合集重新生成，保留爱达梦传奇 4.0 等既有更新。

## Adventures+ 汉化（v1.0.69）

加入 `pf2e-team-plus-adventures` 的 PF2e 与 SF2e 合集译文，覆盖物品、规则选项、日志、旅行特殊页面、文件夹、特征说明及模组界面。旅行、首领与生物图鉴的动态显示使用局部适配，保持原有选择值、掷骰公式和规则数据。

使用时需安装并启用 Adventures+、Extra 及其依赖，语言设为简体中文。SF2e 译文随包提供，但当前核心合集汉化依赖仅声明 PF2e 支持，SF2e 原生加载仍受该依赖限制。原包未交付两个已声明的 Actor 包，本版仅提供这两个空包的中文标签。安装或更新 Extra 不会自动迁移已有世界角色；使用旧自制 Vessel 的角色需要另行核对和迁移。

## 亵渎堡垒信物归还（v1.0.68）

修复 BoB 1.0.1 将信物放回喷泉后不更新战役进度的问题。活动 GM 会按原生流程更新进度、雕像、下一地区通行和天气；关闭战役管理器、连续归还或同批归还不同信物也能处理。重复归还已完成的信物不会再次关闭通行门。手动重置和跳过继续使用原生状态机。

安装时不改写世界，也不扫描喷泉已有库存。此修复处理后续归还；取回或删除信物不会撤销进度。若归还时原生更新失败，控制台会报告错误；请排除原因后重新归还。刷新页面不会自动补做历史失败操作。修复不依赖中文显示适配，并在上游已有正确入口或接口不匹配时跳过。

回归测试：`node --test tests/bob-memento-progress.test.mjs`。

## 亵渎堡垒 1.0.1 补汉（v1.0.67）

补齐 BoB 1.0.1 更新的冒险文字、场景名称和战役管理器界面，以及导入时从 PF2e 系统合集刷新的相关能力、效果和出版信息。旧版显示来源与信物标记继续保留；修正新版信物、鬼火免疫和伤害结算后恐血症提示的中文显示。

更新 Extra 不会重新导入世界。BoB 的 Safe Reimport 会保留主岛已有 Token 和同 ID 场景对象，因此不会包含新版对这些对象的全部修改；选中导入的角色、物品与日志仍会按上游流程更新。BoB 1.0.1 的信物归还自动进度另有上游方法名错误，Extra 1.0.67 没有更改该流程。

同时收录主服已经使用的法术译文修正和装备来源修正，保留光亮术的空目标字段、Trusty Helmet 的护甲加值条件与 Name Pendant 的负载修正。

涉及的八个 Monster Core 角色继承了当前核心汉化的完整条目，以保留其余译文。以后更新这些核心条目时，需要同步核对 Extra 中对应的条目。

## Magic+ 层面配置汉化（v1.0.66）

补译 Magic+ 1.4.1 层面配置窗口、预设操作和动态预览，以及新规则中的 271 条选项名与说明。PF2e 与 SF2e 两套合集译文同步覆盖，选择值、规则条件、伤害数值和内联语法保持上游内容。

13 种层面召唤宏补上缺少 Token、缺少 Foundry Summons、环阶选择和取消清理等提示。译文适用于从合集读取或新导入的宏；世界中此前保存的宏副本不会自动改写，需重新从合集导入才能使用新提示。

## Team+ Magic 1.4.1 对齐（v1.0.65）

Team+ 的显示适配不再按模组脚本的整文件哈希放行。此前 Magic+ 升到 1.4.1 后脚本字节变了，Dynamic Mastery 按钮等 12 条界面文字和已精通动态法术的中文描述因此全部退回英文。现在模组启用即生效，每一处替换仍要求逐条原文完全一致，原文对不上的条目照常显示上游原文；源码指纹只写进诊断记录。

补译 Magic+ 1.4.1 改动的两页日志：层面形态 3、7、10 环升阶加上无武装打击的额外伤害，天族层面里 Agathion 的豁免调整按上游删去，pf2e 与 sf2e 两份各按原有措辞。新增规则元素名「调整层面 (Magic+)」，移除上游已删除的「模板层面变形」。sf2e 一侧 46 条描述和 1 页日志里的内联链接与掷骰公式跟随上游换成 sf2e 路径。新版的层面配置窗口和新格式规则里的选项文字尚未汉化。

## 清单记录整理（v1.0.64）

只改 `module.json` 里的记录字段，译文和脚本与 1.0.63 相同。Team+ 对齐记录里的 Magic+ 版本写成 1.3.7：它的更新日志只有一处规则修复，按 1.3.7 的合集导出核对，译文覆盖怪物 13/13、物品 401/401，没有多余的键；独立审校记录去掉「本地补丁」标记，那批改动自 1.0.63 起已随正式发行包发布。

## PF2e 8.6.1 与核心汉化 3.2.3 适配（v1.0.63）

PF2e 8.6.1 重新构建后，聊天消息渲染方法的源码与此前登记的版本不同，Eldamon Legends 的一句聊天提示因此退回英文。本版登记了 8.6.1 的源码指纹，此前的登记全部保留；未登记的源码仍保留上游显示。

核心汉化未自行注册时，extra 的补偿注册只指向发行包里实际存在的 `compendium` 目录。核心汉化 3.2.3 会逐个列出已注册目录，有目录列不出时不缓存译文文件清单，也不共享给玩家。

Alchemists+ 补上 8 个物品的未鉴定名称和「化学攻城术」的规则开关标签，SF2e 一侧另修订 11 个条目的术语。Magic+ 1.3.7 的发行脚本与已登记内容一致，显示适配无需改动。

## 适配检查与来源字段匹配（v1.0.62）

AV、Team+、Basic、Eldamon Legends、Leshy 和日志样式显示适配不再按 Foundry、PF2e 或依赖模组的版本数字停用。适配仍检查语言、启用状态、源码与文档身份、所需接口、权限和可见性；未知源码或结构保留上游行为。Team+ 按已审核的源码内容选择适配，支持现役 PF2e 8.6 与 Dailies 4.21 的对应显示入口。

SoG 和 BoB 的变化字段按实际英文原文选择译文，旧版与新版字段可以在同一文档中分别匹配。未知字段保留原文，用户译文及自定义映射继续生效。`compendium` 与旧 `compendium-851` 路径保留相同载荷；原生完整加载、Published 和旧按需加载保留自定义来源优先级，PR43 桥沿用原有来源策略。

纳入 Alchemists+ 1.0.2、Barbarians+ 1.1.5、Magic+ 1.3.6、Tian Xia+ 1.0.1、Wizards+ 1.1.4 的译文与显示适配，保留此前支持的版本。同步现役的 homebrew 翻译索引、Babele 按需加载检查和 BoB 的 libWrapper 接入修正。

## 安装修正（v1.0.57）

修复 1.0.56 安装时的 `languages[2].lang: Incorrect locale information provided`：移除无效的 `zh_Hans` 声明，保留 `cn`、`zh-CN` 和 `zh-Hans`。BoB 与 HAD 的汉化内容保持不变。安装地址无需修改，重新安装或检查更新即可。

## Hero Action Deck 汉化（v1.0.56）

已归并 [pf2e-hero-deck-cn 1.0.0](https://github.com/takaqiao/pf2e-hero-deck-cn/releases/tag/1.0.0) 的完整汉化。使用时启用上游 `pf2e-hero-deck-unofficial` 和 extra，世界语言设为中文（`cn`）；未使用 HAD 的世界无需安装它。

从独立汉化迁移时，先停用 `pf2e-hero-deck-cn`，保留其安装文件，由 GM 重新进入世界。extra 会把现有世界牌堆中 52 种已知旧中文卡图路径迁入 extra，并将配置的手牌、弃牌堆默认英文名改为中文。自定义图片和名称保持原样，牌的 ID、排序、抽取状态及所属牌堆均保留；不需要删除任何牌堆。确认已有牌面显示正常后，可卸载旧独立汉化。

新建牌堆使用 extra 的完整译文；安装汉化之前创建的英文世界牌堆仍是旧快照，此次迁移只修复旧中文卡图路径，不覆盖已有牌的正文。仍有手牌或正在进行的牌局时，请保留这些世界文档。

旧独立汉化与 extra 同时启用时，世界路径迁移暂不执行；完成停用旧汉化后重新进入即可。HAD 本体仍须启用。

卡面、译文及授权说明来自原汉化包。规则、美术和代码归属见 [HAD 授权说明](assets/hero-action-deck/LICENSE.txt)；卡面基于 ChasarooniZ 公开模板，字体文件未分发。

## 安装 / Install

在 Foundry → **附加模块 → 安装模块** 中粘贴 manifest URL：

```
https://github.com/takaqiao/pf2e-compendium-extra-cn/releases/latest/download/module.json
```

## 内容结构 / Layout

- `compendium/` — Babele 翻译的合集包 JSON（每个 pack 一个文件，加 `labels.json` / `titles.json` 索引）
- `homebrew/` — PF2e 系统的 homebrew 翻译 JSON（每个目标 PF2e 模组一个 `<moduleId>.homebrew.json`）；由 `scripts/inject-homebrew.js` 在 `setup` 钩子覆盖 `CONFIG.PF2E.{weaponTraits, featTraits, baseWeaponTypes, traitsDescriptions, ...}`
- `babele.js` — Babele register 入口
- `scripts/regen-labels-titles.py` — 改动 `compendium/` 后重新生成索引

## 依赖 / Requires

- Foundry VTT（本模块不设置核心版本号门槛；各适配仍检查所需接口和来源数据，原生验收记录见下文）
- PF2e 系统
- [Babele](https://foundryvtt.com/packages/babele)（已验 2.9.1；运行时检查所需映射接口，不按版本号限制）
- 主翻译包 `pf2e_compendium_chn`（被翻译的第三方模组本身的翻译挂在这里）

详细工作流见 [RELEASE_PROCESS.md](RELEASE_PROCESS.md)。

## 亵渎堡垒系统 bestiary（v1.0.56）

修正 14 个角色中 21 个名称与正文：补回顽皮疯猴的耳聋状态并纠正盗窃目标数、修正稳固步伐的压制对象及时限、回溯过去的时间轴与升环规则，以及其余已核实的规则信息和术语。喷射与长弓涂覆的名称沿用同实体 BoB 项目已审译文。

保留 PF2e 8.5.0 与 8.5.1 的对应规则译文；自 1.0.62 起按 Infect Shame 等变化字段的实际原文匹配，不再按版本选择整包。已有世界中的角色仍是导入快照，不会被此更新自动覆盖。

## 亵渎堡垒 Adventure（v1.0.54）

加入《亵渎堡垒》Bastion of Blasphemies 的 Adventure 汉化，覆盖角色、物品、日志、场景、导入器及战役管理器，并补齐相关规则、纪念品和动态显示。需另行安装原版 `pf2e-bastion-of-blasphemies`；extra 不包含原版冒险资源。

已验环境：BoB 1.0.0、Foundry 14.368、PF2e 8.5.1、Babele 2.9.1、pf2_cn 2.5.1、核心合集汉化 3.1.2。上述版本为原生验收记录，适配仍检查所需接口和来源数据；完整加载和按需加载均已验收。安装或更新 extra 不会自动覆盖已有世界中的冒险文档。

## 憎恶地窟（v1.0.49）

更新官方冒险、系统 bestiary、Addons、Expanded、Gauntlight Extras 与 Otari Extras 的 8 个合集，补齐 Actor、物品、日志、场景及嵌入条目的中文显示。加入结构映射、效果徽记翻译、旧式内容链接显示适配，以及按需加载的重复翻译保护。

已验环境：Foundry 14.367、PF2e 8.5.0、Babele 2.9.1、核心汉化 3.1.2；官方 AV 4.1.3、Addons 2.1.0、Expanded 3.2.0、Gauntlight Extras 2.0.0、Otari Extras 2.1.1。其它版本不在此次原生验收范围内。

基础合集汉化通过正常安装 extra 获得。Addons 2.1.0 和 Expanded 3.2.0 中部分动画、布景与午夜章节插入使用硬编码英文名称；相关兼容修复及弹窗中文另外提供为 Release 的 `av-source-compat-v1.0.49.zip` 附件。它仅适用于原版文件 SHA-256 匹配的上述版本，安装方法见 [兼容补丁说明](compat/av-1.0.49/README.md)。Foundry 更新 extra 不会自动修改这些第三方模块。

本次发布不会覆盖已有世界。原包缺失的链接目标及未安装依赖仍保留原目标；Monk's Enhanced Journal 界面未纳入本次原生验收。

## 原生世界时钟（v1.0.55）

从 1.0.55 起，同时启用本模组和 `pf2_cn` 时，简体中文界面的原生 PF2e 世界时钟使用财商月、仇欲月、生死月、风海月、星梦月、阳愈月、农狩月、人文月、怒灾月、狂噩月、魔法月、苦暗月。

日期显示示例：`4726 AR，怒灾月30日，月之日`。覆盖会移除旧日期模板中失效的序数后缀参数，并让共用序数词返回数字，修正 `30thundefined` 和法术环阶中的英文后缀。

覆盖在语言初始化时同步应用；更新后重新载入游戏页面即可生效。无需修改 `pf2_cn` 或 PF2e 系统文件，不改变游戏时间、日历计算、星期译名及英文界面。回归测试：`node --test tests/world-clock-i18n.test.mjs`。
