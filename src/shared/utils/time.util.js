import { TIMEZONE } from '../../config/rules.js';

const dayFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
});

const minuteFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function localParts(ms) {
  const parts = Object.fromEntries(
    dayFormatter.formatToParts(new Date(ms)).map(({ type, value }) => [type, value]),
  );

  return {
    day: `${parts.year}-${parts.month}-${parts.day}`,
    month: `${parts.year}-${parts.month}`,
    hour: parts.hour,
    dayOfMonth: Number(parts.day),
  };
}

function toMinutes(time) {
  const [hour, minute] = time.split(':').map(Number);

  return hour * 60 + minute;
}

export function isWithinSchedule(schedule, nowMs) {
  if (schedule.mode === 'always') return true;

  const parts = Object.fromEntries(
    minuteFormatter.formatToParts(new Date(nowMs)).map(({ type, value }) => [type, value]),
  );
  const now = Number(parts.hour) * 60 + Number(parts.minute);
  const start = toMinutes(schedule.start);
  const end = toMinutes(schedule.end);

  if (start <= end) return now >= start && now < end;

  return now >= start || now < end;
}
