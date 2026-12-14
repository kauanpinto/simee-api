import { PUSH_TOKEN_LIMIT } from '../../config/rules.js';
import { sha256 } from '../../shared/utils/crypto.util.js';
import { httpError } from '../../shared/utils/http-error.util.js';
import { pushRepository } from './push.repository.js';
import { pushSender } from './push.sender.js';

async function saveToken(uid, token, now) {
  const hash = sha256(token);
  const count = await pushRepository.count(uid);

  if (count >= PUSH_TOKEN_LIMIT) throw httpError(409, 'too_many_tokens');

  await pushRepository.save(uid, hash, { token, updatedAt: now });
}

async function removeToken(uid, token) {
  await pushRepository.remove(uid, sha256(token));
}

async function sendToUser(uid, notification) {
  const entries = await pushRepository.list(uid);

  if (entries.length === 0) return;

  const invalid = await pushSender.send(
    entries.map((entry) => entry.token),
    notification,
  );

  await Promise.all(invalid.map((index) => pushRepository.remove(uid, entries[index].hash)));
}

export const pushService = {
  saveToken,
  removeToken,
  sendToUser,
};
