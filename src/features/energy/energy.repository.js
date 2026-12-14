import { ServerValue } from 'firebase-admin/database';
import { db } from '../../libs/firebase.js';
import { localParts } from '../../shared/utils/time.util.js';

async function addWh(deviceId, now, wh) {
  const { day, hour, month } = localParts(now);

  await db.ref().update({
    [`energy/${deviceId}/hourly/${day}/${hour}`]: ServerValue.increment(wh),
    [`energy/${deviceId}/monthly/${month}`]: ServerValue.increment(wh),
  });
}

async function getMonthWh(deviceId, month) {
  const snapshot = await db.ref(`energy/${deviceId}/monthly/${month}`).get();

  return snapshot.val() ?? 0;
}

async function getHourlyWh(deviceId, day) {
  const snapshot = await db.ref(`energy/${deviceId}/hourly/${day}`).get();

  return snapshot.val() ?? {};
}

export const energyRepository = { addWh, getMonthWh, getHourlyWh };
