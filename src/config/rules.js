export const TIMEZONE = 'America/Bahia';
export const VOLTAGE_V = 127;
export const MAX_CURRENT_A = 30;
export const ON_CURRENT_A = 0.05;
export const ON_HYSTERESIS = 0.8;
export const LIGHT_DARK_RAW = 2000;
export const ONLINE_WINDOW_MS = 60_000;
export const PAIRING_TTL_MS = 10 * 60_000;
export const POLL_SEC = 2;
export const SWEEP_MS = 30_000;
export const PUSH_TOKEN_LIMIT = 10;
export const DEVICE_ID_PATTERN = /^[a-z0-9-]{3,40}$/;
export const CODE_PATTERN = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$/;

export const DEFAULT_SETTINGS = {
  schedule: {
    mode: 'window',
    start: '06:00',
    end: '22:00',
  },
  alerts: {
    absence: true,
    dark: true,
    outsideSchedule: true,
    highUsage: true,
  },
  graceMinutes: 10,
  reminderMinutes: 30,
  highUsageKwhDay: 5,
};
