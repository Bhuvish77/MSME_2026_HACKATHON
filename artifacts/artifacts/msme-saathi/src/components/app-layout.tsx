import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  TrendingUp,
  Wallet,
  Landmark,
  ClipboardCheck,
  Settings as SettingsIcon,
} from "lucide-react";
import { LogoutButton } from "@/App";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/chat", label: "Chat", icon: MessageSquare },
  { href: "/app/inventory", label: "Inventory", icon: Package },
  { href: "/app/sales", label: "Sales", icon: TrendingUp },
  { href: "/app/finance", label: "Finance", icon: Wallet },
  { href: "/app/schemes", label: "Schemes", icon: Landmark },
  { href: "/app/compliance", label: "Compliance", icon: ClipboardCheck },
  { href: "/app/settings", label: "Settings", icon: SettingsIcon },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex bg-background">
      <aside className="hidden md:flex flex-col w-56 border-r bg-card shrink-0">
        <div className="flex items-center gap-2 px-4 h-16 border-b">
          <img src="/logo.svg" alt="MSME Saathi" className="h-8 w-8" />
          <span className="font-bold text-primary">MSME Saathi</span>
        </div>
        <nav className="flex-1 py-4 px-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = location === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t">
          <LogoutButton className="w-full text-sm text-muted-foreground hover:text-foreground text-left px-3 py-2" />
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex md:hidden items-center justify-between px-4 h-14 border-b bg-card">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="MSME Saathi" className="h-7 w-7" />
            <span className="font-bold text-primary text-sm">MSME Saathi</span>
          </div>
          <LogoutButton className="text-xs text-muted-foreground" />
        </header>

        <nav className="flex md:hidden overflow-x-auto gap-1 px-2 py-2 border-b bg-card">
          {NAV_ITEMS.map((item) => {
            const active = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
