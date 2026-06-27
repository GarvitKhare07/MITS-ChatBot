import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const quickPrompts = [
  { label: "Admissions", prompt: "What is the admission process for B.Tech at MITS?" },
  { label: "Courses", prompt: "What courses and branches are available at MITS?" },
  { label: "Placements", prompt: "What are the latest placement highlights at MITS?" },
  { label: "Contact", prompt: "How can I contact MITS Gwalior?" },
];

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <div className="border-t border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <form onSubmit={handleSubmit} className="mx-auto max-w-5xl px-4 py-4 md:px-6">
        <div className="rounded-[1.75rem] border border-border/70 bg-card/85 p-3 shadow-[0_24px_70px_-55px_rgba(15,23,42,0.6)]">
          <div className="mb-2 flex flex-wrap gap-2 px-2">
            {quickPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSend(item.prompt)}
                disabled={disabled}
                className="rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/35 hover:bg-primary/5 disabled:cursor-not-allowed"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about admissions, courses, events, faculty..."
              className="h-12 flex-1 rounded-full border-border/70 bg-background px-6 text-base"
              disabled={disabled}
              data-testid="input-message"
            />
            <Button
              type="submit"
              size="icon"
              className="h-12 w-12 flex-shrink-0 rounded-full"
              disabled={disabled || !input.trim()}
              data-testid="button-send"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
