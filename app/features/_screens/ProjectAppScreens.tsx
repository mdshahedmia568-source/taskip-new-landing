'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Activity,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowUpDown,
  Bold,
  Calendar,
  CalendarDays,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  CircleDollarSign,
  Clock,
  Code,
  Columns3,
  Ellipsis,
  FileText,
  Filter,
  Flag as FlagTab,
  Heading1,
  Heading2,
  Heading3,
  Inbox,
  Italic,
  Layers,
  LayoutTemplate,
  Link,
  List,
  ListChecks,
  ListOrdered,
  ListTodo,
  Maximize,
  MessageSquareText,
  Paperclip,
  Pencil,
  Pilcrow,
  Plus,
  Receipt,
  Rows3,
  ScanEye,
  Search,
  Settings,
  Smile,
  Sparkles,
  SquareCheckBig,
  SquareKanban,
  Strikethrough,
  Table2,
  TrendingUp,
  Underline,
  Users,
  X,
} from 'lucide-react';
import { Caret, CURSOR_HIDDEN, at, clickAt, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K, type IconT } from './ServiceAppScreens';
import { Avatar, Meter, P, PBtn, Stage, pa, scrolled } from './PortalAppParts';

/*
 * Project Management hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide
 * viewport: the Projects list grouped by category, its status menu, the Create Project chooser
 * and form, and the new project's Kanban and List views. Positions, sizes, colours, copy and
 * toast texts were read off those pages. Projects, people and tasks are sample data.
 */

export const FLAG = { Urgent: '#EF4444', High: '#F59F0A', Medium: '#3C83F6', Low: '#21C45D' };
export type Prio = keyof typeof FLAG;
export const DOT = { Draft: K.muted, Working: '#3C83F6', Review: '#F59F0A', Completed: '#21C45D' };
export type Status = keyof typeof DOT;
export const cap = 'text-[10.5px] leading-4 font-medium tracking-[.06em] uppercase whitespace-nowrap';
export const POP: CSSProperties = { borderColor: K.line, background: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)', animation: 'svc-in .18s ease-out' };

export const PrioFlag = ({ p, size = 16 }: { p: Prio; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={FLAG[p]} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 21V4h14l-4 5 4 5H5" />
  </svg>
);
export const Faces = ({ who, size = 24 }: { who: string[]; size?: number }) => (
  <span className="flex -space-x-1.5">
    {who.map((n) => (
      <Avatar key={n} name={n} size={size} />
    ))}
  </span>
);

/* ── Projects list ── */

const NAME = 'Online Store Launch';
const CLIENT = 'Emma Davis';
export type Row = { name: string; who: string[]; lead?: string; prio: Prio; pct: number; time: string; status: Status; health: number; team: string[] };
export const ROWS: Row[] = [
  { name: 'Website Redesign', who: ['Emma Davis'], lead: 'Olivia Reed', prio: 'Medium', pct: 43, time: '01 Dec 2026 – —', status: 'Working', health: 5, team: ['Noah Kim', 'Lucas Hart'] },
  { name: 'Brand Identity Package', who: ['Liam Carter'], prio: 'Medium', pct: 64, time: '20 Nov 2026 – —', status: 'Working', health: 4, team: ['Olivia Reed', 'Sofia Lane'] },
  { name: 'SEO Audit', who: [], prio: 'Low', pct: 25, time: '20 Dec 2026 – —', status: 'Draft', health: 5, team: ['Sofia Lane'] },
  { name: 'Mobile App Development', who: ['Emma Davis', 'Liam Carter'], prio: 'High', pct: 0, time: '—', status: 'Working', health: 5, team: ['Lucas Hart', 'Noah Kim'] },
];
const ADDED: Row = { name: NAME, who: [CLIENT], prio: 'High', pct: 0, time: '23 Dec 2026 – 31 Dec 2026', status: 'Draft', health: 5, team: ['Noah Kim'] };
const HEADS: [string, number][] = [
  ['Project', 376],
  ['Client', 609],
  ['Program', 688],
  ['Manager', 783],
  ['Priority', 877],
  ['Progress', 1003],
  ['Timeline', 1119],
  ['Status', 1247],
  ['Health', 1371],
  ['Team', 1470],
];
export const Box = () => <span className="block h-4 w-4 rounded border" style={{ borderColor: K.line }} />;

export function Tool({ x, y = 152, w, h = 36, on, t, children }: { x: number; y?: number; w: number; h?: number; on?: boolean; t?: string; children: ReactNode }) {
  return (
    <At x={x} y={y} w={w} h={h} t={t} className="flex items-center gap-1.5 rounded-[7px] border px-[11px] text-[13px] whitespace-nowrap" style={{ borderColor: on ? pa(40) : K.line, background: on ? pa(5) : h === 36 ? '#fff' : K.bg, color: on ? P : K.fg, fontWeight: h === 36 ? 500 : 400 }}>
      {children}
    </At>
  );
}

function StatusMenu({ x, y, value }: { x: number; y: number; value: Status }) {
  return (
    <At x={x} y={y} w={168} className="z-20 rounded-lg border p-1.5" style={POP}>
      <div className="px-2 pt-1 pb-1.5 text-[11px] leading-4 font-medium tracking-[.03em] uppercase" style={{ color: K.muted }}>
        Set status
      </div>
      {(Object.keys(DOT) as Status[]).map((l) => (
        <div key={l} data-t={`st-${l}`} className="flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px]">
          <span className="h-[7px] w-[7px] rounded-full" style={{ background: DOT[l] }} />
          <span className="flex-1">{l}</span>
          {l === value && <Check size={14} style={{ color: P }} />}
        </div>
      ))}
    </At>
  );
}

/** What the list's toolbar has changed: the search text, filter chips, grouping and hidden columns. */
export type ListTools = { q: string; focus: boolean; filter: string | null; byStatus: boolean; noProgram: boolean; open: 'filter' | 'group' | 'columns' | null };
const PLAIN: ListTools = { q: '', focus: false, filter: null, byStatus: false, noProgram: false, open: null };
/** Column positions once Program is hidden: [heading, cell]. */
const WIDE: Record<string, [number, number]> = { Client: [639, 624], Manager: [722, 707], Priority: [821, 807], Progress: [955, 941], Timeline: [1077, 1063], Status: [1212, 1198], Health: [1343, 1329], Team: [1450, 1435] };

export function Projects({ rows, menu, tools = PLAIN, children }: { rows: Row[]; menu: boolean; tools?: ListTools; children?: ReactNode }) {
  const n = rows.length;
  const dy = tools.filter ? 34 : 0;
  const groups: [string, Row[]][] = tools.byStatus ? (Object.keys(DOT) as Status[]).map((l): [string, Row[]] => [l, rows.filter((r) => r.status === l)]).filter(([, g]) => g.length > 0) : [['No category', rows]];
  const tops = groups.map((_, g) => 237 + dy + groups.slice(0, g).reduce((a, [, x]) => a + 44 + x.length * 44, 0));
  const rowY = (r: Row) => {
    const g = groups.findIndex(([, x]) => x.includes(r));
    return tops[g] + 44 + groups[g][1].indexOf(r) * 44;
  };
  const foot = 237 + dy + groups.length * 44 + n * 44;
  const fw = tools.filter ? 24 : 0;
  const gx = 726 + fw;
  const gw = tools.byStatus ? 129 : 147;
  const cx = (l: string, x: number) => (tools.noProgram ? (WIDE[l]?.[1] ?? x) : x);
  const top = (x: number, w: number, I: IconT, l: string, primary?: boolean) => (
    <At x={x} y={93} t={primary ? 'create' : undefined}>
      <PBtn h={34} w={w} primary={primary} style={{ borderRadius: 8 }}>
        <I size={15} strokeWidth={1.75} />
        {l}
      </PBtn>
    </At>
  );
  const draft = rows.findIndex((r) => r.name === 'SEO Audit');
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="flex items-center gap-2 text-[24px] leading-[34px] font-semibold">
        Projects
        <span className="rounded-full px-2 text-[12px] leading-[22px] font-semibold" style={{ background: K.soft, color: K.muted }}>
          {n}
        </span>
      </At>
      {top(1132, 97, ChartColumn, 'Insights')}
      {top(1237, 82, TrendingUp, 'Profit')}
      {top(1327, 108, Receipt, 'Expenses')}
      {top(1443, 137, Plus, 'Create Project', true)}
      <At x={308} y={139} w={1272} h={foot + 76 - 139} className="rounded-xl bg-white" />
      <Tool x={320} w={237} t="search">
        <Search size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        <span className="pl-1 text-[14px] font-normal" style={{ color: tools.q ? K.fg : K.muted }}>
          {tools.q || (tools.focus ? '' : 'Search projects')}
          <Caret on={tools.focus} />
        </span>
      </Tool>
      <Tool x={565} w={75 + fw} on={tools.open === 'filter' || !!tools.filter} t="filter">
        <Filter size={14} strokeWidth={1.75} />
        Filter
        {tools.filter && (
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[11px] font-semibold" style={{ background: P, color: K.onPri }}>
            1
          </span>
        )}
      </Tool>
      <Tool x={648 + fw} w={70}>
        <ArrowUpDown size={14} strokeWidth={1.75} />
        Sort
      </Tool>
      <Tool x={gx} w={gw} on t="group">
        <Rows3 size={14} strokeWidth={1.75} />
        Group: {tools.byStatus ? 'Status' : 'Category'}
      </Tool>
      <Tool x={gx + gw + 8} w={99} on={tools.open === 'columns'} t="columns">
        <Columns3 size={14} strokeWidth={1.75} />
        Columns
      </Tool>
      {tools.filter && (
        <At x={320} y={197} h={26} className="flex items-center gap-3.5 text-[12.5px] whitespace-nowrap">
          <span className="flex h-[26px] items-center gap-2 rounded-md border px-2.5" style={{ borderColor: K.line }}>
            {tools.filter}
            <X size={11} strokeWidth={2} />
          </span>
          <span data-t="clear" className="font-medium" style={{ color: P }}>
            Clear all
          </span>
        </At>
      )}
      <At x={320} y={201 + dy} w={1248} h={36} className="border-b" style={{ borderColor: K.line }} />
      <At x={332} y={210 + dy}>
        <Box />
      </At>
      {HEADS.filter(([l]) => !(tools.noProgram && l === 'Program')).map(([l, x]) => (
        <At key={l} x={tools.noProgram ? (WIDE[l]?.[0] ?? x) : x} y={211 + dy} className={cap} style={{ color: K.muted }}>
          {l}
        </At>
      ))}
      {groups.map(([l, g], i) => (
        <At key={l} x={320} y={tops[i]} w={1248} h={44} className="flex items-center gap-2 border-b px-3 text-[12.5px] font-semibold" style={{ borderColor: K.line }}>
          {l}
          <span className="rounded-full px-2 text-[11.5px] leading-[22px] font-medium" style={{ background: K.soft, color: K.muted }}>
            {g.length}
          </span>
        </At>
      ))}
      {rows.map((r) => {
        const y = rowY(r);
        const dash = <span style={{ color: K.muted }}>—</span>;
        const cell = (x: number, node: ReactNode) => (
          <At x={x} y={y} h={44} className="flex items-center text-[12.5px] whitespace-nowrap">
            {node}
          </At>
        );
        const chip = 'flex h-6 items-center gap-1.5 rounded-full border px-2.5 font-medium';
        return (
          <div key={r.name}>
            <At x={320} y={y} w={1248} h={44} className="border-b" style={{ borderColor: K.line }} />
            {cell(332, <Box />)}
            {cell(376, <span data-t={`p-${r.name}`} className="text-[13.5px] font-medium">{r.name}</span>)}
            {cell(cx('Client', 597), r.who.length ? <Faces who={r.who} /> : dash)}
            {!tools.noProgram && cell(673, dash)}
            {cell(cx('Manager', 768), r.lead ? <Avatar name={r.lead} /> : dash)}
            {cell(
              cx('Priority', 863),
              <span className={chip} style={{ borderColor: K.line, color: K.muted }}>
                <PrioFlag p={r.prio} />
                {r.prio}
                <ChevronDown size={12} />
              </span>,
            )}
            {cell(cx('Progress', 989), <Meter v={r.pct} className="w-[45px]" />)}
            {cell(cx('Progress', 989) + 52, <span className="w-10 text-right font-medium">{r.pct}%</span>)}
            {cell(cx('Timeline', 1105), <span className="w-[118px] truncate">{r.time}</span>)}
            {cell(
              cx('Status', 1233),
              <span data-t={r.name === 'SEO Audit' ? 'status' : undefined} className={chip} style={{ borderColor: K.line, color: K.muted }}>
                <span className="h-2 w-2 rounded-full" style={{ background: DOT[r.status] }} />
                {r.status}
                <ChevronDown size={12} />
              </span>,
            )}
            {cell(
              cx('Health', 1357),
              <span className="leading-4">
                On track
                <span className="mt-1 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((h) => (
                    <span key={h} className="h-1.5 w-3 rounded-[2px]" style={{ background: h <= r.health ? '#21C45D' : K.soft }} />
                  ))}
                </span>
              </span>,
            )}
            {cell(cx('Team', 1457), <Faces who={r.team} />)}
            {cell(1533, <Ellipsis size={14} strokeWidth={1.75} style={{ color: K.muted }} />)}
          </div>
        );
      })}
      <At x={320} y={foot + 24} h={28} className="flex items-center text-[12.5px]" style={{ color: K.muted }}>
        1–{n} of {n}
      </At>
      <At x={1246} y={foot + 24} w={150} h={28} className="flex items-center justify-between text-[12.5px]" style={{ color: K.muted }}>
        Rows per page
        <span className="flex h-7 items-center justify-between rounded-md border px-2 font-medium" style={{ width: 53, borderColor: K.line, color: K.fg }}>
          15
          <ChevronDown size={14} />
        </span>
      </At>
      {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
        <At key={i} x={1412 + i * 32} y={foot + 24} w={28} h={28} className="flex items-center justify-center rounded-md border text-[12.5px] font-semibold" style={{ borderColor: I ? K.line : 'transparent', background: I ? undefined : K.soft }}>
          {I ? <I size={14} /> : 1}
        </At>
      ))}
      {menu && <StatusMenu x={1233} y={281 + draft * 44 + 38} value="Draft" />}
      {children}
    </div>
  );
}

/* ── Create Project: the chooser and the form ── */

export const Overlay = () => <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }} />;

function Chooser() {
  return (
    <div className="absolute z-30 rounded-lg border" style={{ left: 560, top: 329, width: 480, height: 298, background: K.bg, borderColor: K.line, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
      <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16, color: K.muted }} />
      <div className="absolute text-[20px] leading-5 font-semibold whitespace-nowrap" style={{ left: 24, top: 24 }}>
        How would you like to get started?
      </div>
      <div className="absolute text-[14px] leading-5" style={{ left: 24, top: 50, width: 430, color: K.muted }}>
        Choose to build from scratch or use a template to get started faster.
      </div>
      {(
        [
          [Pencil, 'Start from Scratch', 'Build your project your own way', 'scratch'],
          [LayoutTemplate, 'Use a Template', 'Prebuilt Structure', 'template'],
        ] as [IconT, string, string, string][]
      ).map(([I, l, d, t], i) => (
        <div key={t} data-t={t} className="absolute flex flex-col items-center rounded-lg border" style={{ left: 24 + i * 221, top: 110, width: 209, height: 162, borderColor: i ? K.line : K.fg, boxShadow: i ? undefined : `0 0 0 1px ${K.fg}` }}>
          <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: K.soft, color: K.muted }}>
            <I size={20} strokeWidth={1.75} />
          </span>
          <span className="mt-3 text-[14px] leading-5 font-semibold">{l}</span>
          <span className="mt-1 text-[12px] leading-[18px] whitespace-nowrap" style={{ color: K.muted }}>
            {d}
          </span>
        </div>
      ))}
    </div>
  );
}

type Pop = 'client' | 'prio' | 'date' | null;
type Draft = { name: string; focus: boolean; client: boolean; prio: Prio; end: boolean; pop: Pop; y: number; busy: boolean };
const BLANK: Draft = { name: '', focus: false, client: false, prio: 'Low', end: false, pop: null, y: 0, busy: false };
const CLIENTS = ['Ava Thompson', CLIENT, 'Liam Carter', 'Grace Miller', 'Henry Scott', 'Isla Turner', 'Jack Wilson', 'Mia Foster'];
const TOOLS: (IconT | null)[][] = [
  [Pilcrow, Heading1, Heading2, Heading3, null, Bold, Italic, Underline, Strikethrough, null, List, ListOrdered, Code, null, AlignLeft, AlignCenter],
  [AlignRight, null, Link, Smile, Paperclip, Sparkles, null, Maximize],
];

const Lbl = ({ y, x = 25, children }: { y: number; x?: number; children: ReactNode }) => (
  <At x={x} y={y} className="text-[14px] leading-[17px] font-medium whitespace-nowrap">
    {children}
  </At>
);
function Field({ x = 25, y, w = 447, h = 40, bg = '#fff', t, children }: { x?: number; y: number; w?: number; h?: number; bg?: string; t?: string; children: ReactNode }) {
  return (
    <At x={x} y={y} w={w} h={h} t={t} className="flex items-center justify-between rounded-md border px-[13px] text-[14px] whitespace-nowrap" style={{ background: bg, borderColor: K.line, boxShadow: bg === '#fff' ? INPUT_SHADOW : undefined }}>
      {children}
    </At>
  );
}
const Hint = ({ children }: { children: ReactNode }) => <span style={{ color: K.muted }}>{children}</span>;
const Up = () => <ChevronsUpDown size={16} strokeWidth={1.75} style={{ opacity: 0.6 }} />;
const Down = () => <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.6 }} />;

/** December 2026; `pick` is the day a film chooses. */
export function Days({ x = 239, y = 344, pick = 31 }: { x?: number; y?: number; pick?: number }) {
  const cells = [29, 30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2];
  return (
    <At x={x} y={y} w={250} h={295} className="z-10 rounded-md border" style={POP}>
      <ChevronLeft size={16} className="absolute" style={{ left: 20, top: 20 }} />
      <ChevronRight size={16} className="absolute" style={{ right: 20, top: 20 }} />
      <div className="absolute right-0 left-0 text-center text-[14px] leading-5 font-medium" style={{ top: 18 }}>
        December 2026
      </div>
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d, i) => (
        <span key={d} className="absolute w-8 text-center text-[12.8px] leading-[21px]" style={{ left: 12 + i * 32, top: 60, color: K.muted }}>
          {d}
        </span>
      ))}
      {cells.map((d, i) => {
        const out = i < 2 || i > 32;
        return (
          <span key={i} data-t={d === pick && !out ? 'day' : undefined} className="absolute flex h-8 w-8 items-center justify-center rounded-md text-[14px]" style={{ left: 12 + (i % 7) * 32, top: 89 + Math.floor(i / 7) * 40, color: out ? K.muted : K.fg, background: d === 23 && !out ? '#EEECE8' : undefined }}>
            {d}
          </span>
        );
      })}
    </At>
  );
}

function CreateForm({ f }: { f: Draft }) {
  const radio = (y: number, on: boolean, l: string, d: string) => (
    <>
      <At x={25} y={y + 4} w={18} h={18} className="flex items-center justify-center rounded-full border" style={{ borderColor: P }}>
        {on && <span className="h-2.5 w-2.5 rounded-full" style={{ background: P }} />}
      </At>
      <At x={51} y={y} w={420} className="text-[12px] leading-[18px]">
        <div className="font-medium">{l}</div>
        <div style={{ color: K.muted }}>{d}</div>
      </At>
    </>
  );
  return (
    <div className="absolute top-0 bottom-0 z-30 overflow-hidden border-l" style={{ left: 1100, width: 500, background: K.bg, borderColor: K.line, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)', animation: 'pm-slide .35s cubic-bezier(.3,.8,.4,1)' }}>
      <div className="absolute inset-0" style={scrolled(f.y)}>
        <At x={25} y={24} className="text-[20px] leading-7 font-semibold">
          Create New Project
        </At>
        <At x={25} y={60} className="text-[14px] leading-5" style={{ color: K.muted }}>
          Fill in the details below to create a new project.
        </At>
        <Lbl y={108}>Project Name</Lbl>
        <Field y={134} t="name">
          <span>
            {f.name || (!f.focus && <Hint>Enter project name</Hint>)}
            <Caret on={f.focus} />
          </span>
        </Field>
        <Lbl y={192}>Select Client</Lbl>
        <At x={347} y={186} w={124} h={26} className="flex items-center rounded-md p-0.5 text-[12px] font-medium" style={{ background: K.soft }}>
          <span className="flex h-[22px] w-[49px] items-center justify-center rounded" style={{ background: K.bg, boxShadow: INPUT_SHADOW }}>
            Client
          </span>
          <span className="flex-1 text-center" style={{ color: K.muted }}>
            Company
          </span>
        </At>
        <Field y={218} h={45} bg={K.bg} t="client">
          {f.client ? (
            <span className="-ml-1 flex h-7 items-center gap-1 rounded border px-1.5 text-[12px]" style={{ background: K.soft, borderColor: K.line }}>
              <Avatar name={CLIENT} size={14} />
              {CLIENT}
              <X size={12} />
            </span>
          ) : (
            <Hint>Select clients...</Hint>
          )}
          <Up />
        </Field>
        <Lbl y={279}>Billing</Lbl>
        <Field y={305}>
          Select billing
          <Down />
        </Field>
        <Lbl y={361}>Select Project Manager</Lbl>
        <Field y={387} h={45} bg={K.bg}>
          <Hint>Select project manager</Hint>
          <Up />
        </Field>
        <Lbl y={448}>Select Team Members</Lbl>
        <Field y={474} h={45} bg={K.bg}>
          <Hint>Select team members</Hint>
          <Up />
        </Field>
        <Lbl y={535}>Status</Lbl>
        <Field y={561} w={216}>
          Draft
          <Down />
        </Field>
        <Lbl y={535} x={256}>
          Priority
        </Lbl>
        <Field x={256} y={561} w={216} t="prio">
          {f.prio}
          <Down />
        </Field>
        <Lbl y={617}>Start Date</Lbl>
        <Field y={643} w={216}>
          <span className="flex items-center gap-4 pl-1">
            <Calendar size={16} strokeWidth={1.75} />
            23 Dec, 2026
          </span>
        </Field>
        <Lbl y={617} x={256}>
          End Date
        </Lbl>
        <Field x={256} y={643} w={216} t="end">
          <span className="flex items-center gap-4 pl-1" style={{ color: f.end ? K.fg : K.muted }}>
            <Calendar size={16} strokeWidth={1.75} />
            {f.end ? '31 Dec, 2026' : 'Select a date'}
          </span>
        </Field>
        <Lbl y={699}>Program</Lbl>
        <Field y={725}>
          <span className="pl-1">
            <Hint>No program</Hint>
          </span>
          <Up />
        </Field>
        <Lbl y={781}>Select Tags</Lbl>
        <Field y={807} h={45}>
          <span className="font-medium">
            <Hint>Select Tags</Hint>
          </span>
          <Up />
        </Field>
        <Lbl y={868}>Description</Lbl>
        <At x={25} y={894} w={447} h={218} className="overflow-hidden rounded-md border" style={{ borderColor: K.line }}>
          <div className="h-[75px] border-b px-3.5 pt-[13px]" style={{ background: K.soft, borderColor: K.line, color: K.muted }}>
            {TOOLS.map((row, r) => (
              <div key={r} className="mb-[14px] flex h-4 items-center gap-[14px]">
                {row.map((I, i) => (I ? <I key={i} size={16} strokeWidth={1.75} className="shrink-0" style={I === Sparkles ? { color: K.info } : undefined} /> : <span key={i} className="-mx-[2px] h-5 w-px shrink-0" style={{ background: K.line }} />))}
              </div>
            ))}
          </div>
          <div className="px-2.5 pt-2.5 text-[14px] leading-[22px]" style={{ color: K.muted }}>
            Enter description
          </div>
          <div className="absolute text-[10px] leading-[15px]" style={{ left: 12, bottom: 4, color: K.muted }}>
            Enter to send · Shift+Enter for new line
          </div>
        </At>
        <Lbl y={1134}>Visibility</Lbl>
        {radio(1162, false, 'Public', 'Everyone in your workspace can find and access this project. Visible to all users')}
        {radio(1232, true, 'Private', 'Only invited member can find and access this project.')}
        <At x={25} y={1288} w={44} h={24} className="rounded-full" style={{ background: P }}>
          <span className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full" style={{ background: K.bg }} />
        </At>
        <Lbl y={1292} x={77}>
          Notify client on project create
        </Lbl>
        <div className="absolute flex justify-end gap-4 text-[14px] font-medium" style={{ right: 27, top: 1336 }}>
          <span className="flex h-[42px] w-20 items-center justify-center rounded-lg border" style={{ borderColor: K.line }}>
            Cancel
          </span>
          <span data-t="submit" className="flex h-[42px] items-center justify-center rounded-lg px-4 whitespace-nowrap" style={{ minWidth: 130, background: P, color: K.onPri, opacity: f.busy ? 0.5 : 1 }}>
            {f.busy ? 'Creating Project...' : 'Create Project'}
          </span>
        </div>
        {f.pop === 'client' && (
          <At x={25} y={267} w={447} h={420} className="z-10 overflow-hidden rounded-md border" style={POP}>
            <div className="flex h-[49px] items-center gap-2 border-b px-6 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
              <Search size={16} strokeWidth={1.75} />
              Search clients...
            </div>
            <div className="px-3 pt-3 pb-1.5 text-[12px] leading-4 font-medium" style={{ color: K.muted }}>
              Recent
            </div>
            {CLIENTS.map((c, i) => (
              <div key={c} data-t={c === CLIENT ? 'pick' : undefined} className="mx-1 flex h-11 items-center gap-2 rounded pl-8 text-[14px] font-medium" style={{ background: i ? undefined : '#EEECE8' }}>
                <Avatar name={c} />
                {c}
              </div>
            ))}
          </At>
        )}
        {f.pop === 'prio' && (
          <At x={256} y={605} w={218} h={138} className="z-10 rounded-md border p-1" style={POP}>
            {(['Low', 'Medium', 'High', 'Urgent'] as const).map((l, i) => (
              <div key={l} data-t={`p-${l}`} className="flex h-8 items-center gap-2 rounded px-2 text-[14px]" style={{ background: i ? undefined : '#EEECE8' }}>
                <span className="w-4">{!i && <Check size={16} />}</span>
                {l}
              </div>
            ))}
          </At>
        )}
        {f.pop === 'date' && <Days />}
      </div>
    </div>
  );
}

/* ── The new project ── */

const TABS: [string, IconT][] = [
  ['Tasks', Columns3],
  ['Calendar', CalendarDays],
  ['Gantt', ListTodo],
  ['Backlog', Layers],
  ['Timesheet', Clock],
  ['Inbox', MessageSquareText],
  ['Feedback', Inbox],
  ['Milestones', FlagTab],
  ['Reports', TrendingUp],
  ['Finance', CircleDollarSign],
];

const MORE: [string, IconT][] = [
  ['Overview', ScanEye],
  ['Members', Users],
  ['Activity', Activity],
  ['Files', FileText],
  ['Settings', Settings],
];

export type Task = { id: string; t: string; col: number; date?: string; prio?: Prio; who?: string; status?: string };
const FIRST: Task = { id: 'OSL-1', t: 'Set up the payment gateway', col: 0 };
const SECOND: Task = { id: 'OSL-2', t: 'Design the product page', col: 0 };
export const PITCH = 322;
export type Stages = [name: string, boardDot: string, dot: string][];
export const STAGES: Stages = [
  ['Planned', 'rgba(112,107,102,.3)', P],
  ['To Do', 'rgba(112,107,102,.3)', '#3C83F6'],
  ['In Progress', 'rgba(60,131,246,.3)', '#F59F0A'],
  ['Completed', 'rgba(33,196,93,.3)', '#21C45D'],
];
const S_DOT: Record<string, string> = { 'To Do': K.muted, 'In Progress': '#3C83F6', Review: '#F59F0A', Done: '#21C45D' };
const state = (t: Task): [string, string] => {
  const l = t.status ?? (t.col === 2 ? 'In Progress' : 'To Do');
  return [l, S_DOT[l]];
};
export const TaskId = ({ children }: { children: ReactNode }) => (
  <span className="rounded px-1.5 font-mono text-[11px] leading-[19px]" style={{ background: 'rgba(242,241,237,.6)', color: K.muted }}>
    {children}
  </span>
);
export const chip = 'flex h-6 items-center gap-1.5 rounded-full border px-2 text-[12.5px] font-medium whitespace-nowrap';

export type Proj = { name: string; key: string; status: Status; prio: Prio; pct: number; dates: string; lead?: string; members: string[]; backlog?: number };
const NEW: Proj = { name: NAME, key: 'OSL', status: 'Draft', prio: 'High', pct: 0, dates: '23 Dec 2026 – 31 Dec 2026', members: ['Noah Kim'] };
const BADGE: Record<Status, [string, string]> = { Draft: [K.soft, K.muted], Working: ['rgba(60,131,246,.2)', K.info], Review: [K.warnBg, K.warn], Completed: [K.okBg, K.ok] };

/** Project title, tabs and task toolbar. `x` is where the page starts: 316, or 100 with the menu collapsed. */
export function Head({ view, p = NEW, tab = 'Tasks', more, x: X0 = 316, children }: { view?: 'Kanban' | 'List'; p?: Proj; tab?: string; more?: boolean; x?: number; children?: ReactNode }) {
  return (
    <>
      <At x={X0} y={89} className="flex items-center gap-2.5 text-[21px] leading-[25px] font-semibold whitespace-nowrap">
        {p.name}
        <span className="rounded px-[5px] font-mono text-[12px] leading-[22px] font-normal" style={{ background: 'rgba(242,241,237,.6)', color: K.muted }}>
          {p.key}
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: BADGE[p.status][0], color: BADGE[p.status][1] }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: DOT[p.status] }} />
          {p.status}
          <ChevronDown size={12} className="ml-0.5" />
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: '#21C45D' }}>
          On track <span>100</span>
        </span>
        <span className="flex h-6 items-center gap-1 rounded-full border px-2.5 text-[12px] font-medium" style={{ borderColor: K.line, color: K.muted }}>
          <PrioFlag p={p.prio} />
          {p.prio}
          <ChevronDown size={12} />
        </span>
      </At>
      <At x={X0} y={119} className="flex items-center gap-1.5 text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        <CalendarDays size={12} strokeWidth={1.75} />
        {p.dates}
      </At>
      <At x={1159} y={93} className={cap} style={{ color: K.muted }}>
        Progress
      </At>
      <At x={1159} y={120} w={104}>
        <Meter v={p.pct} h={5} />
      </At>
      <At x={1271} y={114} className="text-[12px] leading-[18px] font-medium">
        {p.pct}%
      </At>
      <At x={1318} y={94} w={1} h={34} style={{ background: K.line }} />
      <At x={1340} y={91} className={cap} style={{ color: K.muted }}>
        Project Lead
      </At>
      {p.lead ? (
        <At x={1340} y={112}>
          <Avatar name={p.lead} size={22} />
        </At>
      ) : (
        <At x={1340} y={112} w={22} h={22} className="flex items-center justify-center rounded-full border border-dashed" style={{ borderColor: K.line, color: K.muted }}>
          <Plus size={12} />
        </At>
      )}
      <At x={1442} y={94} w={1} h={34} style={{ background: K.line }} />
      <At x={1464} y={91} className={cap} style={{ color: K.muted }}>
        Members
      </At>
      <At x={1464} y={112}>
        <Faces who={p.members} size={22} />
      </At>
      <At x={1540} y={100} w={32} h={32} className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line }}>
        <Ellipsis size={13} />
      </At>
      <At x={X0} y={150} w={1572 - X0} h={37} className="overflow-hidden border-b text-[13px] whitespace-nowrap" style={{ borderColor: K.line }}>
        {/* With "See more" open the tabs are wider than the page, so the row is scrolled to its end. */}
        <div className={`flex${more && X0 > 200 ? ' absolute right-0' : ''}`}>
          {[...TABS, ...(more ? MORE : [])].map(([l, I]) => (
            <span key={l} data-t={`tab-${l}`} className="flex h-9 shrink-0 items-center gap-1.5 border-b-2 px-[11px]" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? P : K.muted, fontWeight: l === tab ? 500 : 400 }}>
              <I size={15} strokeWidth={1.75} />
              {l}
              {l === 'Backlog' && !!p.backlog && (
                <span className="rounded-full px-1.5 text-[11px] leading-[17px] font-semibold" style={{ background: P, color: K.onPri }}>
                  {p.backlog}
                </span>
              )}
            </span>
          ))}
          <span data-t="more" className="flex h-9 shrink-0 items-center gap-1.5 px-[11px]" style={{ color: K.muted }}>
            {more ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            {more ? 'See less' : 'See more'}
          </span>
        </div>
      </At>
      {!more && !['Finance', 'Timesheet', 'Backlog', 'Milestones'].includes(tab) && (
        <>
          <At x={1467} y={154} w={1} h={28} style={{ background: K.line }} />
          <At x={1480} y={154} w={91} h={28} className="flex items-center justify-between rounded-[7px] border px-2.5 text-[12.5px]" style={{ borderColor: K.line, color: K.muted }}>
            All tasks
            <ChevronDown size={14} />
          </At>
        </>
      )}
      {view && <TaskTools view={view} />}
      {children}
    </>
  );
}

function TaskTools({ view }: { view: 'Kanban' | 'List' }) {
  return (
    <>
      <At x={316} y={197} w={236} h={32} className="flex items-center rounded-[7px] border px-0.5 text-[13px]" style={{ background: 'rgba(242,241,237,.6)', borderColor: K.line }}>
        {(
          [
            ['Kanban', SquareKanban, 89],
            ['List', List, 65],
            ['Table', Table2, 76],
          ] as [string, IconT, number][]
        ).map(([l, I, w]) => {
          const on = l === view;
          return (
            <span key={l} data-t={`v-${l}`} className="flex h-7 items-center justify-center gap-1.5 rounded-[5px]" style={{ width: w, background: on ? K.bg : undefined, color: on ? K.fg : K.muted, fontWeight: on ? 500 : 400, boxShadow: on ? '0 1px 2px rgba(0,0,0,.06)' : undefined }}>
              <I size={15} strokeWidth={1.75} />
              {l}
            </span>
          );
        })}
      </At>
      <TaskFilters x={559} />
    </>
  );
}

/** Search, Filter, Group, Manage stages and Fields, the same on every task view. */
export function TaskFilters({ x }: { x: number }) {
  return (
    <>
      <Tool x={x} y={197} w={236} h={32}>
        <Search size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        <span className="pl-0.5" style={{ color: K.muted }}>
          Search tasks…
        </span>
      </Tool>
      <Tool x={x + 244} y={197} w={73} h={32}>
        <Filter size={14} strokeWidth={1.75} />
        <span className="font-medium">Filter</span>
      </Tool>
      <Tool x={x + 325} y={197} w={126} h={32}>
        <Rows3 size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        <span style={{ color: K.muted }}>Group:</span>
        <span className="font-medium">Stage</span>
      </Tool>
      <Tool x={x + 459} y={197} w={136} h={32}>
        <Columns3 size={14} strokeWidth={1.75} />
        Manage stages
      </Tool>
      <Tool x={x + 603} y={197} w={90} h={32}>
        <ListChecks size={14} strokeWidth={1.75} />
        Fields…
      </Tool>
    </>
  );
}

type Quick = { open: boolean; v: string; busy: boolean };
const SHUT: Quick = { open: false, v: '', busy: false };

/** A card being dragged: how many columns it moves, and whether it is on its way. */
export type Drag = { id: string; by: number; go: boolean };

function Card({ t, drag }: { t: Task; drag: Drag | null }) {
  const prio = t.prio ?? 'Low';
  const [st, dot] = state(t);
  return (
    <div
      data-t={t.id}
      className="relative mb-2 rounded-lg px-3 pt-[18px] pb-3"
      style={{
        background: K.bg,
        boxShadow: drag ? '0 12px 28px rgba(0,0,0,.16)' : '0 1px 2px rgba(0,0,0,.06)',
        transform: drag ? `translateX(${drag.go ? PITCH * drag.by : 0}px) rotate(1.5deg)` : undefined,
        transition: drag ? 'transform 750ms cubic-bezier(.45,.05,.25,1)' : undefined,
        animation: drag ? undefined : 'svc-fade .3s ease-out',
      }}
    >
      <div className="leading-[19px]">
        <TaskId>{t.id}</TaskId>
      </div>
      <div className="mt-[3px] flex gap-1.5 text-[15px] leading-[21px] font-medium">
        <SquareCheckBig size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: K.muted }} />
        <span style={{ width: 196, color: st === 'Done' ? K.muted : undefined }}>{t.t}</span>
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        <CalendarDays size={14} strokeWidth={1.75} />
        {t.date ?? '23 Dec → —'}
      </div>
      <div className="mt-2.5 flex items-center gap-2" style={{ color: K.muted }}>
        <span className={chip} style={{ borderColor: K.line }}>
          <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
          {st}
          <ChevronDown size={12} />
        </span>
        <span className={chip} style={{ borderColor: K.line }}>
          <PrioFlag p={prio} />
          {prio}
          <ChevronDown size={12} />
        </span>
        <span className="ml-auto">
          <Avatar name={t.who ?? 'Noah Kim'} />
        </span>
      </div>
    </div>
  );
}

function Count({ n }: { n: number }) {
  return (
    <>
      {n > 0 && (
        <At x={1458} y={203} className="text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
          Select all
        </At>
      )}
      <At x={1500} y={203} w={72} className="text-right text-[12.5px] leading-[19px] whitespace-nowrap" style={{ color: K.muted }}>
        {n} task{n === 1 ? '' : 's'}
      </At>
    </>
  );
}

export function Board({ tasks, quick = SHUT, drag = null, stages = STAGES }: { tasks: Task[]; quick?: Quick; drag?: Drag | null; stages?: Stages }) {
  const from = drag ? tasks.find((t) => t.id === drag.id)!.col : -1;
  return (
    <>
      <Count n={tasks.length} />
      {stages.map(([l, dot], c) => {
        const col = tasks.filter((t) => t.col === c);
        const form = !c && quick.open;
        return (
          <At key={l} x={316 + c * PITCH} y={239} w={308} h={693} className="rounded-[10px] px-2 pt-1" style={{ background: drag?.go && c === from + drag.by ? '#EEECE8' : K.soft, zIndex: c === from ? 5 : undefined, transition: 'background .2s' }}>
            <div className="flex h-[34px] items-center gap-2 px-0.5 text-[13.5px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />
              {l}
              <span className="flex-1 text-[12px] font-normal" style={{ color: K.muted }}>
                {col.length}
              </span>
              <Ellipsis size={14} strokeWidth={1.75} style={{ color: K.muted }} />
            </div>
            <div className="mb-2 h-px" style={{ background: K.line }} />
            {col.map((t) => (
              <Card key={t.id} t={t} drag={drag?.id === t.id ? drag : null} />
            ))}
            {form && (
              <div className="rounded-lg border px-2.5 py-[9px]" style={{ borderColor: pa(50), background: K.bg, boxShadow: INPUT_SHADOW, animation: 'svc-fade .2s ease-out' }}>
                <div className="h-5 text-[13.5px] leading-5 font-medium">
                  {quick.v ? quick.v : <span style={{ color: K.muted }}>Task title, then Enter</span>}
                  <Caret on={!!quick.v && !quick.busy} />
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[12.5px]">
                  <span data-t="add" className="flex h-[26px] items-center rounded-md px-[11px] font-medium" style={{ background: P, color: K.onPri, opacity: quick.v && !quick.busy ? 1 : 0.5 }}>
                    {quick.busy ? 'Adding...' : 'Add task'}
                  </span>
                  <span data-t="cancel" className="flex h-[26px] items-center px-[9px]" style={{ color: K.muted }}>
                    Cancel
                  </span>
                </div>
              </div>
            )}
            {!col.length && !form && (
              <div className="flex h-[53px] items-center justify-center rounded-lg border border-dashed text-[12.5px]" style={{ borderColor: K.line, color: K.muted }}>
                No tasks yet
              </div>
            )}
            <div data-t={c ? undefined : 'quick'} className="absolute flex h-8 items-center gap-1.5 text-[12.5px]" style={{ left: 16, bottom: 8, color: K.muted }}>
              <Plus size={14} strokeWidth={1.75} />
              Add task
            </div>
          </At>
        );
      })}
    </>
  );
}

const COLS: [string, number][] = [
  ['Task', 356],
  ['Priority', 670],
  ['Labels', 808],
  ['Status', 958],
  ['Dates', 1100],
  ['Milestone', 1286],
  ['Assignee', 1436],
];

export function ListView({ tasks, stages = STAGES }: { tasks: Task[]; stages?: Stages }) {
  let y = 283;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .25s ease-out' }}>
      <Count n={tasks.length} />
      {COLS.map(([l, x]) => (
        <At key={l} x={x} y={245} className={cap} style={{ color: K.muted }}>
          {l}
        </At>
      ))}
      <At x={288} y={269} w={1312} h={1} style={{ background: K.line }} />
      {stages.map(([l, , dot], c) => {
        const col = tasks.filter((t) => t.col === c);
        const top = y;
        y += 36 + Math.max(1, col.length) * 44 + 14;
        return (
          <div key={l} className="text-[12.5px]" style={{ color: K.muted }}>
            <At x={316} y={top} w={1256} h={36} className="flex items-center border-b pl-[3px]" style={{ borderColor: K.line }}>
              <ChevronDown size={14} />
              <span className="mr-2 ml-2 h-[7px] w-[7px] rounded-full" style={{ background: dot }} />
              <span className="text-[13.5px] font-semibold" style={{ color: K.fg }}>
                {l}
              </span>
              <span className="ml-2 flex-1 text-[12px]">{col.length}</span>
              {col.length > 0 && <span className="mr-[17px] text-[12px]">Select all</span>}
              <span className="mr-5 flex items-center gap-1.5 text-[12px]">
                <Plus size={14} strokeWidth={1.75} />
                Add task
              </span>
              <Ellipsis size={15} strokeWidth={1.75} className="mr-[5px]" />
            </At>
            {!col.length && (
              <At x={316} y={top + 36} w={1256} h={44} className="flex items-center border-b pl-[30px]" style={{ borderColor: K.line }}>
                No tasks in this group
              </At>
            )}
            {col.map((t, i) => {
              const [st, sd] = state(t);
              const cell = (x: number, node: ReactNode) => (
                <At x={x} y={0} h={44} className="flex items-center gap-1.5 whitespace-nowrap">
                  {node}
                </At>
              );
              return (
                <At key={t.id} x={0} y={top + 36 + i * 44} w={1600} h={44}>
                  <At x={316} y={43} w={1256} h={1} style={{ background: K.line }} />
                  {cell(
                    356,
                    <>
                      <SquareCheckBig size={14} strokeWidth={1.75} />
                      <TaskId>{t.id}</TaskId>
                      <span className="text-[15px] font-medium" style={{ color: st === 'Done' ? K.muted : K.fg }}>
                        {t.t}
                      </span>
                    </>,
                  )}
                  {cell(
                    670,
                    <span className={chip} style={{ borderColor: K.line }}>
                      <PrioFlag p={t.prio ?? 'Low'} />
                      {t.prio ?? 'Low'}
                      <ChevronDown size={12} />
                    </span>,
                  )}
                  {cell(
                    958,
                    <span className={chip} style={{ borderColor: K.line }}>
                      <span className="h-2 w-2 rounded-full" style={{ background: sd }} />
                      {st}
                    </span>,
                  )}
                  {cell(
                    1100,
                    <>
                      <CalendarDays size={14} strokeWidth={1.75} />
                      {t.date ?? '23 Dec → —'}
                    </>,
                  )}
                  {cell(1286, <span className="text-[11.5px]" style={{ color: K.fg }}>N/A</span>)}
                  {cell(1436, <Avatar name={t.who ?? 'Noah Kim'} />)}
                  {cell(1552, <Ellipsis size={16} strokeWidth={1.75} />)}
                </At>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

/* ── The film ── */

type St = { page: 'list' | 'Kanban' | 'List'; menu: boolean; working: boolean; step: 'choose' | 'form' | null; f: Draft; made: boolean; tasks: Task[]; quick: Quick; drag: number; toast: string | null };
const START: St = { page: 'list', menu: false, working: false, step: null, f: BLANK, made: false, tasks: [], quick: SHUT, drag: 0, toast: null };
const END: St = { ...START, working: true, made: true };

export function ProjectHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<St>(END);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<St>) => setS((o) => ({ ...o, ...p }));
  const form = (p: Partial<Draft>) => setS((o) => ({ ...o, f: { ...o.f, ...p } }));
  const quick = (p: Partial<Quick>) => setS((o) => ({ ...o, quick: { ...o.quick, ...p } }));

  useScript(
    ref,
    async (k) => {
      const click = (id: string, o?: Parameters<typeof clickOn>[4]) => clickOn(k, ref.current, setCur, id, o);
      // A project's status, changed right from the list.
      await k.wait(900);
      await click('status');
      set({ menu: true });
      await k.wait(700);
      await click('st-Working', { travel: 450, dx: -30 });
      set({ menu: false, working: true, toast: 'Project Status Updated' });
      await k.wait(1500);
      // Create Project.
      set({ toast: null });
      await click('create');
      set({ step: 'choose' });
      await k.wait(900);
      await click('scratch');
      set({ step: 'form' });
      await k.wait(700);
      await click('name', { dx: -120 });
      form({ focus: true });
      await k.type((v) => form({ name: v }), NAME, 45);
      await k.wait(250);
      form({ focus: false });
      await click('client', { dx: -80, travel: 450 });
      form({ pop: 'client' });
      await k.wait(600);
      await click('pick', { dx: -100, travel: 500 });
      form({ client: true });
      await k.wait(300);
      form({ pop: null });
      await k.wait(300);
      await click('prio');
      form({ pop: 'prio' });
      await k.wait(500);
      await click('p-High', { dx: -50, travel: 400 });
      form({ pop: null, prio: 'High' });
      await k.wait(300);
      await click('end', { travel: 450 });
      form({ pop: 'date' });
      await k.wait(600);
      await click('day', { travel: 500 });
      form({ pop: null, end: true });
      await k.wait(500);
      form({ y: 462 });
      await k.wait(1100);
      await click('submit');
      form({ busy: true });
      await k.wait(1000);
      set({ step: null, f: BLANK, made: true, page: 'Kanban', toast: 'Project created successfully' });
      await k.wait(1700);
      // First tasks.
      await click('quick');
      set({ quick: { open: true, v: '', busy: false }, toast: null });
      for (const t of [FIRST, SECOND]) {
        await k.wait(400);
        await k.type((v) => quick({ v }), t.t, 38);
        await k.wait(150);
        await click('add', { travel: 500 });
        setS((o) => ({ ...o, quick: { ...o.quick, busy: true }, toast: null }));
        await k.wait(450);
        setS((o) => ({ ...o, tasks: [t, ...o.tasks], quick: { ...SHUT, open: true }, toast: 'Task created successfully' }));
      }
      await k.wait(900);
      await click('cancel', { travel: 450 });
      set({ quick: SHUT, toast: null });
      await k.wait(400);
      // Drag one to In Progress.
      const a = at(ref.current, SECOND.id, -40, -30);
      setCur({ ...a, down: false, shown: true });
      await k.wait(700);
      setCur({ ...a, down: true, shown: true });
      set({ drag: 1 });
      await k.wait(250);
      setCur({ x: a.x + PITCH * 2, y: a.y, down: true, shown: true });
      set({ drag: 2 });
      await k.wait(820);
      setCur({ x: a.x + PITCH * 2, y: a.y, down: false, shown: true });
      setS((o) => ({ ...o, drag: 0, tasks: o.tasks.map((t) => (t.id === SECOND.id ? { ...t, col: 2 } : t)) }));
      await k.wait(1200);
      // The same tasks as a list, then back to all projects.
      await click('v-List');
      set({ page: 'List' });
      await k.wait(2200);
      await clickAt(k, setCur, 376, 40);
      set({ page: 'list' });
      await k.wait(1800);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(END),
      loopDelay: 800,
    },
  );

  const rows = ROWS.map((r) => (r.name === 'SEO Audit' && s.working ? { ...r, status: 'Working' as Status } : r));
  const list = s.page === 'list';
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={list ? ['Projects'] : ['Projects', NAME]} toast={s.toast} cur={cur}>
        <style>{'@keyframes pm-slide{from{transform:translateX(100%)}to{transform:none}}'}</style>
        {s.page === 'list' ? (
          <Projects rows={s.made ? [ADDED, ...rows] : rows} menu={s.menu} />
        ) : (
          <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
            <Head view={s.page} />
            {s.page === 'Kanban' ? <Board tasks={s.tasks} quick={s.quick} drag={s.drag ? { id: SECOND.id, by: 2, go: s.drag > 1 } : null} /> : <ListView tasks={s.tasks} />}
          </div>
        )}
        {s.step && <Overlay />}
        {s.step === 'choose' && <Chooser />}
        {s.step === 'form' && <CreateForm f={s.f} />}
      </Stage>
    </div>
  );
}
