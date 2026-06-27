import {
  GraduationCap,
  BookOpen,
  Calendar,
  Mail,
  MapPin,
  Users,
  Building2,
  Briefcase,
  Coffee,
  ArrowRight,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EmptyStateProps {
  onQuestionClick: (question: string) => void;
}

const exampleQuestions = [
  {
    icon: GraduationCap,
    text: "What are the admission requirements?",
    question: "What are the admission requirements for B.Tech at MITS?",
  },
  {
    icon: BookOpen,
    text: "Tell me about courses offered",
    question: "What courses and programs are offered at MITS?",
  },
  {
    icon: Calendar,
    text: "Important dates and events",
    question: "What are the important academic dates and upcoming events at MITS?",
  },
  {
    icon: Mail,
    text: "How do I contact the college?",
    question: "What is the contact information for MITS Gwalior?",
  },
];

const quickActions = [
  { label: "Admissions", icon: GraduationCap, question: "Tell me about the admission process for B.Tech" },
  { label: "Contact Info", icon: Mail, question: "How can I contact MITS Gwalior?" },
  { label: "Departments", icon: Building2, question: "What departments and branches are available?" },
  { label: "Placements", icon: Briefcase, question: "What are the placement statistics and top recruiters?" },
  { label: "Facilities", icon: MapPin, question: "What facilities are available on campus?" },
  { label: "Campus Life", icon: Coffee, question: "What is campus life like at MITS? Tell me about student activities and culture" },
  { label: "Fee Structure", icon: BookOpen, question: "What is the fee structure for B.Tech programs?" },
  { label: "Hostel", icon: Users, question: "Tell me about hostel facilities and accommodation" },
];

export function EmptyState({ onQuestionClick }: EmptyStateProps) {
  return (
    <div className="mx-auto flex h-full w-full max-w-6xl items-center px-4 py-8 md:px-6 md:py-12" data-testid="empty-state">
      <div className="grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)] md:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <ShieldCheck className="h-4 w-4" />
            Official-info chat experience
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-primary text-primary-foreground shadow-[0_24px_60px_-30px_rgba(12,74,110,0.85)]">
              <GraduationCap className="h-10 w-10" />
            </div>
            <div className="space-y-3">
              <h1 className="max-w-2xl font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl">
                A smarter front desk for MITS questions
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                Ask about admissions, courses, placements, facilities, office
                contacts, and campus details. Answers are shaped to be quick to
                scan and grounded in your institute knowledge base.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
              <Clock3 className="h-5 w-5 text-primary" />
              <p className="mt-3 text-sm font-semibold">Fast answers</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Built for repeated student queries and quick follow-ups.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
              <Building2 className="h-5 w-5 text-primary" />
              <p className="mt-3 text-sm font-semibold">Institute-first</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Focused on official campus, academic, and support information.
              </p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
              <Mail className="h-5 w-5 text-primary" />
              <p className="mt-3 text-sm font-semibold">Source-backed</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Important answers can include useful pages and contact links.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/75">
                  Start With
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Popular questions</h2>
              </div>
              <Badge variant="secondary" className="rounded-full px-3 py-1.5 text-xs font-semibold">
                Tap to ask
              </Badge>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {exampleQuestions.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={idx}
                    className="group cursor-pointer rounded-[1.5rem] border border-border/70 bg-background/75 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_18px_40px_-28px_rgba(12,74,110,0.6)]"
                    onClick={() => onQuestionClick(item.question)}
                    data-testid={`example-question-${idx}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold leading-snug text-foreground">
                          {item.text}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {item.question}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border/70 bg-card/80 p-6">
            <p className="text-sm font-semibold text-foreground">Quick categories</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="cursor-pointer rounded-full border border-border/60 bg-background/80 px-4 py-2.5 text-sm font-medium transition-all hover:border-primary/35 hover:bg-primary/5"
                    onClick={() => onQuestionClick(action.question)}
                    data-testid={`quick-action-${idx}`}
                  >
                    <Icon className="mr-2 h-3.5 w-3.5" />
                    <span>{action.label}</span>
                  </Badge>
                );
              })}
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Use these as shortcuts for common student and visitor questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
