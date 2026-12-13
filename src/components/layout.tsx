import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Activity, LayoutDashboard, MessageSquare, ShieldAlert, User, LogOut, Settings, History, Map as MapIcon, HeartPulse } from "lucide-react";
import { useClerk } from "@clerk/react";
import { cn } from "@/lib/utils";
import { EmergencyChatbot } from "@/components/emergency-chatbot";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { signOut } = useClerk();
  const [location] = useLocation();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/chat", icon: MessageSquare, label: "AI Chat" },
    { href: "/sos", icon: ShieldAlert, label: "SOS Alert", destructive: true },
    { href: "/first-aid", icon: HeartPulse, label: "First Aid" },
    { href: "/map", icon: MapIcon, label: "Nearby Services" },
    { href: "/history", icon: History, label: "History" },
    { href: "/profile", icon: User, label: "Profile" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center px-6 border-b">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg text-secondary">
            <Activity className="h-5 w-5 text-primary" />
            <span>AeroMed</span>
          </Link>
        </div>
        <nav className="flex flex-col gap-1 p-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button 
                  variant={isActive ? "secondary" : "ghost"} 
                  className={cn(
                    "w-full justify-start gap-2", 
                    item.destructive && "text-destructive hover:text-destructive hover:bg-destructive/10",
                    isActive && item.destructive && "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:text-destructive-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto p-4 border-t">
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => signOut({ redirectUrl: basePath || "/" })}>
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>
      <main className="flex-1 sm:pl-64">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
      <EmergencyChatbot />
    </div>
  );
}
