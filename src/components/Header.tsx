"use client";

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Mountain } from "lucide-react";
import { AuthDialog } from "./AuthDialog";
import { auth } from '@/lib/firebase';
import { clearSessionCookie } from '@/app/auth/actions';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';

export function Header() {
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      await clearSessionCookie();
      window.location.reload();
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <>
      <header className="bg-transparent py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-primary font-headline">ATS Resume Optimizer</span>
          </div>
          <div className="flex gap-2 items-center">
            {isLoading ? (
              <div className="h-10 w-24 bg-muted animate-pulse rounded-md" />
            ) : user ? (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline">Welcome, {user.email}</span>
                <Button variant="outline" onClick={handleLogout}>Sign Out</Button>
              </>
            ) : (
              <>
                <Button onClick={() => setIsAuthDialogOpen(true)}>Log In</Button>
                <Button variant="outline" onClick={() => setIsAuthDialogOpen(true)}>Sign Up</Button>
              </>
            )}
          </div>
        </div>
      </header>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </>
  );
}
