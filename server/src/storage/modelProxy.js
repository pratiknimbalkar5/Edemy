import { createLocalModel } from './localDb.js';

export function isLocalDbMode() {
  return !String(process.env.MONGODB_URI || '').trim();
}

export function createDualModel(mongooseModel, collectionName, opts = {}) {
  const localModel = createLocalModel(collectionName, opts);
  return new Proxy(
    {},
    {
      get(_target, prop) {
        const activeTarget = isLocalDbMode() ? localModel : mongooseModel;
        const val = activeTarget[prop];
        return typeof val === 'function' ? val.bind(activeTarget) : val;
      },
    }
  );
}
