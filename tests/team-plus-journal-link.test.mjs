import assert from 'node:assert/strict';
import test from 'node:test';
import {showLegacyHoldingGlyph} from '../scripts/team-plus-journal-link.mjs';

const old = 'witches-remaster';
const modern = 'pf2e-team-plus-witches';
const id = 'YFusnK3S1rkhfy55';
const target = `Compendium.${modern}.pf2e-items.${id}`;

function fixture(pack = 'journals') {
  const replaced = [], reads = [];
  const page = {uuid:`Compendium.pf2e-team-plus-magic.${pack}.JournalEntry.2ywfGZz3We3np1MB.JournalEntryPage.pdY48Mzk1dqMCQW2`,
    text:{content:`<p>@UUID[${target}]{拘禁字符}</p>`}};
  const link = {textContent:'拘禁字符',replaceWith:anchor=>replaced.push(anchor)};
  const selector = `.journal-page-content a.content-link.broken[data-uuid="${target}"]:not([data-link])`;
  const element = {querySelector:s=>s===selector?link:null};
  const spell = {type:'spell',testUserPermission:()=>true,toAnchor:({name})=>({id,name})};
  const collection = {testUserPermission:()=>true,getDocument:async key=>{reads.push(key);return key===id?spell:null;}};
  const game = {user:{},modules:new Map([[old,{active:true}]]),packs:new Map([[`${old}.witches-remaster-focus-spells`,collection]])};
  return {page,link,element,game,replaced,reads,spell,collection,show:()=>showLegacyHoldingGlyph(page,element,game)};
}

test('both Magic+ journal pages retain the source UUID and use a native spell link for the old pack',async()=>{
  for(const pack of ['journals','sf2e-journals']){
    const f=fixture(pack), before=structuredClone(f.page);
    await f.show();
    assert.deepEqual(f.reads,[id]);
    assert.deepEqual(f.replaced,[{id,name:'拘禁字符'}]);
    assert.deepEqual(f.page,before);
  }
});

test('other pages, labels, installations and permissions keep Foundry’s link',async()=>{
  for(const change of [
    f=>{f.page.uuid=f.page.uuid.replace('pdY48Mzk1dqMCQW2','other');},
    f=>{f.page.text.content=f.page.text.content.replace(target,'Compendium.other.spells.'+id);},
    f=>{f.link.textContent='别的法术';},
    f=>{f.game.modules.set(modern,{active:true});},
    f=>{f.game.modules.get(old).active=false;},
    f=>{f.collection.testUserPermission=()=>false;},
    f=>{f.collection.getDocument=async()=>null;},
    f=>{f.spell.testUserPermission=()=>false;},
  ]){
    const f=fixture();change(f);
    await f.show();
    assert.deepEqual(f.replaced,[]);
  }
});
