import { z } from 'zod';

export const profileSchema = {
  update: z.strictObject({ benefit: z.boolean() }),
};
