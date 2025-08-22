'use server';

import { auth } from '@/lib/firebase-admin';
import { cookies } from 'next/headers';

export async function createSessionCookie(idToken: string) {
  if (!auth) {
    const errorMessage = 'Firebase Admin is not initialized. Please ensure your Firebase Admin credentials are set in the environment variables.';
    console.error(errorMessage);
    return { success: false, error: errorMessage };
  }

  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  try {
    const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
    cookies().set('session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating session cookie:', error);
    return { success: false, error: 'Failed to create session.' };
  }
}

export async function clearSessionCookie() {
  cookies().delete('session');
}
