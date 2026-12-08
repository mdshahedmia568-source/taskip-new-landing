import { Bell, Brain, Clock, FileText, History, RefreshCw, X, type LucideIcon } from 'lucide-react';
import { B } from '../../../_mockups/kit';
import { D } from './ClientDashboard';

/* Taspi, the AI agent panel (right-hand 460x760 of the Figma "preview-taspi" screen). */

export const REPLY = 'I found Acme Corp and drafted an invoice for last month’s design work. Please review before sending.';

const SUGGESTIONS: { label: string; Icon: LucideIcon; bg: string; fg: string }[] = [
  { label: 'Create an invoice', Icon: FileText, bg: '#EDE7FE', fg: '#7C5CFC' },
  { label: 'Summarize overdue', Icon: Clock, bg: '#FDE4E4', fg: '#E5484D' },
  { label: 'Send payment reminder', Icon: Bell, bg: '#DDF5E6', fg: '#2FA05B' },
  { label: 'Draft recurring invoice', Icon: RefreshCw, bg: '#DEE9FC', fg: '#3B82F6' },
];

const LINES = [
  { l: 'Brand identity design', v: '$1,400' },
  { l: 'Landing page mockups', v: '$900' },
  { l: 'Revisions & handoff (4 hrs)', v: '$300' },
];

export type TaspiState = {
  asked: boolean; // the request bubble is in
  thinking: boolean; // typing dots
  reply: string; // streamed reply text
  card: boolean; // draft invoice card shown
  lines: number; // invoice lines shown
  total: boolean;
  pulse: boolean; // "Open draft" highlighted
};

export const TASPI_DONE: TaspiState = { asked: true, thinking: false, reply: REPLY, card: true, lines: 3, total: true, pulse: false };
export const TASPI_START: TaspiState = { asked: false, thinking: false, reply: '', card: false, lines: 0, total: false, pulse: false };

const show = (on: boolean, extra = '') => ({ opacity: on ? 1 : 0, transform: on ? 'none' : `translateY(10px) ${extra}`, transition: 'opacity .45s ease, transform .45s ease' });

export default function TaspiPanel({ s }: { s: TaspiState }) {
  return (
    <div className="absolute inset-0 text-left" style={{ background: '#FDFCFB', color: D.ink }}>
      {/* Header */}
      <B x={20} y={18} w={36} h={36} className="flex items-center justify-center rounded-full" style={{ background: '#DEE9FC' }}>
        <Brain className="size-[18px]" style={{ color: D.blue }} strokeWidth={1.6} />
      </B>
      <B x={68} y={17} className="text-[16px] leading-[20px] font-semibold">
        Taspi
      </B>
      <B x={68} y={39} className="text-[12.5px] leading-[16px]" style={{ color: D.muted }}>
        AI Agent
      </B>
      <B x={384} y={27}>
        <History className="size-[17px]" style={{ color: D.text }} strokeWidth={1.6} />
      </B>
      <B x={417} y={27}>
        <X className="size-[17px]" style={{ color: D.text }} strokeWidth={1.6} />
      </B>
      <B x={0} y={71} w={460} h={1} style={{ background: '#E7E5DF' }} />

      {/* Suggestions */}
      <B x={20} y={90} className="text-[11.5px] font-semibold" style={{ color: D.muted }}>
        Suggested for this page · Invoices
      </B>
      {SUGGESTIONS.map((g, i) => (
        <B
          key={g.label}
          x={20 + (i % 2) * 215}
          y={116 + Math.floor(i / 2) * 54}
          w={204}
          h={45}
          className="flex items-center gap-[10px] rounded-[8px] border bg-white px-[10px] text-[13.5px]"
          style={{ borderColor: '#E7E5DF' }}
        >
          <span className="flex size-[26px] items-center justify-center rounded-[6px]" style={{ background: g.bg }}>
            <g.Icon className="size-[14px]" style={{ color: g.fg }} strokeWidth={1.7} />
          </span>
          {g.label}
        </B>
      ))}

      {/* Request */}
      <B x={100} y={262} w={340} h={67} className="flex items-center rounded-[12px] px-[16px] text-[14.5px] leading-[22px] text-white" style={{ background: D.brand, ...show(s.asked) }}>
        <span>
          Create an invoice for Acme Corp for last
          <br />
          month&rsquo;s design work
        </span>
      </B>
      <B x={300} y={337} w={140} className="text-right text-[10.5px]" style={{ color: D.muted, ...show(s.asked) }}>
        You · just now
      </B>

      {/* Taspi reply */}
      <B x={20} y={374} w={28} h={28} className="flex items-center justify-center rounded-full" style={{ background: '#DEE9FC', ...show(s.thinking || !!s.reply) }}>
        <Brain className="size-[14px]" style={{ color: D.blue }} strokeWidth={1.6} />
      </B>
      <B x={58} y={372} w={s.reply ? 382 : 74} h={s.reply ? 65 : 40} className="flex items-center rounded-[12px] px-[16px] text-[14px] leading-[22px]" style={{ background: '#F3F1EC', ...show(s.thinking || !!s.reply), transition: 'opacity .45s ease, transform .45s ease, width .3s, height .3s' }}>
        {s.reply ? (
          s.reply
        ) : (
          <span className="flex gap-[5px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[7px] rounded-full motion-safe:animate-bounce" style={{ background: D.muted, animationDelay: `${i * 140}ms` }} />
            ))}
          </span>
        )}
      </B>

      {/* Draft invoice */}
      <B x={58} y={452} w={382} h={250} className="rounded-[10px] border bg-white" style={{ borderColor: '#DAD7CF', ...show(s.card) }}>
        <p className="absolute top-[14px] left-[16px] text-[10px] font-semibold tracking-[0.03em]" style={{ color: D.muted }}>
          DRAFT INVOICE
        </p>
        <span className="absolute top-[11px] right-[16px] rounded-[4px] px-[8px] py-[2px] text-[11.5px]" style={{ background: '#EDEBE6', color: D.text }}>
          Draft
        </span>
        <p className="absolute top-[37px] left-[16px] text-[18px] leading-[24px] font-semibold">Acme Corp</p>
        <p className="absolute top-[61px] left-[16px] text-[12.5px]" style={{ color: D.muted }}>
          Design work · October 2026 · Net 14 · due 18 Nov
        </p>
        <span className="absolute top-[88px] right-[16px] left-[16px] h-px" style={{ background: '#E7E5DF' }} />
        {LINES.map((r, i) => (
          <p key={r.l} className="absolute right-[16px] left-[16px] flex justify-between text-[13.5px]" style={{ top: 98 + i * 26, ...show(s.lines > i) }}>
            <span>{r.l}</span>
            <span>{r.v}</span>
          </p>
        ))}
        <span className="absolute top-[181px] right-[16px] left-[16px] h-px" style={{ background: '#E7E5DF' }} />
        <p className="absolute top-[188px] right-[16px] left-[16px] flex items-center justify-between" style={show(s.total)}>
          <span className="text-[13.5px] font-semibold">Total</span>
          <span className="text-[20px] font-bold">$2,600</span>
        </p>
        <span
          className="absolute top-[214px] left-[16px] flex h-[27px] w-[110px] items-center justify-center rounded-[6px] text-[13px] font-medium text-white transition-shadow duration-300"
          style={{ background: D.brand, boxShadow: s.pulse ? '0 0 0 5px rgba(242,107,78,0.25)' : undefined, ...show(s.total) }}
        >
          Open draft
        </span>
        <span className="absolute top-[214px] left-[134px] flex h-[27px] w-[70px] items-center justify-center rounded-[6px] border bg-white text-[13px]" style={{ borderColor: '#DAD7CF', ...show(s.total) }}>
          Edit
        </span>
      </B>
      <B x={58} y={712} className="text-[10.5px]" style={{ color: D.muted, ...show(s.total) }}>
        Taspi · just now
      </B>
    </div>
  );
}
