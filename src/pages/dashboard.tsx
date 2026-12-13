import { AppLayout } from "@/components/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  useGetEmergencyStats,
  useListEmergencies,
  useListSosAlerts,
  useListGeminiConversations,
  useGetUserProfile,
} from "@workspace/api-client-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  ShieldAlert,
  Activity,
  MessageSquare,
  User,
  Clock,
  TrendingUp,
  HeartPulse,
  MapPin,
  Phone,
  Droplets,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { Link } from "wouter";

const SEVERITY_COLORS: Record<string, string> = {
  Critical: "#dc2626",
  High:     "#ea580c",
  Medium:   "#ca8a04",
  Low:      "#16a34a",
};

const PIE_COLORS = ["#e11d48", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"];

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  accent,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  description?: string;
  accent?: "red" | "blue" | "green" | "purple";
}) {
  const accentClasses = {
    red:    "bg-red-500/10 text-red-500 border-red-200",
    blue:   "bg-blue-500/10 text-blue-500 border-blue-200",
    green:  "bg-green-500/10 text-green-500 border-green-200",
    purple: "bg-purple-500/10 text-purple-500 border-purple-200",
  };

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`p-2 rounded-lg border ${accent ? accentClasses[accent] : "bg-muted text-muted-foreground border-border"}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight">{value}</div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </CardContent>
    </Card>
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  const classes: Record<string, string> = {
    critical: "bg-red-100 text-red-700 border-red-200",
    high:     "bg-orange-100 text-orange-700 border-orange-200",
    medium:   "bg-yellow-100 text-yellow-700 border-yellow-200",
    low:      "bg-green-100 text-green-700 border-green-200",
  };
  const key = severity?.toLowerCase();
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${classes[key] ?? "bg-muted text-muted-foreground border-border"}`}>
      {severity}
    </span>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetEmergencyStats();
  const { data: emergencies, isLoading: emergenciesLoading } = useListEmergencies({ limit: 6 });
  const { data: sosAlerts, isLoading: sosLoading } = useListSosAlerts();
  const { data: conversations, isLoading: convsLoading } = useListGeminiConversations();
  const { data: profile } = useGetUserProfile();

  const severityData = stats?.bySeverity
    ? Object.entries(stats.bySeverity).map(([name, value]) => ({ name, value }))
    : [];

  const typeData = stats?.byType
    ? Object.entries(stats.byType).map(([name, value]) => ({ name, value }))
    : [];

  const recentSos = sosAlerts?.slice(0, 3) ?? [];
  const recentConvs = conversations?.slice(0, 4) ?? [];

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              {profile?.name ? `Welcome back, ${profile.name.split(" ")[0]}! ` : ""}
              Here's your emergency activity at a glance.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border border-border rounded-lg px-3 py-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Updated {format(new Date(), "MMM d, HH:mm")}</span>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        {statsLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="h-28 animate-pulse bg-muted/40" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Emergencies"
              value={stats?.total ?? 0}
              icon={Activity}
              description="All time incidents logged"
              accent="blue"
            />
            <StatCard
              title="SOS Alerts"
              value={sosAlerts?.length ?? stats?.sosCount ?? 0}
              icon={ShieldAlert}
              description="Emergency alerts triggered"
              accent="red"
            />
            <StatCard
              title="This Week"
              value={stats?.recentCount ?? 0}
              icon={TrendingUp}
              description="Incidents in last 7 days"
              accent="purple"
            />
            <StatCard
              title="AI Conversations"
              value={conversations?.length ?? 0}
              icon={MessageSquare}
              description="Chatbot sessions"
              accent="green"
            />
          </div>
        )}

        {/* ── Charts Row ── */}
        <div className="grid gap-4 md:grid-cols-7">
          {/* Severity Bar Chart */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                Emergencies by Severity
              </CardTitle>
              <CardDescription>Distribution across severity levels</CardDescription>
            </CardHeader>
            <CardContent>
              {severityData.length === 0 ? (
                <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">
                  No emergency data yet
                </div>
              ) : (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={severityData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-border/40" />
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} className="text-muted-foreground" />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} className="text-muted-foreground" />
                      <Tooltip
                        cursor={{ fill: "currentColor", className: "text-muted/30" }}
                        contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--background))" }}
                        labelStyle={{ fontWeight: 600 }}
                      />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {severityData.map((entry) => (
                          <Cell key={entry.name} fill={SEVERITY_COLORS[entry.name] ?? "#6366f1"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Type Pie Chart */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-primary" />
                Emergency Types
              </CardTitle>
              <CardDescription>Breakdown by incident category</CardDescription>
            </CardHeader>
            <CardContent>
              {typeData.length === 0 ? (
                <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">
                  No type data yet
                </div>
              ) : (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={typeData}
                        cx="50%"
                        cy="45%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {typeData.map((_, index) => (
                          <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--background))" }} />
                      <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Bottom Row ── */}
        <div className="grid gap-4 md:grid-cols-7">

          {/* Recent Emergency History */}
          <Card className="col-span-4">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  Emergency History
                </CardTitle>
                <CardDescription>Latest reported incidents</CardDescription>
              </div>
              <Link href="/history" className="text-xs text-primary hover:underline underline-offset-2">
                View all →
              </Link>
            </CardHeader>
            <CardContent>
              {emergenciesLoading ? (
                <div className="space-y-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-12 rounded-lg bg-muted/40 animate-pulse" />
                  ))}
                </div>
              ) : !emergencies?.length ? (
                <div className="py-10 text-center text-muted-foreground text-sm flex flex-col items-center gap-2">
                  <Activity className="w-8 h-8 opacity-20" />
                  <p>No emergencies recorded yet.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {emergencies.map((e) => (
                    <div key={e.id} className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/20 px-4 py-3 hover:bg-muted/40 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{e.type}</p>
                        <p className="text-xs text-muted-foreground truncate">{e.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <SeverityBadge severity={e.severity} />
                        <span className="text-[10px] text-muted-foreground">
                          {formatDistanceToNow(new Date(e.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Right column: Conversations + SOS + Profile */}
          <div className="col-span-3 flex flex-col gap-4">

            {/* Recent Conversations */}
            <Card className="flex-1">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Recent Chats
                </CardTitle>
                <Link href="/chat" className="text-xs text-primary hover:underline underline-offset-2">
                  Open →
                </Link>
              </CardHeader>
              <CardContent>
                {convsLoading ? (
                  <div className="space-y-2">
                    {[...Array(3)].map((_, i) => <div key={i} className="h-10 rounded-lg bg-muted/40 animate-pulse" />)}
                  </div>
                ) : !recentConvs.length ? (
                  <div className="py-6 text-center text-muted-foreground text-xs flex flex-col items-center gap-1">
                    <MessageSquare className="w-6 h-6 opacity-20" />
                    <p>No conversations yet.</p>
                    <Link href="/chat" className="text-primary underline underline-offset-2">Start one →</Link>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {recentConvs.map((c) => (
                      <div key={c.id} className="flex items-center gap-2 rounded-lg px-3 py-2.5 bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{c.title}</p>
                          <p className="text-[10px] text-muted-foreground">
                            {formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent SOS Alerts */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-destructive" />
                  SOS Alerts
                </CardTitle>
                <Link href="/sos" className="text-xs text-primary hover:underline underline-offset-2">
                  Trigger →
                </Link>
              </CardHeader>
              <CardContent>
                {sosLoading ? (
                  <div className="h-10 rounded-lg bg-muted/40 animate-pulse" />
                ) : !recentSos.length ? (
                  <p className="text-xs text-muted-foreground text-center py-3">No SOS alerts sent</p>
                ) : (
                  <div className="space-y-2">
                    {recentSos.map((s) => (
                      <div key={s.id} className="flex items-center gap-2 rounded-lg px-3 py-2 bg-destructive/5 border border-destructive/10">
                        <MapPin className="w-3.5 h-3.5 text-destructive flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          {s.latitude && s.longitude ? (
                            <p className="text-[10px] font-mono text-muted-foreground truncate">
                              {(s.latitude as number).toFixed(4)}, {(s.longitude as number).toFixed(4)}
                            </p>
                          ) : (
                            <p className="text-[10px] text-muted-foreground">No location</p>
                          )}
                          <p className="text-[10px] text-muted-foreground">
                            {formatDistanceToNow(new Date(s.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${s.status === "active" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                          {s.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ── User Profile Card ── */}
        {profile && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Your Profile
                </CardTitle>
                <CardDescription>Account and medical information</CardDescription>
              </div>
              <Link href="/profile" className="text-xs text-primary hover:underline underline-offset-2">
                Edit profile →
              </Link>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/60">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium tracking-wide">Name</p>
                    <p className="text-sm font-semibold truncate">{profile.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/60">
                  <div className="w-9 h-9 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium tracking-wide">Phone</p>
                    <p className="text-sm font-semibold truncate">{profile.phone ?? "—"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/60">
                  <div className="w-9 h-9 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <Droplets className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium tracking-wide">Blood Group</p>
                    <p className="text-sm font-semibold truncate">{profile.bloodGroup ?? "—"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/60">
                  <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <HeartPulse className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium tracking-wide">Conditions</p>
                    <p className="text-sm font-semibold truncate">{profile.medicalConditions ?? "None"}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
