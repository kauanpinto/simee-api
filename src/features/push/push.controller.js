import { pushSchema } from './push.schema.js';
import { pushService } from './push.service.js';

async function saveToken(req, res) {
  const { token } = pushSchema.token.parse(req.body);

  await pushService.saveToken(req.user.uid, token, Date.now());

  return res.status(204).end();
}

async function removeToken(req, res) {
  const { token } = pushSchema.token.parse(req.body);

  await pushService.removeToken(req.user.uid, token);

  return res.status(204).end();
}

export const pushController = { saveToken, removeToken };
