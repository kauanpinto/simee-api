import { messaging } from '../../libs/firebase.js';

const INVALID_TOKEN_CODES = new Set([
  'messaging/registration-token-not-registered',
  'messaging/invalid-registration-token',
  'messaging/invalid-argument',
]);

async function send(tokens, { title, body, link }) {
  const response = await messaging.sendEachForMulticast({
    tokens,
    notification: { title, body },
    webpush: {
      headers: { TTL: '900' },
      ...(link && { fcmOptions: { link } }),
    },
  });

  return response.responses.flatMap((item, index) =>
    !item.success && INVALID_TOKEN_CODES.has(item.error?.code) ? [index] : [],
  );
}

export const pushSender = { send };
