'use client';

import { Brain, CalendarClock, Check, FolderPlus, Handshake, KeyRound, Mail, Maximize2, Minus, Plus, Search, Send, Sparkles, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Spinner } from '../kit';
import { Btn, T, rise } from './ui';

/* Workflow builder of the redesigned app: trigger list, canvas with step nodes, settings and problems. */

export type FlowState = {
  pick: boolean; // trigger list item highlighted
  trigger: boolean; // trigger chosen
  taspi: boolean; // Build with Taspi prompt open
  typed: string;
  building: boolean;
  nodes: number; // action nodes shown (0-4)
  publishPressed: boolean;
  published: boolean;
};
export const FLOW_PROMPT = 'Set up the project, invite them to the portal and email the kickoff link';
export const FLOW_START: FlowState = { pick: false, trigger: false, taspi: false, typed: '', building: false, nodes: 0, publishPressed: false, published: false };
export const FLOW_DONE: FlowState = { pick: false, trigger: true, taspi: false, typed: '', building: false, nodes: 4, publishPressed: false, published: true };

const TRIGGERS = ['Contact created', 'Contact updated', 'Tag added to contact', 'Deal stage changed', 'Form submitted', 'Invoice paid', 'Service ordered', 'Booking scheduled', 'Ticket created', 'Project completed', 'Task overdue'];

const NODES: { kind: string; title: string; sub: string; I: LucideIcon; c: string; bg: string }[] = [
  { kind: 'ACTION', title: 'Create project from template', sub: 'Website project · 24 tasks', I: FolderPlus, c: '#2563EB', bg: '#EAF1FE' },
  { kind: 'ACTION', title: 'Invite to client portal', sub: 'Shared project + files', I: KeyRound, c: '#7C3AED', bg: '#F1ECFE' },
  { kind: 'WAIT', title: 'Wait 1 day', sub: 'Within sending window', I: CalendarClock, c: '#B45309', bg: '#FFF1DC' },
  { kind: 'ACTION', title: 'Send email', sub: 'Kickoff call booking link', I: Mail, c: '#15803D', bg: '#E6F6EC' },
];

const NODE_W = 360;
const NODE_H = 78;
const GAP = 46;

function Node({ kind, title, sub, I, c, bg, warn, style }: { kind: string; title: string; sub?: string; I: LucideIcon; c: string; bg: string; warn?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      className="absolute left-1/2 flex items-center gap-[12px] rounded-[12px] border-[1.5px] px-[14px]"
      style={{ width: NODE_W, height: NODE_H, marginLeft: -NODE_W / 2, background: '#FBFAF8', borderColor: warn ? '#EF4444' : T.line, boxShadow: '0 2px 6px rgba(30,27,22,.06)', ...style }}
    >
      <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[9px]" style={{ background: bg, color: c }}>
        <I className="size-[18px]" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="text-[10.5px] font-semibold tracking-[.08em]" style={{ color: T.muted }}>
          {kind}
        </p>
        <p className="mt-[2px] truncate text-[15px] font-semibold">{title}</p>
        {sub && (
          <p className="mt-[2px] truncate text-[12px]" style={{ color: warn ? '#DC2626' : T.muted }}>
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

export default function WorkflowPage({ s }: { s: FlowState }) {
  const problems = s.trigger ? (s.nodes ? 0 : 1) : 2;
  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Top row */}
      <div className="flex h-[54px] shrink-0 items-center gap-[8px] border-b px-[16px]" style={{ borderColor: T.line }}>
        <span className="text-[13px]" style={{ color: T.muted }}>
          Workflows
        </span>
        <span className="ml-[6px] text-[15px] font-semibold">Deal won → client onboarding</span>
        <span
          className="ml-[8px] flex items-center gap-[5px] rounded-[5px] px-[6px] py-[1px] text-[11.5px] font-medium transition-colors duration-500"
          style={s.published ? { background: T.greenSoft, color: '#15803D' } : { background: '#FFF1DC', color: '#B45309' }}
        >
          <span className="size-[5px] rounded-full" style={{ background: s.published ? T.green : '#F59E0B' }} />
          {s.published ? 'Active' : 'Draft'}
        </span>
        <span className="ml-auto flex items-center gap-[6px]">
          <Btn t="taspi" h={32} style={{ fontSize: 12.5, paddingInline: 10, background: T.blueSoft, color: T.blue, border: '1px solid #D3E0FB' }} pressed={s.taspi && !s.typed}>
            <Brain className="size-[13px]" strokeWidth={1.8} /> Build with Taspi
          </Btn>
          {['Test with a contact', 'Execution logs', 'Settings', 'Tidy up'].map((l) => (
            <Btn key={l} h={32} style={{ fontSize: 12.5, paddingInline: 10 }}>
              {l}
            </Btn>
          ))}
          <Btn t="publish" h={32} kind="primary" pressed={s.publishPressed} style={{ fontSize: 12.5, paddingInline: 12, minWidth: 74 }}>
            {s.publishPressed ? <Spinner size={12} /> : s.published ? 'Published' : 'Publish'}
          </Btn>
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Steps */}
        <div className="w-[214px] shrink-0 border-r px-[12px] pt-[12px]" style={{ borderColor: T.line }}>
          <div className="flex h-[34px] items-center gap-[7px] rounded-[6px] border bg-white px-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
            <Search className="size-[13px]" strokeWidth={1.8} /> Search steps
          </div>
          <p className="mt-[14px] mb-[8px] text-[11px] font-semibold tracking-[.06em]" style={{ color: T.muted }}>
            TRIGGERS
          </p>
          <div className="flex flex-col gap-[6px]">
            {TRIGGERS.map((t) => {
              const hl = t === 'Deal stage changed' && (s.pick || s.trigger);
              return (
                <span
                  key={t}
                  data-t={`trig-${t}`}
                  className="rounded-[6px] border px-[9px] py-[7px] text-[12px] transition-colors duration-300"
                  style={hl ? { background: T.blueSoft, borderColor: '#B8CCF6', color: T.blue, fontWeight: 500 } : { background: '#FBFAF8', borderColor: T.line, color: T.text }}
                >
                  {t}
                </span>
              );
            })}
          </div>
        </div>

        {/* Canvas */}
        <div className="relative min-w-0 flex-1 overflow-hidden" style={{ backgroundColor: '#F4F3EF', backgroundImage: 'radial-gradient(#D9D6CF 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
          {/* Connectors */}
          <svg className="absolute inset-0 size-full overflow-visible" aria-hidden>
            {NODES.map((_, i) => {
              const y1 = 70 + NODE_H + i * (NODE_H + GAP);
              const on = i < s.nodes;
              return (
                <line
                  key={i}
                  x1="50%"
                  x2="50%"
                  y1={y1}
                  y2={y1 + GAP}
                  stroke="#A8B8E8"
                  strokeWidth={2}
                  strokeDasharray={GAP}
                  strokeDashoffset={on ? 0 : GAP}
                  style={{ transition: 'stroke-dashoffset .35s ease' }}
                />
              );
            })}
          </svg>
          <Node
            kind="TRIGGER"
            title={s.trigger ? 'Deal moved to stage' : 'Choose a trigger'}
            sub={s.trigger ? 'Pipeline: Opportunity · Closed/Won' : 'Needs attention'}
            I={s.trigger ? Handshake : Zap}
            c={s.trigger ? '#2563EB' : '#DC2626'}
            bg={s.trigger ? '#EAF1FE' : '#FDE8E8'}
            warn={!s.trigger}
            style={{ top: 70, transition: 'border-color .4s ease' }}
          />
          {NODES.map((n, i) => (
            <Node key={n.title} {...n} style={{ top: 70 + (i + 1) * (NODE_H + GAP), ...rise(i < s.nodes, 14, 420) }} />
          ))}
          <span
            className="absolute left-1/2 flex size-[26px] -translate-x-1/2 items-center justify-center rounded-full border bg-white transition-[top] duration-500"
            style={{ top: 70 + NODE_H + 10 + s.nodes * (NODE_H + GAP), borderColor: T.line, color: T.blue }}
          >
            <Plus className="size-[13px]" strokeWidth={2} />
          </span>

          {/* Taspi prompt */}
          <div
            className="absolute top-[14px] right-[16px] w-[330px] rounded-[12px] border bg-white p-[12px]"
            style={{ borderColor: '#C9D7F8', boxShadow: '0 16px 40px rgba(30,27,22,.16)', opacity: s.taspi ? 1 : 0, transform: s.taspi ? 'none' : 'translateY(-8px)', transition: 'opacity .3s ease, transform .3s ease' }}
          >
            <p className="flex items-center gap-[7px] text-[12.5px] font-semibold">
              <span className="flex size-[22px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
                <Sparkles className="size-[12px]" strokeWidth={1.8} />
              </span>
              Build with Taspi
            </p>
            <p className="mt-[8px] min-h-[38px] rounded-[8px] px-[10px] py-[8px] text-[12.5px] leading-[1.45]" style={{ background: T.soft, color: s.typed ? T.ink : T.muted }}>
              {s.typed || 'Describe what should happen next…'}
              {s.typed && !s.building && <span aria-hidden className="ml-px inline-block h-[13px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />}
            </p>
            <p className="mt-[8px] flex items-center text-[11.5px]" style={{ color: T.muted }}>
              {s.building ? (
                <>
                  <Spinner size={11} className="mr-[6px] text-[#2563EB]" /> Adding steps…
                </>
              ) : (
                'Taspi adds the steps to the canvas'
              )}
              <span data-t="flow-send" className="ml-auto flex size-[26px] items-center justify-center rounded-[7px] text-white" style={{ background: s.typed ? T.blueHi : '#A9C1F5' }}>
                <Send className="size-[12px]" strokeWidth={2} />
              </span>
            </p>
          </div>

          <div className="absolute bottom-[14px] left-[14px] flex flex-col overflow-hidden rounded-[6px] border bg-white" style={{ borderColor: T.line, color: T.muted }}>
            {[Plus, Minus, Maximize2].map((I, i) => (
              <span key={i} className="flex size-[26px] items-center justify-center border-b last:border-0" style={{ borderColor: T.line }}>
                <I className="size-[12px]" strokeWidth={1.8} />
              </span>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="w-[226px] shrink-0 border-l px-[14px] pt-[14px]" style={{ borderColor: T.line }}>
          <p className="flex items-center text-[11px] font-semibold tracking-[.06em]" style={{ color: T.muted }}>
            SETTINGS
            <span className="ml-auto text-[12.5px] font-medium tracking-normal" style={{ color: T.ink }}>
              Edit settings
            </span>
          </p>
          {[
            ['Re-entry', 'Never, a contact enters once'],
            ['Goal', 'Kickoff call booked'],
            ['Respect DND', 'Yes'],
            ['Sending window', 'Weekdays, 9 AM – 5 PM'],
            ['Enrolled', s.published ? '3 active · 41 completed' : '0 active · 0 completed'],
            ['Errors', '0'],
          ].map(([k, v]) => (
            <div key={k} className="mt-[12px] leading-tight">
              <p className="text-[11.5px]" style={{ color: T.muted }}>
                {k}
              </p>
              <p className="mt-[3px] text-[12.5px]">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Problems */}
      <div className="flex h-[52px] shrink-0 flex-col justify-center border-t px-[16px] text-[12px]" style={{ borderColor: T.line }}>
        <p className="font-semibold tracking-[.05em]" style={{ color: T.muted }}>
          PROBLEMS ({problems})
        </p>
        <p className="mt-[3px]" style={{ color: problems ? '#DC2626' : '#15803D' }}>
          {problems === 2 ? 'Error: Choose a trigger.' : problems === 1 ? 'Warning: This step has an output that leads nowhere.' : (
            <span className="flex items-center gap-[5px]">
              <Check className="size-[12px]" strokeWidth={2.5} /> No problems. Ready to publish.
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
