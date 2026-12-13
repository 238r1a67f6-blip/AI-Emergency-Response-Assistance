import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, Languages, Palette, Globe, Bell, Shield, Info } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

function SettingsRow({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0 [&+&]:border-t">
      <div className="flex items-center gap-3 min-w-0">
        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0", iconBg)}>
          <Icon className={cn("w-4 h-4", iconColor)} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

const THEMES = [
  { value: "light",  label: "Light",  icon: Sun },
  { value: "dark",   label: "Dark",   icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const LANGUAGES = [
  { value: "en", label: "English",          flag: "🇬🇧" },
  { value: "hi", label: "Hindi (हिंदी)",    flag: "🇮🇳" },
  { value: "te", label: "Telugu (తెలుగు)", flag: "🇮🇳" },
  { value: "ta", label: "Tamil (தமிழ்)",   flag: "🇮🇳" },
  { value: "mr", label: "Marathi (मराठी)", flag: "🇮🇳" },
];

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <AppLayout>
      <div className="flex flex-col gap-6 max-w-2xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your app preferences and notifications.</p>
        </div>

        {/* Appearance */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Palette className="w-4 h-4 text-purple-500" />
              </div>
              Appearance
            </CardTitle>
            <CardDescription>Customize how AeroMed looks on your device.</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsRow
              icon={Monitor}
              iconColor="text-purple-500"
              iconBg="bg-purple-500/10"
              title="Theme"
              description="Select your preferred color theme."
            >
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  {THEMES.map(({ value, label, icon: Icon }) => (
                    <SelectItem key={value} value={value}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" /> {label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SettingsRow>
          </CardContent>
        </Card>

        {/* Language */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Globe className="w-4 h-4 text-blue-500" />
              </div>
              Language & Region
            </CardTitle>
            <CardDescription>Choose your preferred language for the interface and AI responses.</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsRow
              icon={Languages}
              iconColor="text-blue-500"
              iconBg="bg-blue-500/10"
              title="Primary Language"
              description="Used for all text and AI emergency communications."
            >
              <Select defaultValue="en">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map(({ value, label, flag }) => (
                    <SelectItem key={value} value={value}>
                      <div className="flex items-center gap-2">
                        <span>{flag}</span> {label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SettingsRow>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Bell className="w-4 h-4 text-amber-500" />
              </div>
              Notifications
            </CardTitle>
            <CardDescription>Control what alerts and reminders you receive.</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsRow
              icon={Bell}
              iconColor="text-amber-500"
              iconBg="bg-amber-500/10"
              title="Emergency Alerts"
              description="Receive push notifications for SOS confirmations."
            >
              <div className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-lg border">Coming soon</div>
            </SettingsRow>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-7 h-7 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-green-600" />
              </div>
              Privacy & Security
            </CardTitle>
            <CardDescription>Data storage and security settings.</CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsRow
              icon={Shield}
              iconColor="text-green-600"
              iconBg="bg-green-500/10"
              title="Data Encryption"
              description="All personal and medical data is encrypted at rest."
            >
              <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Active
              </div>
            </SettingsRow>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="border-dashed">
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold">AeroMed Emergency Response</p>
                <p className="text-xs text-muted-foreground">Version 1.0.0 · B.Tech Final Year Project · 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
