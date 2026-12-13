import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListGeminiConversations, useCreateGeminiConversation, useListGeminiMessages } from "@workspace/api-client-react";
import { Plus, Send, Activity, AlertCircle, Phone, CheckCircle2, MessageSquare, Loader2, Bot, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "model"; content: string };
type Analysis = {
  emergencyType: string; severity: string; severityLevel: number; confidence: number;
  immediateActions: string[]; firstAid: string[]; doNots: string[];
  callAmbulance: boolean; callPolice: boolean; callFireStation: boolean;
  emergencyNumbers: { ambulance: string; police: string; fireStation: string };
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const SEV_STYLES: Record<string, string> = {
  critical: "bg-red-600 text-white",
  high:     "bg-orange-500 text-white",
  medium:   "bg-yellow-500 text-black",
  low:      "bg-green-500 text-white",
};

export default function Chat() {
  const [activeConversationId, setActiveConversationId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: conversations, refetch: refetchConversations } = useListGeminiConversations();
  const { data: historyMessages } = useListGeminiMessages(activeConversationId as number, {
    query: { enabled: !!activeConversationId, queryKey: [`/api/gemini/conversations/${activeConversationId}/messages`] }
  });
  const createConversation = useCreateGeminiConversation();

  useEffect(() => {
    if (historyMessages && historyMessages.length > 0) {
      setLocalMessages(historyMessages.map(m => ({ role: m.role as "user" | "model", content: m.content })));
    } else {
      setLocalMessages([]);
    }
  }, [historyMessages, activeConversationId]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [localMessages, isStreaming]);

  const handleCreateNew = () => {
    createConversation.mutate({ data: { title: "New Emergency Chat" } }, {
      onSuccess: (conv) => {
        setActiveConversationId(conv.id);
        setLocalMessages([]);
        setAnalysis(null);
        refetchConversations();
      }
    });
  };

  useEffect(() => {
    if (activeConversationId === null && conversations && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
    }
  }, [conversations, activeConversationId]);

  const fetchAnalysis = async (message: string) => {
    try {
      const res = await fetch(`${BASE}/api/gemini/analyze-emergency`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (res.ok) setAnalysis(await res.json());
    } catch { /* silent */ }
  };

  const handleSend = async () => {
    if (!input.trim() || !activeConversationId || isStreaming) return;
    const userMsg = input.trim();
    setInput("");
    setLocalMessages(prev => [...prev, { role: "user", content: userMsg }, { role: "model", content: "" }]);
    setIsStreaming(true);
    fetchAnalysis(userMsg);
    try {
      const response = await fetch(`${BASE}/api/gemini/conversations/${activeConversationId}/messages`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMsg }),
      });
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader");
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                setLocalMessages(prev => {
                  const msgs = [...prev];
                  const last = msgs[msgs.length - 1];
                  if (last.role === "model") last.content += data.content;
                  return msgs;
                });
              }
            } catch { /* ignore */ }
          }
        }
      }
    } catch { /* silent */ } finally {
      setIsStreaming(false);
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row gap-4 h-[calc(100vh-5rem)]">

        {/* ── Main Chat Area ── */}
        <div className="flex-1 flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b bg-muted/20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-bold text-base leading-tight">Emergency Assistant</h2>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                  AI-powered · Always available
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleCreateNew} className="gap-1.5 text-xs h-8">
              <Plus className="w-3.5 h-3.5" /> New Chat
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4" ref={scrollRef}>
            {localMessages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 opacity-60 my-auto">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">Describe your emergency</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mt-1">
                    Provide details about the situation — location, injuries, hazards — and I'll guide you step by step.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 justify-center max-w-sm mt-2">
                  {["Heart attack nearby", "Someone is unconscious", "Chemical burn on skin", "Snake bit me"].map(q => (
                    <button
                      key={q}
                      className="text-xs px-3 py-1.5 rounded-full bg-muted border border-border hover:bg-muted/80 transition-colors"
                      onClick={() => setInput(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              localMessages.map((msg, idx) => (
                <div key={idx} className={cn("flex gap-2.5", msg.role === "user" ? "justify-end" : "justify-start")}>
                  {msg.role === "model" && (
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-muted border border-border rounded-tl-sm text-foreground"
                  )}>
                    {msg.content || (isStreaming && idx === localMessages.length - 1
                      ? <span className="flex items-center gap-1.5 text-muted-foreground text-xs"><Loader2 className="w-3 h-3 animate-spin" /> Thinking…</span>
                      : "")}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Input Bar */}
          <div className="px-4 py-3 border-t bg-background/80 backdrop-blur">
            <div className="relative flex items-center gap-2 max-w-3xl mx-auto">
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Describe your emergency…"
                className="rounded-full pr-12 h-11 text-sm border-primary/20 focus-visible:ring-primary shadow-sm"
                disabled={isStreaming || !activeConversationId}
              />
              <Button
                onClick={handleSend}
                disabled={isStreaming || !input.trim() || !activeConversationId}
                size="icon"
                className="absolute right-1 top-1 h-9 w-9 rounded-full bg-primary hover:bg-primary/90 shadow-sm"
              >
                {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* ── Analysis Sidebar ── */}
        <div className="w-full md:w-72 flex flex-col gap-3 overflow-hidden">
          {/* Conversation list */}
          {conversations && conversations.length > 0 && (
            <div className="rounded-2xl border bg-card p-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-1 mb-2">Sessions</p>
              <div className="space-y-1">
                {conversations.slice(0, 5).map(c => (
                  <button
                    key={c.id}
                    onClick={() => { setActiveConversationId(c.id); setAnalysis(null); }}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition-colors",
                      activeConversationId === c.id ? "bg-primary/10 text-primary font-semibold" : "hover:bg-muted text-muted-foreground"
                    )}
                  >
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{c.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Live Analysis */}
          <div className="flex-1 rounded-2xl border bg-card overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b bg-muted/20">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Live Analysis
              </p>
            </div>
            <ScrollArea className="flex-1">
              {analysis ? (
                <div className="p-4 space-y-5">
                  {/* Type + Severity */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm leading-snug">{analysis.emergencyType}</h3>
                      <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0", SEV_STYLES[analysis.severity?.toLowerCase()] ?? "bg-muted text-foreground")}>
                        {analysis.severity}
                      </span>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>AI Confidence</span><span>{analysis.confidence}%</span>
                      </div>
                      <Progress value={analysis.confidence} className="h-1.5" />
                    </div>
                  </div>

                  {/* Emergency Calls */}
                  {(analysis.callAmbulance || analysis.callPolice || analysis.callFireStation) && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold flex items-center gap-1.5 text-destructive">
                        <Phone className="w-3.5 h-3.5" /> Call Now
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {analysis.callAmbulance && (
                          <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-center py-2 text-xs font-bold">
                            🚑 {analysis.emergencyNumbers.ambulance}
                          </div>
                        )}
                        {analysis.callPolice && (
                          <div className="rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-center py-2 text-xs font-bold">
                            🚓 {analysis.emergencyNumbers.police}
                          </div>
                        )}
                        {analysis.callFireStation && (
                          <div className="rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-center py-2 text-xs font-bold">
                            🚒 {analysis.emergencyNumbers.fireStation}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Immediate Actions */}
                  {analysis.immediateActions.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold flex items-center gap-1.5 text-green-700">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Immediate Actions
                      </p>
                      <ul className="space-y-1.5">
                        {analysis.immediateActions.map((a, i) => (
                          <li key={i} className="text-xs bg-green-50 border border-green-100 text-green-800 rounded-lg px-3 py-2">{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Do Nots */}
                  {analysis.doNots.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold flex items-center gap-1.5 text-destructive">
                        <AlertCircle className="w-3.5 h-3.5" /> Do NOT Do
                      </p>
                      <ul className="space-y-1.5">
                        {analysis.doNots.map((a, i) => (
                          <li key={i} className="text-xs bg-red-50 border border-red-100 text-red-700 rounded-lg px-3 py-2">{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 text-center text-muted-foreground flex flex-col items-center gap-2 h-full justify-center">
                  <Activity className="w-8 h-8 opacity-20" />
                  <p className="text-xs leading-relaxed">Analysis will appear here once you describe the emergency.</p>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
