import {translateDragonCoreField} from './dragon-core-field.mjs';

Hooks.once('babele.init', babele => {
  babele.registerConverters({'dragon-core-field': translateDragonCoreField});
});
