import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read = async file => JSON.parse(await readFile(new URL('../' + file, import.meta.url), 'utf8'));
const placeholders = text => text.match(/\{\w+\}/g)?.sort() ?? [];

test('coagulant immunity keeps the actor and both systems use the same ten-minute effect', async () => {
  const mid = 'pf2e-alchemist-remaster-ducttape';
  const {ardt} = await read('lang/external/' + mid + '.json');
  assert.deepEqual(placeholders(ardt.notifCoagulantImmune), ['{actorname}']);
  for (const suffix of ['', '-sf2e']) {
    const pack = await read('compendium/' + mid + '.alchemist-duct-tape-items' + suffix + '.json');
    const effect = pack.entries.htVOAKfVmVYafFrQ;
    assert.match(effect.name, /凝血免疫 Effect: Coagulant Immunity$/);
    assert.match(effect.description, /<em data-start="863" data-end="874">凝血<\/em>.*10分钟/);
  }
});

test('Tokenizer keeps reset errors, changed counts and the GM-only world scope', async () => {
  const data = await read('lang/external/tokenizer-2.json');
  const get = key => data['TOKENIZER-2.TROUBLESHOOTING.' + key];
  for (const key of ['ChangedCount', 'CategoryCount', 'ResetDone']) {
    assert.deepEqual(placeholders(get(key)), ['{count}']);
  }
  assert.deepEqual(placeholders(get('ResetFailed')), ['{count}', '{keys}']);
  assert.deepEqual(placeholders(get('ReadFailed')), ['{error}']);
  assert.match(get('ResetHintGM'), /备份/);
  assert.match(get('ResetHintPlayer'), /只有主持人/);
  assert.ok(data['TOKENIZER-2.ORNAMENT_BROWSER.PreviewHint'].includes('双击'));
});
