import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageSquare,
  X,
  Send,
  Mic,
  MicOff,
  Phone,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronDown,
  Activity,
  ShieldAlert,
  Minimize2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

type Analysis = {
  emergencyType: string;
  severity: string;
  severityLevel: number;
  confidence: number;
  immediateActions: string[];
  firstAid: string[];
  doNots: string[];
  callAmbulance: boolean;
  callPolice: boolean;
  callFireStation: boolean;
  emergencyNumbers: { ambulance: string; police: string; fireStation: string };
  summary: string;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  analysis?: Analysis | null;
  streaming?: boolean;
};

const EMERGENCY_KEYWORDS = [
  "heart attack", "cardiac", "chest pain",
  "fire", "burning", "smoke",
  "accident", "crash", "collision",
  "snake", "bite", "venom",
  "electric", "shock", "electrocution",
  "flood", "drowning", "water",
  "gas", "leak", "explosion",
  "unconscious", "not breathing", "choking",
  "bleeding", "wound", "injury",
];

function severityColor(sev: string) {
  switch (sev?.toLowerCase()) {
    case "critical": return "bg-red-600 text-white";
    case "high":     return "bg-orange-500 text-white";
    case "medium":   return "bg-yellow-500 text-black";
    case "low":      return "bg-green-500 text-white";
    default:         return "bg-gray-500 text-white";
  }
}

function severityBorder(sev: string) {
  switch (sev?.toLowerCase()) {
    case "critical": return "border-red-500 bg-red-500/5";
    case "high":     return "border-orange-500 bg-orange-500/5";
    case "medium":   return "border-yellow-500 bg-yellow-500/5";
    case "low":      return "border-green-500 bg-green-500/5";
    default:         return "border-border bg-muted/30";
  }
}

function AnalysisCard({ analysis }: { analysis: Analysis }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={cn("rounded-xl border-2 overflow-hidden text-sm mt-2", severityBorder(analysis.severity))}>
      {/* Header */}
      <button
        className="w-full flex items-center justify-between px-3 py-2.5 bg-background/80 hover:bg-muted/40 transition-colors"
        onClick={() => setExpanded(p => !p)}
      >
        <div className="flex items-center gap-2 font-semibold">
          <ShieldAlert className="w-4 h-4 text-primary" />
          <span>{analysis.emergencyType}</span>
          <Badge className={cn("text-[10px] px-1.5 py-0 leading-5", severityColor(analysis.severity))}>
            {analysis.severity}
          </Badge>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
      </button>

      {expanded && (
        <div className="px-3 py-2 space-y-3 bg-background/60">
          {/* Summary */}
          {analysis.summary && (
            <p className="text-muted-foreground text-xs leading-relaxed">{analysis.summary}</p>
          )}

          {/* Call Buttons */}
          {(analysis.callAmbulance || analysis.callPolice || analysis.callFireStation) && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-destructive flex items-center gap-1">
                <Phone className="w-3 h-3" /> Call Now
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.callAmbulance && (
                  <a
                    href={`tel:${analysis.emergencyNumbers.ambulance}`}
                    className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-700 transition-colors"
                  >
                    🚑 Ambulance · {analysis.emergencyNumbers.ambulance}
                  </a>
                )}
                {analysis.callPolice && (
                  <a
                    href={`tel:${analysis.emergencyNumbers.police}`}
                    className="flex items-center gap-1 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-blue-700 transition-colors"
                  >
                    🚓 Police · {analysis.emergencyNumbers.police}
                  </a>
                )}
                {analysis.callFireStation && (
                  <a
                    href={`tel:${analysis.emergencyNumbers.fireStation}`}
                    className="flex items-center gap-1 bg-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-orange-700 transition-colors"
                  >
                    🚒 Fire · {analysis.emergencyNumbers.fireStation}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Immediate Actions */}
          {analysis.immediateActions?.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-primary flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Do This Now
              </p>
              <ul className="space-y-1">
                {analysis.immediateActions.map((a, i) => (
                  <li key={i} className="flex gap-1.5 text-xs text-foreground/80">
                    <span className="text-primary font-bold mt-px">{i + 1}.</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* First Aid */}
          {analysis.firstAid?.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold flex items-center gap-1">
                <Activity className="w-3 h-3 text-primary" /> First Aid Steps
              </p>
              <ul className="space-y-1">
                {analysis.firstAid.map((step, i) => (
                  <li key={i} className="flex gap-1.5 text-xs text-foreground/80">
                    <span className="text-muted-foreground font-bold mt-px">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Do NOTs */}
          {analysis.doNots?.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-destructive flex items-center gap-1">
                <XCircle className="w-3 h-3" /> Do NOT
              </p>
              <ul className="space-y-1">
                {analysis.doNots.map((d, i) => (
                  <li key={i} className="flex gap-1.5 text-xs text-destructive/80">
                    <span className="font-bold mt-px">✗</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-0.5">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-primary/60 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "👋 Hello! I'm your AI Emergency Response Assistant.\n\nDescribe any emergency — like **heart attack**, **fire**, **snake bite**, **accident**, **electric shock**, **flood**, or **gas leak** — and I'll instantly guide you with first-aid steps and emergency contacts.\n\nYou can also tap 🎤 to speak.",
};

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function EmergencyChatbot() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [pulse, setPulse] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, minimized]);

  const getOrCreateConversation = useCallback(async (): Promise<number> => {
    if (conversationId) return conversationId;
    const res = await fetch(`${BASE}/api/gemini/conversations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Emergency Chat" }),
    });
    const data = await res.json();
    setConversationId(data.id);
    return data.id;
  }, [conversationId]);

  const analyzeEmergency = useCallback(async (message: string): Promise<Analysis | null> => {
    const hasKeyword = EMERGENCY_KEYWORDS.some(k => message.toLowerCase().includes(k));
    if (!hasKeyword) return null;
    try {
      const res = await fetch(`${BASE}/api/gemini/analyze-emergency`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };

    const assistantId = `a-${Date.now()}`;
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      streaming: true,
    };

    setMessages(prev => [...prev, userMsg, assistantMsg]);
    setInput("");
    setIsStreaming(true);

    const [convId, analysis] = await Promise.all([
      getOrCreateConversation(),
      analyzeEmergency(text.trim()),
    ]);

    try {
      const response = await fetch(`${BASE}/api/gemini/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text.trim() }),
      });

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader");

      const decoder = new TextDecoder();
      let buffer = "";
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.content) {
              fullContent += data.content;
              setMessages(prev =>
                prev.map(m =>
                  m.id === assistantId
                    ? { ...m, content: fullContent }
                    : m
                )
              );
            }
          } catch { /* ignore parse errors */ }
        }
      }

      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId
            ? { ...m, content: fullContent, streaming: false, analysis }
            : m
        )
      );
    } catch {
      setMessages(prev =>
        prev.map(m =>
          m.id === assistantId
            ? { ...m, content: "Sorry, I couldn't reach the AI service. Please try again.", streaming: false }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [isStreaming, getOrCreateConversation, analyzeEmergency]);

  const toggleVoice = useCallback(() => {
    const SpeechRec = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert("Voice input is not supported in this browser. Please use Chrome.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "en-IN";
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((r: any) => r[0].transcript)
        .join("");
      setInput(transcript);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onerror = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
    rec.start();
    setIsListening(true);
  }, [isListening]);

  const handleOpen = () => {
    setOpen(true);
    setMinimized(false);
    setPulse(false);
  };

  function renderMessageContent(content: string) {
    return content.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1
        ? <strong key={i}>{part}</strong>
        : <span key={i}>{part}</span>
    );
  }

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={handleOpen}
          className={cn(
            "fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/30",
            pulse && "animate-bounce"
          )}
          aria-label="Open Emergency Chatbot"
        >
          <div className="relative">
            <MessageSquare className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-primary animate-pulse" />
          </div>
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div
          className={cn(
            "fixed bottom-6 right-6 z-50 flex flex-col bg-background border border-border rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden",
            minimized
              ? "w-72 h-14"
              : "w-[380px] h-[580px] sm:w-[400px] sm:h-[600px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground flex-shrink-0">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm leading-none">Emergency AI</p>
              <p className="text-xs text-primary-foreground/70 mt-0.5">Powered by Gemini</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMinimized(p => !p)}
                className="p-1.5 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label={minimized ? "Expand" : "Minimize"}
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Quick Suggestions */}
              <div className="flex gap-2 px-3 py-2 overflow-x-auto scrollbar-hide bg-muted/30 border-b border-border flex-shrink-0">
                {["Heart Attack", "Fire", "Snake Bite", "Road Accident", "Gas Leak", "Electric Shock", "Flood"].map(tag => (
                  <button
                    key={tag}
                    onClick={() => sendMessage(`I need help with a ${tag.toLowerCase()} emergency`)}
                    disabled={isStreaming}
                    className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium border border-primary/20 disabled:opacity-40"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-3 py-3 space-y-3 scroll-smooth"
              >
                {messages.map(msg => (
                  <div key={msg.id} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[90%]", msg.role === "assistant" && "space-y-0.5")}>
                      {msg.role === "assistant" && (
                        <div className="flex items-center gap-1.5 mb-1 ml-1">
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <ShieldAlert className="w-3 h-3 text-primary-foreground" />
                          </div>
                          <span className="text-xs text-muted-foreground font-medium">Emergency AI</span>
                        </div>
                      )}

                      <div
                        className={cn(
                          "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                          msg.role === "user"
                            ? "bg-primary text-primary-foreground rounded-tr-sm"
                            : "bg-muted/60 text-foreground rounded-tl-sm border border-border/60"
                        )}
                      >
                        {msg.streaming && !msg.content
                          ? <TypingDots />
                          : <span className="whitespace-pre-wrap break-words">{renderMessageContent(msg.content)}</span>
                        }
                      </div>

                      {/* Analysis Card */}
                      {msg.role === "assistant" && msg.analysis && !msg.streaming && (
                        <AnalysisCard analysis={msg.analysis} />
                      )}
                    </div>
                  </div>
                ))}

                {/* Sign-in nudge after first real message */}
                {messages.length >= 3 && (
                  <div className="text-center">
                    <a
                      href="/sign-up"
                      className="text-xs text-primary underline underline-offset-2 hover:text-primary/80"
                    >
                      Sign up to save your emergency chat history →
                    </a>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-border flex-shrink-0 bg-background">
                {isListening && (
                  <div className="flex items-center gap-2 mb-2 px-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Listening… speak your emergency</span>
                  </div>
                )}
                <div className="flex gap-2 items-center">
                  <div className="relative flex-1">
                    <Input
                      ref={inputRef}
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                      placeholder="Describe your emergency…"
                      className="pr-10 rounded-full text-sm border-border/60 focus-visible:ring-primary/40"
                      disabled={isStreaming}
                    />
                  </div>

                  <Button
                    type="button"
                    size="icon"
                    variant={isListening ? "destructive" : "outline"}
                    onClick={toggleVoice}
                    className="rounded-full w-9 h-9 flex-shrink-0"
                    disabled={isStreaming}
                    title={isListening ? "Stop listening" : "Voice input"}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button>

                  <Button
                    type="button"
                    size="icon"
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || isStreaming}
                    className="rounded-full w-9 h-9 bg-primary hover:bg-primary/90 flex-shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
