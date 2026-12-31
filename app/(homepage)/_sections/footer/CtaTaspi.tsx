'use client';

import { BarChart3, Bell, Brain, CheckCircle2, ListChecks, Send, Sparkles, UserRound, Zap } from 'lucide-react';
import { FONT, T } from '../../_mockups/app/ui';

/* Footer CTA visual: Taspi, the AI agent, clearing a week of admin from one request, with the
   results floating out around the chat as glass chips. A still scene (no script) so it costs nothing
   at the bottom of the page; the chips bob gently unless the visitor prefers reduced motion. */

const ASK = 'Chase every overdue invoice and send me this week’s summary';

const STEPS = [
  { l: 'Found 3 overdue invoices', v: '$4,850' },
  { l: 'Sent a friendly reminder to each client', v: '3 sent' },
  { l: 'Built your weekly summary', v: 'Ready' },
];

const SUMMARY = [
  { l: 'Revenue', v: '$12,480', d: '+18%' },
  { l: 'Tasks done', v: '42', d: '+9' },
  { l: 'New leads', v: '9', d: '+3' },
];

/** The chat card, drawn at 440 x 362 on desktop; below that it is full width and as tall as its content. */
function ChatCard() {
  return (
    <div className="app-ui flex h-full flex-col overflow-hidden rounded-[16px] text-left antialiased" style={{ fontFamily: FONT, color: T.ink, background: T.bg }}>
      <div className="flex h-[52px] shrink-0 items-center gap-[10px] border-b bg-white px-[14px]" style={{ borderColor: T.line }}>
        <span className="relative flex size-[30px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
          <Brain className="size-[15px]" strokeWidth={1.7} />
          <span className="absolute -right-px -bottom-px size-[9px] rounded-full border-2 border-white bg-[#22C55E]" />
        </span>
        <div className="leading-tight">
          <p className="text-[14px] font-semibold">Taspi</p>
          <p className="flex items-center gap-[4px] truncate text-[11px]" style={{ color: T.muted }}>
            AI Agent · <Zap className="size-[10px]" strokeWidth={2} style={{ color: T.blue }} /> working across your workspace
          </p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-[10px] overflow-hidden px-[14px] pt-[12px] pb-[10px]">
        <div className="flex items-start justify-end gap-[7px]">
          <p className="max-w-[290px] rounded-[14px] rounded-br-[5px] bg-[#3B82F6] px-[12px] py-[8px] text-[12.5px] leading-[1.45] text-white">{ASK}</p>
          <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: T.soft, color: T.muted }}>
            <UserRound className="size-[12px]" strokeWidth={1.8} />
          </span>
        </div>

        <div className="flex items-start gap-[7px]">
          <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blueHi }}>
            <Sparkles className="size-[12px]" strokeWidth={1.8} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <div className="rounded-[12px] bg-white px-[11px] py-[8px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              {STEPS.map((s) => (
                <p key={s.l} className="flex items-center gap-[7px] py-[3px] text-[12px]" style={{ color: T.text }}>
                  <CheckCircle2 className="size-[13px] shrink-0" style={{ color: T.green }} strokeWidth={2} />
                  <span className="min-w-0 flex-1 truncate">{s.l}</span>
                  <span className="font-medium" style={{ color: T.ink }}>
                    {s.v}
                  </span>
                </p>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-[6px]">
              {SUMMARY.map((s) => (
                <div key={s.l} className="rounded-[10px] bg-white px-[10px] py-[7px] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <p className="text-[10.5px]" style={{ color: T.muted }}>
                    {s.l}
                  </p>
                  <p className="flex items-baseline gap-[5px]">
                    <span className="text-[15px] font-bold">{s.v}</span>
                    <span className="text-[10.5px] font-medium text-[#16A34A]">{s.d}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t bg-white px-[12px] py-[10px]" style={{ borderColor: T.line }}>
        <div className="flex items-center justify-between rounded-[9px] border px-[11px] py-[8px]" style={{ background: T.soft, borderColor: T.line }}>
          <span className="text-[12.5px]" style={{ color: T.muted }}>
            Ask Taspi anything...
          </span>
          <span className="flex size-[24px] items-center justify-center rounded-[6px] text-white" style={{ background: T.blueHi }}>
            <Send className="size-[12px]" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/** A glass result chip on the dark band. */
function Chip({ icon: I, tint, title, sub, className, delay = 0 }: { icon: typeof Bell; tint: string; title: string; sub: string; className: string; delay?: number }) {
  return (
    <div
      className={`cta-chip absolute hidden items-center gap-2.5 rounded-[12px] border border-white/12 bg-[#0B2A22]/70 py-2 pr-3.5 pl-2 shadow-[0_12px_30px_rgba(0,0,0,0.35)] backdrop-blur-md xl:flex ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="flex size-8 items-center justify-center rounded-[9px]" style={{ background: `${tint}26`, color: tint }}>
        <I className="size-4" strokeWidth={1.8} />
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-medium text-white">{title}</span>
        <span className="block text-[11.5px] text-white/60">{sub}</span>
      </span>
    </div>
  );
}

export default function CtaTaspi() {
  return (
    <div role="img" aria-label="Taspi, the Taskip AI agent, chasing overdue invoices and building a weekly summary from one request" className="relative h-full w-full">
      <style>{`
        @keyframes cta-bob { 0%, 100% { translate: 0 0 } 50% { translate: 0 -6px } }
        @media (prefers-reduced-motion: no-preference) { .cta-chip { animation: cta-bob 6s ease-in-out infinite; } }
      `}</style>
      {/* Halo behind the card */}
      <div aria-hidden className="absolute top-1/2 left-1/2 h-[120%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,178,137,0.35),rgba(0,178,137,0))] blur-2xl" />
      <div className="relative mx-auto w-full max-w-[440px] xl:h-[362px] rounded-[18px] p-[5px] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_30px_70px_rgba(0,0,0,0.5)]" style={{ background: 'linear-gradient(160deg, rgba(94,234,212,0.55), rgba(255,255,255,0.08) 40%, rgba(122,162,255,0.45))' }}>
        <ChatCard />
      </div>
      <Chip icon={Bell} tint="#FBBF24" title="Reminder sent" sub="Acme Corp · $2,100 due" className="top-[78px] -left-[34px] wide:-left-[20px]" />
      <Chip icon={BarChart3} tint="#7AA2FF" title="Weekly summary ready" sub="Shared with your team" className="top-[10px] -right-[18px] wide:right-0" delay={1.5} />
      <Chip icon={ListChecks} tint="#5EEAD4" title="42 tasks closed" sub="This week, all projects" className="bottom-[34px] -left-[34px] wide:-left-[20px]" delay={3} />
    </div>
  );
}
