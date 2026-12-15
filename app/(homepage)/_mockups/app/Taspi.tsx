'use client';

import { BarChart3, Brain, CheckCircle2, ChevronDown, ExternalLink, FileText, Headset, History, ListChecks, RefreshCw, Send, Sparkles, ThumbsDown, ThumbsUp, TrendingUp, UserRound, X, Zap } from 'lucide-react';
import { Spinner } from '../kit';
import { FONT, T, rise } from './ui';

/* Taspi, the AI agent side panel of the redesigned app (measured at 460px wide). */

export const ASK = 'Create an invoice for Acme Corp for last month’s design work';
export const REPLY = 'Done. I pulled last month’s tracked hours for Acme Corp and drafted the invoice. Review it before you send.';

export const LINES = [
  { l: 'Brand identity design', v: '$1,400' },
  { l: 'Landing page mockups', v: '$900' },
  { l: 'Revisions & handoff (4 hrs)', v: '$300' },
];

export type TaspiState = {
  typed: string; // text in the composer
  asked: boolean; // request bubble is in
  steps: number; // 0 none, 1 "finding client", 2 "drafting"; thinking while < 3 and asked
  reply: string; // streamed reply
  card: boolean;
  lines: number;
  total: boolean;
  pulse: boolean; // "Open draft" pressed
};

export const TASPI_START: TaspiState = { typed: '', asked: false, steps: 0, reply: '', card: false, lines: 0, total: false, pulse: false };
export const TASPI_DONE: TaspiState = { typed: '', asked: true, steps: 3, reply: REPLY, card: true, lines: 3, total: true, pulse: false };

const SUGGEST = [
  { l: 'Create a ticket', I: Headset, bg: '#FFEDE0', fg: '#EA580C' },
  { l: 'Sales report', I: BarChart3, bg: '#E8EBFE', fg: '#4F46E5' },
  { l: 'Show my leads', I: TrendingUp, bg: '#E2F7EC', fg: '#16A34A' },
  { l: 'Update task status', I: ListChecks, bg: '#E8EEFC', fg: '#2563EB' },
];

const STEP_TEXT = ['Finding Acme Corp…', 'Reading tracked hours for November…', 'Drafting the invoice…'];

/** The panel. Width 460, any height; the conversation is pinned to the bottom above the composer. */
export default function TaspiPanel({ s, height = 760 }: { s: TaspiState; height?: number }) {
  const thinking = s.asked && s.steps < 3;
  const greet = !s.asked;
  return (
    <div className="app-ui absolute inset-0 flex flex-col text-left antialiased" style={{ fontFamily: FONT, color: T.ink, background: T.bg, height }}>
      {/* Header */}
      <div className="flex h-[64px] shrink-0 items-center gap-[12px] border-b bg-white px-[16px]" style={{ borderColor: T.line }}>
        <span className="flex size-[34px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
          <Brain className="size-[17px]" strokeWidth={1.7} />
        </span>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold">Taspi</p>
          <p className="flex items-center gap-[5px] text-[12px]" style={{ color: T.muted }}>
            AI Agent ·
            <span className="flex items-center gap-[2px] font-medium" style={{ color: T.blue }}>
              <Zap className="size-[11px]" strokeWidth={2} />2/∞
            </span>
          </p>
        </div>
        <span className="ml-auto flex items-center gap-[14px]" style={{ color: T.muted }}>
          <RefreshCw className="size-[15px]" strokeWidth={1.7} />
          <History className="size-[15px]" strokeWidth={1.7} />
          <X className="size-[16px]" strokeWidth={1.7} />
        </span>
      </div>

      {/* Body */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* Greeting (empty chat) */}
        <div className="absolute inset-x-0 top-[90px] flex flex-col items-center px-[28px] text-center" style={{ opacity: greet ? 1 : 0, transform: greet ? 'none' : 'translateY(-16px)', transition: 'opacity .35s ease, transform .35s ease' }}>
          <span className="relative flex size-[52px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
            <Brain className="size-[25px]" strokeWidth={1.6} />
            <span className="absolute right-[1px] bottom-[1px] size-[11px] rounded-full border-2" style={{ background: '#22C55E', borderColor: T.bg }} />
          </span>
          <p className="mt-[16px] text-[15px] leading-[1.4] font-semibold">
            Good morning, Alex! What can I take
            <br />
            off your plate today?
          </p>
          <p className="mt-[6px] text-[12.5px]" style={{ color: T.muted }}>
            I can handle invoices, tasks, leads, tickets, reports & more.
          </p>
          <div className="mt-[22px] grid w-full grid-cols-2 gap-[10px]">
            {SUGGEST.map(({ l, I, bg, fg }) => (
              <div key={l} className="flex h-[48px] items-center gap-[10px] rounded-[8px] border bg-white px-[12px] text-[12.5px] font-medium" style={{ borderColor: T.line }}>
                <span className="flex size-[26px] items-center justify-center rounded-[6px]" style={{ background: bg, color: fg }}>
                  <I className="size-[14px]" strokeWidth={1.8} />
                </span>
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Conversation, pinned to the bottom */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[12px] px-[16px] pb-[14px]">
          <div className="flex items-start justify-end gap-[8px]" style={rise(s.asked, 14)}>
            <p className="max-w-[300px] rounded-[16px] rounded-br-[6px] px-[14px] py-[9px] text-[13.5px] leading-[1.5] text-white" style={{ background: '#3B82F6' }}>
              {ASK}
            </p>
            <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full" style={{ background: T.soft, color: T.muted }}>
              <UserRound className="size-[13px]" strokeWidth={1.8} />
            </span>
          </div>

          {s.asked && (
            <div className="flex items-start gap-[8px]" style={rise(true, 10)}>
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blueHi }}>
                <Sparkles className="size-[13px]" strokeWidth={1.8} />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[8px]">
                <div className="self-start rounded-[14px] px-[12px] py-[9px]" style={{ background: T.soft, maxWidth: 360 }}>
                  <p className="flex items-center gap-[6px] text-[11.5px]" style={{ color: T.muted }}>
                    {thinking ? <Spinner size={11} className="text-[#2563EB]" /> : <ChevronDown className="size-[12px]" strokeWidth={1.8} />}
                    {thinking ? STEP_TEXT[Math.min(s.steps, 2)] : '3 steps taken'}
                  </p>
                  {s.reply && (
                    <p className="mt-[5px] text-[13.5px] leading-[1.5]" style={{ color: T.text }}>
                      {s.reply}
                    </p>
                  )}
                </div>

                {s.card && (
                  <>
                    <p className="flex items-center gap-[7px] self-start rounded-[8px] border bg-white px-[10px] py-[6px] text-[12px]" style={{ borderColor: T.line, color: T.text, ...rise(true, 8) }}>
                      <CheckCircle2 className="size-[13px]" style={{ color: T.green }} strokeWidth={2} /> Invoice draft created.
                    </p>
                    <div className="w-[330px] overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line, ...rise(true, 10) }}>
                      <div className="flex items-center gap-[10px] px-[14px] py-[11px] text-white" style={{ background: '#3B82F6' }}>
                        <span className="flex size-[30px] items-center justify-center rounded-full bg-white/20">
                          <FileText className="size-[15px]" strokeWidth={1.8} />
                        </span>
                        <div className="leading-tight">
                          <p className="text-[10.5px] font-medium tracking-[.06em] opacity-80">INVOICE · DRAFT</p>
                          <p className="text-[14.5px] font-semibold">Acme Corp</p>
                        </div>
                        <span className="ml-auto text-[11px] opacity-85">INV-1043</span>
                      </div>
                      <div className="px-[14px] pt-[8px]">
                        {LINES.map((ln, i) => (
                          <p key={ln.l} className="flex justify-between py-[5px] text-[12.5px]" style={{ ...rise(i < s.lines, 6, 350), color: T.text }}>
                            <span>{ln.l}</span>
                            <span className="font-medium" style={{ color: T.ink }}>
                              {ln.v}
                            </span>
                          </p>
                        ))}
                      </div>
                      <div className="mx-[14px] mt-[4px] flex items-center justify-between border-t py-[9px]" style={{ borderColor: T.line, ...rise(s.total, 6, 350) }}>
                        <span className="text-[12.5px]" style={{ color: T.muted }}>
                          Total · Net 14
                        </span>
                        <span className="text-[17px] font-bold">$2,600</span>
                      </div>
                      <div className="flex border-t text-[12.5px] font-medium" style={{ borderColor: T.line }}>
                        <span
                          data-t="open-draft"
                          className="flex flex-1 items-center justify-center gap-[6px] py-[9px] transition-colors duration-200"
                          style={{ color: T.blue, background: s.pulse ? T.blueSoft : undefined }}
                        >
                          Open draft <ExternalLink className="size-[12px]" strokeWidth={1.8} />
                        </span>
                        <span className="flex flex-1 items-center justify-center gap-[6px] border-l py-[9px]" style={{ borderColor: T.line, color: T.text }}>
                          <Send className="size-[12px]" strokeWidth={1.8} /> Send to client
                        </span>
                      </div>
                    </div>
                    <span className="flex gap-[10px]" style={{ color: T.faint }}>
                      <ThumbsUp className="size-[13px]" strokeWidth={1.8} />
                      <ThumbsDown className="size-[13px]" strokeWidth={1.8} />
                    </span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Composer */}
      <div className="shrink-0 border-t bg-white px-[14px] pt-[12px] pb-[12px]" style={{ borderColor: T.line }}>
        <div className="rounded-[10px] border px-[12px] pt-[10px] pb-[8px]" style={{ background: T.soft, borderColor: s.typed ? '#93B4F7' : T.line }}>
          <p className="min-h-[38px] text-[13.5px] leading-[1.45]" style={{ color: s.typed ? T.ink : T.muted }}>
            {s.typed || 'Ask anything...'}
            {s.typed && <span aria-hidden className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-[11px]" style={{ color: T.faint }}>
              Shift+Enter for newline
            </span>
            <span data-t="taspi-send" className="flex size-[28px] items-center justify-center rounded-[7px] text-white transition-colors duration-200" style={{ background: s.typed ? T.blueHi : '#A9C1F5' }}>
              <Send className="size-[13px]" strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
