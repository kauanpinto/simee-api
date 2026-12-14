import { db } from '../../libs/firebase.js';

async function get(uid) {
  const snapshot = await db.ref(`users/${uid}/profile`).get();
  const profile = snapshot.val() ?? {};

  return { benefit: profile.benefit === true };
}

async function update(uid, fields) {
  await db.ref(`users/${uid}/profile`).update(fields);
}

export const profileRepository = { get, update };
