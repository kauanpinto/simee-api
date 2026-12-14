import { db } from '../../libs/firebase.js';

async function save(codeHash, record) {
  await db.ref(`pairings/${codeHash}`).set(record);
}

async function get(codeHash) {
  const snapshot = await db.ref(`pairings/${codeHash}`).get();

  return snapshot.exists() ? snapshot.val() : null;
}

async function remove(codeHash) {
  await db.ref(`pairings/${codeHash}`).remove();
}

export const pairingRepository = { save, get, remove };
