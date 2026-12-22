'use client';

import { useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import {
  Bell,
  Brain,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronsUpDown,
  CircleQuestionMark,
  Copy,
  DollarSign,
  Download,
  FileText,
  Filter,
  Inbox,
  KeyRound,
  Languages,
  Layers,
  LayoutGrid,
  ListChecks,
  Mail,
  MessageCircle,
  Pause,
  PenLine,
  Play,
  Plus,
  Search,
  Settings,
  Square,
  SquareArrowOutUpRight,
  UsersRound,
  X,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { WorkspaceMark } from '../../(homepage)/_mockups/app/ui';

/*
 * The Time Tracking page, drawn from the live Taskip app (app.taskip.net, Time Tracking):
 * the sidebar and top bar, the "Set up billing" banner, the Team Timesheet tab and the
 * top bar's Track time popover (Project and CRM tabs, the project and task pickers, the
 * running timer card). Colours are the app's CSS variables; sizes were measured on the live
 * page and laid out at a 1600px wide viewport. Names and numbers are made up.
 *
 * Hero: Track time → look at CRM tasks → pick a project and a task → Start → the timer runs
 * → Stop and save → the entry lands in the Team Timesheet.
 */

const W = 1600;
const H = 956;
const SIDE = 288;
const TOP = 72;

const K = {
  bg: '#F9F8F6',
  white: '#FFFFFF',
  fg: '#312E2B',
  muted: '#706B66',
  soft: '#F2F1ED',
  line: '#E4E2DD',
  side: '#EAE8E1',
  sideText: '#44403C',
  pri: '#00B389',
  priInk: '#006B52',
  pri10: 'rgba(0,179,137,.1)',
  pri30: 'rgba(0,179,137,.3)',
  okBg: 'rgba(34,197,94,.12)',
  okEm: '#15803D',
  info: '#175DCF',
  infoBg: 'rgba(59,130,246,.12)',
};
const FONT = "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

type IconT = ComponentType<{ size?: number; strokeWidth?: number; className?: string; style?: CSSProperties }>;

function Wa({ size = 16, strokeWidth = 1.75, style }: { size?: number; strokeWidth?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 3 6.4 6.3 6.4l1-1.5-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />
    </svg>
  );
}

function Collapse({ on, children, ms = 400 }: { on: boolean; children: ReactNode; ms?: number }) {
  return (
    <div className="grid" style={{ gridTemplateRows: on ? '1fr' : '0fr', opacity: on ? 1 : 0, transition: `grid-template-rows ${ms}ms ease, opacity ${ms}ms ease` }}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

/* ── Sidebar ── */

const QUICK: { I: IconT; l: string }[] = [
  { I: LayoutGrid, l: 'Dashboard' },
  { I: ListChecks, l: 'Tasks' },
  { I: Mail, l: 'Emails' },
  { I: Wa, l: 'WhatsApp' },
];
const SECTIONS: { I: IconT; l: string }[] = [
  { I: Copy, l: 'Main menu' },
  { I: KeyRound, l: 'Client portal' },
  { I: UsersRound, l: 'CRM' },
  { I: FileText, l: 'Docs & finance' },
  { I: Settings, l: 'Administrative' },
];

function Sidebar() {
  return (
    <div className="absolute top-0 bottom-0 left-0" style={{ width: SIDE, background: K.side }}>
      <div className="absolute flex items-center gap-2 rounded-lg bg-white px-2.5" style={{ left: 28, top: 14, width: 220, height: 44, boxShadow: '0 1px 2px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04)' }}>
        <WorkspaceMark size={28} />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">Brightline Studio</span>
        <ChevronsUpDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
      </div>
      <div className="absolute flex items-center gap-2 rounded-md border bg-white px-3" style={{ left: 8, top: 86, width: 272, height: 36, borderColor: 'rgba(0,0,0,.06)' }}>
        <Search size={16} strokeWidth={1.75} style={{ color: 'rgba(68,64,60,.6)' }} />
        <span className="flex-1 text-[14px]" style={{ color: 'rgba(68,64,60,.6)' }}>
          Search
        </span>
        <span className="flex h-[22px] items-center rounded border px-1.5 text-[10px]" style={{ color: 'rgba(68,64,60,.5)', background: 'rgba(0,0,0,.04)', borderColor: 'rgba(0,0,0,.06)' }}>
          Ctrl K
        </span>
      </div>
      <div className="absolute text-[10.5px] font-semibold tracking-[.06em] uppercase" style={{ left: 16, top: 138, color: 'rgba(68,64,60,.55)' }}>
        Quick access
      </div>
      {QUICK.map(({ I, l }, i) => (
        <div key={l} className="absolute flex items-center gap-[10px] rounded-md px-4 text-[14px]" style={{ left: 8, top: 161 + i * 36, width: 272, height: 36, color: K.sideText }}>
          <I size={16} strokeWidth={1.75} />
          {l}
        </div>
      ))}
      <div className="absolute flex items-center gap-1.5 text-[11px]" style={{ left: 24, top: 313, height: 29, color: 'rgba(68,64,60,.5)' }}>
        <Plus size={11} strokeWidth={2} />
        Pin a page
      </div>
      <div className="absolute h-px" style={{ left: 12, right: 12, top: 349, background: 'rgba(0,0,0,.07)' }} />
      {SECTIONS.map(({ I, l }, i) => (
        <div key={l} className="absolute flex items-center gap-2 text-[12px] font-semibold tracking-[.02em] uppercase" style={{ left: 0, top: 363 + i * 34, width: SIDE, height: 34, paddingLeft: 16, paddingRight: 16, color: K.sideText }}>
          <I size={14} strokeWidth={1.9} />
          <span className="flex-1">{l}</span>
          <ChevronDown size={14} strokeWidth={1.75} style={{ color: 'rgba(68,64,60,.6)' }} />
        </div>
      ))}
      <div className="absolute h-px" style={{ left: 0, right: 0, bottom: 79, background: 'rgba(0,0,0,.07)' }} />
      <div className="absolute flex items-center" style={{ left: 8, right: 8, bottom: 8, height: 63 }}>
        <CircleQuestionMark size={22} strokeWidth={1.75} style={{ color: K.pri, marginLeft: 14 }} />
        <div className="ml-3 min-w-0 flex-1">
          <div className="text-[14px] font-medium" style={{ color: K.sideText }}>
            Need Help?
          </div>
          <div className="truncate text-[12px]" style={{ color: 'rgba(68,64,60,.6)' }}>
            Chat with our support assistant
          </div>
        </div>
        <MessageCircle size={20} strokeWidth={2} style={{ color: '#5865F2', marginRight: 10 }} />
      </div>
    </div>
  );
}

/* ── Top bar with the Track time button / running pill ── */

const clock = (sec: number) => [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map((n) => String(n).padStart(2, '0')).join(':');

function Topbar({ running, sec, project }: { running: boolean; sec: number; project: string }) {
  const circle = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.fg) => (
    <span className="absolute flex items-center justify-center rounded-full" style={{ right, top: 20, width: 32, height: 32, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left: SIDE, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      <span
        className="absolute flex items-center justify-center rounded-full text-white transition-[right] duration-300"
        style={{ right: running ? 466 : 368, top: 18, width: 36, height: 36, background: K.pri }}
      >
        <Plus size={18} strokeWidth={2} />
      </span>
      {running ? (
        <span data-t="pill" className="absolute flex items-center gap-2 rounded-full pr-1 pl-3 whitespace-nowrap" style={{ right: 245, top: 18, width: 211, height: 36, background: K.pri10, color: K.pri }}>
          <span className="h-2 w-2 rounded-full" style={{ background: K.pri }} />
          <span className="text-[14px] font-semibold tabular-nums">{clock(sec)}</span>
          <span className="min-w-0 flex-1 truncate text-[12px]">{project}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: K.pri }}>
            <Square size={10} strokeWidth={0} fill="#fff" />
          </span>
        </span>
      ) : (
        <span data-t="track" className="absolute flex items-center gap-2 rounded-full px-4 text-[13px] font-medium whitespace-nowrap" style={{ right: 245, top: 18, width: 113, height: 36, background: K.soft }}>
          <Play size={14} strokeWidth={2} style={{ color: K.pri }} />
          Track time
        </span>
      )}
      {circle(204, <Brain size={16} strokeWidth={1.75} />, K.infoBg, K.info)}
      {circle(
        159,
        <>
          <Bell size={15} strokeWidth={1.75} />
          <span className="absolute h-2 w-2 rounded-full ring-2 ring-white" style={{ right: 6, top: 6, background: K.pri }} />
        </>,
      )}
      {circle(118, <Inbox size={15} strokeWidth={1.75} />)}
      {circle(76, <Languages size={15} strokeWidth={1.75} />)}
      <span className="absolute w-px" style={{ right: 63, top: 26, height: 20, background: K.line }} />
      {circle(23, <span className="text-[14px] font-medium">E</span>, '#EDE9FE', '#374151')}
    </div>
  );
}

/* ── Team Timesheet ── */

type Entry = { id: string; work: string; from: string; to: string; dur: number; who: string; bill: boolean; st: 'Approved' | 'Draft'; note: string; amt?: [string, string] };
type Group = { name: string; dot: string; entries: Entry[] };

const GROUPS: Group[] = [
  {
    name: 'Website redesign',
    dot: K.pri,
    entries: [
      { id: 'e1', work: 'Homepage wireframes', from: '09:10', to: '11:25', dur: 135, who: 'Emma Davis', bill: true, st: 'Approved', note: 'Not invoiced yet', amt: ['USD 180.00', '80/hr'] },
      { id: 'e2', work: 'Client feedback round', from: '13:00', to: '13:40', dur: 40, who: 'Noah Kim', bill: true, st: 'Draft', note: 'Billed after approval' },
    ],
  },
  {
    name: 'CRM',
    dot: '#3B82F6',
    entries: [{ id: 'e3', work: 'Discovery call with Lumen Studio', from: '15:05', to: '15:35', dur: 30, who: 'Emma Davis', bill: false, st: 'Approved', note: '' }],
  },
  {
    name: 'Brand refresh',
    dot: '#F59E0B',
    entries: [{ id: 'e4', work: 'Logo concepts', from: '10:00', to: '11:20', dur: 80, who: 'Olivia Chen', bill: true, st: 'Approved', note: 'Not invoiced yet', amt: ['USD 96.00', '72/hr'] }],
  },
];
const NEW_ENTRY: Entry = { id: 'new', work: 'Build pricing section', from: '16:10', to: '16:55', dur: 45, who: 'Emma Davis', bill: true, st: 'Draft', note: 'Billed after approval' };

const dur = (m: number) => (m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}`);

const AVA: Record<string, [string, string]> = { E: ['#DCFCE7', '#15803D'], N: ['#EDE9FE', '#6D28D9'], O: ['#FEF3C7', '#92400E'] };

const COL = { work: 54, time: 640, dur: 760, who: 846, bill: 924, st: 1018, amt: 1130 };

function EntryRow({ e, fresh }: { e: Entry; fresh?: boolean }) {
  const [bg, fg] = AVA[e.who[0]] ?? AVA.E;
  return (
    <div className="relative border-t transition-colors duration-1000" style={{ height: 42, borderColor: K.line, background: fresh ? K.pri10 : 'transparent' }}>
      <span className="absolute top-1/2 -translate-y-1/2 truncate text-[14px] font-medium" style={{ left: COL.work, width: 560 }}>
        {e.work}
      </span>
      <span className="absolute top-[5px] leading-tight" style={{ left: COL.time }}>
        <span className="block text-[12.5px] tabular-nums">
          {e.from} – {e.to}
        </span>
        <span className="block text-[10.5px]" style={{ color: K.muted }}>
          Timer
        </span>
      </span>
      <span className="absolute top-1/2 -translate-y-1/2 text-[13px] font-semibold" style={{ left: COL.dur }}>
        {e.dur < 1 ? '<1m' : dur(e.dur)}
      </span>
      <span className="absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-semibold" style={{ left: COL.who, background: bg, color: fg }}>
        {e.who[0]}
      </span>
      <span className="absolute top-1/2 -translate-y-1/2 text-[12.5px] font-medium" style={{ left: COL.bill, color: e.bill ? K.okEm : K.muted, fontWeight: e.bill ? 500 : 400 }}>
        {e.bill ? 'Billable' : 'Non-billable'}
      </span>
      <span className="absolute leading-tight" style={{ left: COL.st, top: e.note ? 4 : 10 }}>
        <span
          className="inline-flex h-[20px] w-[88px] items-center gap-1.5 rounded-full px-2 text-[11.5px] font-medium"
          style={{ background: e.st === 'Approved' ? K.okBg : K.soft, color: e.st === 'Approved' ? K.okEm : K.muted }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {e.st}
        </span>
        {e.note && (
          <span className="block text-[10.5px]" style={{ color: e.note === 'Needs a rate' ? '#B45309' : K.muted }}>
            {e.note}
          </span>
        )}
      </span>
      <span className="absolute leading-tight" style={{ left: COL.amt, top: e.amt ? 5 : 11 }}>
        <span className="block text-[12.5px] font-medium">{e.amt ? e.amt[0] : '—'}</span>
        {e.amt && (
          <span className="block text-[10.5px]" style={{ color: K.muted }}>
            {e.amt[1]}
          </span>
        )}
      </span>
    </div>
  );
}

function Timesheet({ added }: { added: boolean }) {
  const groups = GROUPS.map((g, i) => (i === 0 && added ? { ...g, entries: [NEW_ENTRY, ...g.entries] } : g));
  const all = groups.flatMap((g) => g.entries);
  const tracked = all.reduce((a, e) => a + e.dur, 0);
  const billable = all.filter((e) => e.bill).reduce((a, e) => a + e.dur, 0);
  const stat = (label: string, value: ReactNode, w: number, color: string = K.fg) => (
    <div className="flex flex-col justify-center border-r px-5" style={{ width: w, borderColor: K.line }}>
      <span className="text-[10px] font-medium tracking-[.05em] uppercase" style={{ color: K.muted }}>
        {label}
      </span>
      <span className="text-[17px] font-semibold tabular-nums transition-all duration-500" style={{ color }}>
        {value}
      </span>
    </div>
  );
  return (
    <div className="absolute overflow-hidden rounded-lg border" style={{ left: 24, right: 24, top: 336, bottom: 0, borderColor: K.line, background: K.bg, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
      {/* Summary */}
      <div className="relative flex border-b" style={{ height: 62, borderColor: K.line }}>
        {stat('Tracked', dur(tracked), 160)}
        {stat(
          'Billable',
          <>
            {dur(billable)}{' '}
            <span className="text-[11px] font-normal" style={{ color: K.muted }}>
              {Math.round((billable / tracked) * 100)}%
            </span>
          </>,
          170,
          K.okEm,
        )}
        {stat('Non-billable', dur(tracked - billable), 160, K.muted)}
        <div className="flex flex-col justify-center px-5">
          <span className="text-[10px] font-medium tracking-[.05em] uppercase" style={{ color: K.muted }}>
            Amount
          </span>
          <span className="text-[17px] font-semibold">USD 276.00</span>
        </div>
        <span className="absolute top-1/2 right-5 flex h-8 -translate-y-1/2 items-center gap-1.5 rounded-md border bg-white px-3 text-[12.5px] font-medium" style={{ borderColor: K.line }}>
          <Download size={13} strokeWidth={1.9} />
          Export
        </span>
      </div>
      {/* Toolbar */}
      <div className="relative flex items-center gap-2 px-5" style={{ height: 50 }}>
        <span className="flex h-8 items-center gap-2 rounded-md border bg-white px-2.5 text-[12.5px]" style={{ width: 186, borderColor: K.line, color: '#A8A29E' }}>
          <Search size={13} strokeWidth={1.9} />
          Search time entries...
        </span>
        <span className="flex h-8 items-center gap-1.5 rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line }}>
          <Filter size={13} strokeWidth={1.9} />
          Filter
        </span>
        <span className="flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px]" style={{ borderColor: K.line, background: K.bg }}>
          <Layers size={13} strokeWidth={1.9} style={{ color: K.muted }} />
          <span style={{ color: K.muted }}>Group:</span> Project
        </span>
        <span className="ml-auto text-[12px]" style={{ color: K.muted }}>
          {all.length} entries
        </span>
      </div>
      {/* Header */}
      <div className="relative text-[10px] font-medium tracking-[.05em] uppercase" style={{ height: 30, color: K.muted }}>
        {(
          [
            ['Work', COL.work],
            ['Time', COL.time],
            ['Duration', COL.dur],
            ['Member', COL.who],
            ['Billable', COL.bill],
            ['Status', COL.st],
            ['Amount', COL.amt],
          ] as const
        ).map(([l, x]) => (
          <span key={l} className="absolute top-[8px]" style={{ left: x }}>
            {l}
          </span>
        ))}
      </div>
      {groups.map((g) => {
        const t = g.entries.reduce((a, e) => a + e.dur, 0);
        const b = g.entries.filter((e) => e.bill).reduce((a, e) => a + e.dur, 0);
        return (
          <div key={g.name}>
            <div className="relative flex items-center gap-2 border-t px-4" style={{ height: 42, borderColor: K.line }}>
              <ChevronDown size={14} strokeWidth={1.9} style={{ color: K.muted }} />
              <span className="h-2 w-2 rounded-full" style={{ background: g.dot }} />
              <span className="text-[13.5px] font-semibold">{g.name}</span>
              <span className="text-[12px]" style={{ color: K.muted }}>
                {g.entries.length}
              </span>
              <span className="ml-auto text-[11.5px]" style={{ color: K.muted }}>
                {b === t ? 'all billable' : b ? `${dur(b)} billable` : 'non-billable'}
              </span>
              <span className="w-[58px] text-right text-[13px] font-semibold tabular-nums">{dur(t)}</span>
            </div>
            {g.entries.map((e) => (
              <EntryRow key={e.id} e={e} fresh={e.id === 'new'} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function TimePage({ added, tab }: { added: boolean; tab: string }) {
  return (
    <div className="absolute inset-0" style={{ background: K.soft }}>
      <div className="absolute" style={{ left: 24, top: 22 }}>
        <div className="text-[20px] font-semibold">Project Time Tracking and Billings</div>
        <div className="mt-0.5 text-[13.5px]" style={{ color: K.muted }}>
          Track hours, review and approve submitted time, and manage the billable ledger across every project.
        </div>
      </div>
      {/* Billing setup banner */}
      <div className="absolute rounded-lg border bg-white" style={{ left: 24, right: 24, top: 88, height: 172, borderColor: K.pri30 }}>
        <div className="absolute flex items-center gap-2 text-[14px] font-semibold" style={{ left: 16, top: 16 }}>
          <Settings size={14} strokeWidth={1.9} />
          Set up billing for time tracking
        </div>
        <X size={15} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16, color: K.muted }} />
        <div className="absolute text-[12px] leading-[1.45]" style={{ left: 16, top: 42, width: 640, color: K.muted }}>
          Set a default hourly rate so tracked time is priced automatically, and choose whose time needs approval. You can change both later in Settings &gt; Time Tracking.
        </div>
        <div className="absolute flex items-end gap-3" style={{ left: 16, top: 92 }}>
          <div>
            <div className="mb-1 text-[11.5px] font-medium">Default hourly rate (USD)</div>
            <div className="flex h-9 w-[160px] items-center rounded-md border px-3 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
              80.00
            </div>
          </div>
          <div>
            <div className="mb-1 text-[11.5px] font-medium">Time approval</div>
            <div className="flex h-9 w-[240px] items-center justify-between rounded-md border px-3 text-[13px]" style={{ borderColor: K.line }}>
              Everyone
              <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted }} />
            </div>
          </div>
          <span className="flex h-9 items-center rounded-md px-4 text-[13px] font-medium text-white" style={{ background: K.pri, opacity: 0.5 }}>
            Save
          </span>
          <span className="flex h-9 items-center text-[13px] font-medium" style={{ color: K.pri }}>
            All settings
          </span>
        </div>
      </div>
      {/* Tabs */}
      <div className="absolute flex border-b" style={{ left: 24, right: 24, top: 276, height: 40, borderColor: K.line }}>
        {['My Time', 'Team Timesheet', 'Approvals', 'Billable Ledger', 'Workload'].map((l) => (
          <span key={l} className="relative flex items-center px-3 text-[13.5px] font-medium" style={{ color: l === tab ? K.pri : K.fg }}>
            {l}
            {l === tab && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
          </span>
        ))}
      </div>
      <Timesheet added={added} />
    </div>
  );
}

/* ── Track time popover ── */

type Mode = 'Project' | 'CRM';
type Pop = {
  open: boolean;
  mode: Mode;
  hotMode: Mode | null;
  pick: boolean; // project list open
  query: string;
  project: string | null;
  hotProject: string | null;
  taskOpen: boolean;
  task: string | null;
  hotTask: string | null;
  hotCrm: string | null;
  running: boolean;
  note: string;
  noteFocus: boolean;
  saving: boolean;
};

const PROJECTS: [string, string][] = [
  ['Website redesign', 'Noah Müller, Fabrikam GmbH'],
  ['Brand refresh', 'Olivia Chen, Northwind Co.'],
  ['Mobile app MVP', 'Liam Garcia'],
  ['Social media kit', ''],
];
const TASKS = ['Build pricing section', 'Homepage wireframes', 'Client feedback round'];
const CRM_TASKS: [string, string][] = [
  ['Discovery call with Lumen Studio', 'Sofia Bennett · Lead'],
  ['Send proposal follow-up', 'Fabrikam GmbH · Company'],
  ['Prepare Q1 campaign deck', 'Northwind Co. · Deal'],
];

function Field({ t, value, ph, open, filled }: { t: string; value: string | null; ph: string; open?: boolean; filled?: boolean }) {
  return (
    <div
      data-t={t}
      className="flex h-[38px] items-center justify-between rounded-md border px-3 text-[13.5px] transition-colors"
      style={{ borderColor: open ? K.pri : K.line, background: value || filled ? K.white : K.soft, color: value ? K.fg : K.muted, boxShadow: open ? `0 0 0 3px ${K.pri10}` : undefined }}
    >
      <span className="truncate">{value ?? ph}</span>
      <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
    </div>
  );
}

function ListCard({ search, query, focus, children }: { search: string; query?: string; focus?: boolean; children: ReactNode }) {
  return (
    <div className="mt-1.5 overflow-hidden rounded-md border bg-white" style={{ borderColor: K.line, boxShadow: '0 8px 20px rgba(0,0,0,.08)' }}>
      <div className="flex h-[40px] items-center gap-2 border-b px-3 text-[13.5px]" style={{ borderColor: K.line }}>
        <Search size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        {query ? <span>{query}</span> : <span style={{ color: '#A8A29E' }}>{!focus && search}</span>}
        {focus && <Caret />}
        {focus && !query && <span style={{ color: '#A8A29E' }}>{search}</span>}
      </div>
      <div className="p-1">{children}</div>
    </div>
  );
}

function Item({ t, title, sub, hot, checked }: { t: string; title: string; sub?: string; hot?: boolean; checked?: boolean }) {
  return (
    <div data-t={t} className="flex items-center rounded-[5px] px-2 py-[5px] transition-colors duration-150" style={{ background: hot ? K.soft : 'transparent', minHeight: 30 }}>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px]">{title}</div>
        {sub && (
          <div className="truncate text-[11px]" style={{ color: K.muted }}>
            {sub}
          </div>
        )}
      </div>
      {checked && <Check size={14} strokeWidth={2} />}
    </div>
  );
}

function TrackPopover({ p, sec, today }: { p: Pop; sec: number; today: number }) {
  const shown = p.open;
  const projects = PROJECTS.filter(([n]) => n.toLowerCase().includes(p.query.toLowerCase()));
  const ready = !!p.project;
  return (
    <div
      className="absolute z-20 rounded-md border bg-white"
      style={{
        right: 245,
        top: 58,
        width: 330,
        padding: 15,
        borderColor: K.line,
        boxShadow: '0 12px 32px rgba(0,0,0,.12), 0 2px 6px rgba(0,0,0,.05)',
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(-6px)',
        transition: 'opacity 180ms ease, transform 180ms ease',
        pointerEvents: 'none',
      }}
    >
      {p.running ? (
        <>
          <div className="rounded-lg p-3.5" style={{ background: K.pri10 }}>
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: K.pri }}>
              <span className="h-[7px] w-[7px] rounded-full" style={{ background: K.pri }} />
              Running · started 16:10
            </div>
            <div className="mt-1 text-[31px] leading-[1.15] font-bold tabular-nums">{clock(sec)}</div>
            <div className="mt-1.5 text-[14px] font-semibold">{p.project}</div>
            <div className="text-[12.5px]" style={{ color: K.fg }}>
              {p.task}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11.5px] font-medium" style={{ color: K.pri }}>
              Open project <SquareArrowOutUpRight size={10} strokeWidth={2} />
            </div>
            <span className="mt-2 inline-flex h-[20px] items-center rounded px-1.5 text-[10.5px] font-medium" style={{ background: 'rgba(255,255,255,.7)', color: K.fg }}>
              Billable
            </span>
          </div>
          <div
            data-t="note"
            className="mt-2.5 flex h-[34px] items-center rounded-md border px-3 text-[13px]"
            style={{ borderColor: p.noteFocus ? K.pri : K.line, boxShadow: p.noteFocus ? `0 0 0 3px ${K.pri10}` : undefined }}
          >
            {p.note ? <span>{p.note}</span> : !p.noteFocus && <span style={{ color: '#A8A29E' }}>What are you working on?</span>}
            {p.noteFocus && <Caret />}
          </div>
          <div className="mt-2.5 flex gap-2">
            <span className="flex h-[36px] flex-1 items-center justify-center gap-2 rounded-md border text-[13px] font-medium" style={{ borderColor: K.line }}>
              <Pause size={13} strokeWidth={2} />
              Pause
            </span>
            <span data-t="stop" className="flex h-[36px] flex-1 items-center justify-center gap-2 rounded-md text-[13px] font-medium text-white" style={{ background: K.pri, opacity: p.saving ? 0.8 : 1 }}>
              <Square size={11} strokeWidth={0} fill="#fff" />
              Stop and save
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t pt-3 text-[11.5px]" style={{ borderColor: K.line }}>
            <span>
              <span style={{ color: K.muted }}>Today</span> <b className="font-semibold">{today + Math.floor(sec / 60) ? dur(today + Math.floor(sec / 60)) : '<1m'}</b>
            </span>
            <span style={{ color: K.muted }}>Discard timer</span>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-baseline justify-between">
            <span className="text-[13.5px] font-semibold">
              Today{' '}
              <span className="text-[11.5px] font-normal" style={{ color: K.muted }}>
                My Time
              </span>
            </span>
            <span className="text-[11.5px]" style={{ color: K.muted }}>
              <b className="font-semibold" style={{ color: K.fg }}>
                {dur(today)}
              </b>{' '}
              of 8h
            </span>
          </div>
          <div className="mt-2 h-[5px] overflow-hidden rounded-full" style={{ background: K.soft }}>
            <div className="h-full rounded-full" style={{ width: `${(today / 480) * 100}%`, background: K.pri }} />
          </div>
          <div className="my-3 h-px" style={{ background: K.line }} />
          {/* Project | CRM */}
          <div className="flex rounded-[10px] p-[3px]" style={{ background: K.soft }}>
            {(['Project', 'CRM'] as Mode[]).map((m) => (
              <span
                key={m}
                data-t={`mode-${m}`}
                className="flex h-[30px] flex-1 items-center justify-center rounded-lg text-[12.5px] transition-colors duration-200"
                style={{
                  background: p.mode === m ? K.bg : 'transparent',
                  fontWeight: p.mode === m ? 600 : 500,
                  boxShadow: p.mode === m ? '0 1px 2px rgba(0,0,0,.06)' : undefined,
                  color: p.hotMode === m && p.mode !== m ? K.fg : p.mode === m ? K.fg : K.muted,
                }}
              >
                {m}
              </span>
            ))}
          </div>

          {p.mode === 'CRM' ? (
            <>
              <div className="mt-3 mb-1.5 flex items-center justify-between text-[11.5px]">
                <span className="font-medium">CRM task</span>
                <span className="flex items-center gap-2" style={{ color: K.muted }}>
                  <span className="flex items-center gap-1">
                    <Filter size={11} strokeWidth={1.9} /> Filter by record
                  </span>
                  <span className="flex h-[19px] items-center gap-1 rounded-full px-1.5 text-[10.5px] font-medium" style={{ background: K.pri10, color: K.priInk }}>
                    <Check size={10} strokeWidth={2.5} /> Assigned to me
                  </span>
                </span>
              </div>
              <ListCard search="Search tasks...">
                {CRM_TASKS.map(([n, s]) => (
                  <Item key={n} t={`crm-${n}`} title={n} sub={s} hot={p.hotCrm === n} />
                ))}
              </ListCard>
              <div className="mt-3 flex items-center justify-between border-t pt-3" style={{ borderColor: K.line }}>
                <span className="flex h-[30px] items-center gap-1 rounded-md border px-2 text-[12px]" style={{ borderColor: K.line, color: '#A8A29E' }}>
                  <DollarSign size={12} strokeWidth={1.9} /> Not billable
                </span>
                <span className="flex h-[34px] items-center gap-2 rounded-md px-4 text-[13px] font-medium text-white" style={{ background: K.pri, opacity: 0.5 }}>
                  <Play size={12} strokeWidth={0} fill="#fff" /> Start
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="mt-3 mb-1.5 flex items-center justify-between text-[11.5px]">
                <span className="font-medium">Project</span>
                <span className="flex items-center gap-1" style={{ color: K.muted }}>
                  <Filter size={11} strokeWidth={1.9} /> Filter by client or company
                </span>
              </div>
              <Field t="project" value={p.project} ph="Select a project" open={p.pick} />
              {p.pick && (
                <ListCard search="Search projects..." query={p.query} focus>
                  {projects.map(([n, s]) => (
                    <Item key={n} t={`p-${n}`} title={n} sub={s || undefined} hot={p.hotProject === n} />
                  ))}
                </ListCard>
              )}
              <Collapse on={ready && !p.pick}>
                <div className="mt-3 mb-1.5 flex items-center justify-between text-[11.5px]">
                  <span className="font-medium">
                    Task{' '}
                    <span className="font-normal" style={{ color: K.muted }}>
                      (optional)
                    </span>
                  </span>
                  <span className="flex h-[19px] items-center gap-1 rounded-full px-1.5 text-[10.5px] font-medium" style={{ background: K.pri10, color: K.priInk }}>
                    <Check size={10} strokeWidth={2.5} /> Assigned to me
                  </span>
                </div>
                <Field t="task" value={p.task ?? 'No task — track on the project'} ph="" open={p.taskOpen} filled />
                {p.taskOpen && (
                  <ListCard search="Search tasks...">
                    <Item t="t-none" title="No task — track on the project" checked={!p.task} hot={p.hotTask === 'none'} />
                    {TASKS.map((n) => (
                      <Item key={n} t={`t-${n}`} title={n} hot={p.hotTask === n} checked={p.task === n} />
                    ))}
                  </ListCard>
                )}
              </Collapse>
              {!p.pick && (
                <>
                  <div className="mt-3 flex items-center justify-between border-t pt-3" style={{ borderColor: K.line }}>
                    <span className="flex items-center gap-1.5">
                      <span className="flex h-[30px] items-center gap-1 rounded-md border px-2 text-[12px] font-medium" style={{ borderColor: 'rgba(21,128,61,.25)', background: K.okBg, color: K.okEm }}>
                        <DollarSign size={12} strokeWidth={1.9} /> Billable
                      </span>
                      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-md border" style={{ borderColor: K.line, color: K.muted }}>
                        <PenLine size={12} strokeWidth={1.9} />
                      </span>
                    </span>
                    <span data-t="start" className="flex h-[34px] items-center gap-2 rounded-md px-5 text-[13px] font-medium text-white transition-opacity duration-300" style={{ background: K.pri, opacity: ready ? 1 : 0.5 }}>
                      <Play size={12} strokeWidth={0} fill="#fff" /> Start
                    </span>
                  </div>
                  {ready && (
                    <div className="mt-2.5 text-[11.5px] font-medium" style={{ color: K.pri }}>
                      Log time manually
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

/* ── Hero ── */

const POP_START: Pop = {
  open: false,
  mode: 'Project',
  hotMode: null,
  pick: false,
  query: '',
  project: null,
  hotProject: null,
  taskOpen: false,
  task: null,
  hotTask: null,
  hotCrm: null,
  running: false,
  note: '',
  noteFocus: false,
  saving: false,
};
const TODAY_MIN = 95;

export function TimeAppHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Pop>(POP_START);
  const [sec, setSec] = useState(0);
  const [added, setAdded] = useState(false);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<Pop>) => setP((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Open the Track time popover from the top bar
      await clickOn(s, R(), setCur, 'track');
      set({ open: true });
      await s.wait(900);
      // CRM: time on a CRM task
      await clickOn(s, R(), setCur, 'mode-CRM', { travel: 600 });
      set({ mode: 'CRM' });
      await s.wait(500);
      for (const [n] of CRM_TASKS.slice(0, 2)) {
        await clickOn(s, R(), setCur, `crm-${n}`, { travel: 450, hold: 0 });
        set({ hotCrm: n });
        await s.wait(450);
      }
      await s.wait(500);
      // Back to Project: pick a project
      await clickOn(s, R(), setCur, 'mode-Project', { travel: 600 });
      set({ mode: 'Project', hotCrm: null });
      await s.wait(500);
      await clickOn(s, R(), setCur, 'project', { travel: 500 });
      set({ pick: true, hotProject: PROJECTS[0][0] });
      await s.wait(700);
      await s.type((v) => set({ query: v }), 'web', 120);
      await s.wait(500);
      await clickOn(s, R(), setCur, 'p-Website redesign', { travel: 450 });
      set({ pick: false, project: 'Website redesign', query: '', hotProject: null });
      await s.wait(900);
      // Pick a task
      await clickOn(s, R(), setCur, 'task', { travel: 500 });
      set({ taskOpen: true, hotTask: 'none' });
      await s.wait(600);
      await clickOn(s, R(), setCur, `t-${TASKS[0]}`, { travel: 450 });
      set({ hotTask: TASKS[0] });
      await s.wait(180);
      set({ taskOpen: false, task: TASKS[0], hotTask: null });
      await s.wait(800);
      // Start the timer
      await clickOn(s, R(), setCur, 'start', { travel: 600 });
      set({ running: true });
      setSec(0);
      for (let i = 1; i <= 3; i++) {
        await s.wait(1000);
        setSec(i);
      }
      // Add a note while time passes
      await clickOn(s, R(), setCur, 'note', { travel: 500 });
      set({ noteFocus: true });
      let t = 3;
      const ff = async (to: number, steps: number) => {
        const d = (to - t) / steps;
        for (let i = 0; i < steps; i++) {
          await s.wait(45);
          t = Math.round(t + d);
          setSec(t);
        }
      };
      await ff(900, 12);
      await s.type((v) => set({ note: v }), 'Pricing table and FAQ', 55);
      await ff(2700, 20);
      set({ noteFocus: false });
      await s.wait(900);
      // Stop and save → the entry lands in the timesheet
      await clickOn(s, R(), setCur, 'stop', { travel: 600 });
      set({ saving: true });
      await s.wait(350);
      set({ open: false });
      await s.wait(200);
      setP({ ...POP_START });
      setAdded(true);
      await s.wait(600);
      setCur(CURSOR_HIDDEN);
      await s.wait(2800);
    },
    {
      reset: () => {
        setP(POP_START);
        setSec(0);
        setAdded(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setP(POP_START);
        setAdded(true);
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1200,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
          <Sidebar />
          <Topbar running={p.running} sec={sec} project={p.project ?? ''} />
          <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}>
            <ChevronLeft size={12} strokeWidth={2} />
          </span>
          <div className="absolute" style={{ left: SIDE, top: TOP, right: 0, bottom: 0 }}>
            <TimePage added={added} tab="Team Timesheet" />
          </div>
          <TrackPopover p={p} sec={sec} today={TODAY_MIN} />
        </div>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

