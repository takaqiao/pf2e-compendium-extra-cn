import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const script = readFileSync(new URL('../scripts/trigger-animations-display.mjs', import.meta.url), 'utf8');
const old = 'Tokens, tiles or regions the effect is masked to. Each entry adds a mask.';
const current = 'Tokens, tiles, regions or PIXI Shapes the effect is masked to. Each entry adds a mask.';

function fixture({system='pf2e', lang='cn', active=true, mask=current, motion=true, trove=false, sources=[]} = {}) {
  const hooks = new Map();
  const Hooks = {on:(event, fn)=>hooks.set(event, fn), once:(event, fn)=>hooks.set(event, fn)};
  const set = new Map();
  const choices = [{label:'Until Ended',value:'persist'}, {label:'New choice',value:'future'}];
  const definition = Object.freeze([{key:'persist',field:{options:choices}}]);
  class Motion {static get defineInputs() {return definition;}}
  class Move {get nodeName() {return '移动';} async apply(error) {throw error;}}
  class CrossAppearance {async getInputValue(key) {return this.inputs[key];}}
  class Menu {
    get application() {return {applicationKey:'trigger-animations:anim-trigger',getTriggersSetting:()=>({sources}),
      nodes:new Map(motion ? [['motion', Motion],['motion-move',Move],['cross-appearance',CrossAppearance]] : [])};}
    async _prepareContext() {return {tags:{list:[]},variables:[]};}
  }
  const original = Menu.prototype._prepareContext;
  const game = {system:{id:system}, modules:new Map([['trigger-animations',{active, version:'2.0.0'}],['pf2e-trigger-animations-trove',{active:trove}]]),
    settings:{menus:new Map([['trigger-animations.anim-trigger-menu',{type:Menu}]])}, i18n:{lang,localize:()=>mask,translations:set}};
  if (trove) game.settings.menus.set('pf2e-trigger-animations-trove.force-trigger-refresh-menu', {});
  runInNewContext(script, {game,Hooks,foundry:{utils:{setProperty:(obj,key,value)=>obj.set(key,value)}}});
  hooks.get('setup')();
  return {set,Menu,original,Motion,Move,CrossAppearance,definition,hooks};
}

test('the teleport target keeps customized and world-owned labels', async () => {
  const id = 'm8qkpx3aq9fzPO5O';
  const sources = [];
  const {CrossAppearance} = fixture({trove:true,sources});
  const node = Object.assign(new CrossAppearance(),{id:'bdjOQQpX4yR3Gkdp',triggerName:'Translocate',
    triggerPath:'trigger-animations:anim-trigger:'+id,inputs:{label:'Teleport Location',icon:'Teleport Location'}});
  assert.equal(await node.getInputValue('label'), '传送目的地');
  assert.equal(node.inputs.label, 'Teleport Location');
  assert.equal(await node.getInputValue('icon'), 'Teleport Location');
  node.inputs.label='Other destination';
  assert.equal(await node.getInputValue('label'), 'Other destination');
  node.inputs.label='Teleport Location';
  sources.push({id});
  assert.equal(await node.getInputValue('label'), 'Teleport Location');
});

test('mask tooltip follows the English source and preserves other translations', () => {
  const key = 'trigger-animations.anim-trigger.node.effect.visibility.io.masks.tooltip';
  assert.match(fixture().set.get(key), /或 PIXI 形状/);
  assert.equal(fixture({mask:old,motion:false}).set.get(key),'将效果限制在指定的指示物、图块或区域内。每项各添加一个遮罩。');
  assert.equal(fixture({mask:'上游的新译文'}).set.size, 0);
  assert.equal(fixture({mask:'An updated rule'}).set.size, 0);
});

test('newer manifests retain matching labels and unchanged option values', () => {
  const {Motion,definition} = fixture();
  assert.deepEqual(Motion.defineInputs[0].field.options.map(o=>[o.value,o.label]), [['persist','持续到结束'],['future','New choice']]);
  assert.equal(definition[0].field.options[0].label,'Until Ended');
});

test('other systems, languages, disabled sources and the older menu keep their native methods', () => {
  for (const opts of [{active:false},{system:'crucible'},{lang:'en'},{motion:false,mask:old}]) {
    const {Menu,original,hooks} = fixture(opts);
    assert.equal(Menu.prototype._prepareContext,original);
    assert.equal(hooks.has('renderSettingBlueprintApplication'),false);
  }
});

test('a world graph with the published ID and a renamed module graph retain their source labels', async () => {
  const {Menu} = fixture();
  const menu = new Menu();
  const graphs = [{locked:false,id:'6SW915z6VBxcBUUF',name:'Damaged Shake',label:'Damaged Shake'},
    {locked:true,id:'6SW915z6VBxcBUUF',name:'Custom animation',label:'Custom animation'}];
  const before = structuredClone(graphs);
  menu.blueprint = {triggers:graphs};
  await menu._prepareContext();
  assert.deepEqual(graphs,before);
  delete menu.blueprint;
  assert.deepEqual((await menu._prepareContext()).variables, []);
});

test('Trove attack handlers from both releases keep their IDs and trigger names', async () => {
  const {Menu} = fixture({trove:true});
  const menu = new Menu();
  const ids = ['KlN1gwp9NN7DSxmW', 'ziN4nTWUHjCv9tn0'];
  const triggers = ids.map(id => ({id, locked:true, name:'Handler: Attack Roll'}));
  triggers.push({id:ids[1], locked:false, name:'Handler: Attack Roll'});
  menu.blueprint = {triggers};
  await menu._prepareContext();
  assert.deepEqual(triggers.map(t=>t.label), ['处理攻击检定 Handler: Attack Roll', '处理攻击检定 Handler: Attack Roll', undefined]);
  assert.deepEqual(triggers.map(t=>t.id), [...ids, ids[1]]);
  assert.ok(triggers.every(t=>t.name==='Handler: Attack Roll'));
});

test('template suggestions keep their trigger values and third-party attribution', () => {
  const {hooks} = fixture({trove:true});
  const chips = ['Trigger Animations Trove', 'Other'].map(source => ({dataset:{
    name:'spell:fireball', tooltipHtml:`<code>spell:fireball</code><br><em>Suggested by ${source}</em>`,
  }}));
  const other = structuredClone(chips[1]);
  const html = {querySelector:()=>null, querySelectorAll:selector=>selector.includes('.ta-chip') ? chips : []};
  hooks.get('renderDialogV2')({title:'Trigger Animations – New Template'}, html);
  assert.equal(chips[0].dataset.tooltipHtml,'<code>spell:fireball</code><br><em>推荐来源为 Trigger Animations Trove</em>');
  assert.equal(chips[0].dataset.name,'spell:fireball');
  assert.deepEqual(chips[1],other);
});

test('motion errors retain their native identity and only known messages change', async () => {
  class MotionInputError extends Error {}
  const {Move} = fixture();
  const move = new Move();
  for (const [error, expected] of [
    [new MotionInputError('移动 Return Waypoints is not valid JSON.'),'移动的返回路径点不是有效的 JSON。'],
    [new MotionInputError('移动 has no Destination.'),'移动缺少目的地。'],
    [new MotionInputError('changed upstream'),'changed upstream'],
    [new Error('移动 has no Destination.'),'移动 has no Destination.'],
  ]) {
    await assert.rejects(move.apply(error), caught=>caught===error && caught.message===expected);
  }
});
