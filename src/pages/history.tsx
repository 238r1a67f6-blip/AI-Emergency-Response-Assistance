import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useListEmergencies } from "@workspace/api-client-react";
import { format, formatDistanceToNow } from "date-fns";
import { Activity, AlertTriangle, Calendar, Clock, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const SEV_CONFIG: Record<string, { className: string; dot: string }> = {
  critical: { className: "bg-red-100 text-red-700 border-red-200",     dot: "bg-red-500" },
  high:     { className: "bg-orange-100 text-orange-700 border-orange-200", dot: "bg-orange-500" },
  medium:   { className: "bg-yellow-100 text-yellow-700 border-yellow-200", dot: "bg-yellow-500" },
  low:      { className: "bg-green-100 text-green-700 border-green-200",   dot: "bg-green-500" },
};

const STATUS_CONFIG: Record<string, string> = {
  resolved:   "bg-green-100 text-green-700 border-green-200",
  active:     "bg-blue-100 text-blue-700 border-blue-200",
  pending:    "bg-yellow-100 text-yellow-700 border-yellow-200",
};

export default function History() {
  const { data: emergencies, isLoading } = useListEmergencies({ limit: 50 });

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Emergency History</h1>
            <p className="text-muted-foreground mt-1">Review all past emergency records and their outcomes.</p>
          </div>
          {!isLoading && emergencies && emergencies.length > 0 && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 border rounded-lg px-3 py-2">
              <FileText className="w-3.5 h-3.5" />
              <span>{emergencies.length} record{emergencies.length !== 1 ? "s" : ""}</span>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 rounded-2xl bg-muted/40 animate-pulse" />
            ))}
          </div>
        ) : !emergencies?.length ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-20 gap-3 text-muted-foreground">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <Activity className="w-8 h-8 opacity-30" />
              </div>
              <div className="text-center">
                <p className="font-medium">No emergency history yet</p>
                <p className="text-sm mt-1">Your past emergencies will appear here once recorded.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {emergencies.map((em) => {
              const sevKey = em.severity?.toLowerCase() ?? "";
              const sev = SEV_CONFIG[sevKey] ?? { className: "bg-muted text-muted-foreground border-border", dot: "bg-muted-foreground" };
              const statusClass = STATUS_CONFIG[em.status?.toLowerCase() ?? ""] ?? "bg-muted text-muted-foreground border-border";

              return (
                <div
                  key={em.id}
                  className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card px-5 py-4 hover:shadow-sm hover:border-border transition-all"
                >
                  {/* Severity dot */}
                  <div className="flex flex-col items-center gap-1 pt-1 flex-shrink-0">
                    <div className={cn("w-3 h-3 rounded-full", sev.dot)} />
                  </div>

                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm">{em.type}</h3>
                        <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full border", sev.className)}>
                          {em.severity}
                        </span>
                        <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", statusClass)}>
                          {em.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                        <Clock className="w-3 h-3" />
                        <span>{formatDistanceToNow(new Date(em.createdAt), { addSuffix: true })}</span>
                      </div>
                    </div>

                    {em.description && (
                      <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                        {em.description}
                      </p>
                    )}

                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                      <Calendar className="w-3 h-3" />
                      <span>{format(new Date(em.createdAt), "MMMM d, yyyy 'at' HH:mm")}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
