import { z } from 'zod';
import { MAX_CURRENT_A } from '../../config/rules.js';

export const iotSchema = {
  telemetry: z.strictObject({
    relayState: z.boolean().optional(),
    currentA: z.number().min(0).max(MAX_CURRENT_A),
    currentValid: z.boolean().optional(),
    lightRaw: z.number().int().min(0).max(4095),
    presence: z.boolean(),
    bootId: z.number().int().min(0).max(4294967295),
    totalWh: z.number().min(0).max(1_000_000_000),
  }),
};
