import * as admin from 'firebase-admin';

let auth: admin.auth.Auth;

if (
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PRIVATE_KEY
) {
  if (!admin.apps.length) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
      });
      auth = admin.auth();
    } catch (error) {
      console.error('Firebase admin initialization error', error);
    }
  } else {
    auth = admin.auth();
  }
} else {
  console.warn(
    'Firebase Admin environment variables not set. Firebase Admin features will be disabled.'
  );
}

// @ts-ignore
export { auth };
