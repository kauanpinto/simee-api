import { db } from '../../libs/firebase.js';

async function get(id) {
  const snapshot = await db.ref(`devices/${id}`).get();

  return snapshot.exists() ? snapshot.val() : null;
}

async function listAll() {
  const snapshot = await db.ref('devices').get();

  return snapshot.val() ?? {};
}

async function create(id, record) {
  await db.ref(`devices/${id}`).set(record);
}

async function getOwnerUid(id) {
  const snapshot = await db.ref(`devices/${id}/ownerUid`).get();

  return snapshot.val() ?? null;
}

async function getSecretHash(id) {
  const snapshot = await db.ref(`devices/${id}/secretHash`).get();

  return snapshot.val() ?? null;
}

async function claimOwner(id, uid) {
  const result = await db.ref(`devices/${id}/ownerUid`).transaction((current) => current ?? uid);

  return result.committed && result.snapshot.val() === uid;
}

async function update(id, fields) {
  await db.ref(`devices/${id}`).update(fields);
}

async function applyUpdates(updates) {
  await db.ref().update(updates);
}

async function listOwnedIds(uid) {
  const snapshot = await db.ref(`users/${uid}/devices`).get();

  return Object.keys(snapshot.val() ?? {});
}

export const deviceRepository = {
  get,
  listAll,
  create,
  getOwnerUid,
  getSecretHash,
  claimOwner,
  update,
  applyUpdates,
  listOwnedIds,
};
