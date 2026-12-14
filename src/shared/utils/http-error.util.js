export function httpError(status, code, fields = null) {
  const error = new Error(code);

  error.status = status;
  error.code = code;
  error.fields = fields;

  return error;
}
