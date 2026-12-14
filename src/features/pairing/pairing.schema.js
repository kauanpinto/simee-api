import { z } from 'zod';
import { CODE_PATTERN } from '../../config/rules.js';

export const pairingSchema = {
  create: z.strictObject({ code: z.string().regex(CODE_PATTERN) }),
};
