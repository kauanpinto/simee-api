import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getDatabase } from 'firebase-admin/database';
import { getMessaging } from 'firebase-admin/messaging';
import { env } from '../config/env.js';

const apps = getApps();

const app =
  apps.length > 0
    ? apps[0]
    : initializeApp({
        credential: applicationDefault(),
        databaseURL: env.FIREBASE_DATABASE_URL,
      });

export const db = getDatabase(app);
export const auth = getAuth(app);
export const messaging = getMessaging(app);
