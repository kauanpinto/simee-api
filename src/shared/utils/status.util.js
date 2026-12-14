import { ON_CURRENT_A, ON_HYSTERESIS, ONLINE_WINDOW_MS, VOLTAGE_V } from '../../config/rules.js';

export function isOnline(lastSeenAt, now) {
  return typeof lastSeenAt === 'number' && now - lastSeenAt < ONLINE_WINDOW_MS;
}

export function nextEquipment(previous, currentA, currentValid = true) {
  if (!currentValid) return 'unknown';

  const threshold = previous === 'on' ? ON_CURRENT_A * ON_HYSTERESIS : ON_CURRENT_A;

  return currentA >= threshold ? 'on' : 'off';
}

export function powerW(currentA) {
  return Math.round(currentA * VOLTAGE_V * 10) / 10;
}

export function relayView(relay) {
  const desired = Boolean(relay?.desired);
  const confirmed = Boolean(relay?.confirmed);

  return {
    desired,
    confirmed,
    pending: desired !== confirmed,
  };
}
