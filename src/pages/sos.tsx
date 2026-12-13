import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShieldAlert,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  X,
  Clock,
} from "lucide-react";
import {
  useCreateSosAlert,
  useListSosAlerts,
} from "@workspace/api-client-react";
import { useState, useEffect } from "react";

type Stage = "idle" | "confirm" | "locating" | "saving" | "success" | "error";

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function Sos() {
  const createSos = useCreateSosAlert();
  const { data: history, refetch } = useListSosAlerts();

  const [stage, setStage] = useState<Stage>("idle");
  const [coords, setCoords] = useState<{
    lat: number;
    lng: number;
    accuracy: number;
    timestamp: number;
  } | null>(null);

  const [geoError, setGeoError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(3);

  // Countdown for confirm stage
  useEffect(() => {
    if (stage !== "confirm") {
      setCountdown(3);
      return;
    }
    if (countdown === 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, countdown]);

  const handleSOSClick = () => setStage("confirm");

  const handleCancel = () => {
    setStage("idle");
    setGeoError(null);
  };

  const handleConfirm = () => {
    setStage("locating");
    setGeoError(null);

    const save = (
      lat?: number,
      lng?: number,
      accuracy?: number,
      timestamp?: number,
    ) => {
      setStage("saving");

      setCoords(
        lat != null && lng != null
          ? {
              lat,
              lng,
              accuracy: accuracy ?? 0,
              timestamp: timestamp ?? Date.now(),
            }
          : null,
      );

      createSos.mutate(
        {
          data:
            lat != null && lng != null
              ? {
                  latitude: lat,
                  longitude: lng,
                  accuracy: accuracy ?? 0,
                }
              : {},
        },
        {
          onSuccess: () => {
            setStage("success");
            refetch();
          },
          onError: () => {
            setGeoError("Failed to save SOS alert. Please try again.");
            setStage("error");
          },
        },
      );
    };

    if (!navigator.geolocation) {
      save();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) =>
        save(
          pos.coords.latitude,
          pos.coords.longitude,
          pos.coords.accuracy,
          pos.timestamp,
        ),
      (_err) => {
        setGeoError(
          "Location unavailable — SOS saved without GPS coordinates.",
        );
        save();
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  };

  const handleReset = () => {
    setStage("idle");
    setCoords(null);
    setGeoError(null);
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-destructive flex items-center gap-2">
            <ShieldAlert className="w-8 h-8" /> Emergency SOS
          </h1>
          <p className="text-muted-foreground mt-1">
            Press the button below to alert emergency services with your
            location.
          </p>
        </div>

        {/* ── IDLE: big SOS button ── */}
        {stage === "idle" && (
          <div className="flex flex-col items-center gap-6 py-8">
            <div className="relative">
              {/* Pulsing rings */}
              <span className="absolute inset-0 rounded-full bg-destructive/20 animate-ping" />
              <span className="absolute inset-4 rounded-full bg-destructive/15 animate-ping [animation-delay:0.3s]" />
              <button
                onClick={handleSOSClick}
                className="relative z-10 w-56 h-56 rounded-full bg-destructive text-white shadow-[0_0_60px_rgba(220,38,38,0.5)] flex flex-col items-center justify-center gap-2 transition-all duration-150 hover:scale-105 hover:shadow-[0_0_80px_rgba(220,38,38,0.7)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-destructive/50"
              >
                <ShieldAlert className="w-16 h-16 drop-shadow" />
                <span className="text-4xl font-black tracking-[0.2em] drop-shadow">
                  SOS
                </span>
              </button>
            </div>
            <p className="text-sm text-muted-foreground text-center max-w-xs">
              Tap once to send an emergency alert with your GPS location to
              authorities.
            </p>
          </div>
        )}

        {/* ── CONFIRM dialog ── */}
        {stage === "confirm" && (
          <div className="flex flex-col items-center gap-6 py-6">
            <div className="w-full rounded-2xl border-2 border-destructive bg-destructive/5 p-6 flex flex-col gap-5 shadow-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-7 h-7 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xl font-bold text-destructive">
                    Confirm SOS Alert
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    This will record your GPS location and log an emergency
                    alert in the system. Only use this in a real emergency.
                  </p>
                </div>
              </div>

              <ul className="text-sm space-y-2 text-foreground/80 border border-border rounded-xl p-4 bg-background">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Your GPS
                  coordinates will be captured
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Alert will be
                  timestamped and saved
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> Emergency numbers
                  are shown below
                </li>
              </ul>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleCancel}
                >
                  <X className="w-4 h-4 mr-1" /> Cancel
                </Button>
                <Button
                  className="flex-1 bg-destructive hover:bg-destructive/90 text-white font-bold text-base h-11"
                  onClick={handleConfirm}
                >
                  <ShieldAlert className="w-4 h-4 mr-1" />
                  Yes, Send SOS
                  {countdown > 0 && (
                    <span className="ml-2 bg-white/20 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {countdown}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── LOCATING / SAVING ── */}
        {(stage === "locating" || stage === "saving") && (
          <div className="flex flex-col items-center gap-5 py-12">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-destructive/20 animate-ping" />
              <div className="relative w-24 h-24 rounded-full bg-destructive flex items-center justify-center shadow-xl">
                <Loader2 className="w-10 h-10 text-white animate-spin" />
              </div>
            </div>
            <div className="text-center">
              <p className="font-semibold text-lg">
                {stage === "locating"
                  ? "Getting your location…"
                  : "Sending SOS alert…"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {stage === "locating"
                  ? "Please allow location access if prompted."
                  : "Saving your alert to emergency services."}
              </p>
            </div>
          </div>
        )}

        {/* ── SUCCESS ── */}
        {stage === "success" && (
          <div className="flex flex-col items-center gap-6 py-6">
            <div className="w-full rounded-2xl border-2 border-green-500 bg-green-500/5 p-6 flex flex-col items-center gap-4 shadow-lg text-center">
              <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-green-600">
                  SOS Alert Sent!
                </h2>
                <p className="text-muted-foreground mt-1 text-sm max-w-sm">
                  Your emergency alert has been recorded. Stay calm and wait for
                  assistance.
                </p>
              </div>

              {coords && (
                <div className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm">
                  <div className="flex items-center gap-2 font-mono">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">
                      {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                    </span>
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>
                      🎯 Accuracy: ±{Math.round(coords.accuracy)} meters
                    </span>
                    <span>
                      🕐{" "}
                      {new Date(coords.timestamp).toLocaleTimeString("en-IN")}
                    </span>
                  </div>
                </div>
              )}

              {geoError && (
                <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  ⚠ {geoError}
                </p>
              )}

              <div className="grid grid-cols-3 gap-2 w-full">
                <a
                  href="tel:108"
                  className="flex flex-col items-center gap-1 bg-red-600 text-white rounded-xl py-3 hover:bg-red-700 transition-colors"
                >
                  <span className="text-lg">🚑</span>
                  <span className="text-xs font-bold">108</span>
                </a>
                <a
                  href="tel:100"
                  className="flex flex-col items-center gap-1 bg-blue-600 text-white rounded-xl py-3 hover:bg-blue-700 transition-colors"
                >
                  <span className="text-lg">🚓</span>
                  <span className="text-xs font-bold">100</span>
                </a>
                <a
                  href="tel:101"
                  className="flex flex-col items-center gap-1 bg-orange-600 text-white rounded-xl py-3 hover:bg-orange-700 transition-colors"
                >
                  <span className="text-lg">🚒</span>
                  <span className="text-xs font-bold">101</span>
                </a>
              </div>

              <Button
                variant="outline"
                onClick={handleReset}
                className="w-full"
              >
                Back to SOS
              </Button>
            </div>
          </div>
        )}

        {/* ── ERROR ── */}
        {stage === "error" && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-full rounded-2xl border-2 border-amber-500 bg-amber-50 p-6 text-center flex flex-col items-center gap-4">
              <AlertTriangle className="w-12 h-12 text-amber-500" />
              <p className="font-semibold text-amber-700">
                {geoError ?? "Something went wrong. Please try again."}
              </p>
              <Button onClick={handleReset} variant="outline">
                Try Again
              </Button>
            </div>
          </div>
        )}

        {/* Emergency numbers — always visible */}
        {stage === "idle" && (
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Ambulance",
                number: "108",
                emoji: "🚑",
                color: "text-red-600",
                bg: "bg-red-50 border-red-200",
              },
              {
                label: "Police",
                number: "100",
                emoji: "🚓",
                color: "text-blue-600",
                bg: "bg-blue-50 border-blue-200",
              },
              {
                label: "Fire Station",
                number: "101",
                emoji: "🚒",
                color: "text-orange-600",
                bg: "bg-orange-50 border-orange-200",
              },
            ].map(({ label, number, emoji, color, bg }) => (
              <a
                key={label}
                href={`tel:${number}`}
                className={`flex items-center gap-3 p-4 rounded-xl border ${bg} hover:opacity-80 transition-opacity`}
              >
                <span className="text-2xl">{emoji}</span>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {label}
                  </p>
                  <p className={`text-2xl font-bold ${color}`}>{number}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Recent SOS history */}
        {history && history.length > 0 && stage === "idle" && (
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" /> Recent Alerts
            </h2>
            <div className="flex flex-col gap-2">
              {history.slice(0, 5).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between rounded-xl border border-border px-4 py-3 bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-4 h-4 text-destructive" />
                    <div>
                      <p className="text-sm font-medium">
                        SOS Alert #{alert.id}
                      </p>
                      {alert.latitude != null && alert.longitude != null && (
                        <div>
                          <p className="text-xs text-muted-foreground font-mono">
                            {(alert.latitude as number).toFixed(4)},{" "}
                            {(alert.longitude as number).toFixed(4)}
                          </p>
                          {alert.accuracy != null && (
                            <p className="text-xs text-muted-foreground">
                              Accuracy: ±{Math.round(alert.accuracy as number)}{" "}
                              meters
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        alert.status === "active"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {alert.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTime(alert.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
