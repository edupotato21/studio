import Link from "next/link";
import { PiggyBank } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function Header() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <Link href="/" className="flex items-center gap-2 font-semibold">
        <PiggyBank className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold text-primary">YoAhorro</span>
      </Link>
      <div className="ml-auto flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
      </div>
    </header>
  );
}
