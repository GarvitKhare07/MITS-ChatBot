import { useState } from "react";
import { Message } from "@shared/schema";
import { Bot, User, Link2, Copy, RotateCcw, Check } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

function FormattedBotMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  const summary = lines[0];
  const bullets = lines.slice(1).filter((line) => line.trim().match(/^\d+\./));

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/75">
          Assistant Summary
        </p>
        <p className="mt-2 text-lg font-semibold leading-8 text-foreground">
          {summary}
        </p>
      </div>
      {bullets.length > 0 && (
        <div className="rounded-2xl border border-border/70 bg-background/65 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Key Details
          </p>
          <ul className="mt-3 space-y-3 text-[15px] leading-7 text-foreground/95">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary/70" />
                <span>{bullet.replace(/^\d+\.\s*/, "")}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface MessageBubbleModernProps {
  message: Message;
  onRetry?: (content: string) => void;
  canRetry?: boolean;
}

export function MessageBubbleModern({
  message,
  onRetry,
  canRetry = false,
}: MessageBubbleModernProps) {
  const isBot = message.role === "assistant";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!navigator?.clipboard) return;

    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`flex gap-4 ${isBot ? "justify-start" : "justify-end"}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      {isBot && (
        <Avatar className="h-10 w-10 flex-shrink-0 ring-1 ring-border/70" data-testid="avatar-bot">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`flex max-w-3xl flex-col gap-2 ${isBot ? "" : "items-end"}`}>
        <div
          className={`rounded-[1.75rem] px-5 py-4 md:px-6 md:py-5 ${
            isBot
              ? "border border-border/70 bg-card/90 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.55)]"
              : "bg-primary text-primary-foreground shadow-[0_20px_50px_-30px_rgba(12,74,110,0.85)]"
          }`}
          data-testid={`bubble-${message.role}`}
        >
          {isBot ? (
            <FormattedBotMessage content={message.content} />
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground/75">
                Your Question
              </p>
              <div className="text-base font-medium leading-7">{message.content}</div>
            </div>
          )}

          {isBot && message.sources && message.sources.length > 0 && (
            <div className="mt-5 border-t border-border/70 pt-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <Link2 className="h-4 w-4 text-primary" />
                Sources
              </div>
              <div className="flex flex-col gap-2">
                {message.sources.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-border/60 bg-background/75 px-4 py-3 text-sm text-foreground transition-colors hover:border-primary/35 hover:bg-primary/5"
                    data-testid={`source-link-${idx}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{source.title}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          Source {idx + 1}
                        </p>
                      </div>
                      <span className="text-xs text-primary transition-transform group-hover:translate-x-0.5">
                        {new URL(source.url).hostname}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <time className="px-2 text-xs text-muted-foreground" data-testid="message-timestamp">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
        <div className="flex items-center gap-2 px-2">
          {isBot ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-8 rounded-full px-3 text-xs text-muted-foreground"
            >
              {copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onRetry?.(message.content)}
              disabled={!canRetry}
              className="h-8 rounded-full px-3 text-xs text-muted-foreground"
            >
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Ask Again
            </Button>
          )}
        </div>
      </div>

      {!isBot && (
        <Avatar className="h-10 w-10 flex-shrink-0 ring-1 ring-border/70" data-testid="avatar-user">
          <AvatarFallback className="bg-secondary text-secondary-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
