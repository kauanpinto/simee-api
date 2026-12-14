import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z.url(),
  GOOGLE_APPLICATION_CREDENTIALS: z.string().min(1).default('secrets/service-account.json'),
  FIREBASE_DATABASE_URL: z.url(),
  TARIFF_FALLBACK_BRL_KWH: z.coerce.number().positive().default(1),
  DASHBOARD_URL: z.url().optional(),
  BENEFIT_FREE_KWH_MONTH: z.coerce.number().nonnegative().default(80),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Variáveis de ambiente inválidas:');
  console.error(z.flattenError(parsed.error).fieldErrors);

  process.exit(1);
}

export const env = parsed.data;
