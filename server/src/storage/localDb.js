import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SAMPLE_COURSES } from '../seed/sampleCoursesData.js';
import { hashPassword } from '../utils/authCrypto.js';

let storeCache = null;

function generateObjectId() {
  return crypto.randomBytes(12).toString('hex');
}

function deterministicObjectId(seedKey) {
  return crypto.createHash('sha256').update(seedKey).digest('hex').slice(0, 24);
}

function getDbFilePath() {
  const baseDir = process.env.DATA_DIR || path.join(os.tmpdir(), 'edemy-data');
  return path.join(baseDir, 'edemy-data.json');
}

function deepClone(obj) {
  return obj === undefined ? undefined : JSON.parse(JSON.stringify(obj));
}

function createInitialStore() {
  const nowIso = new Date().toISOString();

  const courses = SAMPLE_COURSES.map((c) => ({
    ratingAverage: 0,
    ratingCount: 0,
    reviews: [],
    roadmapSteps: [],
    youtubeResources: [],
    websiteResources: [],
    chapters: [],
    aiGuideCache: null,
    isPublished: true,
    language: 'English',
    price: 0,
    discount: 0,
    ...deepClone(c),
    _id: deterministicObjectId(`course:${c.slug || c.title}`),
    createdAt: nowIso,
    updatedAt: nowIso,
  }));

  const adminUser = {
    _id: deterministicObjectId('user:admin@edemy.com'),
    clerkId: undefined,
    name: 'Edemy Admin',
    certificateName: '',
    email: 'admin@edemy.com',
    notificationEmail: '',
    phone: '',
    notificationsEnabled: true,
    passwordHash: hashPassword('Admin@123'),
    authProvider: 'local',
    imageUrl: '',
    role: 'admin',
    roadmapProgress: {},
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const studentUser = {
    _id: deterministicObjectId('user:student@edemy.com'),
    clerkId: undefined,
    name: 'Demo Student',
    certificateName: 'Demo Student',
    email: 'student@edemy.com',
    notificationEmail: '',
    phone: '',
    notificationsEnabled: true,
    passwordHash: hashPassword('Student@123'),
    authProvider: 'local',
    imageUrl: '',
    role: 'student',
    roadmapProgress: {},
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const enrollments = [];
  if (courses.length >= 8) {
    enrollments.push(
      {
        _id: deterministicObjectId(`enrollment:student:${courses[0].slug}`),
        userId: studentUser._id,
        user: studentUser._id,
        course: courses[0]._id,
        amountPaid: 0,
        status: 'active',
        completedLectures: ['lec-101'],
        certificateId: '',
        completedAt: null,
        lastWatchedLectureId: 'lec-101',
        lectureNotes: {},
        enrolledAt: nowIso,
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      {
        _id: deterministicObjectId(`enrollment:student:${courses[7].slug}`),
        userId: studentUser._id,
        user: studentUser._id,
        course: courses[7]._id,
        amountPaid: 0,
        status: 'completed',
        completedLectures: ['lec-101'],
        certificateId: 'EDEMY-DEMO01',
        completedAt: nowIso,
        lastWatchedLectureId: 'lec-101',
        lectureNotes: {},
        enrolledAt: nowIso,
        createdAt: nowIso,
        updatedAt: nowIso,
      }
    );
  }

  return {
    users: [adminUser, studentUser],
    courses,
    enrollments,
  };
}

function persistStore(store) {
  const filePath = getDbFilePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

export function initLocalDb() {
  if (storeCache) return storeCache;

  const filePath = getDbFilePath();
  if (fs.existsSync(filePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (
        parsed &&
        Array.isArray(parsed.courses) &&
        parsed.courses.length > 0 &&
        Array.isArray(parsed.users) &&
        Array.isArray(parsed.enrollments)
      ) {
        storeCache = parsed;
        return storeCache;
      }
    } catch {
      // Re-seed below if corrupted
    }
  }

  storeCache = createInitialStore();
  persistStore(storeCache);
  return storeCache;
}

export function resetLocalDbCache() {
  storeCache = null;
}

function matchCondition(val, cond) {
  if (cond instanceof RegExp) {
    return cond.test(String(val ?? ''));
  }
  if (cond && typeof cond === 'object' && !Array.isArray(cond)) {
    if ('$in' in cond) {
      const set = new Set((cond.$in || []).map((x) => String(x)));
      return set.has(String(val));
    }
    if ('$nin' in cond) {
      const set = new Set((cond.$nin || []).map((x) => String(x)));
      return !set.has(String(val));
    }
  }
  if (val === undefined && cond === undefined) return true;
  if (val === null || cond === null) return val === cond;
  return String(val) === String(cond);
}

function matchesFilter(doc, filter = {}) {
  if (!filter || Object.keys(filter).length === 0) return true;
  for (const [key, expected] of Object.entries(filter)) {
    if (key === '$or' && Array.isArray(expected)) {
      if (!expected.some((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (!matchCondition(doc[key], expected)) return false;
  }
  return true;
}

function applySelect(doc, selectStr, hiddenFields = []) {
  const clone = deepClone(doc);
  if (!selectStr) {
    for (const field of hiddenFields) {
      delete clone[field];
    }
    return clone;
  }

  const tokens = String(selectStr).trim().split(/\s+/).filter(Boolean);
  const plusTokens = tokens.filter((t) => t.startsWith('+'));
  const regularTokens = tokens.filter((t) => !t.startsWith('+'));

  const result = {};
  if (regularTokens.length === 0) {
    Object.assign(result, clone);
    for (const field of hiddenFields) {
      if (!plusTokens.includes(`+${field}`)) {
        delete result[field];
      }
    }
    return result;
  }

  const isExclusion = regularTokens.every((t) => t.startsWith('-'));
  if (isExclusion) {
    Object.assign(result, clone);
    for (const t of regularTokens) {
      delete result[t.slice(1)];
    }
    return result;
  }

  result._id = clone._id;
  for (const t of regularTokens) {
    const k = t.replace(/^-/, '');
    if (k in clone) result[k] = clone[k];
  }
  return result;
}

function applyPopulate(doc, populateList, store) {
  if (!populateList || populateList.length === 0) return doc;
  const out = { ...doc };
  for (const { path: field, select } of populateList) {
    const refId = doc[field];
    if (!refId) {
      out[field] = null;
      continue;
    }
    const refStr = String(refId?._id || refId);
    let target = null;
    if (field === 'course') {
      target = store.courses.find((c) => String(c._id) === refStr) || null;
    } else if (field === 'user') {
      target = store.users.find((u) => String(u._id) === refStr) || null;
    }
    out[field] = target ? applySelect(target, select, ['passwordHash']) : null;
  }
  return out;
}

function attachSave(doc, collectionName, defaultsFn) {
  Object.defineProperty(doc, 'save', {
    enumerable: false,
    configurable: true,
    value: async function save() {
      const store = initLocalDb();
      const idx = store[collectionName].findIndex(
        (d) => String(d._id) === String(doc._id)
      );
      const plain = deepClone(doc);
      plain.updatedAt = new Date().toISOString();
      if (defaultsFn) defaultsFn(plain);
      if (idx >= 0) {
        store[collectionName][idx] = {
          ...store[collectionName][idx],
          ...plain,
        };
      } else {
        store[collectionName].push(plain);
      }
      persistStore(store);
      return attachSave(doc, collectionName, defaultsFn);
    },
  });
  return doc;
}

export function createLocalModel(collectionName, opts = {}) {
  const { hiddenFields = [], normalizeDoc } = opts;

  function buildQuery(execFn) {
    const state = {
      selectStr: null,
      sortSpec: null,
      populates: [],
      isLean: false,
    };

    const query = {
      select(str) {
        state.selectStr = str;
        return query;
      },
      sort(spec) {
        state.sortSpec = spec;
        return query;
      },
      populate(p, selectStr) {
        state.populates.push({ path: p, select: selectStr });
        return query;
      },
      lean() {
        state.isLean = true;
        return query;
      },
      then(resolve, reject) {
        return Promise.resolve().then(() => execFn(state)).then(resolve, reject);
      },
      catch(reject) {
        return Promise.resolve().then(() => execFn(state)).catch(reject);
      },
    };
    return query;
  }

  function formatDoc(raw, state, store) {
    if (!raw) return null;
    let obj = applySelect(raw, state.selectStr, hiddenFields);
    if (state.populates.length > 0) {
      obj = applyPopulate(obj, state.populates, store);
    }
    if (!state.isLean) {
      attachSave(obj, collectionName, normalizeDoc);
    }
    return obj;
  }

  return {
    async syncIndexes() {
      initLocalDb();
    },

    find(filter = {}) {
      return buildQuery((state) => {
        const store = initLocalDb();
        let rows = store[collectionName].filter((d) => matchesFilter(d, filter));
        if (state.sortSpec) {
          const [[field, dir]] = Object.entries(state.sortSpec);
          rows = [...rows].sort((a, b) => {
            const av = a[field] || '';
            const bv = b[field] || '';
            if (av === bv) return 0;
            return dir < 0 ? (av < bv ? 1 : -1) : av > bv ? 1 : -1;
          });
        }
        return rows.map((r) => formatDoc(r, state, store));
      });
    },

    findOne(filter = {}) {
      return buildQuery((state) => {
        const store = initLocalDb();
        const found = store[collectionName].find((d) => matchesFilter(d, filter));
        return formatDoc(found, state, store);
      });
    },

    findById(id) {
      return buildQuery((state) => {
        if (!id) return null;
        const store = initLocalDb();
        const found = store[collectionName].find(
          (d) => String(d._id) === String(id)
        );
        return formatDoc(found, state, store);
      });
    },

    async create(input) {
      const store = initLocalDb();
      const items = Array.isArray(input) ? input : [input];
      const created = [];
      for (const item of items) {
        const nowIso = new Date().toISOString();
        const doc = {
          _id: generateObjectId(),
          createdAt: nowIso,
          updatedAt: nowIso,
          ...deepClone(item),
        };
        if (normalizeDoc) normalizeDoc(doc);
        store[collectionName].push(doc);
        const clone = applySelect(doc, null, hiddenFields);
        attachSave(clone, collectionName, normalizeDoc);
        created.push(clone);
      }
      persistStore(store);
      return Array.isArray(input) ? created : created[0];
    },

    findByIdAndUpdate(id, update, options = {}) {
      return buildQuery((state) => {
        const store = initLocalDb();
        const idx = store[collectionName].findIndex(
          (d) => String(d._id) === String(id)
        );
        if (idx < 0) return null;
        const setFields = update?.$set ? update.$set : update;
        const updated = {
          ...store[collectionName][idx],
          ...deepClone(setFields),
          _id: store[collectionName][idx]._id,
          updatedAt: new Date().toISOString(),
        };
        if (normalizeDoc) normalizeDoc(updated);
        store[collectionName][idx] = updated;
        persistStore(store);
        return formatDoc(
          options.new === false ? store[collectionName][idx] : updated,
          state,
          store
        );
      });
    },

    findOneAndUpdate(filter, update, options = {}) {
      return buildQuery((state) => {
        const store = initLocalDb();
        const idx = store[collectionName].findIndex((d) =>
          matchesFilter(d, filter)
        );
        const setFields = update?.$set ? update.$set : update;
        if (idx < 0) {
          if (!options.upsert) return null;
          const nowIso = new Date().toISOString();
          const created = {
            _id: generateObjectId(),
            createdAt: nowIso,
            updatedAt: nowIso,
            ...deepClone(filter),
            ...deepClone(setFields),
          };
          if (normalizeDoc) normalizeDoc(created);
          store[collectionName].push(created);
          persistStore(store);
          return formatDoc(created, state, store);
        }
        const updated = {
          ...store[collectionName][idx],
          ...deepClone(setFields),
          updatedAt: new Date().toISOString(),
        };
        if (normalizeDoc) normalizeDoc(updated);
        store[collectionName][idx] = updated;
        persistStore(store);
        return formatDoc(updated, state, store);
      });
    },

    findByIdAndDelete(id) {
      return buildQuery((state) => {
        const store = initLocalDb();
        const idx = store[collectionName].findIndex(
          (d) => String(d._id) === String(id)
        );
        if (idx < 0) return null;
        const [removed] = store[collectionName].splice(idx, 1);
        persistStore(store);
        return formatDoc(removed, state, store);
      });
    },

    async deleteMany(filter = {}) {
      const store = initLocalDb();
      const before = store[collectionName].length;
      store[collectionName] = store[collectionName].filter(
        (d) => !matchesFilter(d, filter)
      );
      persistStore(store);
      return { deletedCount: before - store[collectionName].length };
    },

    async updateMany(filter = {}, update = {}) {
      const store = initLocalDb();
      const setFields = update?.$set ? update.$set : update;
      let modifiedCount = 0;
      store[collectionName] = store[collectionName].map((d) => {
        if (!matchesFilter(d, filter)) return d;
        modifiedCount++;
        return { ...d, ...deepClone(setFields), updatedAt: new Date().toISOString() };
      });
      persistStore(store);
      return { modifiedCount };
    },

    async countDocuments(filter = {}) {
      const store = initLocalDb();
      return store[collectionName].filter((d) => matchesFilter(d, filter)).length;
    },

    async aggregate(pipeline = []) {
      const store = initLocalDb();
      let rows = deepClone(store[collectionName]);

      for (const stage of pipeline) {
        if (stage.$match) {
          rows = rows.filter((r) => matchesFilter(r, stage.$match));
        } else if (stage.$group) {
          const idExpr = stage.$group._id;
          const groupKeyName =
            typeof idExpr === 'string' && idExpr.startsWith('$')
              ? idExpr.slice(1)
              : null;
          const groups = new Map();
          for (const row of rows) {
            const keyVal = groupKeyName ? row[groupKeyName] : idExpr;
            const mapKey = String(keyVal);
            if (!groups.has(mapKey)) {
              const entry = { _id: keyVal };
              for (const [k, op] of Object.entries(stage.$group)) {
                if (k !== '_id') entry[k] = 0;
              }
              groups.set(mapKey, entry);
            }
            const g = groups.get(mapKey);
            for (const [k, op] of Object.entries(stage.$group)) {
              if (k === '_id') continue;
              if (op?.$sum === 1) {
                g[k] += 1;
              } else if (op?.$sum?.$cond) {
                const [condExpr, tVal, fVal] = op.$sum.$cond;
                if (condExpr?.$eq) {
                  const [lhs, rhs] = condExpr.$eq;
                  const lVal =
                    typeof lhs === 'string' && lhs.startsWith('$')
                      ? row[lhs.slice(1)]
                      : lhs;
                  g[k] += lVal === rhs ? tVal : fVal;
                }
              }
            }
          }
          rows = Array.from(groups.values());
        } else if (stage.$sort) {
          const [[field, dir]] = Object.entries(stage.$sort);
          rows.sort((a, b) =>
            dir < 0 ? (b[field] || 0) - (a[field] || 0) : (a[field] || 0) - (b[field] || 0)
          );
        } else if (stage.$limit) {
          rows = rows.slice(0, stage.$limit);
        }
      }
      return rows;
    },
  };
}
