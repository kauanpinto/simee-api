import { db } from '../../libs/firebase.js';

async function list(uid) {
  const snapshot = await db.ref(`users/${uid}/pushTokens`).get();

  return Object.entries(snapshot.val() ?? {}).map(([hash, record]) => ({
    hash,
    token: record.token,
  }));
}

async function count(uid) {
  const snapshot = await db.ref(`users/${uid}/pushTokens`).get();

  return Object.keys(snapshot.val() ?? {}).length;
}

async function save(uid, hash, record) {
  await db.ref(`users/${uid}/pushTokens/${hash}`).set(record);
}

async function remove(uid, hash) {
  await db.ref(`users/${uid}/pushTokens/${hash}`).remove();
}

export const pushRepository = { list, count, save, remove };
