import { db } from '../../libs/firebase.js';

const TIMEOUT_MS = 3000;

async function checkDatabase() {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS);
  });

  try {
    await Promise.race([db.ref('health').get(), timeout]);

    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export const healthService = { checkDatabase };
