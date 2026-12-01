import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const readJson = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const PACKS = ['AC-Advanced-Maneuvers', 'AC-Ancestries-and-Class', 'AC-Support'];
const files = PACKS.map(pack => [`pf2e-animal-companions.${pack}`, readJson(`compendium/pf2e-animal-companions.${pack}.json`)]);

// pf2e_compendium_chn translates these packs too. Babele keeps the last file's label, mapping and
// folders, so ours carry entries only and leave those to chn.
test('the Animal Companions files hold only entries, keyed by document id', () => {
  for (const [collection, translation] of files) {
    assert.deepEqual(Object.keys(translation), ['entries'], collection);
    for (const [id, entry] of Object.entries(translation.entries)) {
      assert.match(id, /^[A-Za-z0-9]{16}$/, collection);
      assert.match(entry.name, /^[^A-Za-z]+ [A-Z][\w ]+$/, id);
    }
  }
});

// Use an installed Babele release; third-party runtime sources are not vendored into this repository.
test('Babele adds our entries to chn\'s pack whichever file it loads first', {
  skip: !process.env.BABELE_MODULE_ROOT && 'set BABELE_MODULE_ROOT to a Babele 2.9.1 installation',
}, async () => {
  const babeleRoot = pathToFileURL(`${resolve(process.env.BABELE_MODULE_ROOT)}/`);
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  function mergeObject(target, source, {inplace = true} = {}) {
    const merged = inplace ? target : structuredClone(target);
    for (const [key, value] of Object.entries(source)) {
      if (isObject(value)) merged[key] = mergeObject(isObject(merged[key]) ? merged[key] : {}, value);
      else merged[key] = structuredClone(value);
    }
    return merged;
  }
  globalThis.foundry = {utils: {
    deepClone: structuredClone, mergeObject, Collection: Map,
    parseUuid: uuid => uuid ? {id: uuid.split('.').at(-1)} : null,
    getProperty: (data, path) => path.split('.').reduce((value, key) => value?.[key], data),
  }};
  globalThis.Hooks = {callAll() {}};
  const [{CompendiumTranslation}, {MappedCompendium}, {DocumentMappings}, {ConverterRegistry}, {IdentityExtractorRegistry}] = await Promise.all([
    import(new URL('script/translation/compendium-translation.js', babeleRoot)),
    import(new URL('script/compendium/mapped-compendium.js', babeleRoot)),
    import(new URL('script/mapping/document-mappings.js', babeleRoot)),
    import(new URL('script/converter/converter-registry.js', babeleRoot)),
    import(new URL('script/identity/identity-extractor-registry.js', babeleRoot)),
  ]);
  const documentMappings = new DocumentMappings({Item: {name: 'name', description: 'system.description.value'}}, {
    identityExtractors: new IdentityExtractorRegistry(IdentityExtractorRegistry.defaultExtractors()),
    converterRegistry: new ConverterRegistry({}),
  });
  const item = (_id, name) => ({_id, name, type: 'action', system: {description: {value: 'English', gm: ''}}});

  try {
    for (const [collection, ours] of files) {
      const chn = {
        label: '动物伙伴 Animal Companions',
        mapping: {description: 'system.description.value', gmnote: 'system.description.gm'},
        folders: {Pathfinder: '开拓者'},
        entries: {Ape: {name: '猿 Ape', description: '<p>猿</p>'}},
      };
      for (const order of [[chn, ours], [ours, chn]]) {
        const merged = order.reduce((translation, payload) => translation.merge(payload), new CompendiumTranslation(collection));
        assert.equal(merged.label, chn.label);
        assert.deepEqual(merged.mapping, chn.mapping);
        assert.deepEqual(merged.folders, chn.folders);
        assert.deepEqual(merged.entries, {...chn.entries, ...ours.entries});

        const {label, mapping, entries} = merged;
        const pack = new MappedCompendium({id: collection, type: 'Item'}, {label, mapping, entries}, {documentMappings});
        assert.equal(pack.translate(item('0000000000000000', 'Ape')).name, '猿 Ape');
        for (const [id, entry] of Object.entries(ours.entries)) {
          const translated = pack.translate(item(id, entry.name.split(' ').slice(1).join(' ')));
          assert.equal(translated.name, entry.name);
          assert.equal(translated.system.description.value, entry.description);
        }
      }
    }
  } finally {
    delete globalThis.foundry;
    delete globalThis.Hooks;
  }
});
