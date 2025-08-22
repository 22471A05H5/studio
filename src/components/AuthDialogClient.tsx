"use client";

import { useState } from 'react';
import { AuthDialog } from './AuthDialog';

export function AuthDialogClient({ children }: { children: React.ReactNode }) {
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);

  return (
    <>
      <div onClick={() => setIsAuthDialogOpen(true)} className="inline-block cursor-pointer">
        {children}
      </div>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </>
  );
}
