import { z } from 'zod';

export const pushSchema = {
  token: z.strictObject({ token: z.string().min(20).max(4096) }),
};
