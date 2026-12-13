import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Activity, ShieldAlert, HeartPulse, MapPin, Zap, Wind,
  Droplets, MessageSquare, ArrowRight, Phone,
} from "lucide-react";
import { EmergencyChatbot } from "@/components/emergency-chatbot";

const FEATURES = [
  {
    icon: ShieldAlert,
    title: "Instant SOS",
    desc: "One-tap SOS alert to authorities and emergency contacts with your live GPS location.",
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-200",
  },
  {
    icon: HeartPulse,
    title: "AI First Aid Guide",
    desc: "Step-by-step instructions tailored to your specific emergency, generated in real time.",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-200",
  },
  {
    icon: MapPin,
    title: "Nearby Services",
    desc: "Instantly locate the nearest hospitals, police stations, and fire stations.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-200",
  },
  {
    icon: Zap,
    title: "Severity Detection",
    desc: "AI classifies emergencies as Low, Medium, High, or Critical and prioritizes response.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-200",
  },
  {
    icon: Wind,
    title: "Voice Input",
    desc: "Can't type? Speak your emergency and AeroMed listens, understands, and responds instantly.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-200",
  },
  {
    icon: Droplets,
    title: "Chat History",
    desc: "All emergency conversations are saved securely so you can review guidance anytime.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-200",
  },
];

const EMERGENCY_TAGS = [
  { label: "Heart Attack", icon: "❤️", color: "bg-red-100 text-red-700 border-red-200" },
  { label: "Fire", icon: "🔥", color: "bg-orange-100 text-orange-700 border-orange-200" },
  { label: "Road Accident", icon: "🚗", color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  { label: "Snake Bite", icon: "🐍", color: "bg-green-100 text-green-700 border-green-200" },
  { label: "Electric Shock", icon: "⚡", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { label: "Flood", icon: "🌊", color: "bg-cyan-100 text-cyan-700 border-cyan-200" },
  { label: "Gas Leak", icon: "💨", color: "bg-purple-100 text-purple-700 border-purple-200" },
  { label: "Choking", icon: "🫁", color: "bg-pink-100 text-pink-700 border-pink-200" },
];

const STATS = [
  { value: "15+", label: "Emergency Types" },
  { value: "< 2s", label: "AI Response Time" },
  { value: "108", label: "Ambulance Hotline" },
  { value: "24/7", label: "Always Available" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">AeroMed</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm" className="gap-1.5">
                Get Started <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative w-full overflow-hidden bg-secondary py-20 md:py-32 lg:py-40">
          {/* background grid pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC4zIiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
          {/* red glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/20 rounded-full blur-3xl" />

          <div className="container relative mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/80 backdrop-blur">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                AI-Powered Emergency Response System
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
                Help that arrives{" "}
                <span className="text-primary">before the ambulance</span>
              </h1>

              <p className="text-lg text-white/70 max-w-xl">
                Immediate AI assistance, intelligent triage, and reliable first-aid guidance
                — because every second counts when lives are at stake.
              </p>

              <div className="flex flex-wrap gap-3 justify-center">
                <Link href="/sign-up">
                  <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30">
                    <ShieldAlert className="w-4 h-4" /> Get AI Help Now
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white/30 text-white hover:bg-white/10 bg-transparent backdrop-blur"
                  onClick={() => {
                    const btn = document.querySelector<HTMLButtonElement>('[aria-label="Open Emergency Chatbot"]');
                    btn?.click();
                  }}
                >
                  <MessageSquare className="w-4 h-4" /> Try Emergency Chat
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 w-full max-w-2xl">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur px-4 py-3 text-center">
                    <div className="text-2xl font-bold text-white">{value}</div>
                    <div className="text-xs text-white/60 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Emergency Tags ── */}
        <section className="w-full py-8 bg-muted/30 border-y">
          <div className="container mx-auto px-4 md:px-6">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              AI guides you through any emergency
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {EMERGENCY_TAGS.map(({ label, icon, color }) => (
                <span key={label} className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${color}`}>
                  <span>{icon}</span> {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="w-full py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Everything you need in a crisis</h2>
              <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
                AeroMed combines AI intelligence with emergency response to guide you through any situation.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, desc, color, bg, border }) => (
                <div key={title} className={`group rounded-2xl border ${border} bg-card p-6 transition-all hover:shadow-md hover:-translate-y-0.5`}>
                  <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="text-base font-bold mb-1.5">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Emergency Numbers ── */}
        <section className="w-full py-10 bg-muted/30 border-y">
          <div className="container mx-auto px-4 md:px-6">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
              India Emergency Hotlines
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: "Ambulance", number: "108", color: "bg-red-100 text-red-700 border-red-200" },
                { label: "Police", number: "100", color: "bg-blue-100 text-blue-700 border-blue-200" },
                { label: "Fire", number: "101", color: "bg-orange-100 text-orange-700 border-orange-200" },
                { label: "All Emergency", number: "112", color: "bg-purple-100 text-purple-700 border-purple-200" },
                { label: "Disaster Relief", number: "1078", color: "bg-green-100 text-green-700 border-green-200" },
              ].map(({ label, number, color }) => (
                <div key={label} className={`flex items-center gap-2.5 rounded-xl border px-5 py-3 ${color}`}>
                  <Phone className="w-4 h-4" />
                  <div>
                    <div className="text-xs font-medium opacity-70">{label}</div>
                    <div className="text-xl font-extrabold tracking-tight">{number}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="w-full py-16 md:py-24 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC4zIiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
          <div className="container relative mx-auto px-4 md:px-6 flex flex-col items-center text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl shadow-primary/30 mb-2">
              <ShieldAlert className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Ready when emergencies aren't</h2>
            <p className="text-white/70 max-w-md">
              Sign up free and get full access to AI-powered emergency guidance, SOS alerts, first-aid guides, and your emergency history.
            </p>
            <Link href="/sign-up">
              <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 mt-2">
                Create Free Account <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t bg-muted/20">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 py-6 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Activity className="w-3 h-3 text-primary-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">© 2025 AeroMed Emergency Response. All rights reserved.</p>
          </div>
          <nav className="flex gap-5">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
          </nav>
        </div>
      </footer>

      <EmergencyChatbot />
    </div>
  );
}
