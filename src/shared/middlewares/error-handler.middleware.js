import { ZodError } from 'zod';

function toFields(error) {
  return Object.fromEntries(
    error.issues.map((issue) => [issue.path.join('.') || 'body', issue.message]),
  );
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: 'validation_error', fields: toFields(err) });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'payload_too_large' });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid_json' });
  }

  if (err.status >= 400 && err.status < 500) {
    const body = err.fields
      ? { error: err.code, fields: err.fields }
      : { error: err.code ?? 'bad_request' };

    return res.status(err.status).json(body);
  }

  console.error(err);

  return res.status(500).json({ error: 'internal_error' });
}
