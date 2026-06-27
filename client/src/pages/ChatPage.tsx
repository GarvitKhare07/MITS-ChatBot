import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { MessageBubbleModern } from "@/components/MessageBubbleModern";
import { ChatInput } from "@/components/ChatInput";
import { EmptyState } from "@/components/EmptyState";
import { TypingIndicator } from "@/components/TypingIndicator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Message, ChatResponse } from "@shared/schema";
import {
  GraduationCap,
  Moon,
  Sun,
  MessageSquarePlus,
  Building2,
  Briefcase,
  Phone,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

const SESSION_STORAGE_KEY = "mits-chat-session-id";
const SESSION_LIST_STORAGE_KEY = "mits-chat-sessions";

type SessionPreview = {
  id: string;
  title: string;
  updatedAt: string;
};

function getStoredSessions(): SessionPreview[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(SESSION_LIST_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionPreview[]) : [];
  } catch {
    return [];
  }
}

function saveStoredSessions(sessions: SessionPreview[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SESSION_LIST_STORAGE_KEY, JSON.stringify(sessions));
}

function upsertSessionPreview(id: string, title: string) {
  const next = [
    { id, title, updatedAt: new Date().toISOString() },
    ...getStoredSessions().filter((session) => session.id !== id),
  ].slice(0, 8);

  saveStoredSessions(next);
  return next;
}

const knowledgeCards = [
  {
    icon: Building2,
    label: "Institute Info",
    value: "Departments, facilities, contacts",
  },
  {
    icon: Briefcase,
    label: "Career Support",
    value: "Placements, recruiters, training",
  },
  {
    icon: Phone,
    label: "Fast Help",
    value: "Office hours, admissions, reach-outs",
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(() => {
    return localStorage.getItem(SESSION_STORAGE_KEY);
  });
  const [recentSessions, setRecentSessions] = useState<SessionPreview[]>(() =>
    getStoredSessions(),
  );
  const [pendingSessionTitle, setPendingSessionTitle] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const { isLoading: isLoadingHistory } = useQuery({
    queryKey: ["/api/history", sessionId],
    enabled: !!sessionId,
    queryFn: async () => {
      if (!sessionId) return [];
      const response = await fetch(`/api/history/${sessionId}`);
      if (!response.ok) throw new Error("Failed to load history");
      const data: Message[] = await response.json();
      setMessages(data);
      return data;
    },
  });

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", {
        message,
        sessionId: sessionId || undefined,
      });
      const data: ChatResponse = await response.json();
      return data;
    },
    onSuccess: (data) => {
      setMessages((prev) => [...prev, data.message]);

      const previewTitle =
        pendingSessionTitle ||
        messages.find((message) => message.role === "user")?.content ||
        "New conversation";

      if (data.sessionId && data.sessionId !== sessionId) {
        setSessionId(data.sessionId);
        localStorage.setItem(SESSION_STORAGE_KEY, data.sessionId);
        setRecentSessions(
          upsertSessionPreview(
            data.sessionId,
            previewTitle.slice(0, 60),
          ),
        );
      } else if (data.sessionId) {
        setRecentSessions(
          upsertSessionPreview(
            data.sessionId,
            previewTitle.slice(0, 60),
          ),
        );
      }

      setPendingSessionTitle(null);
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
      });
    },
  });

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setPendingSessionTitle((current) => current || content);
    chatMutation.mutate(content);
  };

  const handleNewChat = () => {
    setMessages([]);
    setSessionId(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const handleResumeChat = (targetSessionId: string) => {
    setSessionId(targetSessionId);
    localStorage.setItem(SESSION_STORAGE_KEY, targetSessionId);
    setMessages([]);
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <aside className="hidden w-[320px] flex-col border-r border-border/70 bg-sidebar/70 backdrop-blur xl:flex">
        <div className="border-b border-border/70 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary shadow-[0_18px_40px_-24px_rgba(12,74,110,0.9)]">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/80">
                Institute Assistant
              </p>
              <h1 className="font-serif text-2xl font-bold" data-testid="text-title">
                MITS Chat
              </h1>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            A campus-ready assistant for admissions, departments, facilities,
            placements, and official institute contacts.
          </p>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div className="rounded-3xl border border-border/70 bg-card/80 p-5 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.55)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/75">
                  Knowledge Mode
                </p>
                <h2 className="mt-2 text-lg font-semibold">
                  Built for institute questions
                </h2>
              </div>
              <Sparkles className="mt-1 h-5 w-5 text-primary" />
            </div>
            <div className="mt-4 space-y-3">
              {knowledgeCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/70 px-4 py-3"
                  >
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{card.label}</p>
                      <p className="text-sm text-muted-foreground">{card.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-border/70 bg-card/65 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Trusted Answer Style
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Responses are shaped for quick scanning, with concise summaries and
              source-backed follow-up details.
            </p>
          </div>
        </div>
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="hero-mesh pointer-events-none absolute inset-0" />

        <header className="relative z-10 flex h-20 flex-shrink-0 items-center justify-between border-b border-border/70 bg-background/80 px-4 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary shadow-[0_18px_40px_-24px_rgba(12,74,110,0.9)] xl:hidden">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/75">
                Madhav Institute of Technology & Science
              </p>
              <h2 className="font-serif text-xl font-bold text-foreground">
                Ask about campus, admissions, and student support
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleNewChat}
                data-testid="button-new-chat"
                className="gap-2 rounded-full border-border/70 bg-background/80 px-4"
              >
                <MessageSquarePlus className="h-4 w-4" />
                <span className="hidden sm:inline">New Chat</span>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              data-testid="button-theme-toggle"
              className="rounded-full"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>
        </header>

        <main className="relative z-10 flex min-h-0 flex-1 flex-col">
          {messages.length === 0 && !isLoadingHistory ? (
            <EmptyState onQuestionClick={handleSendMessage} />
          ) : (
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto flex max-w-5xl gap-6 px-4 py-8 md:px-6">
                <div className="hidden w-56 flex-col gap-3 lg:flex">
                  <div className="rounded-3xl border border-border/70 bg-card/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/75">
                      Session
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      {sessionId ? "Conversation saved in this browser" : "Fresh conversation"}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Keep asking follow-ups and the assistant will answer in the
                      same context.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-border/70 bg-card/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/75">
                      Focus Areas
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Admissions", "Departments", "Placements", "Facilities"].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-border/70 bg-card/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/75">
                      Recent Chats
                    </p>
                    <div className="mt-3 space-y-2">
                      {recentSessions.length > 0 ? (
                        recentSessions.map((session) => (
                          <button
                            key={session.id}
                            type="button"
                            onClick={() => handleResumeChat(session.id)}
                            className={`w-full rounded-2xl border px-3 py-2 text-left transition-colors ${
                              session.id === sessionId
                                ? "border-primary/35 bg-primary/10"
                                : "border-border/60 bg-background/80 hover:border-primary/25 hover:bg-primary/5"
                            }`}
                          >
                            <p className="line-clamp-2 text-sm font-medium text-foreground">
                              {session.title}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {new Date(session.updatedAt).toLocaleDateString()}
                            </p>
                          </button>
                        ))
                      ) : (
                        <p className="text-sm leading-6 text-muted-foreground">
                          Your recent chats will appear here after you start asking questions.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  {isLoadingHistory ? (
                    <div className="flex items-center justify-center py-12">
                      <TypingIndicator />
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {messages.map((message) => (
                        <MessageBubbleModern
                          key={message.id}
                          message={message}
                          onRetry={handleSendMessage}
                          canRetry={!chatMutation.isPending}
                        />
                      ))}
                      {chatMutation.isPending && <TypingIndicator />}
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
            </div>
          )}
        </main>

        <div className="relative z-10">
          <ChatInput onSend={handleSendMessage} disabled={chatMutation.isPending} />
        </div>
      </div>
    </div>
  );
}
