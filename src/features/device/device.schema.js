import { z } from 'zod';
import { CODE_PATTERN } from '../../config/rules.js';

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

const name = z.string().trim().min(1).max(40);

const schedule = z
  .strictObject({
    mode: z.enum(['always', 'window']),
    start: time.optional(),
    end: time.optional(),
  })
  .refine(
    (value) => value.mode !== 'window' || (value.start && value.end && value.start !== value.end),
    {
      message: 'window precisa de start e end diferentes',
    },
  );

const alerts = z.strictObject({
  absence: z.boolean(),
  dark: z.boolean(),
  outsideSchedule: z.boolean(),
  highUsage: z.boolean(),
});

const settings = z.strictObject({
  schedule,
  alerts,
  graceMinutes: z.number().int().min(1).max(120),
  reminderMinutes: z.number().int().min(5).max(240),
  highUsageKwhDay: z.number().positive(),
});

const patch = z
  .strictObject({
    name: name.optional(),
    schedule: schedule.optional(),
    alerts: alerts.optional(),
    graceMinutes: settings.shape.graceMinutes.optional(),
    reminderMinutes: settings.shape.reminderMinutes.optional(),
    highUsageKwhDay: settings.shape.highUsageKwhDay.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'envie ao menos um campo',
  });

const code = z.string().regex(CODE_PATTERN);

export const deviceSchema = {
  claim: z.strictObject({ code, name: name.optional() }),
  pairingPreview: z.strictObject({ code }),
  patch,
  relay: z.strictObject({ state: z.boolean() }),
  settings,
};
