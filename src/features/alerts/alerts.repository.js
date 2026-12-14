import { db } from '../../libs/firebase.js';

async function list(deviceId) {
  const snapshot = await db.ref(`alerts/${deviceId}`).get();

  return snapshot.val() ?? {};
}

async function open(deviceId, rule, now) {
  const result = await db
    .ref(`alerts/${deviceId}/${rule}`)
    .transaction((current) => current ?? { since: now, notifiedAt: null });

  return result.snapshot.val();
}

async function markNotified(deviceId, rule, now) {
  const result = await db
    .ref(`alerts/${deviceId}/${rule}`)
    .transaction((current) =>
      current && !current.notifiedAt ? { ...current, notifiedAt: now } : undefined,
    );

  return result.committed;
}

async function clearNotified(deviceId, rule) {
  await db.ref(`alerts/${deviceId}/${rule}`).update({ notifiedAt: null });
}

async function remove(deviceId, rule) {
  await db.ref(`alerts/${deviceId}/${rule}`).remove();
}

export const alertsRepository = {
  list,
  open,
  markNotified,
  clearNotified,
  remove,
};
