import { PiggyBank } from "lucide-react";

export function Header() {
  return (
    <header className="py-6 px-4 md:px-8">
      <div className="container mx-auto flex items-center gap-3">
        <PiggyBank className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">
          YoAhorro
        </h1>
      </div>
    </header>
  );
}
