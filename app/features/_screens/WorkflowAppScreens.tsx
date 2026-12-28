'use client';

import { type CSSProperties, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Ellipsis, Plus, Search, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { EASE, P, Stage, pa } from './PortalAppParts';
import { Ico, TEMPLATE } from './DocAppScreens';
import { BRAIN, Rail } from './EmailAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { Overlay, POP, cap } from './ProjectAppScreens';

/*
 * Workflow Automation hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide
 * viewport: the workflow list, the "Create a Workflow" window, the builder with its step list,
 * canvas and step settings, and the execution logs. Workflows, people and figures are samples.
 */

export const RED = '#EF4444';
const AMBER = '#F59F0A';
const GREEN = '#21C45D';
export const ADMIN = 8;
const FUNNEL = ['M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z'];
const PENCIL = ['M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4'];
export const head = 'text-[11px] leading-[16.5px] font-semibold tracking-[.04em] uppercase whitespace-nowrap';
export const btn = 'absolute flex h-9 items-center justify-center gap-2 rounded-md border text-[14px] font-medium whitespace-nowrap';

/* ── The list ── */

export type Row = { name: string; cat: string; trigger: string; on: boolean; enrolled: string; last: string; total: number; errors: number };
export const ROWS: Row[] = [
  { name: 'Quotation accepted, start the project', cat: 'Deals', trigger: 'Quotation accepted', on: true, enrolled: '2 / 31', last: '28-Dec-2026 09:12:40', total: 33, errors: 0 },
  { name: 'Invoice paid, thank the client', cat: 'Invoices', trigger: 'Invoice paid', on: true, enrolled: '0 / 64', last: '27-Dec-2026 16:45:08', total: 64, errors: 0 },
  { name: 'Overdue invoice reminder', cat: 'Invoices', trigger: 'Invoice overdue', on: true, enrolled: '4 / 18', last: '27-Dec-2026 08:00:02', total: 22, errors: 1 },
  { name: 'Welcome new contacts', cat: 'Contacts', trigger: 'Contact created', on: true, enrolled: '6 / 112', last: '26-Dec-2026 14:21:55', total: 118, errors: 0 },
  { name: 'Nudge on stale deals', cat: 'Deals', trigger: 'Deal went stale', on: false, enrolled: '0 / 9', last: '11-Dec-2026 10:30:17', total: 9, errors: 0 },
];
const COLS: [string, number][] = [
  ['Name', 120],
  ['Category', 511],
  ['Trigger type', 600],
  ['Status', 756],
  ['Enrolled (active / completed)', 854],
  ['Last performed', 1071],
  ['Total executed', 1249],
  ['Errors (7 days)', 1373],
];

const Tick = ({ y }: { y: number }) => <At x={104} y={y} w={16} h={16} className="rounded border" style={line} />;
const Filter = ({ x, w, t, children }: { x: number; w: number; t?: string; children: ReactNode }) => (
  <At x={x} y={134} w={w} h={40} t={t} className="flex items-center gap-3 rounded-md border bg-white px-3 text-[14px] whitespace-nowrap" style={line}>
    <Ico d={FUNNEL} />
    <span className="flex-1">{children}</span>
    <ChevronDown size={16} strokeWidth={1.75} style={muted} />
  </At>
);

/** Trigger groups in the "All triggers" filter. */
const GROUPS = ['All triggers', 'Contact', 'Company', 'Opportunity', 'Task', 'Conversation', 'Call', 'Appointment', 'Form', 'Invoice', 'Payment', 'Subscription', 'Ai', 'Manual', 'Date_reminder'];

export function List({ rows = ROWS, total = rows.length, group = 'All triggers', menu, hot }: { rows?: Row[]; total?: number; group?: string; menu?: boolean; hot?: string | null }) {
  const foot = 215 + rows.length * 44 + 43;
  const pages = Math.ceil(total / 10);
  const back = (pages - 1) * 32;
  return (
    <>
      <At x={92} y={93} className="text-[20px] leading-7 font-bold">
        Workflows
        <span className="ml-2 text-[14px] font-normal" style={muted}>
          {total}
        </span>
      </At>
      <At x={92} y={135} w={237} h={38} className="flex items-center gap-2 rounded-md border px-2 text-[14px]" style={{ ...line, ...muted, boxShadow: INPUT_SHADOW }}>
        <Search size={15} strokeWidth={1.75} />
        Search workflows
      </At>
      <Filter x={915} w={144}>
        All Status
      </Filter>
      <Filter x={1067} w={175}>
        All Categories
      </Filter>
      <Filter x={1250} w={154} t="group">
        {group}
      </Filter>
      {menu && (
        <At x={1250} y={178} w={200} h={522} className="z-20 rounded-md border p-1 text-[14px]" style={POP}>
          <div className="flex h-8 items-center pl-8 font-semibold">Trigger group</div>
          {GROUPS.map((g) => (
            <div key={g} data-t={`g-${g}`} className="relative flex h-8 items-center rounded pl-8" style={{ background: (hot ?? group) === g ? '#EEECE8' : undefined }}>
              {g === group && <Check size={16} strokeWidth={1.75} className="absolute left-2" />}
              {g}
            </div>
          ))}
        </At>
      )}
      <At x={1412} y={133} w={168} h={42} t="create" className="flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
        <Plus size={16} strokeWidth={2} />
        Create Workflow
      </At>
      <Tick y={187} />
      {COLS.map(([l, x]) => (
        <At key={l} x={x + 12} y={189} className={cap} style={muted}>
          {l}
        </At>
      ))}
      <At x={1518} y={189} className={cap} style={muted}>
        Actions
      </At>
      {rows.map((r, i) => {
        const y = 215 + i * 44;
        const cells: [string, ReactNode][] = [
          ['Name', <span key="n" data-t={`row-${r.name}`} className="font-medium">{r.name}</span>],
          ['Category', r.cat],
          ['Trigger type', r.trigger],
          [
            'Status',
            <span key="s" className="flex h-[22px] items-center gap-1.5 rounded-md px-2 text-[12px] font-medium" style={{ background: r.on ? K.okBg : 'rgba(239,68,68,.2)', color: r.on ? K.ok : K.danger }}>
              {r.on ? 'Active' : 'Paused'}
              <ChevronDown size={12} strokeWidth={2} />
            </span>,
          ],
          ['Enrolled (active / completed)', r.enrolled],
          ['Last performed', r.last],
          ['Total executed', r.total],
          ['Errors (7 days)', r.errors],
        ];
        return (
          <div key={r.name}>
            <At x={92} y={y} w={1488} h={44} className="border-t" style={line} />
            <Tick y={y + 13} />
            {cells.map(([l, v], c) => (
              <At key={l} x={COLS[c][1] + 12} y={y} h={44} className="flex items-center text-[14px] whitespace-nowrap">
                {v}
              </At>
            ))}
            <At x={1544} y={y + 10} w={24} h={24} className="flex items-center justify-center rounded border bg-white" style={line}>
              <Ellipsis size={14} />
            </At>
          </div>
        );
      })}
      <At x={92} y={foot} w={1488} h={48} className="border-t text-[12.5px]" style={{ ...line, ...muted }}>
        <span className="absolute" style={{ left: 16, top: 14 }}>
          1–{rows.length} of {total}
        </span>
        <span className="absolute" style={{ left: 1150 - back, top: 14 }}>
          Rows per page
        </span>
        <span className="absolute flex h-7 items-center gap-2 rounded-md border bg-white pl-2 font-medium" style={{ ...line, left: 1247 - back, top: 10, width: 53, color: K.fg }}>
          10 <ChevronDown size={16} strokeWidth={1.75} />
        </span>
        {[ChevronsLeft, ChevronLeft, ...Array.from({ length: pages }, (_, i) => i + 1), ChevronRight, ChevronsRight].map((I, i) => (
          <span key={i} className="absolute flex h-7 w-7 items-center justify-center rounded-md border" style={{ left: 1316 - back + i * 32, top: 10, borderColor: typeof I === 'number' ? 'transparent' : K.line, background: I === 1 ? K.soft : undefined }}>
            {typeof I !== 'number' ? (
              <I size={14} strokeWidth={1.75} />
            ) : (
              <b className="font-semibold" style={{ color: K.fg }}>
                {I}
              </b>
            )}
          </span>
        ))}
      </At>
    </>
  );
}

export function Start() {
  const card = (x: number, t: string, d: string[], title: string, sub: string, ai?: boolean) => (
    <div data-t={t} className="absolute flex flex-col items-center rounded-lg border text-center" style={{ left: x, top: 86, width: 175, height: 142, padding: '20px 20px 0', background: ai ? K.infoBg : K.bg, borderColor: ai ? 'rgba(60,131,246,.3)' : K.line }}>
      <span style={{ color: ai ? K.info : K.muted }}>
        <Ico d={d} size={20} />
      </span>
      <span className="mt-3 text-[14px] leading-5 font-semibold whitespace-nowrap" style={{ color: ai ? K.info : undefined }}>
        {title}
      </span>
      <span className="mt-3 text-[12px] leading-[18px]" style={muted}>
        {sub}
      </span>
    </div>
  );
  return (
    <>
      <Overlay />
      <At x={500} y={351} w={600} h={254} className="z-30 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16 }} />
        <div className="absolute text-[20px] leading-5 font-semibold" style={{ left: 24, top: 24 }}>
          Create a Workflow
        </div>
        <div className="absolute text-[14px] leading-5" style={{ left: 24, top: 50, ...muted }}>
          How would you like to get started?
        </div>
        {card(24, 'scratch', PENCIL, 'Start from Scratch', 'Build your workflow step by step')}
        {card(211, 'template', TEMPLATE, 'Use a Template', 'Start with a pre-built workflow')}
        {card(399, 'taspi', BRAIN, 'Build with Taspi', 'Describe it and review the draft', true)}
      </At>
    </>
  );
}

/* ── The step list ── */

const STEPS: [string, string[]][] = [
  [
    'Triggers',
    [
      'Contact created',
      'Contact updated',
      'Contact field changed',
      'Tag added to contact',
      'Tag removed from contact',
      'Contact lifecycle stage changed',
      'Contact owner changed',
      'Contact do-not-disturb changed',
      'Contacts merged',
      'Portal access given',
      'Contact joined the portal',
      'Contact deleted',
      'Company created',
      'Company updated',
      'Deal created',
      'Deal stage changed',
      'Deal status changed',
      'Deal went stale',
      'Quotation accepted on a deal',
      'Task completed',
      'Email received',
      'Contact replied',
      'Appointment booked',
      'Form submitted',
      'Invoice sent',
      'Invoice paid',
      'Invoice overdue',
    ],
  ],
  ['Contact', ['Update contact field', 'Add tag', 'Remove tag', 'Set lifecycle stage', 'Assign owner', 'Add follower', 'Set do-not-disturb', 'Give portal access']],
  ['Pipeline', ['Create deal', 'Move deal to stage', 'Set deal outcome', 'Update deal amount', 'Assign deal owner', 'Add deal follower']],
  ['Tasks', ['Create task', 'Complete open tasks']],
  ['Messaging', ['Send email', 'Send SMS', 'Send WhatsApp message', 'Notify team']],
  ['Other', ['Send webhook', 'Enroll in another workflow', 'Remove from workflow', 'Create invoice', 'Add note', 'If / else', 'Wait', 'A/B split', 'Goal', 'Go to', 'End', '✦ AI step']],
  ['Inbox', ['Tag the email', 'Mark the email read or unread', 'Delete the email']],
];

export function Palette({ q, y, focus }: { q: string; y: number; focus: boolean }) {
  const groups = STEPS.map(([g, items]) => [g, items.filter((i) => i.toLowerCase().includes(q.toLowerCase()))] as const).filter(([, i]) => i.length);
  return (
    <At x={72} y={129} w={220} h={827} className="overflow-hidden border-r" style={{ ...line, background: K.bg }}>
      <div className="absolute" style={{ left: 12, top: 64, width: 191, transform: `translateY(${-y}px)`, transition: `transform 600ms ${EASE}` }}>
        {groups.map(([g, items]) => (
          <div key={g} className="mb-4">
            <div data-t={`grp-${g}`} className={head} style={muted}>
              {g}
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {items.map((i) => (
                <span key={i} data-t={`add-${i}`} className="rounded-md border px-2 text-[11.5px] leading-[17.25px]" style={{ ...line, background: K.bg, paddingTop: 6, paddingBottom: 6 }}>
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-0 h-[52px]" style={{ background: K.bg }}>
        <div data-t="search" className="absolute flex h-9 items-center rounded-md border px-3 text-[14px]" style={{ left: 12, top: 12, width: 195, borderColor: focus ? K.fg : K.line, background: K.bg }}>
          {q || (!focus && <span style={{ color: 'rgba(112,107,102,.7)' }}>Search steps</span>)}
          {focus && <Caret />}
        </div>
      </div>
    </At>
  );
}

/* ── The canvas ── */

type Kind = 'Trigger' | 'Action' | 'Wait' | 'If else' | 'End';
/** One step on the canvas. `outs` holds the label of each way out: none for End, one per branch for If / else. */
export type Step = { id: string; kind: Kind; name: string; sum?: string; x: number; y: number; after?: { id: string; out: number }; outs: string[]; ok: boolean };
const BAR: Record<Kind, string> = { Trigger: GREEN, Action: P, Wait: K.muted, 'If else': AMBER, End: K.muted };
const NODE_W = 240;
/** Where the two outputs of the If / else step sit under their labels. */
const SPLIT_X = [61, 185];

const free = (n: Step, flow: Step[]) => n.outs.map((_, i) => i).filter((i) => !flow.some((o) => o.after?.id === n.id && o.after.out === i));
const level = (n: Step, flow: Step[]) => (!n.ok ? 'error' : free(n, flow).length ? 'warning' : null);
const height = (n: Step, flow: Step[]) => {
  if (!n.outs.length) return 53.75;
  return 61.75 + (n.sum ? 18 : 0) + (level(n, flow) ? 24 : 0) + (n.outs.length > 1 ? 15 : 0) + (free(n, flow).length ? 20 : 0);
};

type Id = 'start' | 'email' | 'wait' | 'split' | 'deal' | 'task' | 'end1' | 'end2';
const KIND: Record<Id, { kind: Kind; x: number; y: number; after?: { id: Id; out: number }; outs: number }> = {
  start: { kind: 'Trigger', x: 0, y: 0, outs: 1 },
  email: { kind: 'Action', x: 0, y: 140, outs: 1, after: { id: 'start', out: 0 } },
  wait: { kind: 'Wait', x: 0, y: 280, outs: 1, after: { id: 'email', out: 0 } },
  split: { kind: 'If else', x: 0, y: 420, outs: 2, after: { id: 'wait', out: 0 } },
  deal: { kind: 'Action', x: -180, y: 560, outs: 1, after: { id: 'split', out: 0 } },
  task: { kind: 'Action', x: 180, y: 560, outs: 1, after: { id: 'split', out: 1 } },
  end1: { kind: 'End', x: -180, y: 700, outs: 0, after: { id: 'deal', out: 0 } },
  end2: { kind: 'End', x: 180, y: 700, outs: 0, after: { id: 'task', out: 0 } },
};

type View = 'list' | 'build';
type Logs = 'all' | 'one' | null;
type S = {
  view: View;
  start: boolean;
  title: string;
  ids: Id[];
  ok: Id[];
  sel: Id | null;
  trigger: string;
  form: string;
  subject: string;
  body: string;
  amount: string;
  branch: string;
  rules: 'shut' | 'none' | 'rule' | 'done';
  pop: 'field' | 'value' | null;
  hot: string | null;
  field: string;
  value: string;
  pipe: string;
  stage: string;
  name: string;
  todo: string;
  q: string;
  pal: number;
  focus: string | null;
  dirty: boolean;
  live: boolean;
  ran: boolean;
  logs: Logs;
  toast: string | null;
};

/** The hero's steps as the canvas draws them. */
const flowOf = (s: S): Step[] => {
  const names: Record<Id, string> = { start: s.trigger || 'Choose a trigger', email: 'Send email', wait: 'Wait', split: 'If / else', deal: 'Create deal', task: 'Create task', end1: 'End', end2: 'End' };
  return s.ids.map((id) => {
    const { outs, ...n } = KIND[id];
    const sum = id === 'wait' ? `${s.amount || 0} days` : id === 'split' ? '1' : undefined;
    return { ...n, id, name: names[id], sum, outs: outs === 2 ? [s.branch, 'Else'] : outs ? [''] : [], ok: s.ok.includes(id) };
  });
};

function Node({ n, flow, on }: { n: Step; flow: Step[]; on: boolean }) {
  const lv = level(n, flow);
  const open = free(n, flow);
  const edge = lv === 'error' ? RED : lv === 'warning' && !on ? AMBER : null;
  const two = n.outs.length > 1;
  const dot = (style: CSSProperties) => <span className="absolute h-1.5 w-1.5 rounded-full border border-white" style={{ background: P, ...style }} />;
  return (
    <div
      data-t={`node-${n.id}`}
      className="absolute rounded-lg border"
      style={{ left: n.x - NODE_W / 2, top: n.y, width: NODE_W, height: height(n, flow), padding: '8px 12px', borderTopWidth: 3, borderTopColor: edge ?? BAR[n.kind], borderRightColor: edge ?? K.line, borderBottomColor: edge ?? K.line, borderLeftColor: edge ?? K.line, background: K.bg, boxShadow: on ? `0 0 0 2px ${K.fg}` : '0 1px 2px rgba(0,0,0,.06)', animation: 'svc-pop .25s ease-out' }}
    >
      {n.after && dot({ left: NODE_W / 2 - 4, top: -6 })}
      <div className="text-[10.5px] leading-[15.75px] tracking-[.05em] uppercase" style={muted}>
        {n.kind}
      </div>
      <div className="truncate text-[12px] leading-[18px] font-semibold">{n.name}</div>
      {n.sum && (
        <div className="text-[12px] leading-[18px]" style={muted}>
          {n.sum}
        </div>
      )}
      {lv && (
        <span className="mt-1 block w-fit rounded px-1.5 text-[12px] leading-[18px]" style={{ background: lv === 'error' ? 'rgba(239,68,68,.1)' : 'rgba(245,159,10,.1)', color: lv === 'error' ? RED : AMBER }}>
          {lv === 'error' ? 'Needs attention' : 'Check this step'}
        </span>
      )}
      {two &&
        n.outs.map((l, i) => (
          <span key={i} className="absolute text-[10px] leading-[15px] whitespace-nowrap" style={{ left: i ? 170 : 71, bottom: 8 + (open.length ? 20 : 0), transform: i ? undefined : 'translateX(-50%)', ...muted }}>
            {l}
          </span>
        ))}
      {open.map((i) => (
        <span key={i} className="absolute flex h-5 w-[26px] items-center justify-center rounded-full border text-[12px]" style={{ ...line, bottom: 8, left: (two ? [71, 180][i] : NODE_W / 2 - 1) - 13, color: P }}>
          +
        </span>
      ))}
      {n.outs.length === 1 && dot({ left: NODE_W / 2 - 4, bottom: 5 })}
      {two && SPLIT_X.map((x) => <span key={x}>{dot({ left: x - 4, bottom: 5 })}</span>)}
    </div>
  );
}

export function Canvas({ flow, sel, w, h }: { flow: Step[]; sel: string | null; w: number; h: number }) {
  const wide = 2 * Math.max(...flow.map((n) => Math.abs(n.x))) + NODE_W;
  const bottom = Math.max(...flow.map((n) => n.y + height(n, flow)));
  const z = Math.min(2, (h - 60) / bottom, (w - 60) / wide);
  const move = `transform 550ms ${EASE}`;
  return (
    <At x={292} y={129} w={w} h={h} className="overflow-hidden" style={{ background: `radial-gradient(circle, rgba(112,107,102,.14) .7px, transparent 1px) 0 0/20px 20px, ${K.soft}`, transition: `width 200ms ${EASE}` }}>
      <div className="absolute top-0 left-0" style={{ transform: `translate(${w / 2}px, ${(h - bottom * z) / 2}px) scale(${z})`, transformOrigin: '0 0', transition: move }}>
        <svg className="absolute overflow-visible" width={1} height={1} fill="none" stroke={K.muted}>
          {flow.map(({ id, after: a, x, y }) => {
            const from = flow.find((n) => n.id === a?.id);
            if (!a || !from) return null;
            const x0 = from.outs.length > 1 ? from.x - NODE_W / 2 + SPLIT_X[a.out] : from.x;
            const y0 = from.y + height(from, flow) - 9;
            const c = (y - y0) / 2;
            return <path key={id} d={`M${x0} ${y0}C${x0} ${y0 + c} ${x} ${y - c} ${x} ${y}`} style={{ animation: 'svc-fade .4s ease-out' }} />;
          })}
        </svg>
        {flow.map((n) => (
          <Node key={n.id} n={n} flow={flow} on={sel === n.id} />
        ))}
      </div>
      <div className="absolute" style={{ left: 15, bottom: 15, boxShadow: '0 0 2px 1px rgba(0,0,0,.08)' }}>
        {['M4 12h16M12 4v16', 'M4 12h16', 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'].map((d, i) => (
          <span key={d} className="flex h-[26px] w-[26px] items-center justify-center" style={{ background: '#FEFEFE', borderBottom: i < 2 ? '1px solid #EEE' : undefined }}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={K.fg} strokeWidth={2.6}>
              <path d={d} />
            </svg>
          </span>
        ))}
      </div>
      <span className="absolute bg-white" style={{ right: 15, bottom: 15, width: 200, height: 150, border: '4px solid #F8F7F5', borderLeftWidth: 14, borderRightWidth: 14 }} />
    </At>
  );
}

/* ── The right side ── */

export const Lab = ({ children, must }: { children: ReactNode; must?: boolean }) => (
  <div className="text-[14px] leading-[17px] font-medium">
    {children}
    {must && <span style={{ color: RED }}> *</span>}
  </div>
);
export function Field({ v, t, on, sel, h = 36, w, ph }: { v: string; t?: string; on?: boolean; sel?: boolean; h?: number; w?: number; ph?: string }) {
  return (
    <div data-t={t} className="flex rounded-md border px-3 text-[14px] leading-5" style={{ height: h, width: w, paddingTop: 7, borderColor: on ? K.fg : K.line, background: K.bg }}>
      <span className="min-w-0 flex-1">
        {v || <span style={{ color: 'rgba(112,107,102,.7)' }}>{!on && ph}</span>}
        {on && !sel && <Caret />}
      </span>
      {sel && <ChevronDown size={14} strokeWidth={2.4} className="mt-[3px] -mr-1" />}
    </div>
  );
}
export const Sec = ({ children }: { children: ReactNode }) => (
  <div className={`${head} border-b pb-1`} style={{ ...line, ...muted }}>
    {children}
  </div>
);
export const Merge = ({ t }: { t?: string }) => (
  <div data-t={t} className="mt-2 text-[12px] leading-[18px]" style={{ color: P }}>
    Insert merge field
  </div>
);
const Drop = ({ t, children, w }: { t: string; children: ReactNode; w: number }) => (
  <span data-t={t} className="relative flex h-9 items-center rounded-md border bg-white px-3 text-[14px] whitespace-nowrap" style={{ ...line, width: w }}>
    <span className="flex-1 truncate">{children}</span>
    <ChevronDown size={16} strokeWidth={1.75} className="-mr-1" style={muted} />
  </span>
);
export function Menu({ items, hot, on, top, left, id }: { items: string[]; hot: string | null; on: string; top: number; left: number; id: string }) {
  return (
    <div className="absolute z-20 rounded-md border p-1" style={{ ...POP, left, top, width: 190 }}>
      {items.map((i) => (
        <div key={i} data-t={`${id}-${i}`} className="flex h-8 items-center rounded px-2 text-[14px] whitespace-nowrap" style={{ background: hot === i || (!hot && on === i) ? K.soft : undefined }}>
          {i}
        </div>
      ))}
    </div>
  );
}

export type RuleState = Pick<S, 'branch' | 'focus' | 'rules' | 'field' | 'value' | 'hot'> & { pop: string | null; op?: string };
const FIELDS = ['First name', 'Email', 'Job title', 'Website', 'Contact type', 'Lead status', 'Assigned to'];
/** With `op` the rule compares a number, so the operator opens and the value is typed. */
export function Rules({ s }: { s: RuleState }) {
  const open = s.rules === 'none' || s.rules === 'rule';
  return (
    <div className="relative rounded-md border" style={{ ...line, padding: '37px 12px 12px' }}>
      <span className="absolute px-1 text-[12px] leading-[18px]" style={{ left: 9, top: -9, background: K.bg, ...muted }}>
        Branch 1
      </span>
      <div className="-mt-3">
        <Field v={s.branch} t="branch" on={s.focus === 'branch'} />
      </div>
      <div className="mt-3 text-[14px] leading-5" style={{ color: P }}>
        <span data-t="rules">{open ? 'Close conditions' : `Edit conditions (${s.rules === 'done' ? 1 : 0})`}</span>
      </div>
      {open && (
        <div className="mt-4 text-[14px]">
          {s.rules === 'none' ? (
            <div className="flex h-[70px] items-center justify-center rounded-md border border-dashed" style={{ ...line, ...muted }}>
              No filters yet.
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 whitespace-nowrap" style={muted}>
                Match <Drop t="match" w={84}>all</Drop> of these rules
              </div>
              <div className="relative mt-3 flex items-center gap-2">
                <Drop t="field" w={119}>
                  {s.field}
                </Drop>
                <Drop t="op" w={119}>
                  {s.op ?? 'is'}
                </Drop>
                <X size={16} strokeWidth={1.75} className="ml-2.5" style={muted} />
                {s.pop === 'field' && <Menu id="f" items={s.op ? [...FIELDS, 'Value'] : FIELDS} hot={s.hot} on={s.field} top={40} left={0} />}
                {s.pop === 'op' && <Menu id="o" items={['is', 'is not', 'is empty', 'is not empty', 'is greater than', 'is at least', 'is less than', 'is at most', 'is between']} hot={s.hot} on={s.op ?? 'is'} top={40} left={55} />}
              </div>
              <div className="relative mt-2">
                {s.op ? (
                  <Field v={s.value} t="value" on={s.focus === 'value'} w={245} />
                ) : (
                  <Drop t="value" w={245}>
                    {s.value || <span style={muted}>Select…</span>}
                  </Drop>
                )}
                {s.pop === 'value' && <Menu id="v" items={['New', 'Contacted', 'Qualified', 'Unqualified']} hot={s.hot} on={s.value} top={40} left={0} />}
              </div>
            </>
          )}
          <span data-t="rule" className="mt-4 flex h-9 w-[111px] items-center justify-center gap-2 rounded-md border bg-white font-medium whitespace-nowrap" style={line}>
            <Plus size={16} strokeWidth={2} />
            Add rule
          </span>
          <div className="mt-4 mb-3 flex items-center justify-between border-t pt-4 font-medium" style={line}>
            <span className="px-3" style={{ opacity: s.rules === 'none' ? 0.5 : 1 }}>
              Clear all
            </span>
            <span data-t="apply" className="flex h-10 items-center rounded-md px-3" style={{ background: P, color: K.onPri }}>
              Apply filters
            </span>
          </div>
        </div>
      )}
      <div className="mt-2 text-[14px] leading-5" style={{ color: RED }}>
        Remove branch
      </div>
    </div>
  );
}

export function Panel({ id, h, fixed, y = 0, children }: { id: string; h: number; fixed?: boolean; y?: number; children: ReactNode }) {
  return (
    <At x={1256} y={129} w={344} h={h} className="overflow-hidden border-l" style={{ ...line, background: K.bg }}>
      <div className="relative z-10 flex h-[45px] items-center justify-between border-b pr-4 pl-3" style={{ ...line, background: K.bg }}>
        <span className={head} style={muted}>
          Step settings
        </span>
        <span data-t="shut" className="text-[14px]" style={muted}>
          ×
        </span>
      </div>
      <div key={id} className="px-3 pt-3" style={{ width: 340, animation: 'svc-fade .2s ease-out' }}>
        <div style={{ transform: `translateY(${-y}px)`, transition: `transform 400ms ${EASE}` }}>{children}</div>
      </div>
      {!fixed && (
        <div className="absolute inset-x-0 bottom-0 z-30 border-t px-3 pt-[15px] text-[14px] leading-5" style={{ ...line, height: 49, background: K.bg, color: RED }}>
          Delete step
        </div>
      )}
    </At>
  );
}

function StepPanel({ s, id, h }: { s: S; id: Id; h: number }) {
  const row = 'mt-5';
  const F = s.focus;
  const pick = (l: string, v: string) => (
    <>
      <Lab>{l}</Lab>
      <div className="mt-1.5">
        <Field v={v} sel />
      </div>
    </>
  );
  const box = (l: string, v: string, t: string, must?: boolean, hh?: number) => (
    <div className={row}>
      <Lab must={must}>{l}</Lab>
      <div className="mt-[7px]">
        <Field v={v} t={t} on={F === t} h={hh} />
      </div>
    </div>
  );
  return (
    <Panel id={id} h={h} fixed={id === 'start'}>
        {id === 'start' && (
          <>
            {pick('Trigger', s.trigger || 'Choose a trigger')}
            {s.trigger && box('Form', s.form, 'form', true)}
          </>
        )}
        {id === 'email' && (
          <>
            {pick('Action', 'Send email')}
            {box('Template', '', 'tpl')}
            {box('Subject', s.subject, 'subject', true)}
            <Merge />
            {box('Body', s.body, 'body', true, 98)}
            <Merge />
            <div className="mt-5 flex items-center text-[14px] font-medium">
              Track opens
              <span className="ml-0.5 h-[13px] w-[13px] rounded-[2px] border bg-white" style={{ borderColor: '#767676' }} />
            </div>
          </>
        )}
        {id === 'wait' && (
          <>
            <Sec>Settings</Sec>
            <div className={row}>{pick('Wait', 'For a duration')}</div>
            <div className="mt-6">
              <Sec>Advanced</Sec>
            </div>
            {box('Amount', s.amount, 'amount')}
            <div className={row}>{pick('Unit', 'days')}</div>
          </>
        )}
        {id === 'split' && (
          <>
            <div className="pt-2">
              <Rules s={s} />
            </div>
            <div className="mt-4 text-[14px] leading-5" style={{ color: P }}>
              Add branch
            </div>
          </>
        )}
        {(id === 'deal' || id === 'task') && (
          <>
            {pick('Action', id === 'deal' ? 'Create deal' : 'Create task')}
            <div className="mt-4">
              <Sec>Settings</Sec>
            </div>
            {id === 'deal' ? (
              <>
                {box('Pipeline', s.pipe, 'pipe', true)}
                {box('Stage', s.stage, 'stage', true)}
                {box('Name', s.name, 'name', true)}
              </>
            ) : (
              <>
                {box('Title', s.todo, 'todo', true)}
                <Merge />
              </>
            )}
            <div className="mt-6">
              <Sec>Advanced</Sec>
            </div>
            {id === 'deal' ? (
              <>
                {box('Amount', '', 'amt')}
                <div className={row}>{pick('Owner', 'Select…')}</div>
              </>
            ) : (
              <>
                {box('Description', '', 'desc', false, 98)}
                <Merge />
                <div className={row}>{pick('Priority', 'Select…')}</div>
              </>
            )}
          </>
        )}
        {KIND[id].outs === 0 && (
          <div className="pt-2 text-[14px]" style={muted}>
            This step has no settings.
          </div>
        )}
    </Panel>
  );
}

export function Rest({ h, active, done = 0, errors = 0 }: { h: number; active: number; done?: number; errors?: number }) {
  const rows = [
    ['Re-entry', 'Never, a contact enters once'],
    ['Goal', 'Not set'],
    ['Respect DND', 'Yes'],
    ['Sending window', 'Anytime'],
    ['Enrolled', `${active} active · ${done} completed`],
    ['Errors', `${errors}`],
  ];
  return (
    <At x={1336} y={129} w={264} h={h} className="border-l" style={{ ...line, background: K.bg }}>
      <span className={`absolute ${head}`} style={{ left: 12, top: 22, ...muted }}>
        Settings
      </span>
      <span className="absolute text-[14px] font-medium whitespace-nowrap" style={{ right: 28, top: 20 }}>
        Edit settings
      </span>
      {rows.map(([l, v], i) => (
        <div key={l} className="absolute whitespace-nowrap" style={{ left: 12, top: 56 + i * 50.5 }}>
          <div className="text-[11px] leading-[16.5px]" style={muted}>
            {l}
          </div>
          <div className="mt-[5px] text-[12px] leading-[18px]" style={{ color: l === 'Errors' && v !== '0' ? RED : undefined }}>
            {v}
          </div>
        </div>
      ))}
    </At>
  );
}

/** Height of the Problems bar for these steps; 0 when nothing is wrong. */
const trouble = (flow: Step[]) => {
  const bad = flow.filter((n) => level(n, flow)).length;
  return bad ? Math.min(160, 36 + bad * 24) : 0;
};
function Problems({ flow, h }: { flow: Step[]; h: number }) {
  return (
    <At x={72} y={956 - h} w={1528} h={h} className="overflow-hidden border-t px-4 pt-2" style={{ ...line, background: K.bg }}>
      {h > 0 && (
        <>
          <div className="text-[12px] leading-[18px] font-semibold uppercase" style={muted}>
            Problems ({flow.filter((n) => level(n, flow)).length})
          </div>
          {flow.map((n) => {
            const lv = level(n, flow);
            if (!lv) return null;
            const text = lv === 'warning' ? 'Warning: This step has an output that leads nowhere.' : n.kind === 'If else' ? 'Error: Every branch needs at least one condition.' : n.name === 'Choose a trigger' ? 'Error: Choose a trigger.' : 'Error: Fill in the required settings.';
            return (
              <div key={n.id} className="mt-1 text-[14px] leading-5" style={{ color: lv === 'error' ? RED : AMBER }}>
                {text}
              </div>
            );
          })}
        </>
      )}
    </At>
  );
}

/* ── The page ── */

type Top = Pick<S, 'title' | 'focus' | 'live' | 'dirty'>;
function Head({ s }: { s: Top }) {
  const b = (r: number, w: number, l: ReactNode, o: { t?: string; plain?: boolean; style?: CSSProperties } = {}) => (
    <span data-t={o.t} className={btn} style={{ right: r, top: 9.5, width: w, borderColor: o.plain ? 'transparent' : K.line, background: o.plain ? undefined : '#fff', ...o.style }}>
      {l}
    </span>
  );
  const d = s.live ? 145 : 0;
  return (
    <At x={72} y={73} w={1528} h={56} className="border-b" style={{ ...line, background: K.bg }}>
      <span data-t="home" className="absolute text-[14px] leading-5" style={{ left: 16, top: 17.5, ...muted }}>
        Workflows
      </span>
      <span data-t="title" className="absolute flex h-9 items-center rounded-md border px-2 text-[16px] font-medium whitespace-nowrap" style={{ left: 98, top: 9.5, width: 233, borderColor: s.focus === 'title' ? K.fg : 'transparent' }}>
        {s.title}
        {s.focus === 'title' && <Caret />}
      </span>
      <span className="absolute flex h-[22px] items-center gap-1.5 rounded-full px-2 text-[12px] font-semibold" style={{ left: 343, top: 16.5, color: s.live ? GREEN : AMBER, background: s.live ? 'rgba(33,196,93,.1)' : 'rgba(245,159,10,.1)' }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.live ? GREEN : AMBER }} />
        {s.live ? 'Published' : 'Draft'}
      </span>
      {s.dirty && (
        <span className="absolute text-[12px] leading-[18px] whitespace-nowrap" style={{ left: 412, top: 18.5, ...muted }}>
          Unsaved changes
        </span>
      )}
      {b(625 + d, 154, <><Ico d={BRAIN} />Build with Taspi</>, { style: { background: K.infoBg, borderColor: 'rgba(60,131,246,.3)', color: K.info, fontWeight: 600 } })}
      {b(464 + d, 153, 'Test with a contact', { t: 'test' })}
      {b(332 + d, 124, 'Execution logs', { t: 'logs' })}
      {b(245 + d, 79, 'Settings', { plain: true })}
      {b(163 + d, 74, 'Tidy up', { plain: true })}
      {s.live && b(224, 76, 'Disable')}
      {b(s.live ? 162 : 96, 59, 'Save', { style: { opacity: s.dirty ? 1 : 0.5 } })}
      {b(20, s.live ? 134 : 73, s.live ? 'Publish changes' : 'Publish', { t: 'publish', style: { background: P, borderColor: 'transparent', color: K.onPri, opacity: s.live ? 0.5 : 1 } })}
    </At>
  );
}

export function Drawer({ title, sub, w = 576, children }: { title: string; sub: string; w?: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .2s ease-out' }} />
      <At x={1600 - w} y={0} w={w} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, animation: 'svc-fade .25s ease-out' }}>
        <span data-t="close" className="absolute" style={{ right: 16, top: 16 }}>
          <X size={16} strokeWidth={1.75} />
        </span>
        <div className="absolute text-[20px] leading-7 font-semibold" style={{ left: 24, top: 24 }}>
          {title}
        </div>
        <div className="absolute text-[14px] leading-5" style={{ left: 24, right: 24, top: 60, ...muted }}>
          {sub}
        </div>
        {children}
      </At>
    </>
  );
}

const TILES = ['Entered', 'Active', 'Waiting', 'Completed', 'Exited', 'Failed'] as const;
type Tile = (typeof TILES)[number];
export type Log = { l: string; st: 'Done' | 'Waiting' | 'Failed' | 'Skipped'; at: string; err?: string };
/** One contact's way through a workflow. `rows` are the lines above its steps. */
export type Run = { name: string; status: string; step: string; at: string; rows: [string, string][]; err?: string; log: Log[] };

export function Logs({ n, runs, chip = 'All', one, cols = [24, 135, 229, 345] }: { n: Partial<Record<Tile, number>>; runs: Run[]; chip?: string; one?: Run | null; cols?: number[] }) {
  const failed = one?.status === 'Failed';
  const top = failed ? 180 : 164;
  const end = top + (one?.rows.length ?? 0) * 24 + (one?.err ? 40 : 8);
  return (
    <Drawer title="Execution logs" sub="Every contact that entered this workflow.">
      {!one ? (
        <>
          {TILES.map((l, i) => (
            <div key={l} className="absolute flex flex-col items-center rounded-lg border pt-2" style={{ ...line, left: 24 + i * 89.2, top: 96, width: 81, height: 60 }}>
              <span className="text-[11px] leading-[18px] uppercase" style={muted}>
                {l}
              </span>
              <span className="text-[16px] leading-6 font-semibold" style={{ color: l === 'Failed' && n[l] ? RED : undefined }}>
                {n[l] ?? 0}
              </span>
            </div>
          ))}
          <span className={`${btn} bg-white`} style={{ ...line, left: 24, top: 168, width: 115 }}>
            Enrol records
          </span>
          <div className="absolute flex gap-2 text-[12px]" style={{ left: 24, top: 216 }}>
            {['All', ...TILES.slice(1)].map((l) => (
              <span key={l} data-t={`chip-${l}`} className="flex h-7 items-center rounded-full border px-3" style={{ borderColor: l === chip ? P : K.line, color: l === chip ? P : K.muted, background: l === chip ? pa(10) : undefined }}>
                {l}
              </span>
            ))}
          </div>
          {['Contact', 'Status', 'Current step', 'Entered'].map((l, c) => (
            <span key={l} className="absolute text-[11px] leading-7 font-medium whitespace-nowrap uppercase" style={{ left: cols[c], top: 256, ...muted }}>
              {l}
            </span>
          ))}
          {runs.map((r, i) => (
            <div key={r.name} className="absolute border-t text-[14px] leading-5 whitespace-nowrap" style={{ ...line, left: 24, right: 24, top: 284 + i * 37, height: 37 }}>
              {[r.name, r.status, r.step, r.at].map((v, c) => (
                <span key={c} data-t={c ? undefined : `run-${r.name}`} className="absolute top-2" style={{ left: cols[c] - 24, color: c === 0 ? P : c > 1 ? K.muted : v === 'Failed' ? RED : K.fg }}>
                  {v}
                </span>
              ))}
            </div>
          ))}
          <span className="absolute h-px" style={{ left: 24, right: 24, top: 284 + runs.length * 37, background: K.line }} />
        </>
      ) : (
        <div className="absolute inset-0 text-[14px] leading-5" style={{ animation: 'svc-fade .25s ease-out' }}>
          <div data-t="back" className="absolute" style={{ left: 24, top: 99, color: P }}>
            Back to contacts
          </div>
          <div className="absolute font-medium" style={{ left: 24, top: failed ? 140 : 132 }}>
            {one.name}
          </div>
          {failed && (
            <span data-t="retry" className="absolute flex h-9 w-[60px] items-center justify-center rounded-md font-medium" style={{ right: 24, top: 132, background: P, color: K.onPri }}>
              Retry
            </span>
          )}
          {one.rows.map(([l, v], i) => (
            <div key={l} className="absolute flex justify-between" style={{ left: 24, right: 24, top: top + i * 24 }}>
              <span style={muted}>{l}</span>
              {v}
            </div>
          ))}
          {one.err && (
            <div className="absolute" style={{ left: 24, top: end - 32, color: RED }}>
              {one.err}
            </div>
          )}
          <div className="absolute border-t pt-3 font-semibold" style={{ ...line, left: 24, right: 24, top: end }}>
            Steps
          </div>
          <div className="absolute border-l" style={{ ...line, left: 32, right: 24, top: end + 41 }}>
            {one.log.map(({ l, st, at, err }, i) => (
              <div key={l} className="relative pb-4 pl-5" style={{ animation: `svc-in .3s ease-out ${i * 350}ms both` }}>
                <span className="absolute h-2.5 w-2.5 rounded-full" style={{ left: -5.5, top: 6, background: st === 'Failed' ? RED : st === 'Waiting' ? AMBER : K.muted }} />
                <div className="flex justify-between">
                  <span className="font-medium">{l}</span>
                  <span className={`text-[12px] ${st === 'Failed' ? 'font-semibold' : ''}`} style={{ color: st === 'Failed' ? RED : K.muted }}>
                    {st}
                  </span>
                </div>
                <div className="text-[12px] leading-[18px]" style={muted}>
                  {at}
                </div>
                {err && <div style={{ color: st === 'Failed' ? RED : K.muted }}>{err}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </Drawer>
  );
}

/** The builder page. `panel` replaces the workflow's own settings on the right. */
export function Build({ top, flow, sel, q, pal, panel, rest }: { top: Top; flow: Step[]; sel: string | null; q: string; pal: number; panel: (h: number) => ReactNode; rest: Omit<Parameters<typeof Rest>[0], 'h'> }) {
  const foot = trouble(flow);
  const h = 827 - foot;
  return (
    <>
      <Canvas flow={flow} sel={sel} w={sel ? 964 : 1044} h={h} />
      <Palette q={q} y={pal} focus={top.focus === 'q'} />
      {sel ? panel(h) : <Rest h={h} {...rest} />}
      <Problems flow={flow} h={foot} />
      <Head s={top} />
    </>
  );
}

const AT = '12/28/2026, 10:03:';
const HANNAH: Run = {
  name: 'Hannah Cole',
  status: 'Active',
  step: 'Wait',
  at: `${AT}12 AM`,
  rows: [
    ['Status', 'Active'],
    ['Steps run', '3'],
    ['Entered', `${AT}12 AM`],
  ],
  log: [
    { l: 'Form submitted', st: 'Done', at: `${AT}12 AM` },
    { l: 'Send email', st: 'Done', at: `${AT}14 AM` },
    { l: 'Wait', st: 'Waiting', at: `${AT}14 AM` },
  ],
};

function Builder({ s }: { s: S }) {
  return (
    <>
      <Build top={s} flow={flowOf(s)} sel={s.sel} q={s.q} pal={s.pal} rest={{ active: s.ran ? 1 : 0 }} panel={(h) => <StepPanel s={s} id={s.sel!} h={h} />} />
      {s.logs && <Logs n={{ Entered: 1, Active: 1 }} runs={[HANNAH]} one={s.logs === 'one' ? HANNAH : null} />}
    </>
  );
}

/* ── The film ── */

const ALL: Id[] = ['start', 'email', 'wait', 'split', 'deal', 'task', 'end1', 'end2'];
const END: S = {
  view: 'build',
  start: false,
  title: 'New enquiry follow-up',
  ids: ALL,
  ok: ALL,
  sel: null,
  trigger: 'Form submitted',
  form: 'Website enquiry',
  subject: 'Thanks, {{contact.first_name}}',
  body: 'Hi {{contact.first_name}}, we got your enquiry and will reply today.',
  amount: '3',
  branch: 'Qualified',
  rules: 'done',
  pop: null,
  hot: null,
  field: 'Lead status',
  value: 'Qualified',
  pipe: 'Sales',
  stage: 'New',
  name: 'Website enquiry',
  todo: 'Call the lead',
  q: '',
  pal: 0,
  focus: null,
  dirty: false,
  live: true,
  ran: true,
  logs: null,
  toast: null,
};
const START: S = {
  ...END,
  view: 'list',
  title: 'New workflow',
  ids: ['start'],
  ok: [],
  trigger: '',
  form: '',
  subject: '',
  body: '',
  amount: '1',
  branch: 'Branch 1',
  rules: 'shut',
  field: 'First name',
  value: '',
  pipe: '',
  stage: '',
  name: '',
  todo: '',
  live: false,
  ran: false,
};

export function WorkflowHeroScreen() {
  const { ref, s, cur } = useFilm<S>(START, END, async (t, set) => {
    const { k, click, el } = t;
    let ids: Id[] = ['start'];
    let ok: Id[] = [];
    const add = async (label: string, id: Id) => {
      await click(`add-${label}`, { travel: 480 });
      ids = [...ids, id];
      if (KIND[id].outs === 0) ok = [...ok, id];
      set({ ids, ok, sel: id, dirty: true });
      await k.wait(450);
    };
    const done = async (id: Id) => {
      ok = [...ok, id];
      set({ ok, focus: null });
      await k.wait(350);
    };
    const to = async (group: string) => {
      const g = el?.querySelector<HTMLElement>(`[data-t="grp-${group}"]`);
      set({ pal: g?.offsetTop ?? 0 });
      await k.wait(700);
    };

    await k.wait(900);
    await click('create', { travel: 700 });
    set({ start: true });
    await k.wait(500);
    await click('scratch', { travel: 600 });
    set({ start: false, view: 'build', toast: 'Workflow created' });
    await k.wait(700);

    await click('title', { travel: 500 });
    set({ focus: 'title', title: '' });
    await k.type((title) => set({ title }), END.title, 28);
    await click('search', { travel: 450 });
    set({ focus: 'q', dirty: true });
    await k.type((q) => set({ q }), 'form', 70);
    await k.wait(250);
    await click('add-Form submitted', { travel: 350 });
    set({ trigger: END.trigger, focus: null, toast: null });
    await k.wait(400);
    await click('node-start', { travel: 500, dy: -20 });
    set({ sel: 'start', q: '' });
    await k.wait(400);
    await click('form', { travel: 500 });
    set({ focus: 'form' });
    await k.type((form) => set({ form }), END.form, 32);
    await done('start');

    await to('Messaging');
    await add('Send email', 'email');
    await click('subject', { travel: 500 });
    set({ focus: 'subject' });
    await k.type((subject) => set({ subject }), END.subject, 24);
    await click('body', { travel: 350 });
    set({ focus: 'body' });
    await k.type((body) => set({ body }), END.body, 13);
    await done('email');

    await add('Wait', 'wait');
    ok = [...ok, 'wait'];
    set({ ok });
    await click('amount', { travel: 500 });
    set({ focus: 'amount', amount: '' });
    await k.wait(200);
    set({ amount: '3' });
    await k.wait(400);
    set({ focus: null });

    await add('If / else', 'split');
    await click('branch', { travel: 500 });
    set({ focus: 'branch', branch: '' });
    await k.type((branch) => set({ branch }), END.branch, 34);
    set({ focus: null });
    await click('rules', { travel: 300 });
    set({ rules: 'none' });
    await k.wait(300);
    await click('rule', { travel: 300 });
    set({ rules: 'rule' });
    await k.wait(250);
    await click('field', { travel: 300 });
    set({ pop: 'field' });
    await k.wait(200);
    await choose(t, 'f-Lead status', () => set({ hot: 'Lead status' }));
    set({ pop: null, hot: null, field: END.field });
    await click('value', { travel: 300 });
    set({ pop: 'value' });
    await k.wait(200);
    await choose(t, 'v-Qualified', () => set({ hot: 'Qualified' }));
    set({ pop: null, hot: null, value: END.value });
    await k.wait(200);
    await click('apply', { travel: 350 });
    set({ rules: 'done' });
    await done('split');

    await to('Pipeline');
    await add('Create deal', 'deal');
    set({ pipe: END.pipe });
    await k.wait(180);
    set({ stage: END.stage, focus: 'name' });
    await k.type((name) => set({ name }), END.name, 24);
    await done('deal');
    await add('Create task', 'task');
    set({ focus: 'todo' });
    await k.type((todo) => set({ todo }), END.todo, 28);
    await done('task');
    await to('Other');
    await add('End', 'end1');
    await add('End', 'end2');
    await click('shut', { travel: 550 });
    set({ sel: null, pal: 0 });
    await k.wait(700);

    await click('publish', { travel: 500 });
    set({ live: true, dirty: false, toast: 'Workflow published' });
    await k.wait(1900);
    set({ ran: true, toast: null });
    await k.wait(600);
    await click('logs', { travel: 700 });
    set({ logs: 'all' });
    await k.wait(1100);
    await click('run-Hannah Cole', { travel: 600 });
    set({ logs: 'one' });
    await k.wait(2600);
    await click('close', { travel: 600 });
    set({ logs: null });
    await k.wait(1500);
  });
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Workflows']} toast={s.toast} cur={cur}>
        {s.view === 'list' ? <List /> : <Builder s={s} />}
        <Rail on={ADMIN} />
        {s.start && <Start />}
      </Stage>
    </div>
  );
}
