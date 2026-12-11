import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import test from 'node:test';
import {translateDragonCoreField} from '../scripts/dragon-core-field.mjs';

const digest = text => createHash('sha256').update(text).digest('hex');

test('the Dragon Core description follows the installed compendium text', () => {
  const old = '<p>Strength 16</p>';
  const current = '<p>Strength +3</p>';
  const texts = {[digest(old)]: '力量值 16', [digest(current)]: '力量调整值 +3'};
  assert.equal(translateDragonCoreField(old, texts), '力量值 16');
  assert.equal(translateDragonCoreField(current, texts), '力量调整值 +3');
  assert.equal(translateDragonCoreField(current + ' (edited)', texts), undefined);
});

test('a changed prerequisite list keeps the original when there is no exact translation', () => {
  const source = [{value: 'Dragon heritage'}];
  const translated = [{value: '龙传承'}];
  const texts = {[digest(JSON.stringify(source))]: translated};
  assert.deepEqual(translateDragonCoreField(source, texts), translated);
  assert.equal(translateDragonCoreField([...source, {value: 'Swimming'}], texts), undefined);
  assert.deepEqual(source, [{value: 'Dragon heritage'}]);
});
