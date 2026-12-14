import { LIGHT_DARK_RAW } from '../../config/rules.js';
import { isWithinSchedule } from '../../shared/utils/time.util.js';

export const ALERT_MESSAGES = {
  offline: 'Aparelho sem comunicação.',
  absence: 'Equipamento ligado sem presença detectada.',
  dark: 'Equipamento ligado no escuro.',
  outsideSchedule: 'Equipamento ligado fora do horário.',
  highUsage: 'Consumo alto hoje.',
};

export function evaluateAlerts({ settings, sensors, equipment, online, todayKwh, now }) {
  const alerts = [];

  if (!online) {
    alerts.push('offline');
  }

  if (settings.alerts.highUsage && todayKwh > settings.highUsageKwhDay) {
    alerts.push('highUsage');
  }

  if (!online || equipment !== 'on' || settings.schedule.mode !== 'window') {
    return alerts;
  }

  if (!isWithinSchedule(settings.schedule, now)) {
    if (settings.alerts.outsideSchedule) {
      alerts.push('outsideSchedule');
    }

    return alerts;
  }

  if (settings.alerts.absence && !sensors.presence) {
    alerts.push('absence');
  }

  if (settings.alerts.dark && sensors.lightRaw <= LIGHT_DARK_RAW) {
    alerts.push('dark');
  }

  return alerts;
}
