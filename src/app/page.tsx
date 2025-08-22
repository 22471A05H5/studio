import { cookies } from 'next/headers';
import { auth } from '@/lib/firebase-admin';
import type { User } from 'firebase-admin/auth';
import { Header } from '@/components/Header';
import { ResumeAnalyzer } from '@/components/ResumeAnalyzer';
import { Button } from '@/components/ui/button';
import { AuthDialogClient } from '@/components/AuthDialogClient';

async function getUser(): Promise<User | null> {
  const session = cookies().get('session')?.value;
  if (!session) {
    return null;
  }

  if (!auth) {
    console.warn(
      'Firebase Admin not initialized. Unable to verify session cookie.'
    );
    return null;
  }

  try {
    const decodedIdToken = await auth.verifySessionCookie(session, true);
    const user = await auth.getUser(decodedIdToken.uid);
    return user;
  } catch (error) {
    console.error('Error verifying session cookie:', error);
    return null;
  }
}


export default async function Home() {
  const user = await getUser();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 font-headline text-primary">
            Optimize Your Resume for ATS
          </h1>
          <p className="text-lg md:text-xl text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Upload your resume and get instant AI-powered feedback to beat the bots and land more interviews.
          </p>
          
          {user ? (
            <ResumeAnalyzer />
          ) : (
            <div className="text-center p-8 border-2 border-dashed border-border rounded-lg bg-card">
              <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
              <p className="mb-6 text-muted-foreground">Please sign in or create an account to analyze your resume.</p>
              <AuthDialogClient>
                <Button size="lg">Get Started</Button>
              </AuthDialogClient>
            </div>
          )}

        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Powered by Firebase and Genkit AI</p>
      </footer>
    </div>
  );
}
