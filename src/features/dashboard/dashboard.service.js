import { env } from '../../config/env.js';
import { pickSettings } from '../../shared/utils/settings.util.js';
import { isOnline, powerW, relayView } from '../../shared/utils/status.util.js';
import { localParts } from '../../shared/utils/time.util.js';
import { evaluateAlerts } from '../alerts/alerts.rules.js';
import { deviceRepository } from '../device/device.repository.js';
import { computeBilling, shareOf } from '../energy/energy.billing.js';
import { energyRepository } from '../energy/energy.repository.js';
import { profileRepository } from '../profile/profile.repository.js';

function round(value, digits) {
  const factor = 10 ** digits;

  return Math.round(value * factor) / factor;
}

function daysInMonth(month) {
  const [year, monthNumber] = month.split('-').map(Number);

  return new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
}

async function readDevice(id, parts) {
  const device = await deviceRepository.get(id);

  if (!device) return null;

  const [monthWh, hourlyWh] = await Promise.all([
    energyRepository.getMonthWh(id, parts.month),
    energyRepository.getHourlyWh(id, parts.day),
  ]);

  const hours = Array.from(
    { length: 24 },
    (_, hour) => hourlyWh[String(hour).padStart(2, '0')] ?? 0,
  );

  const todayWh = hours.reduce((sum, wh) => sum + wh, 0);

  return {
    id,
    device,
    hours,
    todayWh,
    monthKwh: monthWh / 1000,
  };
}

function buildView({ id, device, hours, todayWh, monthKwh }, cost, now) {
  const settings = pickSettings(device.settings);

  const sensors = device.sensors ?? {
    currentA: 0,
    currentValid: false,
    lightRaw: 0,
    presence: false,
  };

  const online = isOnline(device.lastSeenAt, now);

  const currentValid = online && sensors.currentValid !== false;

  const equipment = !online ? 'unknown' : currentValid ? (device.equipment ?? 'off') : 'unknown';

  return {
    id,
    name: device.name ?? id,
    online,
    lastSeenAt: device.lastSeenAt ?? null,

    equipment,

    currentValid,

    powerW: currentValid ? powerW(sensors.currentA) : 0,

    presence: online ? sensors.presence : null,

    lightRaw: online ? sensors.lightRaw : null,

    relay: relayView(device.relay),

    energy: {
      todayWh: round(todayWh, 1),
      hourlyWh: hours,
      monthKwh: round(monthKwh, 3),
    },

    cost,

    alerts: evaluateAlerts({
      settings,
      sensors,
      equipment,
      online,
      todayKwh: todayWh / 1000,
      now,
    }),
  };
}

async function getDashboard(uid, now) {
  const parts = localParts(now);

  const tariff = env.TARIFF_FALLBACK_BRL_KWH;

  const profile = await profileRepository.get(uid);

  const freeKwh = profile.benefit ? env.BENEFIT_FREE_KWH_MONTH : 0;

  const ids = await deviceRepository.listOwnedIds(uid);

  const records = (await Promise.all(ids.map((id) => readDevice(id, parts)))).filter(Boolean);

  const totalMonthKwh = records.reduce((sum, record) => sum + record.monthKwh, 0);

  const totalProjectedKwh =
    parts.dayOfMonth > 1 ? (totalMonthKwh / parts.dayOfMonth) * daysInMonth(parts.month) : null;

  const bill = computeBilling({
    monthKwh: totalMonthKwh,
    projectedKwh: totalProjectedKwh,
    tariff,
    freeKwh,
  });

  const devices = records.map((record) => {
    const monthBRL = shareOf(bill.monthBRL, record.monthKwh, totalMonthKwh);

    const projectedBRL =
      bill.projectedBRL === null
        ? null
        : shareOf(bill.projectedBRL, record.monthKwh, totalMonthKwh);

    return buildView(
      record,
      {
        monthBRL: round(monthBRL, 2),
        projectedBRL: projectedBRL === null ? null : round(projectedBRL, 2),
      },
      now,
    );
  });

  return {
    tariffBRL: tariff,
    generatedAt: now,

    benefit: {
      active: profile.benefit,
      freeKwhMonth: freeKwh,
      appliedKwh: round(bill.freeKwhApplied, 3),
    },

    total: {
      monthKwh: round(totalMonthKwh, 3),
      billableKwh: round(bill.billableKwh, 3),
      monthBRL: round(bill.monthBRL, 2),
      projectedBRL: bill.projectedBRL === null ? null : round(bill.projectedBRL, 2),
    },

    devices,
  };
}

export const dashboardService = {
  getDashboard,
};
