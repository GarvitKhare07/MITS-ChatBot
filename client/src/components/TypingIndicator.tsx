import { Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TypingIndicator() {
  return (
    <div className="flex gap-4 justify-start" data-testid="typing-indicator">
      <Avatar className="h-10 w-10 flex-shrink-0 ring-1 ring-border/70">
        <AvatarFallback className="bg-primary text-primary-foreground">
          <Bot className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      
      <div className="max-w-2xl rounded-[1.75rem] border border-border/70 bg-card/90 px-6 py-5 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.55)]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Preparing answer
        </p>
        <div className="mt-3 flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="h-2.5 w-2.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="h-2.5 w-2.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}
