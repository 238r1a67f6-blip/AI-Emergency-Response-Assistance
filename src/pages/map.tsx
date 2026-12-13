import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin, Search, Hospital, ShieldCheck, Flame, Pill, Navigation, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ServiceType = "Hospital" | "Police" | "Fire Station" | "Pharmacy";

interface Location {
  id: number;
  name: string;
  type: ServiceType;
  distance: string;
  address: string;
  phone: string;
  open: boolean;
}

const MOCK_LOCATIONS: Location[] = [
  { id: 1, name: "City General Hospital",    type: "Hospital",     distance: "1.2 km", address: "123 Main St, Central Zone",   phone: "040-2345-6789", open: true  },
  { id: 2, name: "Apollo Hospitals",         type: "Hospital",     distance: "2.1 km", address: "45 Jubilee Hills, Hyderabad", phone: "040-2360-7777", open: true  },
  { id: 3, name: "Central Police Station",   type: "Police",       distance: "2.4 km", address: "456 Law Avenue, Civil Lines", phone: "040-2345-0001", open: true  },
  { id: 4, name: "South Zone Police Post",   type: "Police",       distance: "3.8 km", address: "78 Garden Road, South Zone",  phone: "040-2345-0002", open: true  },
  { id: 5, name: "Metro Fire Department",    type: "Fire Station", distance: "3.1 km", address: "789 Flame Road, West Zone",   phone: "101",           open: true  },
  { id: 6, name: "24/7 Pharmacy Plus",       type: "Pharmacy",     distance: "0.8 km", address: "101 Health Blvd, Market Area", phone: "040-2312-9999", open: true  },
  { id: 7, name: "MedPlus Pharmacy",         type: "Pharmacy",     distance: "1.5 km", address: "22 Station Road, East Zone",  phone: "040-2334-5678", open: false },
];

const TYPE_CONFIG: Record<ServiceType, { icon: React.ElementType; color: string; bg: string; border: string; badge: string }> = {
  "Hospital":     { icon: Hospital,    color: "text-red-500",    bg: "bg-red-500/10",    border: "border-red-200",    badge: "bg-red-100 text-red-700 border-red-200"    },
  "Police":       { icon: ShieldCheck, color: "text-blue-500",   bg: "bg-blue-500/10",   border: "border-blue-200",   badge: "bg-blue-100 text-blue-700 border-blue-200"   },
  "Fire Station": { icon: Flame,       color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-200", badge: "bg-orange-100 text-orange-700 border-orange-200" },
  "Pharmacy":     { icon: Pill,        color: "text-green-600",  bg: "bg-green-500/10",  border: "border-green-200",  badge: "bg-green-100 text-green-700 border-green-200"  },
};

const FILTER_TYPES: (ServiceType | "All")[] = ["All", "Hospital", "Police", "Fire Station", "Pharmacy"];

export default function Map() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Location | null>(null);
  const [filter, setFilter] = useState<ServiceType | "All">("All");

  const filtered = MOCK_LOCATIONS.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(search.toLowerCase()) ||
      loc.address.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter === "All" || loc.type === filter;
    return matchesSearch && matchesType;
  });

  return (
    <AppLayout>
      <div className="flex flex-col gap-4 h-[calc(100vh-5rem)]">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nearby Services</h1>
          <p className="text-muted-foreground mt-1">Locate hospitals, police stations, fire departments, and pharmacies.</p>
        </div>

        <div className="grid md:grid-cols-[320px_1fr] gap-4 flex-1 min-h-0">

          {/* ── List Panel ── */}
          <div className="flex flex-col gap-3 overflow-hidden">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search services…"
                className="pl-9"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            {/* Filter pills */}
            <div className="flex gap-1.5 flex-wrap">
              {FILTER_TYPES.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "text-xs font-semibold px-3 py-1.5 rounded-full border transition-all",
                    filter === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:bg-muted"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Location list */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
              {filtered.length === 0 ? (
                <div className="text-center text-sm text-muted-foreground py-8">No services match your search.</div>
              ) : (
                filtered.map(loc => {
                  const cfg = TYPE_CONFIG[loc.type];
                  const Icon = cfg.icon;
                  const isSelected = selected?.id === loc.id;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => setSelected(loc)}
                      className={cn(
                        "w-full text-left rounded-2xl border px-4 py-3.5 transition-all",
                        isSelected
                          ? `${cfg.border} shadow-sm bg-card`
                          : "border-border/60 bg-card hover:border-border hover:shadow-sm"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5", cfg.bg)}>
                          <Icon className={cn("w-4 h-4", cfg.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold leading-snug truncate">{loc.name}</p>
                            <span className="text-xs font-semibold text-muted-foreground flex-shrink-0 bg-muted px-2 py-0.5 rounded-full border">
                              {loc.distance}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full border", cfg.badge)}>
                              {loc.type}
                            </span>
                            <span className={cn("text-xs font-medium", loc.open ? "text-green-600" : "text-red-500")}>
                              {loc.open ? "● Open" : "● Closed"}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 flex-shrink-0" />
                            {loc.address}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ── Map + Detail Panel ── */}
          <div className="flex flex-col gap-3 min-h-0">
            {/* Selected service detail */}
            {selected && (() => {
              const cfg = TYPE_CONFIG[selected.type];
              const Icon = cfg.icon;
              return (
                <div className={cn("rounded-2xl border p-4 bg-card flex items-center gap-4", cfg.border)}>
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", cfg.bg)}>
                    <Icon className={cn("w-6 h-6", cfg.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm">{selected.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{selected.address}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs font-semibold">{selected.phone}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">{selected.distance} away</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <Button size="sm" className="gap-1.5 h-8 text-xs">
                      <Navigation className="w-3.5 h-3.5" /> Directions
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1.5 h-8 text-xs">
                      <Phone className="w-3.5 h-3.5" /> Call
                    </Button>
                  </div>
                </div>
              );
            })()}

            {/* Map placeholder */}
            <div className="flex-1 rounded-2xl border bg-muted/20 relative overflow-hidden min-h-[280px]">
              {/* Background grid */}
              <div className="absolute inset-0 opacity-30"
                style={{ backgroundImage: "linear-gradient(#ddd 1px,transparent 1px),linear-gradient(90deg,#ddd 1px,transparent 1px)", backgroundSize: "40px 40px" }}
              />
              {/* Roads */}
              <div className="absolute inset-0">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/60 -translate-y-0.5" />
                <div className="absolute left-1/3 top-0 bottom-0 w-1 bg-white/60" />
                <div className="absolute left-2/3 top-0 bottom-0 w-0.5 bg-white/40" />
                <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-white/40" />
                <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-white/30" />
              </div>

              {/* Mock pins */}
              {[
                { top: "30%", left: "25%", type: "Hospital" as ServiceType },
                { top: "55%", left: "65%", type: "Police" as ServiceType },
                { top: "70%", left: "35%", type: "Fire Station" as ServiceType },
                { top: "40%", left: "72%", type: "Pharmacy" as ServiceType },
                { top: "20%", left: "55%", type: "Hospital" as ServiceType },
              ].map((pin, i) => {
                const cfg = TYPE_CONFIG[pin.type];
                const Icon = cfg.icon;
                return (
                  <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top: pin.top, left: pin.left }}>
                    <div className={cn("w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center", cfg.bg)}>
                      <Icon className={cn("w-4 h-4", cfg.color)} />
                    </div>
                  </div>
                );
              })}

              {/* You are here */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-5 h-5 rounded-full bg-primary border-2 border-white shadow-lg" />
                <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-primary whitespace-nowrap">You</div>
              </div>

              {/* Map overlay label */}
              <div className="absolute bottom-4 right-4 rounded-xl bg-background/80 backdrop-blur border border-border/60 px-3 py-2 text-xs text-muted-foreground shadow-sm">
                <div className="flex items-center gap-1.5 font-medium text-foreground mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> Legend
                </div>
                {(["Hospital", "Police", "Fire Station", "Pharmacy"] as ServiceType[]).map(t => {
                  const c = TYPE_CONFIG[t];
                  const I = c.icon;
                  return (
                    <div key={t} className="flex items-center gap-1.5 py-0.5">
                      <I className={cn("w-3 h-3", c.color)} />
                      <span>{t}</span>
                    </div>
                  );
                })}
              </div>

              {/* No API key notice */}
              <div className="absolute top-3 left-3 text-[10px] text-muted-foreground bg-background/70 backdrop-blur rounded-lg px-2.5 py-1.5 border border-border/40">
                Interactive map requires Maps API key
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
