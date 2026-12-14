import { DEFAULT_SETTINGS } from '../../config/rules.js';

export function pickSettings(stored) {
  const merged = { ...DEFAULT_SETTINGS, ...stored };

  return {
    schedule: merged.schedule,
    alerts: merged.alerts,
    graceMinutes: merged.graceMinutes,
    reminderMinutes: merged.reminderMinutes,
    highUsageKwhDay: merged.highUsageKwhDay,
  };
}
