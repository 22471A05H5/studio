import { Button } from "@/components/ui/button";
import { Mountain } from "lucide-react";

export function Header() {
  return (
    <header className="bg-transparent py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="text-xl font-semibold text-primary font-headline">ATS Resume Optimizer</span>
        </div>
        <div className="flex gap-2">
          <Button>Log In</Button>
          <Button variant="outline">Sign Up</Button>
        </div>
      </div>
    </header>
  );
}
