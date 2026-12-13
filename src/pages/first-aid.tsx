import { useState } from "react";
import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity,
  Flame,
  Zap,
  Droplets,
  AlertTriangle,
  ShieldAlert,
  Wind,
  Bug,
  CheckCircle2,
  XCircle,
  Phone,
  HeartPulse,
  ChevronRight,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Severity = "Critical" | "High" | "Medium";

interface EmergencyGuide {
  id: string;
  name: string;
  icon: React.ElementType;
  category: string;
  severity: Severity;
  symptoms: string[];
  firstAid: string[];
  dos: string[];
  donts: string[];
  callAmbulance: string[];
}

const GUIDES: EmergencyGuide[] = [
  {
    id: "heart-attack",
    name: "Heart Attack",
    icon: HeartPulse,
    category: "Cardiac",
    severity: "Critical",
    symptoms: ["Chest pain or tightness", "Pain radiating to left arm, jaw, or back", "Shortness of breath", "Cold sweats, nausea, dizziness"],
    firstAid: [
      "Call emergency services (112/108) immediately.",
      "Help the person sit or lie down in a comfortable position — usually sitting up slightly.",
      "Loosen any tight clothing around the neck and chest.",
      "If the person is conscious and not allergic, give one aspirin (325 mg) to chew — NOT swallow whole.",
      "If the person loses consciousness and stops breathing, start CPR: 30 chest compressions followed by 2 rescue breaths.",
      "Use an AED (Automated External Defibrillator) if available, and follow its voice instructions.",
      "Stay with the person and keep them calm until help arrives.",
    ],
    dos: [
      "Keep the person calm and reassured.",
      "Monitor breathing and pulse constantly.",
      "Keep them warm with a blanket if available.",
      "Record the time symptoms started.",
      "Be ready to perform CPR if they become unresponsive.",
    ],
    donts: [
      "Do NOT let the person walk around or exert themselves.",
      "Do NOT give food, water, or any medication other than aspirin.",
      "Do NOT leave the person alone.",
      "Do NOT wait to see if symptoms improve — act immediately.",
      "Do NOT allow the person to drive themselves.",
    ],
    callAmbulance: [
      "Call immediately when symptoms first appear — time is critical.",
      "If the person loses consciousness or stops breathing.",
      "If chest pain lasts more than 5 minutes or comes in waves.",
      "If the person has a known heart condition and symptoms worsen.",
    ],
  },
  {
    id: "stroke",
    name: "Stroke",
    icon: Activity,
    category: "Neurological",
    severity: "Critical",
    symptoms: ["Face drooping on one side", "Arm weakness — one arm drifts down", "Speech difficulty — slurred or strange", "Sudden severe headache", "Vision loss in one or both eyes"],
    firstAid: [
      "Use the FAST test: Face drooping, Arm weakness, Speech difficulty, Time to call.",
      "Call emergency services (112/108) immediately.",
      "Note the exact time symptoms started — this determines treatment options.",
      "Help the person lie down with head and shoulders slightly raised.",
      "If unconscious but breathing, place in the recovery position (on their side).",
      "Do NOT give food or water — swallowing may be impaired.",
      "Loosen tight clothing around the neck.",
      "If they stop breathing, begin CPR.",
    ],
    dos: [
      "Act FAST — every minute of delay causes brain damage.",
      "Keep the person calm and still.",
      "Note the exact time symptoms began.",
      "Check breathing and pulse regularly.",
      "Stay with them until help arrives.",
    ],
    donts: [
      "Do NOT give aspirin — it may worsen a bleeding stroke.",
      "Do NOT give food, drink, or medication by mouth.",
      "Do NOT let them 'sleep it off'.",
      "Do NOT delay calling for help hoping symptoms will pass.",
      "Do NOT allow them to drive or walk unassisted.",
    ],
    callAmbulance: [
      "Immediately upon noticing any FAST symptoms.",
      "Sudden severe headache described as 'worst headache of life'.",
      "Sudden confusion, trouble understanding speech.",
      "Sudden vision problems in one or both eyes.",
      "Sudden trouble walking, dizziness, or loss of balance.",
    ],
  },
  {
    id: "road-accident",
    name: "Road Accident",
    icon: ShieldAlert,
    category: "Trauma",
    severity: "Critical",
    symptoms: ["Visible injuries or bleeding", "Loss of consciousness", "Neck or back pain", "Difficulty breathing", "Deformity of limbs"],
    firstAid: [
      "Ensure scene safety — turn off ignition, turn on hazard lights.",
      "Call 112 or 108 immediately.",
      "Do NOT move the person unless there is immediate danger (fire, traffic).",
      "If moving is necessary, keep the head, neck, and spine aligned.",
      "Control bleeding by applying firm pressure with a clean cloth.",
      "If unconscious but breathing, place in recovery position (if no spinal injury suspected).",
      "If not breathing, start CPR.",
      "Keep the person warm and calm until help arrives.",
    ],
    dos: [
      "Keep bystanders away to reduce panic.",
      "Use gloves or plastic bags if available before touching wounds.",
      "Elevate bleeding limbs above heart level if no fracture.",
      "Reassure the person and keep them awake.",
      "Document what happened for emergency responders.",
    ],
    donts: [
      "Do NOT remove a helmet if spinal injury is suspected.",
      "Do NOT give food or water.",
      "Do NOT pull out embedded objects from wounds.",
      "Do NOT move the person unnecessarily.",
      "Do NOT leave the scene until help arrives.",
    ],
    callAmbulance: [
      "Any accident involving loss of consciousness.",
      "Suspected spinal or neck injury.",
      "Severe or uncontrolled bleeding.",
      "Multiple casualties.",
      "Child or elderly person involved.",
    ],
  },
  {
    id: "burn-injury",
    name: "Burn Injury",
    icon: Flame,
    category: "Trauma",
    severity: "High",
    symptoms: ["Redness, blistering, or charred skin", "Severe pain (or no pain in deep burns)", "Swelling", "Peeling skin", "Inhalation: coughing, hoarse voice"],
    firstAid: [
      "Remove the person from the heat source safely.",
      "Cool the burn under cool (NOT cold or icy) running water for 10–20 minutes.",
      "Remove clothing and jewelry near the burn — unless stuck to skin.",
      "Cover loosely with a clean, non-fluffy bandage or cling film.",
      "For chemical burns: brush off dry chemicals, then rinse with water for 20+ minutes.",
      "For electrical burns: do NOT touch — disconnect power source first.",
      "For inhalation burns: move to fresh air immediately.",
    ],
    dos: [
      "Cool the burn with cool running water as quickly as possible.",
      "Keep the person warm to prevent shock.",
      "Give pain relief (paracetamol) if conscious and not allergic.",
      "Raise burned limbs above heart level to reduce swelling.",
      "Keep the person hydrated if they can swallow.",
    ],
    donts: [
      "Do NOT use ice, iced water, or ice packs.",
      "Do NOT apply butter, oil, toothpaste, or any home remedies.",
      "Do NOT burst blisters.",
      "Do NOT remove clothing stuck to burned skin.",
      "Do NOT use fluffy cotton — fibers can stick to the wound.",
    ],
    callAmbulance: [
      "Burns larger than the person's palm (>1% body area).",
      "Burns on face, hands, feet, genitals, or over joints.",
      "Deep burns — white, waxy, or charred skin.",
      "Inhalation burns — burnt eyebrows, singed nose hair.",
      "Electrical or chemical burns of any size.",
      "Burns in children, elderly, or pregnant persons.",
    ],
  },
  {
    id: "fire-accident",
    name: "Fire Accident",
    icon: Flame,
    category: "Environmental",
    severity: "Critical",
    symptoms: ["Smoke inhalation: coughing, choking", "Burns on skin", "Disorientation", "Singed hair or eyebrows", "Redness around mouth/nose"],
    firstAid: [
      "Activate the fire alarm and evacuate the building immediately.",
      "Call fire services (101) and ambulance (108).",
      "If clothing catches fire: STOP, DROP, and ROLL.",
      "Crawl low under smoke — air is cleaner near the floor.",
      "Close doors to slow fire spread; do NOT lock them.",
      "Cover burns with cool running water for 10–20 min.",
      "Move all victims to fresh air immediately.",
      "If unconscious and not breathing, begin CPR.",
    ],
    dos: [
      "Stay low to avoid smoke inhalation.",
      "Feel doors before opening — if hot, find another exit.",
      "Use the back of your hand to test heat.",
      "Gather everyone at a designated assembly point.",
      "Assist those who cannot evacuate themselves.",
    ],
    donts: [
      "Do NOT use elevators during a fire.",
      "Do NOT go back for belongings.",
      "Do NOT open windows in a burning room.",
      "Do NOT break windows unless absolutely necessary.",
      "Do NOT re-enter a burning building.",
    ],
    callAmbulance: [
      "Any person with smoke inhalation symptoms.",
      "Burns of any significant size.",
      "Loss of consciousness or confusion.",
      "Children, elderly, or pregnant persons exposed to fire.",
    ],
  },
  {
    id: "snake-bite",
    name: "Snake Bite",
    icon: AlertTriangle,
    category: "Envenomation",
    severity: "Critical",
    symptoms: ["Puncture marks", "Swelling, pain, and redness", "Nausea and vomiting", "Dizziness or fainting", "Difficulty breathing", "Blurred vision"],
    firstAid: [
      "Move the person away from the snake — do NOT try to catch or kill it.",
      "Keep the person calm and as still as possible.",
      "Immobilize the bitten limb below heart level.",
      "Remove rings, watches, and tight clothing from the bitten area before swelling starts.",
      "Mark the edge of swelling with a pen and note the time.",
      "Call 108 or get to a hospital immediately — anti-venom is the only cure.",
      "Apply a broad pressure bandage (if trained) from the bite site upward for limb bites.",
    ],
    dos: [
      "Keep the victim still — movement speeds venom spread.",
      "Keep the bite area below heart level.",
      "Mark and monitor swelling progression every 15 minutes.",
      "Reassure and calm the person.",
      "Note the snake's appearance if safely possible.",
    ],
    donts: [
      "Do NOT cut, suck, or squeeze the wound.",
      "Do NOT apply a tourniquet.",
      "Do NOT apply ice or heat.",
      "Do NOT give alcohol.",
      "Do NOT allow walking if the lower limb is bitten.",
    ],
    callAmbulance: [
      "All snake bites should be treated as emergencies.",
      "Symptoms of envenomation: swelling beyond bite site, breathing difficulty.",
      "Loss of consciousness.",
      "Bite on face, neck, or trunk.",
    ],
  },
  {
    id: "dog-bite",
    name: "Dog Bite",
    icon: Bug,
    category: "Animal Attack",
    severity: "High",
    symptoms: ["Puncture wounds or torn skin", "Bleeding", "Bruising", "Pain and swelling", "Risk of rabies infection"],
    firstAid: [
      "Wash the wound thoroughly with soap and clean running water for at least 10–15 minutes.",
      "Apply an antiseptic (povidone-iodine or alcohol) after washing.",
      "Cover with a clean bandage.",
      "Seek medical attention immediately for anti-rabies vaccination.",
      "If bleeding heavily, apply firm pressure with a clean cloth.",
      "Note the dog's details (owner, vaccination status if known).",
    ],
    dos: [
      "Wash the wound immediately and thoroughly.",
      "Report the bite to local animal control.",
      "Get anti-rabies vaccination within 24 hours of bite.",
      "Get a tetanus booster if not vaccinated in the last 5 years.",
      "Monitor the wound for signs of infection (redness, warmth, pus).",
    ],
    donts: [
      "Do NOT delay washing the wound.",
      "Do NOT close a deep puncture wound — allow it to drain.",
      "Do NOT ignore bites from unknown or unvaccinated dogs.",
      "Do NOT skip the rabies vaccination schedule.",
    ],
    callAmbulance: [
      "Deep wounds or excessive bleeding.",
      "Bite on the face, neck, or hands.",
      "Child bitten by a dog.",
      "Wound shows signs of infection after 24–48 hours.",
      "Stray or wild animal bite where rabies is possible.",
    ],
  },
  {
    id: "electric-shock",
    name: "Electric Shock",
    icon: Zap,
    category: "Electrical",
    severity: "Critical",
    symptoms: ["Burns at entry and exit points", "Muscle pain or contractions", "Irregular heartbeat", "Loss of consciousness", "Difficulty breathing"],
    firstAid: [
      "Do NOT touch the person — you may become electrocuted too.",
      "Switch off the power supply at the fuse box or unplug the source.",
      "If you cannot switch off power, use a dry non-conductive object (wood, plastic) to push the source away.",
      "Once safe, check for breathing — if not breathing, start CPR.",
      "Treat any burns: cool with running water for 10–20 minutes.",
      "Call 108 immediately — all electrical injuries need hospital evaluation.",
      "Keep the person still and warm while waiting for help.",
    ],
    dos: [
      "Ensure YOU are safe before helping the victim.",
      "Use rubber-soled shoes when helping if possible.",
      "Check airway, breathing, and circulation immediately.",
      "Treat electrical burns once safe.",
      "Get to a hospital even if the person seems fine — internal injuries may be hidden.",
    ],
    donts: [
      "Do NOT touch the victim while still in contact with the power source.",
      "Do NOT use wet or metallic objects to move the source.",
      "Do NOT apply ice to burns.",
      "Do NOT assume a 'low voltage' shock is harmless.",
    ],
    callAmbulance: [
      "All electrical shocks — internal injuries are not visible.",
      "Loss of consciousness, even briefly.",
      "Irregular heartbeat or chest pain.",
      "Burns at the entry or exit point.",
      "High-voltage or lightning strike.",
    ],
  },
  {
    id: "flood",
    name: "Flood",
    icon: Droplets,
    category: "Environmental",
    severity: "High",
    symptoms: ["Hypothermia: shivering, confusion", "Drowning risk", "Water-borne infections", "Contamination from sewage"],
    firstAid: [
      "Move to higher ground immediately — do not wait for instructions.",
      "Call 112 or the National Disaster Response Force (NDRF) helpline.",
      "If someone is drowning: throw a rope, belt, or flotation device — do NOT jump in unless trained.",
      "For hypothermia: remove wet clothing, cover with dry blankets, give warm (not hot) drinks if conscious.",
      "Treat wounds with clean water and antiseptic — flood water is heavily contaminated.",
      "Do NOT drink flood water — use boiled or bottled water only.",
    ],
    dos: [
      "Move to the highest point in a building if evacuation is impossible.",
      "Take emergency supplies: water, medications, documents.",
      "Signal for help from a window or rooftop.",
      "Keep emergency numbers saved and accessible.",
    ],
    donts: [
      "Do NOT walk through moving flood water — 6 inches can knock you down.",
      "Do NOT drive through flooded roads.",
      "Do NOT touch electrical equipment in flooded areas.",
      "Do NOT re-enter flood-damaged buildings without inspection.",
    ],
    callAmbulance: [
      "Someone is actively drowning.",
      "Hypothermia (severe shivering, confusion, slow breathing).",
      "Trauma injuries from debris.",
      "Anyone who has been submerged in water.",
    ],
  },
  {
    id: "earthquake",
    name: "Earthquake",
    icon: Wind,
    category: "Environmental",
    severity: "High",
    symptoms: ["Trauma from falling objects", "Crush injuries", "Dust inhalation", "Panic and disorientation"],
    firstAid: [
      "During shaking: DROP, COVER, and HOLD ON — under a sturdy table or against an interior wall.",
      "Stay away from windows, exterior walls, and heavy furniture.",
      "After shaking stops, check yourself and others for injuries.",
      "Evacuate carefully — watch for falling debris and structural damage.",
      "Check for gas leaks: if you smell gas, open windows and leave.",
      "Treat wounds with available first aid — avoid tap water if contaminated.",
      "Listen to emergency broadcasts for updates.",
    ],
    dos: [
      "Stay calm and reassure others.",
      "Check for injuries after the shaking stops.",
      "Use stairs, not elevators.",
      "Help trapped individuals call for rescue — do not attempt without training.",
      "Be prepared for aftershocks.",
    ],
    donts: [
      "Do NOT run outside during shaking — most injuries occur doing this.",
      "Do NOT use candles, matches, or lighters (gas leaks).",
      "Do NOT enter damaged buildings.",
      "Do NOT use landline phones (except 112) to keep lines free.",
    ],
    callAmbulance: [
      "Anyone with serious injuries (bleeding, fractures, unconsciousness).",
      "Crush injury syndrome — even if the person seems okay after release.",
      "Breathing problems from dust inhalation.",
      "Trapped persons — also call fire rescue (101).",
    ],
  },
  {
    id: "building-collapse",
    name: "Building Collapse",
    icon: Wind,
    category: "Environmental",
    severity: "Critical",
    symptoms: ["Entrapment", "Crush injuries", "Fractures", "Bleeding", "Dust inhalation"],
    firstAid: [
      "Call 112 and fire/rescue services (101) immediately.",
      "Do NOT enter a collapsed building — risk of further collapse.",
      "Listen for sounds (voices, tapping) to locate survivors.",
      "Guide survivors to move toward light and sound if possible.",
      "Treat accessible wounds — control bleeding with pressure.",
      "Keep survivors calm and talking — it prevents panic and aids rescue.",
      "Cover survivors with blankets to maintain body temperature.",
    ],
    dos: [
      "Set up a safe perimeter around the collapsed structure.",
      "Direct emergency services to exact location.",
      "Keep bystanders back to allow rescuers space.",
      "Document the structure's pre-collapse state if known.",
    ],
    donts: [
      "Do NOT attempt to rescue without professional equipment.",
      "Do NOT move victims with possible spinal injuries.",
      "Do NOT give water to crush injury victims.",
      "Do NOT turn off gas or electricity unless trained and safe to do so.",
    ],
    callAmbulance: [
      "Immediately — all building collapse incidents.",
      "Anyone with crush injuries — even if conscious and alert.",
      "Suspected spinal injury.",
      "Anyone who was unconscious, even briefly.",
    ],
  },
  {
    id: "gas-leakage",
    name: "Gas Leakage",
    icon: AlertTriangle,
    category: "Hazardous",
    severity: "High",
    symptoms: ["Smell of gas (rotten eggs for LPG)", "Headache, dizziness", "Nausea", "Difficulty breathing", "Hissing sound near gas lines"],
    firstAid: [
      "Do NOT switch any electrical switches ON or OFF — sparks can ignite gas.",
      "Extinguish all flames immediately — do not use lighters or matches.",
      "Open all windows and doors to ventilate the area.",
      "Turn off the gas supply at the main valve or cylinder valve.",
      "Evacuate all people from the building immediately.",
      "Call the gas emergency number and fire services (101) from outside.",
      "For anyone showing symptoms: move to fresh air, loosen clothing, and call 108.",
    ],
    dos: [
      "Evacuate quickly and calmly.",
      "Warn neighbors about the leak.",
      "Stay outdoors until emergency services clear the area.",
      "Call the gas company's emergency line.",
    ],
    donts: [
      "Do NOT use any electrical switches or appliances.",
      "Do NOT use a mobile phone inside the building.",
      "Do NOT use open flames.",
      "Do NOT re-enter until cleared by authorities.",
    ],
    callAmbulance: [
      "Anyone with difficulty breathing, chest pain, or loss of consciousness.",
      "Children or elderly persons exposed to the leak.",
      "Anyone who collapses after exposure.",
    ],
  },
  {
    id: "poisoning",
    name: "Poisoning",
    icon: AlertTriangle,
    category: "Toxic Exposure",
    severity: "Critical",
    symptoms: ["Nausea, vomiting, diarrhea", "Abdominal pain", "Drooling or dry mouth", "Confusion, drowsiness", "Seizures", "Burns around mouth (corrosive ingestion)"],
    firstAid: [
      "Identify the poison if possible — note the container or substance.",
      "Call Poison Control (1800-116-117 in India) or 108 immediately.",
      "If the person is unconscious but breathing, place in recovery position.",
      "If not breathing, begin CPR.",
      "For skin contact: remove contaminated clothing, wash skin with soap and water for 15–20 min.",
      "For eye contact: flush with water for 15–20 min.",
      "Do NOT induce vomiting unless directed by Poison Control.",
    ],
    dos: [
      "Bring the poison container to the hospital.",
      "Note the time and amount ingested.",
      "Keep the person awake and talking.",
      "Follow instructions from Poison Control exactly.",
    ],
    donts: [
      "Do NOT induce vomiting for unknown or corrosive substances.",
      "Do NOT give milk or water unless instructed.",
      "Do NOT wait for symptoms to worsen — act immediately.",
      "Do NOT give food.",
    ],
    callAmbulance: [
      "Loss of consciousness or seizures.",
      "Suspected ingestion of large amounts or highly toxic substances.",
      "Corrosive burns around mouth or on skin.",
      "Child poisoning — always treat as an emergency.",
      "Unknown substance ingestion.",
    ],
  },
  {
    id: "choking",
    name: "Choking",
    icon: Wind,
    category: "Airway",
    severity: "Critical",
    symptoms: ["Inability to speak or cough forcefully", "Clutching the throat (universal choking sign)", "Blue or purple skin (cyanosis)", "High-pitched wheezing", "Loss of consciousness"],
    firstAid: [
      "Ask: 'Are you choking?' — if they can cough, encourage coughing.",
      "If they cannot cough, speak, or breathe: stand behind them and give 5 firm back blows between the shoulder blades.",
      "If back blows fail: perform the Heimlich maneuver — 5 abdominal thrusts (hands clasped above navel, pull firmly upward and inward).",
      "Alternate 5 back blows and 5 abdominal thrusts until the object dislodges.",
      "If the person becomes unconscious: lower them to the ground and call 108.",
      "Begin CPR if not breathing.",
      "For infants (< 1 year): use 5 back blows + 5 chest thrusts (NOT abdominal thrusts).",
    ],
    dos: [
      "Act immediately — choking can cause unconsciousness within minutes.",
      "Reassure the person while acting.",
      "After successful Heimlich maneuver, seek medical evaluation.",
    ],
    donts: [
      "Do NOT perform blind finger sweeps in the mouth.",
      "Do NOT perform abdominal thrusts on infants.",
      "Do NOT slap on the back if they are still coughing effectively.",
      "Do NOT give water while they are still choking.",
    ],
    callAmbulance: [
      "If the object does not dislodge after repeated attempts.",
      "If the person loses consciousness.",
      "All infants and young children who choke.",
      "After successful removal — medical evaluation is always recommended.",
    ],
  },
];

const SEVERITY_CONFIG: Record<Severity, { label: string; className: string }> = {
  Critical: { label: "Critical", className: "bg-red-100 text-red-700 border-red-200" },
  High:     { label: "High",     className: "bg-orange-100 text-orange-700 border-orange-200" },
  Medium:   { label: "Medium",   className: "bg-yellow-100 text-yellow-700 border-yellow-200" },
};

export default function FirstAid() {
  const [selected, setSelected] = useState<EmergencyGuide>(GUIDES[0]);
  const [search, setSearch] = useState("");

  const filtered = GUIDES.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.category.toLowerCase().includes(search.toLowerCase())
  );

  const sev = SEVERITY_CONFIG[selected.severity];
  const SelectedIcon = selected.icon;

  return (
    <AppLayout>
      <div className="flex flex-col gap-4 h-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">First Aid Guide</h1>
          <p className="text-muted-foreground mt-1">
            Select an emergency for step-by-step instructions.
          </p>
        </div>

        {/* Split panel */}
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 min-h-0">

          {/* ── Left: Emergency List ── */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search emergencies…"
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <ScrollArea className="h-[calc(100vh-240px)]">
              <div className="flex flex-col gap-1 pr-2">
                {filtered.map((g) => {
                  const Icon = g.icon;
                  const isActive = selected.id === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setSelected(g)}
                      className={cn(
                        "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "hover:bg-muted/60 text-foreground"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                        isActive ? "bg-white/20" : "bg-muted"
                      )}>
                        <Icon className={cn("w-4 h-4", isActive ? "text-primary-foreground" : "text-muted-foreground")} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm font-semibold truncate", isActive ? "text-primary-foreground" : "")}>{g.name}</p>
                        <p className={cn("text-xs truncate", isActive ? "text-primary-foreground/70" : "text-muted-foreground")}>{g.category}</p>
                      </div>
                      <ChevronRight className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-primary-foreground/70" : "text-muted-foreground/40")} />
                    </button>
                  );
                })}
                {filtered.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-8">No emergencies match your search.</p>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* ── Right: Detail Panel ── */}
          <ScrollArea className="h-[calc(100vh-220px)]">
            <div className="flex flex-col gap-4 pr-1">
              {/* Title bar */}
              <div className="flex items-start gap-4 p-5 rounded-2xl border bg-card">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <SelectedIcon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold">{selected.name}</h2>
                    <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full border", sev.className)}>
                      {sev.label}
                    </span>
                    <Badge variant="outline" className="text-xs">{selected.category}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selected.symptoms.map((s) => (
                      <span key={s} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full border border-border/60">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* First Aid Steps */}
              <Card className="border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <HeartPulse className="w-4 h-4 text-primary" />
                    First Aid Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2">
                    {selected.firstAid.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              {/* Do's and Don'ts */}
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="border-green-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base text-green-700">
                      <CheckCircle2 className="w-4 h-4" />
                      Do's
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {selected.dos.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-red-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base text-red-600">
                      <XCircle className="w-4 h-4" />
                      Don'ts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {selected.donts.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm">
                          <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* When to Call an Ambulance */}
              <Card className="border-destructive/30 bg-destructive/5">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-destructive">
                    <Phone className="w-4 h-4" />
                    When to Call an Ambulance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {selected.callAmbulance.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-destructive/10 border border-destructive/20 px-4 py-3">
                    <Phone className="w-5 h-5 text-destructive flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-destructive">Emergency Numbers</p>
                      <p className="text-xs text-muted-foreground">Ambulance: <strong>108</strong> &nbsp;|&nbsp; Police: <strong>100</strong> &nbsp;|&nbsp; Fire: <strong>101</strong> &nbsp;|&nbsp; All: <strong>112</strong></p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </div>
      </div>
    </AppLayout>
  );
}
