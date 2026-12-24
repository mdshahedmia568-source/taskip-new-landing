'use client';

import { useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bold,
  Bookmark,
  Brain,
  Calendar,
  CalendarDays,
  ChartGantt,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Circle,
  CircleCheck,
  CircleQuestionMark,
  Code,
  Columns3,
  Copy,
  DollarSign,
  Download,
  Ellipsis,
  Expand,
  Eye,
  FileText,
  Filter,
  Flag,
  Folder,
  House,
  Inbox,
  Italic,
  KeyRound,
  Languages,
  Layers,
  LayoutGrid,
  Link,
  List,
  ListChecks,
  Mail,
  Maximize2,
  MessageCircle,
  Paperclip,
  Pause,
  Pencil,
  PenLine,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Square,
  SquareArrowOutUpRight,
  SquareCheck,
  SquarePen,
  Strikethrough,
  UsersRound,
  X,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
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

function Sidebar({ active }: { active?: string }) {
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
        <div key={l} className="absolute flex items-center gap-[10px] rounded-md px-4 text-[14px]" style={{ left: 8, top: 161 + i * 36, width: 272, height: 36, color: l === active ? K.pri : K.sideText, background: l === active ? "rgba(255,255,255,.75)" : undefined, fontWeight: l === active ? 500 : 400 }}>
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

function Topbar({ running, sec, project, crumb }: { running: boolean; sec: number; project: string; crumb?: string }) {
  const circle = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.fg) => (
    <span className="absolute flex items-center justify-center rounded-full" style={{ right, top: 20, width: 32, height: 32, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left: SIDE, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      {crumb && (
        <div className="absolute flex items-center gap-2" style={{ left: 26, top: 22, height: 28 }}>
          <House size={16} strokeWidth={1.75} style={{ color: K.muted }} />
          <ChevronRight size={13} strokeWidth={1.75} style={{ color: "#A8A29E" }} />
          <span className="flex h-7 items-center rounded-md px-2 text-[13px] font-semibold" style={{ background: K.soft }}>
            {crumb}
          </span>
        </div>
      )}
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

function TimePage({ added, v, body }: { added: boolean; v: View; body?: ReactNode }) {
  const tab = v.tab;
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
          <span key={l} data-t={`tab-${l}`} className="relative flex items-center px-3 text-[13.5px] font-medium transition-colors duration-200" style={{ color: l === tab ? K.pri : K.fg }}>
            {l}
            {l === tab && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
          </span>
        ))}
      </div>
      {body}
      {!body && tab === "Team Timesheet" && <Timesheet added={added} />}
      {!body && tab === "My Time" && <MyTime />}
      {!body && tab === "Approvals" && <Approvals done={v.approved} hot={v.hot} />}
      {!body && tab === "Billable Ledger" && <Ledger hot={v.hot} />}
      {!body && tab === "Workload" && <Workload weeks={v.weeks} />}
    </div>
  );
}

/* ── The other tabs: My Time, Approvals, Billable Ledger, Workload ── */

type Tab = 'My Time' | 'Team Timesheet' | 'Approvals' | 'Billable Ledger' | 'Workload';
type View = { tab: Tab; approved: boolean; weeks: number; hot: string | null };
const VIEW_START: View = { tab: 'Team Timesheet', approved: false, weeks: 8, hot: null };

function Panel({ icon, title, sub, right, children }: { icon: ReactNode; title: string; sub: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="absolute overflow-hidden rounded-lg" style={{ left: 24, right: 24, top: 336, bottom: 0, background: K.bg, borderBottomLeftRadius: 0, borderBottomRightRadius: 0, padding: 16 }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-[14px] font-semibold">
            {icon}
            {title}
          </div>
          <div className="mt-0.5 text-[12px]" style={{ color: K.muted }}>
            {sub}
          </div>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Seg({ items, on, t }: { items: string[]; on: string; t?: string }) {
  return (
    <span className="flex h-[34px] items-center rounded-md border p-[3px]" style={{ borderColor: K.line, background: K.soft }}>
      {items.map((l) => (
        <span
          key={l}
          data-t={t ? `${t}-${l}` : undefined}
          className="flex h-full items-center rounded-[5px] px-2.5 text-[12.5px] transition-colors duration-200"
          style={{ background: l === on ? K.bg : 'transparent', color: l === on ? K.fg : K.muted, fontWeight: l === on ? 500 : 400, boxShadow: l === on ? '0 1px 2px rgba(0,0,0,.06)' : undefined }}
        >
          {l}
        </span>
      ))}
    </span>
  );
}

const DAYS: [string, string, number, boolean?][] = [
  ['Mon', 'Dec 21', 190],
  ['Tue', 'Dec 22', 210],
  ['Wed', 'Dec 23', 0],
  ['Thu', 'Dec 24', 0],
  ['Fri', 'Dec 25', 0],
  ['Sat', 'Dec 26', 0, true],
  ['Sun', 'Dec 27', 0, true],
];
const MY_TODAY: Entry[] = [NEW_ENTRY, GROUPS[0].entries[0], GROUPS[1].entries[0]].map((e) => ({ ...e, who: 'Emma Davis' }));

function MyTime() {
  const total = DAYS.reduce((a, d) => a + d[2], 0);
  return (
    <div className="absolute overflow-hidden rounded-lg" style={{ left: 24, right: 24, top: 336, bottom: 0, background: K.bg, padding: 16, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
      <div className="flex items-center justify-between">
        <Seg items={['Week', 'All entries']} on="Week" />
        <span className="flex items-center gap-2">
          <span className="flex h-[24px] items-center gap-1.5 rounded-full px-2 text-[11.5px]" style={{ background: K.soft, color: K.muted }}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> Draft
          </span>
          <span className="flex h-[34px] items-center gap-3 rounded-md border bg-white px-2.5 text-[13px] font-medium" style={{ borderColor: K.line }}>
            <ChevronLeft size={14} strokeWidth={1.9} /> Dec 21 – Dec 27, 2026 <ChevronDown size={14} strokeWidth={1.9} className="-rotate-90" />
          </span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-2">
        {DAYS.map(([d, dt, m, off]) => {
          const today = d === 'Tue';
          return (
            <div
              key={d}
              className="flex h-[86px] flex-col items-center justify-center rounded-md border"
              style={{ borderColor: today ? K.pri : K.line, background: off ? K.soft : K.bg, boxShadow: today ? `0 0 0 1px ${K.pri30}` : undefined }}
            >
              <span className="text-[11px] font-medium uppercase" style={{ color: today ? K.pri : K.muted }}>
                {d}
              </span>
              <span className="text-[11px]" style={{ color: today ? K.pri : K.muted }}>
                {dt}
              </span>
              <span className="mt-1 text-[16px] font-semibold" style={{ color: m ? K.fg : '#A8A29E' }}>
                {m ? dur(m) : '0h'}
              </span>
              <span className="mt-1 h-[3px] w-[60px] overflow-hidden rounded-full" style={{ background: K.line }}>
                <span className="block h-full rounded-full" style={{ width: `${Math.min(100, (m / 480) * 100)}%`, background: K.pri }} />
              </span>
              {off && (
                <span className="mt-0.5 text-[10px]" style={{ color: K.muted }}>
                  Off day
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-4 mb-1 text-[12px] font-semibold">
        Tue, Dec 22{' '}
        <span className="font-normal" style={{ color: K.muted }}>
          · {dur(DAYS[1][2])}
        </span>
      </div>
      <div className="overflow-hidden rounded-md border" style={{ borderColor: K.line, marginLeft: -0, marginRight: 0 }}>
        {MY_TODAY.map((e, i) => (
          <div key={e.id} style={{ marginTop: i ? 0 : -1 }}>
            <EntryRow e={e} />
          </div>
        ))}
      </div>
      <div className="absolute flex items-center justify-between border-t pt-3" style={{ left: 16, right: 16, top: 470, borderColor: K.line }}>
        <span className="text-[12px]" style={{ color: K.muted }}>
          <b className="text-[15px] font-semibold" style={{ color: K.fg }}>
            {dur(total)}
          </b>{' '}
          total · {dur(total - 30)} billable
        </span>
        <span className="flex h-[34px] items-center rounded-md border bg-white px-3 text-[12.5px] font-medium" style={{ borderColor: K.line }}>
          Submit week for approval
        </span>
      </div>
    </div>
  );
}

const PENDING: { who: string; entries: Entry[] }[] = [
  { who: 'Emma Davis', entries: [NEW_ENTRY] },
  { who: 'Noah Kim', entries: [GROUPS[0].entries[1]] },
];

function Approvals({ done, hot }: { done: boolean; hot: string | null }) {
  const groups = PENDING.filter((g) => !(done && g.who === 'Emma Davis'));
  const all = groups.flatMap((g) => g.entries);
  const card = (l: string, v: string, info?: boolean) => (
    <div className="flex h-[62px] flex-1 flex-col justify-center rounded-md border px-3" style={{ borderColor: info ? 'rgba(59,130,246,.15)' : K.line, background: info ? '#EEF2F6' : K.bg }}>
      <span className="text-[11.5px]" style={{ color: K.muted }}>
        {l}
      </span>
      <span className="text-[17px] font-semibold tabular-nums" style={{ color: info ? K.info : K.fg }}>
        {v}
      </span>
    </div>
  );
  return (
    <Panel
      icon={<ListChecks size={15} strokeWidth={1.9} />}
      title="Approvals"
      sub="Submitted time entries waiting on your review, grouped for bulk approval."
      right={
        <span className="flex h-[34px] items-center gap-1.5 rounded-md border bg-white px-3 text-[12.5px] font-medium" style={{ borderColor: K.line }}>
          <Download size={13} strokeWidth={1.9} /> Export
        </span>
      }
    >
      <div className="mt-3 flex gap-2.5">
        {card('Pending entries', String(all.length))}
        {card('Members', String(groups.length))}
        {card('Total hours pending', dur(all.reduce((a, e) => a + e.dur, 0)), true)}
      </div>
      <div className="mt-3 flex h-[44px] items-center gap-2 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
        <span style={{ color: K.muted }}>Group by</span>
        <span className="flex h-[30px] w-[118px] items-center justify-between rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line }}>
          Member <ChevronDown size={13} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
      </div>
      {groups.map((g) => {
        const [bg, fg] = AVA[g.who[0]];
        const id = g.who.split(' ')[0].toLowerCase();
        return (
          <div key={g.who} className="mt-3 overflow-hidden rounded-md border" style={{ borderColor: K.line }}>
            <div className="flex h-[44px] items-center gap-2 px-3" style={{ background: K.soft }}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold" style={{ background: bg, color: fg }}>
                {g.who[0]}
              </span>
              <span className="text-[13px] font-semibold">{g.who}</span>
              <span className="text-[11.5px]" style={{ color: K.muted }}>
                {g.entries.length} entry · {dur(g.entries.reduce((a, e) => a + e.dur, 0))}
              </span>
              <span className="ml-auto flex gap-1.5">
                <span className="flex h-[28px] items-center rounded-md border bg-white px-2.5 text-[12px] font-medium" style={{ borderColor: K.line }}>
                  Reject
                </span>
                <span
                  data-t={`approve-${id}`}
                  className="flex h-[28px] items-center gap-1 rounded-md px-2.5 text-[12px] font-medium text-white transition-opacity"
                  style={{ background: K.pri, opacity: hot === `approve-${id}` ? 0.85 : 1 }}
                >
                  <Check size={12} strokeWidth={2.4} /> Approve
                </span>
              </span>
            </div>
            {g.entries.map((e) => (
              <EntryRow key={e.id} e={{ ...e, st: 'Draft', note: 'Submitted' }} />
            ))}
          </div>
        );
      })}
    </Panel>
  );
}

const CLIENTS: [string, string, string, string][] = [
  ['Fabrikam GmbH', 'USD 180.00', '2h 15m', 'Dec 22, 2026'],
  ['Northwind Co.', 'USD 96.00', '1h 20m', 'Dec 21, 2026'],
  ['Noah Müller', 'USD 60.00', '45m', 'Dec 22, 2026'],
];

function Ledger({ hot }: { hot: string | null }) {
  return (
    <Panel icon={<DollarSign size={15} strokeWidth={1.9} />} title="Billable Ledger" sub="Billable hours across every project you have access to." right={<Seg items={['By client', 'All entries']} on="By client" />}>
      <div className="mt-3 rounded-md border px-3 py-2.5" style={{ borderColor: 'rgba(245,158,11,.35)', background: 'rgba(245,158,11,.07)' }}>
        <div className="text-[12.5px] font-semibold" style={{ color: '#9B5208' }}>
          ⚠ Needs attention (1)
        </div>
        <div className="mt-0.5 text-[11.5px]" style={{ color: K.muted }}>
          These hours are approved but can&apos;t be invoiced until the missing detail is added.
        </div>
        <div className="mt-2 flex h-[44px] items-center justify-between rounded-md border bg-white px-3" style={{ borderColor: K.line }}>
          <span className="leading-tight">
            <span className="block text-[12.5px]">Social media kit</span>
            <span className="block text-[11px]" style={{ color: K.muted }}>
              Liam Garcia · Dec 18, 2026 · 50m
            </span>
          </span>
          <span className="flex items-center gap-2.5 text-[11.5px]" style={{ color: '#B45309' }}>
            No rate
            <span className="flex h-[28px] items-center rounded-md border px-2.5 text-[12px] font-medium" style={{ borderColor: K.line, color: K.fg }}>
              Set rate
            </span>
          </span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {CLIENTS.map(([n, a, h, d], i) => (
          <div key={n} className="rounded-md border p-3" style={{ borderColor: K.line }}>
            <div className="flex items-center gap-1.5 text-[13.5px] font-semibold">
              <UsersRound size={13} strokeWidth={1.75} style={{ color: K.muted }} />
              {n}
            </div>
            <div className="ml-5 text-[11px]" style={{ color: K.muted }}>
              {i === 2 ? 'Client' : 'Company'}
            </div>
            <div className="mt-2.5 flex items-baseline justify-between">
              <span className="text-[18px] font-semibold">{a}</span>
              <span className="text-[12px]" style={{ color: K.muted }}>
                {h}
              </span>
            </div>
            <div className="text-[11px]" style={{ color: K.muted }}>
              {d}
            </div>
            <span
              data-t={`inv-${i}`}
              className="mt-2.5 flex h-[32px] items-center justify-center gap-1.5 rounded-md text-[12.5px] font-medium text-white transition-opacity"
              style={{ background: K.pri, opacity: hot === `inv-${i}` ? 0.85 : 1 }}
            >
              <FileText size={13} strokeWidth={1.9} /> Create invoice
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const WEEKS = ['Dec 21 - 27', 'Dec 28 - Jan 3', 'Jan 4 - 10', 'Jan 11 - 17', 'Jan 18 - 24', 'Jan 25 - 31', 'Feb 1 - 7', 'Feb 8 - 14'];
const PEOPLE: [string, number][] = [
  ['Emma Davis', 400],
  ['Noah Kim', 40],
  ['Olivia Chen', 80],
  ['Liam Garcia', 50],
];

function Workload({ weeks }: { weeks: number }) {
  const cols = WEEKS.slice(0, weeks);
  const MEM = 190;
  const cw = (1232 - MEM - 100) / cols.length;
  return (
    <Panel
      icon={<UsersRound size={15} strokeWidth={1.9} />}
      title="Workload"
      sub="See how busy each person is, week by week. Click a week to see their tasks."
      right={
        <span className="flex items-center gap-1.5 text-[12px]" style={{ color: K.fg }}>
          <CircleQuestionMark size={13} strokeWidth={1.9} /> How to read this
        </span>
      }
    >
      <div className="mt-3 flex items-center gap-2">
        <span className="flex h-[34px] w-[170px] items-center gap-2 rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line, color: '#A8A29E' }}>
          <Search size={13} strokeWidth={1.9} /> Search members
        </span>
        <span className="relative">
          <Seg items={['4 weeks', '8 weeks', '12 weeks', '26 weeks']} on={`${weeks} weeks`} t="w" />
        </span>
        <span className="flex h-[34px] items-center rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line }}>
          Dec 21, 2026
        </span>
        <span className="text-[11px]" style={{ color: K.muted }}>
          to
        </span>
        <span className="flex h-[34px] items-center rounded-md border bg-white px-2.5 text-[12.5px] transition-all" style={{ borderColor: K.line }}>
          {weeks === 4 ? 'Jan 17, 2027' : 'Feb 14, 2027'}
        </span>
        <span className="ml-auto flex h-[34px] w-[110px] items-center justify-between rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line }}>
          All time <ChevronDown size={13} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
        <span className="flex h-[34px] w-[150px] items-center justify-between rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: K.line }}>
          All projects <ChevronDown size={13} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
      </div>
      <div className="relative mt-3 overflow-hidden rounded-md border" style={{ borderColor: K.line }}>
        <div className="relative flex border-b text-[11.5px] font-medium" style={{ height: 44, borderColor: K.line, background: K.soft }}>
          <span className="flex items-center px-3" style={{ width: MEM }}>
            Member
          </span>
          {cols.map((w, i) => (
            <span key={w} className="flex items-center gap-1 px-2.5 transition-all duration-300" style={{ width: cw, background: i === 0 ? 'rgba(0,0,0,.025)' : undefined }}>
              {w}
              {i === 0 && (
                <span className="rounded-full px-1.5 py-px text-[9.5px]" style={{ background: K.pri10, color: K.pri }}>
                  This week
                </span>
              )}
            </span>
          ))}
          <span className="flex items-center px-2.5" style={{ width: 100 }}>
            Unscheduled
          </span>
        </div>
        {PEOPLE.map(([n, m]) => {
          const [bg, fg] = AVA[n[0]] ?? ['#DBEAFE', '#1D4ED8'];
          return (
            <div key={n} className="flex border-b last:border-b-0" style={{ height: 58, borderColor: K.line }}>
              <span className="flex items-center gap-2 px-3 text-[13px]" style={{ width: MEM }}>
                <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold" style={{ background: bg, color: fg }}>
                  {n
                    .split(' ')
                    .map((x) => x[0])
                    .join('')}
                </span>
                {n}
              </span>
              {cols.map((w, i) => (
                <span key={w} className="flex flex-col justify-center px-2.5 text-[12px] transition-all duration-300" style={{ width: cw, background: i === 0 ? 'rgba(0,0,0,.025)' : undefined, color: '#A8A29E' }}>
                  {i === 0 ? (
                    <>
                      <span style={{ color: K.muted }}>
                        <b className="text-[13px] font-semibold" style={{ color: K.fg }}>
                          {dur(m)}
                        </b>{' '}
                        tracked
                      </span>
                      <span className="text-[11px]" style={{ color: K.muted }}>
                        of 40h available
                      </span>
                      <span className="mt-1 h-[3px] w-full overflow-hidden rounded-full" style={{ background: K.line }}>
                        <span className="block h-full rounded-full" style={{ width: `${(m / 2400) * 100}%`, background: K.pri }} />
                      </span>
                    </>
                  ) : (
                    '–'
                  )}
                </span>
              ))}
              <span className="flex items-center px-2.5 text-[12px]" style={{ width: 100, color: '#A8A29E' }}>
                –
              </span>
            </div>
          );
        })}
      </div>
    </Panel>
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
  const [v, setV] = useState<View>(VIEW_START);
  const vset = (o: Partial<View>) => setV((x) => ({ ...x, ...o }));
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
      await s.wait(2200);
      // Then every tab of the Time Tracking page
      await clickOn(s, R(), setCur, "tab-My Time", { travel: 800 });
      vset({ tab: "My Time" });
      await s.wait(2600);
      await clickOn(s, R(), setCur, "tab-Team Timesheet", { travel: 500 });
      vset({ tab: "Team Timesheet" });
      await s.wait(1500);
      await clickOn(s, R(), setCur, "tab-Approvals", { travel: 500 });
      vset({ tab: "Approvals" });
      await s.wait(1400);
      await clickOn(s, R(), setCur, "approve-emma", { travel: 800 });
      vset({ hot: "approve-emma" });
      await s.wait(250);
      vset({ approved: true, hot: null });
      await s.wait(1600);
      await clickOn(s, R(), setCur, "tab-Billable Ledger", { travel: 800 });
      vset({ tab: "Billable Ledger" });
      await s.wait(1300);
      await clickOn(s, R(), setCur, "inv-0", { travel: 700, hold: 0 });
      vset({ hot: "inv-0" });
      await s.wait(1500);
      vset({ hot: null });
      await clickOn(s, R(), setCur, "tab-Workload", { travel: 800 });
      vset({ tab: "Workload" });
      await s.wait(1500);
      await clickOn(s, R(), setCur, "w-4 weeks", { travel: 600 });
      vset({ weeks: 4 });
      await s.wait(2600);
      setCur(CURSOR_HIDDEN);
      await s.wait(600);
    },
    {
      reset: () => {
        setP(POP_START);
        setSec(0);
        setAdded(false);
        setV(VIEW_START);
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
            <TimePage added={added} v={v} />
          </div>
          <TrackPopover p={p} sec={sec} today={TODAY_MIN} />
        </div>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}


/* ── Step 1: a task's own timer (Tasks → task details → ▶) ── */

type TaskRow = { id: string; key: string; title: string; project: string; client: string; pri: 'High' | 'Medium' | 'Low'; due: string };
const TASK_GROUPS: [string, TaskRow[]][] = [
  ['Tomorrow', [{ id: 'wr14', key: 'WR-14', title: 'Build pricing section', project: 'Website redesign', client: 'Fabrikam GmbH', pri: 'High', due: 'Tomorrow' }]],
  [
    'This week',
    [
      { id: 'br7', key: 'BR-7', title: 'Logo concepts round 2', project: 'Brand refresh', client: 'Northwind Co.', pri: 'Medium', due: '25 Dec 2026' },
      { id: 'ma3', key: 'MA-3', title: 'Onboarding screens', project: 'Mobile app MVP', client: 'Liam Garcia', pri: 'Low', due: '28 Dec 2026' },
    ],
  ],
];
const PRI: Record<TaskRow['pri'], [string, string, string]> = {
  High: ['#B45309', 'rgba(245,158,11,.12)', 'rgba(245,158,11,.35)'],
  Medium: ['#1D4ED8', 'rgba(59,130,246,.08)', 'rgba(59,130,246,.3)'],
  Low: ['#15803D', 'rgba(34,197,94,.08)', 'rgba(34,197,94,.3)'],
};
const TC = { circle: 44, cb: 68, key: 94, title: 140, project: 438, client: 557, status: 678, pri: 783, due: 879, who: 963, time: 1060, labels: 1140, more: 1226 };

function PriChip({ p, h = 22 }: { p: TaskRow['pri']; h?: number }) {
  const [c, bg, bd] = PRI[p];
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 text-[11.5px] font-medium" style={{ height: h, color: c, background: bg, borderColor: bd }}>
      <Flag size={11} strokeWidth={2} />
      {p}
      <ChevronDown size={11} strokeWidth={2} />
    </span>
  );
}

function TasksPage({ hot, running, sec }: { hot: string | null; running: boolean; sec: number }) {
  return (
    <div className="absolute inset-0" style={{ background: K.bg }}>
      <div className="absolute flex items-center gap-3" style={{ left: 24, top: 18 }}>
        <span className="text-[22px] font-semibold">Tasks</span>
        <Seg items={['Mine', 'Team']} on="Mine" />
        <Seg items={['Project', 'CRM']} on="Project" />
      </div>
      <div className="absolute text-[12px]" style={{ left: 24, top: 60, color: K.muted }}>
        <b style={{ color: K.fg }}>3</b> open · <b style={{ color: K.fg }}>0</b> overdue · <b style={{ color: K.fg }}>0</b> due today · across <b style={{ color: K.fg }}>3</b> projects ·{' '}
        <b style={{ color: K.fg }}>6h 40m</b> logged this week
      </div>
      <span className="absolute flex h-[32px] items-center gap-1.5 rounded-md px-3 text-[13px] font-medium text-white" style={{ right: 24, top: 38, background: K.pri }}>
        <Plus size={14} strokeWidth={2} /> New task
      </span>
      <div className="absolute flex border-b" style={{ left: 24, right: 24, top: 86, height: 36, borderColor: K.line }}>
        {(
          [
            ['All open', 3],
            ['Today', 0],
            ['Next 7 days', 3],
            ['Overdue', 0],
            ['No due date', 0],
            ['Completed', 0],
          ] as const
        ).map(([l, n], i) => (
          <span key={l} className="relative mr-3 flex items-center gap-1.5 text-[12.5px]" style={{ color: i ? K.muted : K.fg, fontWeight: i ? 400 : 500 }}>
            {l}
            <span className="rounded px-1 text-[10px]" style={{ background: i ? K.soft : K.pri10, color: i ? K.muted : K.pri }}>
              {n}
            </span>
            {!i && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
          </span>
        ))}
      </div>
      <div className="absolute rounded-lg border bg-white" style={{ left: 24, right: 24, top: 138, bottom: 14, borderColor: K.line }}>
        <div className="flex items-center gap-2 px-2.5" style={{ height: 50 }}>
          <span className="flex h-[32px] items-center rounded-md border p-[3px] text-[12px]" style={{ borderColor: K.line, background: K.soft }}>
            {(
              [
                [List, 'List'],
                [Columns3, 'Board'],
                [CalendarDays, 'Calendar'],
                [ChartGantt, 'Timeline'],
              ] as [IconT, string][]
            ).map(([I, l], i) => (
              <span key={l} className="flex h-full items-center gap-1 rounded-[5px] px-2" style={{ background: i ? 'transparent' : K.white, color: i ? K.muted : K.fg }}>
                <I size={12} strokeWidth={1.9} />
                {l}
              </span>
            ))}
          </span>
          <span className="flex h-[32px] w-[170px] items-center gap-2 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line, color: '#A8A29E' }}>
            <Search size={12} strokeWidth={1.9} /> Search tasks, keys, projects...
          </span>
          {(
            [
              [Filter, 'Filter'],
              [Bookmark, 'Views'],
              [Layers, 'Group: Due date'],
              [ArrowUpDown, 'Soonest first'],
            ] as [IconT, string][]
          ).map(([I, l]) => (
            <span key={l} className="flex h-[32px] items-center gap-1.5 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
              <I size={12} strokeWidth={1.9} />
              {l}
            </span>
          ))}
          <span className="ml-auto text-[11.5px]" style={{ color: K.muted }}>
            Select all · 3 tasks
          </span>
          <span className="flex h-[32px] items-center gap-1.5 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
            <SlidersHorizontal size={12} strokeWidth={1.9} /> Customize
          </span>
        </div>
        <div className="relative border-b text-[10px] font-medium tracking-[.05em] uppercase" style={{ height: 32, borderColor: K.line, color: K.muted }}>
          {(
            [
              ['Task', TC.title - 46],
              ['Project', TC.project],
              ['Client', TC.client],
              ['Status', TC.status],
              ['Priority', TC.pri],
              ['Due date', TC.due],
              ['Assignees', TC.who],
              ['Time', TC.time],
              ['Labels', TC.labels],
            ] as const
          ).map(([l, x]) => (
            <span key={l} className="absolute top-[10px]" style={{ left: x }}>
              {l}
            </span>
          ))}
        </div>
        {TASK_GROUPS.map(([g, rows]) => (
          <div key={g}>
            <div className="relative flex items-center gap-2 px-2.5" style={{ height: 42 }}>
              <ChevronDown size={13} strokeWidth={1.9} style={{ color: K.muted }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#A8A29E' }} />
              <span className="text-[13px] font-semibold">{g}</span>
              <span className="text-[11.5px]" style={{ color: K.muted }}>
                {rows.length}
              </span>
              <span className="ml-auto pr-2 text-[11.5px]" style={{ color: K.muted }}>
                Select all
              </span>
            </div>
            {rows.map((t) => {
              const live = running && t.id === 'wr14';
              return (
                <div key={t.id} className="relative border-t transition-colors duration-200" style={{ height: 42, borderColor: K.line, background: hot === t.id ? K.soft : undefined }}>
                  <Circle size={15} strokeWidth={1.6} className="absolute top-1/2 -translate-y-1/2" style={{ left: TC.circle, color: '#A8A29E' }} />
                  <SquareCheck size={13} strokeWidth={1.75} className="absolute top-1/2 -translate-y-1/2" style={{ left: TC.cb, color: K.muted }} />
                  <span className="absolute top-1/2 -translate-y-1/2 rounded px-1 font-mono text-[10px]" style={{ left: TC.key, background: K.soft, color: K.muted }}>
                    {t.key}
                  </span>
                  <span data-t={`task-${t.id}`} className="absolute top-1/2 -translate-y-1/2 text-[13.5px] font-medium" style={{ left: TC.title }}>
                    {t.title}
                  </span>
                  <span className="absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 text-[12.5px]" style={{ left: TC.project - 10, color: K.muted }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: K.pri }} />
                    {t.project}
                  </span>
                  <span className="absolute top-1/2 -translate-y-1/2 text-[12.5px]" style={{ left: TC.client, color: K.muted }}>
                    {t.client}
                  </span>
                  <span className="absolute top-1/2 flex h-[22px] -translate-y-1/2 items-center gap-1 rounded-full border px-2 text-[11.5px]" style={{ left: TC.status - 4, borderColor: K.line }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: K.muted }} /> To Do <ChevronDown size={11} strokeWidth={2} style={{ color: K.muted }} />
                  </span>
                  <span className="absolute top-1/2 -translate-y-1/2" style={{ left: TC.pri - 4 }}>
                    <PriChip p={t.pri} />
                  </span>
                  <span className="absolute top-1/2 -translate-y-1/2 text-[12.5px]" style={{ left: TC.due, fontWeight: t.due === 'Tomorrow' ? 500 : 400, color: t.due === 'Tomorrow' ? K.fg : K.muted }}>
                    {t.due}
                  </span>
                  <span className="absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-semibold" style={{ left: TC.who + 6, background: '#DCFCE7', color: '#15803D' }}>
                    E
                  </span>
                  {live ? (
                    <span className="absolute top-1/2 flex h-[22px] -translate-y-1/2 items-center gap-1 rounded-full px-1.5 text-[11px] font-semibold tabular-nums" style={{ left: TC.time - 8, background: K.pri10, color: K.pri }}>
                      <Square size={8} strokeWidth={0} fill={K.pri} />
                      {clock(sec)}
                    </span>
                  ) : (
                    <Play size={12} strokeWidth={1.9} className="absolute top-1/2 -translate-y-1/2" style={{ left: TC.time, color: K.muted }} />
                  )}
                  <Ellipsis size={15} strokeWidth={1.9} className="absolute top-1/2 -translate-y-1/2" style={{ left: TC.more, color: K.muted }} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

type TaskSt = { open: boolean; menu: boolean; running: boolean; hot: string | null };
const TASK_START: TaskSt = { open: false, menu: false, running: false, hot: null };

function TaskModal({ st, sec }: { st: TaskSt; sec: number }) {
  const MW = 1180;
  const MAIN = 740;
  const sq = (t: string | undefined, node: ReactNode) => (
    <span data-t={t} className="flex h-[30px] w-[30px] items-center justify-center rounded-md border bg-white" style={{ borderColor: K.line, color: K.muted }}>
      {node}
    </span>
  );
  return (
    <>
      <div className="absolute inset-0 z-10 transition-opacity duration-300" style={{ background: 'rgba(28,25,23,.35)', opacity: st.open ? 1 : 0, pointerEvents: 'none' }} />
      <div
        className="absolute z-10 overflow-visible rounded-lg"
        style={{
          left: (W - MW) / 2,
          top: 64,
          width: MW,
          height: 828,
          background: K.bg,
          boxShadow: '0 24px 60px rgba(0,0,0,.22)',
          opacity: st.open ? 1 : 0,
          transform: st.open ? 'scale(1)' : 'scale(.97)',
          transition: 'opacity 260ms ease, transform 260ms ease',
          pointerEvents: 'none',
        }}
      >
        {/* Header */}
        <div className="absolute flex items-center gap-2 text-[12.5px]" style={{ left: 18, top: 16, height: 30, color: K.muted }}>
          <Folder size={13} strokeWidth={1.75} />
          <span style={{ color: K.fg }}>Website redesign</span>/
          <span className="rounded px-1 font-mono text-[10.5px]" style={{ background: K.soft }}>
            WR-14
          </span>
          <span className="ml-1 flex h-[28px] items-center gap-1.5 rounded-md border bg-white px-2 font-medium" style={{ borderColor: K.line, color: K.fg }}>
            <SquareCheck size={12} strokeWidth={1.9} /> Task <ChevronDown size={11} strokeWidth={2} style={{ color: K.muted }} />
          </span>
        </div>
        <div className="absolute flex items-center gap-2" style={{ right: 16, top: 16, height: 30 }}>
          <span className="flex h-[30px] overflow-hidden rounded-md border bg-white transition-colors duration-300" style={{ borderColor: st.running ? K.pri30 : K.line }}>
            <span
              data-t="tplay"
              className="flex items-center gap-1.5 px-2.5 font-mono text-[11.5px] tabular-nums transition-colors duration-300"
              style={{ background: st.running ? K.pri10 : undefined, color: st.running ? K.pri : K.fg, fontWeight: st.running ? 600 : 400 }}
            >
              {st.running ? <Square size={9} strokeWidth={0} fill={K.pri} /> : <Play size={11} strokeWidth={2} />}
              {st.running ? clock(sec) : '0m'}
            </span>
            <span data-t="tmenu" className="flex w-[26px] items-center justify-center border-l" style={{ borderColor: K.line, color: K.muted, background: st.menu ? K.soft : undefined }}>
              <ChevronDown size={12} strokeWidth={2} />
            </span>
          </span>
          <span className="flex h-[30px] overflow-hidden rounded-md text-[12px] font-medium" style={{ background: K.pri10, color: K.pri }}>
            <span className="flex items-center gap-1.5 px-2.5">
              <Eye size={12} strokeWidth={2} /> Watching
            </span>
            <span className="flex items-center gap-0.5 border-l px-2" style={{ borderColor: K.pri30, color: K.fg }}>
              1 <ChevronDown size={11} strokeWidth={2} />
            </span>
          </span>
          {sq(undefined, <Maximize2 size={13} strokeWidth={1.9} />)}
          {sq(undefined, <Ellipsis size={14} strokeWidth={1.9} />)}
          {sq('tclose', <X size={14} strokeWidth={1.9} />)}
        </div>

        {/* Timer menu */}
        <div
          className="absolute z-20 overflow-hidden rounded-md border bg-white"
          style={{
            right: 140,
            top: 52,
            width: 330,
            borderColor: K.line,
            boxShadow: '0 12px 32px rgba(0,0,0,.12)',
            opacity: st.menu ? 1 : 0,
            transform: st.menu ? 'translateY(0)' : 'translateY(-6px)',
            transition: 'opacity 180ms ease, transform 180ms ease',
          }}
        >
          <div className="flex items-center justify-between border-b px-3.5" style={{ height: 48, borderColor: K.line }}>
            <span className="text-[12.5px]" style={{ color: K.muted }}>
              Total tracked
            </span>
            <span className="font-mono text-[13px] font-semibold">{st.running ? clock(sec) : '0m'}</span>
          </div>
          <div className="flex items-center gap-2 border-b px-3.5 text-[12.5px]" style={{ height: 40, borderColor: K.line }}>
            <Plus size={13} strokeWidth={2} /> Set estimate
          </div>
          <div className="border-b px-3 pt-2.5 pb-3" style={{ borderColor: K.line }}>
            <div className="mb-2 text-[9.5px] font-medium tracking-[.06em] uppercase" style={{ color: K.muted }}>
              Log time entry
            </div>
            <div className="flex gap-1.5">
              <span className="flex h-[32px] w-[80px] items-center rounded-md border px-2 font-mono text-[11px]" style={{ borderColor: K.line, color: '#A8A29E', background: K.bg }}>
                1h 30m
              </span>
              <span className="flex h-[32px] flex-1 items-center rounded-md border px-2 text-[11.5px]" style={{ borderColor: K.line, color: '#A8A29E' }}>
                What did you work on?
              </span>
              <span className="flex h-[32px] items-center rounded-md px-3 text-[12px] font-medium text-white" style={{ background: K.pri }}>
                Add
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center text-[12px]" style={{ height: 44, color: K.muted }}>
            No time logged yet
          </div>
        </div>

        {/* Title */}
        <div className="absolute flex items-center gap-2" style={{ left: 18, top: 62 }}>
          <span className="text-[21px] font-semibold">Build pricing section</span>
          <Pencil size={13} strokeWidth={1.9} style={{ color: K.muted }} />
        </div>
        <div className="absolute text-[11.5px]" style={{ left: 18, top: 96, color: K.muted }}>
          Created by Emma Davis · Created via Internal · WR-14
        </div>
        {/* Field chips */}
        <div className="absolute flex flex-wrap content-start gap-1.5 rounded-lg border bg-white p-2" style={{ left: 18, top: 124, width: MAIN - 18, height: 84, borderColor: K.line }}>
          <span className="flex h-[30px] items-center gap-1.5 rounded-md px-2.5 text-[12px] font-medium" style={{ background: 'rgba(112,107,102,.15)', color: K.muted }}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> To Do <ChevronDown size={11} strokeWidth={2} />
          </span>
          <span className="flex h-[30px] items-center gap-1.5 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
            <CircleCheck size={12} strokeWidth={1.9} /> Mark complete
          </span>
          <PriChip p="High" h={30} />
          <span className="flex h-[30px] items-center gap-1.5 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
            <Calendar size={12} strokeWidth={1.9} style={{ color: K.muted }} /> 22 Dec 2026 <ArrowRight size={11} strokeWidth={1.9} style={{ color: K.muted }} /> 23 Dec 2026
            <span className="rounded-full px-1.5 text-[9.5px] font-medium" style={{ background: K.pri10, color: K.pri }}>
              1d left
            </span>
          </span>
          <span className="flex h-[30px] items-center gap-1.5 rounded-md border px-2 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] font-semibold" style={{ background: '#DCFCE7', color: '#15803D' }}>
              E
            </span>
            Assignees
          </span>
          <span className="flex h-[30px] items-center gap-1.5 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
            <Eye size={12} strokeWidth={1.9} /> Visible to client
          </span>
          <span className="flex h-[30px] items-center gap-1 rounded-md border border-dashed px-2.5 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
            <Plus size={12} strokeWidth={1.9} /> Add field
          </span>
        </div>
        {/* Tabs */}
        <div className="absolute flex border-b" style={{ left: 18, top: 220, width: MAIN - 18, height: 36, borderColor: K.line }}>
          {['Description', 'Subtasks', 'Dependencies', 'Emails', 'Custom fields', 'Attachments', 'History'].map((l, i) => (
            <span key={l} className="relative flex items-center px-2.5 text-[13px]" style={{ color: i ? K.fg : K.pri, fontWeight: i ? 400 : 500 }}>
              {l}
              {!i && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
            </span>
          ))}
        </div>
        <div className="absolute flex items-center justify-between" style={{ left: 18, top: 272, width: MAIN - 18 }}>
          <span className="text-[13.5px] font-medium">Description</span>
          <span className="flex gap-3">
            <Sparkles size={14} strokeWidth={1.9} style={{ color: '#3B82F6' }} />
            <SquarePen size={14} strokeWidth={1.9} style={{ color: K.muted }} />
          </span>
        </div>
        <div className="absolute flex flex-col items-center text-center" style={{ left: 18, top: 330, width: MAIN - 18 }}>
          <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full" style={{ background: K.pri10, color: K.pri }}>
            <FileText size={20} strokeWidth={1.75} />
          </span>
          <span className="mt-3 text-[14px] font-semibold">No description yet.</span>
          <span className="mt-1 w-[200px] text-[12px] leading-[1.45]" style={{ color: K.muted }}>
            Add details to help the team understand this task.
          </span>
          <span className="mt-3 flex h-[34px] items-center rounded-md border bg-white px-3 text-[13px]" style={{ borderColor: K.line }}>
            Add description
          </span>
        </div>
        {/* Comments */}
        <div className="absolute overflow-hidden rounded-lg border bg-white" style={{ left: MAIN + 18, right: 16, top: 62, bottom: 16, borderColor: K.line }}>
          <div className="flex items-center justify-between border-b px-4" style={{ height: 50, borderColor: K.line }}>
            <span className="flex items-center gap-2 text-[13.5px] font-medium">
              <MessageCircle size={14} strokeWidth={1.9} /> Comments
            </span>
            <RefreshCw size={13} strokeWidth={1.9} style={{ color: K.muted }} />
          </div>
          <div className="absolute flex flex-col items-center text-center" style={{ left: 0, right: 0, top: 200 }}>
            <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full" style={{ background: K.pri10, color: K.pri }}>
              <MessageCircle size={20} strokeWidth={1.75} />
            </span>
            <span className="mt-3 text-[14px] font-semibold">No comments yet</span>
            <span className="mt-1 w-[200px] text-[12px] leading-[1.45]" style={{ color: K.muted }}>
              Be the first to add a comment on this task.
            </span>
          </div>
          <div className="absolute right-0 bottom-0 left-0 border-t" style={{ height: 150, borderColor: K.line }}>
            <div className="flex items-center gap-3.5 border-b px-4" style={{ height: 40, borderColor: K.line, color: K.muted, background: K.bg }}>
              {[Bold, Italic, Strikethrough, Code, Link, Smile, Paperclip, Expand].map((I, i) => (
                <I key={i} size={13} strokeWidth={1.9} />
              ))}
            </div>
            <div className="px-4 pt-3 text-[13px]" style={{ color: '#A8A29E' }}>
              Write a comment...
            </div>
            <div className="absolute right-3 bottom-3 left-4 flex items-center justify-between">
              <span className="text-[10.5px]" style={{ color: K.muted }}>
                Enter to send · Shift+Enter for new line
              </span>
              <span className="flex h-[30px] items-center gap-1.5 rounded-md px-3 text-[12px] font-medium text-white" style={{ background: K.pri, opacity: 0.8 }}>
                <Send size={12} strokeWidth={2} /> Send
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function TimeAppTaskScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<TaskSt>(TASK_START);
  const [sec, setSec] = useState(0);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<TaskSt>) => setSt((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Open the task from My Tasks
      await clickOn(s, R(), setCur, 'task-wr14', { travel: 800, hold: 0 });
      set({ hot: 'wr14' });
      await s.wait(300);
      await clickOn(s, R(), setCur, 'task-wr14', { travel: 100 });
      set({ open: true });
      await s.wait(1500);
      // The task's time menu
      await clickOn(s, R(), setCur, 'tmenu', { travel: 800 });
      set({ menu: true });
      await s.wait(2200);
      await clickOn(s, R(), setCur, 'tmenu', { travel: 200 });
      set({ menu: false });
      await s.wait(500);
      // ▶ starts the timer on this task
      await clickOn(s, R(), setCur, 'tplay', { travel: 500 });
      set({ running: true });
      setSec(0);
      for (let i = 1; i <= 3; i++) {
        await s.wait(1000);
        setSec(i);
      }
      let t = 3;
      for (let i = 0; i < 24; i++) {
        await s.wait(50);
        t = Math.round(t + (1520 - 3) / 24);
        setSec(t);
      }
      // The menu now counts the running time
      await clickOn(s, R(), setCur, 'tmenu', { travel: 500 });
      set({ menu: true });
      for (let i = 0; i < 3; i++) {
        await s.wait(1000);
        setSec((x) => x + 1);
      }
      await clickOn(s, R(), setCur, 'tmenu', { travel: 200 });
      set({ menu: false });
      await s.wait(400);
      // Close: the timer keeps running in the list and the top bar
      await clickOn(s, R(), setCur, 'tclose', { travel: 600 });
      set({ open: false, hot: null });
      for (let i = 0; i < 4; i++) {
        await s.wait(1000);
        setSec((x) => x + 1);
      }
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setSt(TASK_START);
        setSec(0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...TASK_START, open: true, running: true });
        setSec(1523);
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1200,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
          <Sidebar active="Tasks" />
          <Topbar running={st.running} sec={sec} project="Build pricing section" crumb="Tasks" />
          <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}>
            <ChevronLeft size={12} strokeWidth={2} />
          </span>
          <div className="absolute" style={{ left: SIDE, top: TOP, right: 0, bottom: 0 }}>
            <TasksPage hot={st.hot} running={st.running} sec={sec} />
          </div>
          <TaskModal st={st} sec={sec} />
        </div>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Shared bits for steps 2 and 3 ── */

function Box({ on, t }: { on: boolean; t?: string }) {
  return (
    <span
      data-t={t}
      className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-150"
      style={{ borderColor: on ? K.pri : '#C9C5BE', background: on ? K.pri : K.white }}
    >
      {on && <Check size={11} strokeWidth={3} color="#fff" />}
    </span>
  );
}

function SelBar({ on, label, children }: { on: boolean; label: ReactNode; children: ReactNode }) {
  return (
    <Collapse on={on} ms={300}>
      <div className="mt-3 flex h-[48px] items-center gap-2 rounded-md border px-3" style={{ borderColor: K.pri30, background: K.pri10 }}>
        <span className="mr-auto text-[12.5px] font-semibold">{label}</span>
        {children}
      </div>
    </Collapse>
  );
}

function BarBtn({ t, icon, l, green, red, hot }: { t?: string; icon: ReactNode; l: string; green?: boolean; red?: boolean; hot?: boolean }) {
  return (
    <span
      data-t={t}
      className="flex h-[32px] items-center gap-1.5 rounded-md border px-2.5 text-[12px] font-medium transition-opacity"
      style={{
        borderColor: green ? K.pri : red ? 'rgba(220,38,38,.3)' : K.line,
        background: green ? K.pri : K.white,
        color: green ? '#fff' : red ? '#B91C1C' : K.fg,
        opacity: hot ? 0.8 : 1,
      }}
    >
      {icon}
      {l}
    </span>
  );
}

function Dialog({ on, title, sub, children }: { on: boolean; title: string; sub: string; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 z-30 transition-opacity duration-200" style={{ background: 'rgba(28,25,23,.35)', opacity: on ? 1 : 0, pointerEvents: 'none' }} />
      <div
        className="absolute z-30 rounded-lg bg-white p-5"
        style={{ left: SIDE + (W - SIDE) / 2 - 200, top: 330, width: 400, opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(.97)', transition: 'opacity 200ms ease, transform 200ms ease', boxShadow: '0 24px 60px rgba(0,0,0,.2)' }}
      >
        <div className="flex items-start justify-between">
          <span className="text-[17px] font-semibold">{title}</span>
          <X size={15} strokeWidth={1.9} style={{ color: K.muted }} />
        </div>
        <div className="mt-2 text-[12px] leading-[1.45]" style={{ color: K.muted }}>
          {sub}
        </div>
        {children}
      </div>
    </>
  );
}

export function Shell2({ tab, children, overlay }: { tab: Tab; children: ReactNode; overlay?: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
      <Sidebar />
      <Topbar running={false} sec={0} project="" />
      <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}>
        <ChevronLeft size={12} strokeWidth={2} />
      </span>
      <div className="absolute" style={{ left: SIDE, top: TOP, right: 0, bottom: 0 }}>
        <TimePage added v={{ ...VIEW_START, tab }} body={children} />
      </div>
      {overlay}
    </div>
  );
}

function Ava2({ who, size = 22 }: { who: string; size?: number }) {
  const [bg, fg] = AVA[who[0]] ?? ['#DBEAFE', '#1D4ED8'];
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full font-semibold" style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.46 }}>
      {who[0]}
    </span>
  );
}

/* ── Step 2: Approve as a manager ── */

type Pend = { id: string; who: string; work: string; project: string; day: string; dur: number };
const PEND: Pend[] = [
  { id: 'p1', who: 'Emma Davis', work: 'Build pricing section', project: 'Website redesign', day: 'Dec 22', dur: 45 },
  { id: 'p2', who: 'Emma Davis', work: 'Homepage wireframes', project: 'Website redesign', day: 'Dec 22', dur: 135 },
  { id: 'p3', who: 'Noah Kim', work: 'Client feedback round', project: 'Website redesign', day: 'Dec 22', dur: 40 },
  { id: 'p4', who: 'Noah Kim', work: 'Pricing copy review', project: 'Website redesign', day: 'Dec 21', dur: 70 },
  { id: 'p5', who: 'Olivia Chen', work: 'Logo concepts round 2', project: 'Brand refresh', day: 'Dec 21', dur: 80 },
];
type ApSt = { by: 'Member' | 'Project'; menu: boolean; hotBy: string | null; sel: string[]; gone: string[]; hot: string | null; dlg: boolean; reason: string; focus: boolean };
const AP_START: ApSt = { by: 'Member', menu: false, hotBy: null, sel: [], gone: [], hot: null, dlg: false, reason: '', focus: false };

function ApprovePanel({ st }: { st: ApSt }) {
  const left = PEND.filter((p) => !st.gone.includes(p.id));
  const keyOf = (p: Pend) => (st.by === 'Member' ? p.who : p.project);
  const groups = [...new Set(left.map(keyOf))].map((k) => [k, left.filter((p) => keyOf(p) === k)] as const);
  const sel = left.filter((p) => st.sel.includes(p.id));
  const all = left.length > 0 && sel.length === left.length;
  const card = (l: string, v: string, info?: boolean) => (
    <div className="flex h-[62px] flex-1 flex-col justify-center rounded-md border px-3" style={{ borderColor: info ? 'rgba(59,130,246,.15)' : K.line, background: info ? '#EEF2F6' : K.bg }}>
      <span className="text-[11.5px]" style={{ color: K.muted }}>
        {l}
      </span>
      <span className="text-[17px] font-semibold tabular-nums" style={{ color: info ? K.info : K.fg }}>
        {v}
      </span>
    </div>
  );
  return (
    <Panel
      icon={<ListChecks size={15} strokeWidth={1.9} />}
      title="Approvals"
      sub="Submitted time entries waiting on your review, grouped for bulk approval."
      right={
        <span className="flex h-[34px] items-center gap-1.5 rounded-md border bg-white px-3 text-[12.5px] font-medium" style={{ borderColor: K.line }}>
          <Download size={13} strokeWidth={1.9} /> Export
        </span>
      }
    >
      <div className="mt-3 flex gap-2.5">
        {card('Pending entries', String(left.length))}
        {card('Members', String(new Set(left.map((p) => p.who)).size))}
        {card('Total hours pending', left.length ? dur(left.reduce((a, p) => a + p.dur, 0)) : '0m', true)}
      </div>
      <div className="relative mt-3 flex h-[44px] items-center gap-2 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.line }}>
        <span style={{ color: K.muted }}>Group by</span>
        <span data-t="groupby" className="flex h-[30px] w-[118px] items-center justify-between rounded-md border bg-white px-2.5 text-[12.5px]" style={{ borderColor: st.menu ? K.pri : K.line }}>
          {st.by} <ChevronDown size={13} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
        {left.length > 0 && (
          <span className="ml-auto flex items-center gap-2 pr-1" style={{ color: K.muted }}>
            <Box on={all} t="ap-all" /> Select all
          </span>
        )}
        {st.menu && (
          <div className="absolute z-20 rounded-md border bg-white p-1" style={{ left: 68, top: 40, width: 120, borderColor: K.line, boxShadow: '0 8px 20px rgba(0,0,0,.1)' }}>
            {(['Member', 'Project'] as const).map((o) => (
              <div key={o} data-t={`by-${o}`} className="flex h-[28px] items-center gap-1.5 rounded px-2 text-[12.5px]" style={{ background: st.hotBy === o ? K.soft : undefined }}>
                <span className="w-3">{st.by === o && <Check size={12} strokeWidth={2.2} />}</span>
                {o}
              </div>
            ))}
          </div>
        )}
      </div>
      <SelBar on={sel.length > 0} label={`${sel.length} selected: ${dur(sel.reduce((a, p) => a + p.dur, 0) || 1)}`}>
        <BarBtn icon={<X size={12} strokeWidth={2} />} l="Clear" />
        <BarBtn t="ap-reject" icon={<X size={12} strokeWidth={2} />} l="Reject" red hot={st.hot === 'ap-reject'} />
        <BarBtn t="ap-approve" icon={<Check size={12} strokeWidth={2.4} />} l={sel.length > 1 ? `Approve ${sel.length}` : 'Approve'} green hot={st.hot === 'ap-approve'} />
      </SelBar>
      {left.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full" style={{ background: K.pri10, color: K.pri }}>
            <ListChecks size={20} strokeWidth={1.75} />
          </span>
          <span className="mt-3 text-[13.5px] font-semibold">Nothing pending approval</span>
          <span className="mt-1 w-[230px] text-[12px]" style={{ color: K.muted }}>
            Submitted time entries waiting on your review will show up here.
          </span>
        </div>
      ) : (
        groups.map(([g, rows]) => (
          <div key={g} className="mt-3 overflow-hidden rounded-md border" style={{ borderColor: K.line }}>
            <div className="flex h-[38px] items-center gap-2 px-3" style={{ background: K.soft }}>
              {st.by === 'Member' ? <Ava2 who={g} /> : <span className="h-2 w-2 rounded-full" style={{ background: g === 'Brand refresh' ? '#F59E0B' : K.pri }} />}
              <span className="text-[13px] font-semibold">{g}</span>
              <span className="text-[11.5px]" style={{ color: K.muted }}>
                {rows.length} {rows.length > 1 ? 'entries' : 'entry'} · {dur(rows.reduce((a, p) => a + p.dur, 0))}
              </span>
            </div>
            {rows.map((p) => (
              <div key={p.id} className="flex items-center gap-3 border-t px-3 transition-colors duration-150" style={{ height: 40, borderColor: K.line, background: st.sel.includes(p.id) ? K.pri10 : undefined }}>
                <Box on={st.sel.includes(p.id)} t={`ap-${p.id}`} />
                <span className="w-[360px] truncate text-[13px] font-medium">{p.work}</span>
                <span className="flex w-[200px] items-center gap-1.5 text-[12px]" style={{ color: K.muted }}>
                  {st.by === 'Member' ? p.project : (
                    <>
                      <Ava2 who={p.who} size={18} /> {p.who}
                    </>
                  )}
                </span>
                <span className="w-[90px] text-[12px]" style={{ color: K.muted }}>
                  {p.day}, 2026
                </span>
                <span className="w-[70px] text-[13px] font-semibold">{dur(p.dur)}</span>
                <span className="text-[12px] font-medium" style={{ color: K.okEm }}>
                  Billable
                </span>
                <span className="ml-auto inline-flex h-[20px] items-center gap-1.5 rounded-full px-2 text-[11px] font-medium" style={{ background: 'rgba(245,158,11,.12)', color: '#9B5208' }}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" /> Submitted
                </span>
              </div>
            ))}
          </div>
        ))
      )}
    </Panel>
  );
}

const REASON = 'Please split this between the two pricing tasks.';

export function TimeAppApproveScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<ApSt>(AP_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<ApSt>) => setSt((v) => ({ ...v, ...o }));
  const pick = (id: string) => setSt((v) => ({ ...v, sel: [...v.sel, id] }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Group by Project, then back to Member
      await clickOn(s, R(), setCur, 'groupby');
      set({ menu: true });
      await s.wait(500);
      await clickOn(s, R(), setCur, 'by-Project', { travel: 400 });
      set({ by: 'Project', menu: false });
      await s.wait(1800);
      await clickOn(s, R(), setCur, 'groupby', { travel: 400 });
      set({ menu: true });
      await s.wait(400);
      await clickOn(s, R(), setCur, 'by-Member', { travel: 400 });
      set({ by: 'Member', menu: false });
      await s.wait(900);
      // Pick entries one by one, approve them together
      await clickOn(s, R(), setCur, 'ap-p1', { travel: 600 });
      pick('p1');
      await s.wait(400);
      await clickOn(s, R(), setCur, 'ap-p2', { travel: 350 });
      pick('p2');
      await s.wait(700);
      await clickOn(s, R(), setCur, 'ap-approve', { travel: 700 });
      set({ hot: 'ap-approve' });
      await s.wait(250);
      setSt((v) => ({ ...v, hot: null, gone: [...v.gone, 'p1', 'p2'], sel: [] }));
      await s.wait(1300);
      // Reject one, with a reason
      await clickOn(s, R(), setCur, 'ap-p4', { travel: 600 });
      pick('p4');
      await s.wait(600);
      await clickOn(s, R(), setCur, 'ap-reject', { travel: 600 });
      set({ dlg: true });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'reason', { travel: 500 });
      set({ focus: true });
      await s.type((v) => set({ reason: v }), REASON, 32);
      await s.wait(500);
      await clickOn(s, R(), setCur, 'dlg-reject', { travel: 500 });
      set({ dlg: false, focus: false });
      await s.wait(200);
      setSt((v) => ({ ...v, gone: [...v.gone, 'p4'], sel: [], reason: '' }));
      await s.wait(1300);
      // Approve everything left in bulk
      await clickOn(s, R(), setCur, 'ap-all', { travel: 700 });
      set({ sel: ['p3', 'p5'] });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'ap-approve', { travel: 700 });
      set({ hot: 'ap-approve' });
      await s.wait(250);
      setSt((v) => ({ ...v, hot: null, gone: PEND.map((p) => p.id), sel: [] }));
      await s.wait(600);
      setCur(CURSOR_HIDDEN);
      await s.wait(2200);
    },
    {
      reset: () => {
        setSt(AP_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...AP_START, gone: ['p1', 'p2', 'p4'] });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1200,
    },
  );

  const ready = st.reason.length > 3;
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell2
          tab="Approvals"
          overlay={
            <Dialog on={st.dlg} title="Reject time entry" sub="Noah Kim will see the reason and can fix the entry and submit it again.">
              <div className="mt-3 mb-1 text-[12px] font-medium">
                Reason <span style={{ color: '#B91C1C' }}>*</span>
              </div>
              <div
                data-t="reason"
                className="h-[72px] rounded-md border px-3 py-2 text-[13px]"
                style={{ borderColor: st.focus ? K.pri : K.line, boxShadow: st.focus ? `0 0 0 3px ${K.pri10}` : undefined }}
              >
                {st.reason || (!st.focus && <span style={{ color: '#A8A29E' }}>Tell them what to change</span>)}
                {st.focus && <Caret />}
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <span className="flex h-[34px] items-center rounded-md border px-3 text-[13px]" style={{ borderColor: K.line }}>
                  Cancel
                </span>
                <span data-t="dlg-reject" className="flex h-[34px] items-center rounded-md px-3 text-[13px] font-medium text-white transition-opacity" style={{ background: '#DC2626', opacity: ready ? 1 : 0.45 }}>
                  Reject
                </span>
              </div>
            </Dialog>
          }
        >
          <ApprovePanel st={st} />
        </Shell2>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 3: Billable Ledger → invoice ── */

export type LStatus = 'Not invoiced' | 'In draft invoice' | 'Invoiced' | "Won't bill";
export type LRow = { id: string; day: string; project: string; who: string; client: string; work: string; min: number; rate: number; st: LStatus };
const LROWS: LRow[] = [
  { id: 'l1', day: 'Dec 22, 2026', project: 'Website redesign', who: 'Emma Davis', client: 'Fabrikam GmbH', work: 'Homepage wireframes', min: 135, rate: 80, st: 'Not invoiced' },
  { id: 'l2', day: 'Dec 22, 2026', project: 'Website redesign', who: 'Noah Kim', client: 'Fabrikam GmbH', work: 'Client feedback round', min: 40, rate: 80, st: 'Not invoiced' },
  { id: 'l3', day: 'Dec 21, 2026', project: 'Brand refresh', who: 'Olivia Chen', client: 'Northwind Co.', work: 'Logo concepts', min: 80, rate: 72, st: 'Not invoiced' },
  { id: 'l4', day: 'Dec 18, 2026', project: 'CRM · Sofia Bennett', who: 'Emma Davis', client: '', work: 'Discovery call with Lumen Studio', min: 30, rate: 80, st: 'Not invoiced' },
  { id: 'l5', day: 'Dec 15, 2026', project: 'Website redesign', who: 'Emma Davis', client: 'Fabrikam GmbH', work: 'Sitemap and IA', min: 180, rate: 80, st: 'Invoiced' },
  { id: 'l6', day: 'Dec 12, 2026', project: 'Social media kit', who: 'Liam Garcia', client: 'Liam Garcia', work: 'Template set', min: 90, rate: 60, st: 'In draft invoice' },
  { id: 'l7', day: 'Dec 10, 2026', project: 'Brand refresh', who: 'Olivia Chen', client: 'Northwind Co.', work: 'Moodboard revisions', min: 45, rate: 72, st: "Won't bill" },
];
const ST_COL: Record<LStatus, [string, string]> = {
  'Not invoiced': [K.infoBg, K.info],
  'In draft invoice': ['rgba(245,158,11,.12)', '#9B5208'],
  Invoiced: [K.okBg, K.okEm],
  "Won't bill": [K.soft, K.muted],
};
const amt = (r: LRow) => (r.min / 60) * r.rate;
const usd = (n: number) => `USD ${n.toFixed(2)}`;
const CLIENT_OPTS = ['Lumen Studio', 'Fabrikam GmbH', 'Northwind Co.'];

export type LgSt = { filter: 'All' | LStatus; fMenu: boolean; fHot: string | null; sel: string[]; dlg: boolean; cMenu: boolean; cHot: string | null; client: string | null; assigned: boolean; busy: boolean; drafted: boolean };
const DRAFT_IDS = ['l1', 'l2', 'b1', 'b2', 'b3'];
export const LG_START: LgSt = { filter: 'All', fMenu: false, fHot: null, sel: [], dlg: false, cMenu: false, cHot: null, client: null, assigned: false, busy: false, drafted: false };

export function LedgerPanel({ st, data = LROWS, member }: { st: LgSt; data?: LRow[]; member?: { v: string | null; open: boolean; people: string[] } }) {
  const rows = data.map((r) => ({
    ...r,
    client: r.id === 'l4' && st.assigned ? 'Lumen Studio' : r.client,
    st: st.drafted && DRAFT_IDS.includes(r.id) ? ('In draft invoice' as LStatus) : r.st,
  }));
  const shown = rows.filter((r) => (st.filter === 'All' || r.st === st.filter) && (!member?.v || r.who === member.v));
  const sum = (s: LStatus) => rows.filter((r) => r.st === s).reduce((a, r) => a + amt(r), 0);
  const sel = rows.filter((r) => st.sel.includes(r.id));
  const C = { box: 12, day: 40, project: 150, who: 310, client: 460, work: 610, hrs: 850, rate: 915, amt: 1010, st: 1100 };
  return (
    <Panel
      icon={<DollarSign size={15} strokeWidth={1.9} />}
      title="Billable Ledger"
      sub="Billable hours across every project you have access to."
      right={
        <span className="flex items-center gap-2">
          <Seg items={['By client', 'All entries']} on="All entries" />
          <span className="flex h-[34px] items-center gap-1.5 rounded-md border bg-white px-3 text-[12.5px] font-medium" style={{ borderColor: K.line }}>
            <Download size={13} strokeWidth={1.9} /> Export
          </span>
        </span>
      }
    >
      <div className="mt-3 flex gap-2.5">
        {(['Not invoiced', 'In draft invoice', 'Invoiced', "Won't bill"] as LStatus[]).map((s) => (
          <div key={s} className="flex h-[58px] flex-1 flex-col justify-center rounded-md border px-3" style={{ borderColor: K.line }}>
            <span className="text-[11.5px]" style={{ color: K.muted }}>
              {s}
            </span>
            <span className="text-[17px] font-semibold tabular-nums transition-all duration-500">{s === 'Not invoiced' ? usd(sum(s)) : sum(s).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="relative mt-3 flex h-[46px] items-center gap-2 rounded-md border px-2 text-[12.5px]" style={{ borderColor: K.line }}>
        {['All projects', 'All clients', 'All team members'].map((l) => (
          <span
            key={l}
            data-t={l === 'All team members' ? 'lmember' : undefined}
            className="flex h-[32px] w-[150px] items-center justify-between rounded-md border bg-white px-2.5"
            style={{ borderColor: member?.open && l === 'All team members' ? K.pri : K.line, color: member?.v && l === 'All team members' ? K.fg : K.muted }}
          >
            {(l === 'All team members' && member?.v) || l} {l === 'All team members' ? <ChevronsUpDown size={13} strokeWidth={1.75} /> : <ChevronDown size={13} strokeWidth={1.75} />}
          </span>
        ))}
        {member?.open && (
          <div className="absolute z-20 overflow-hidden rounded-md border bg-white" style={{ left: 324, top: 42, width: 220, borderColor: K.line, boxShadow: '0 8px 20px rgba(0,0,0,.1)' }}>
            <div className="flex h-[49px] items-center gap-2 border-b px-6 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
              <Search size={16} strokeWidth={1.75} />
              All team members
            </div>
            <div className="p-1">
              {member.people.map((n, i) => (
                <div key={n} data-t={`lm-${n}`} className="flex h-12 items-center gap-2 rounded px-2" style={{ background: i ? undefined : '#EEECE8' }}>
                  <Ava2 who={n} size={30} />
                  <span className="text-[12px] leading-[18px]">
                    <span className="block font-medium">{n}</span>
                    <span className="block" style={{ color: K.muted }}>
                      {n.split(' ')[0].toLowerCase()}@brightline.example
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        <span data-t="lfilter" className="flex h-[32px] w-[130px] items-center justify-between rounded-md border bg-white px-2.5" style={{ borderColor: st.fMenu ? K.pri : K.line }}>
          {st.filter} <ChevronDown size={13} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
        <span className="flex h-[32px] items-center gap-1.5 rounded-md border bg-white px-2.5" style={{ borderColor: K.line, color: K.muted }}>
          <Calendar size={12} strokeWidth={1.9} /> Select a date
        </span>
        <span className="text-[11px]" style={{ color: K.muted }}>
          to
        </span>
        <span className="flex h-[32px] items-center gap-1.5 rounded-md border bg-white px-2.5" style={{ borderColor: K.line, color: K.muted }}>
          <Calendar size={12} strokeWidth={1.9} /> Select a date
        </span>
        {st.fMenu && (
          <div className="absolute z-20 rounded-md border bg-white p-1" style={{ left: 474, top: 42, width: 150, borderColor: K.line, boxShadow: '0 8px 20px rgba(0,0,0,.1)' }}>
            {(['All', 'Not invoiced', 'In draft invoice', 'Invoiced', "Won't bill"] as const).map((o) => (
              <div key={o} data-t={`lf-${o}`} className="flex h-[27px] items-center gap-1.5 rounded px-2 text-[12.5px]" style={{ background: st.fHot === o ? K.soft : undefined }}>
                <span className="w-3">{st.filter === o && <Check size={12} strokeWidth={2.2} />}</span>
                {o}
              </div>
            ))}
          </div>
        )}
      </div>
      <SelBar on={sel.length > 0} label={
        <>
          {sel.length} selected: <span style={{ color: K.pri }}>{usd(sel.reduce((a, r) => a + amt(r), 0))}</span>
        </>
      }>
        <BarBtn icon={<X size={12} strokeWidth={2} />} l="Clear" />
        <BarBtn icon={<Download size={12} strokeWidth={2} />} l="Export selected" />
        <BarBtn t="lg-assign" icon={<UsersRound size={12} strokeWidth={2} />} l="Assign client" />
        <BarBtn icon={<DollarSign size={12} strokeWidth={2} />} l="Set rate" />
        <BarBtn icon={<X size={12} strokeWidth={2} />} l="Don't bill" />
        <span data-t="lg-gen" className="flex h-[32px] items-center gap-1.5 rounded-md px-3 text-[12px] font-medium text-white" style={{ background: K.pri }}>
          {st.busy ? <Spinner size={12} /> : <FileText size={12} strokeWidth={2} />} Generate Invoice
        </span>
      </SelBar>
      <div className="relative mt-3 text-[10px] font-medium tracking-[.05em] uppercase" style={{ height: 30, color: K.muted }}>
        {(
          [
            ['Worked on', C.day],
            ['Project', C.project],
            ['Member', C.who],
            ['Client', C.client],
            ['Work', C.work],
            ['Hours', C.hrs],
            ['Rate', C.rate],
            ['Amount', C.amt],
            ['Status', C.st],
          ] as const
        ).map(([l, x]) => (
          <span key={l} className="absolute top-[8px]" style={{ left: x }}>
            {l}
          </span>
        ))}
      </div>
      {shown.map((r) => {
        const on = st.sel.includes(r.id);
        const [bg, fg] = ST_COL[r.st];
        return (
          <div key={r.id} className="relative border-t text-[12.5px] transition-colors duration-200" style={{ height: 38, borderColor: K.line, background: on ? K.pri10 : undefined }}>
            <span className="absolute top-1/2 -translate-y-1/2" style={{ left: C.box }}>
              <Box on={on} t={`lg-${r.id}`} />
            </span>
            <span className="absolute top-1/2 -translate-y-1/2" style={{ left: C.day, color: K.muted }}>
              {r.day}
            </span>
            <span className="absolute top-1/2 w-[150px] -translate-y-1/2 truncate" style={{ left: C.project, color: K.muted }}>
              {r.project}
            </span>
            <span className="absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5" style={{ left: C.who }}>
              <Ava2 who={r.who} size={20} /> {r.who}
            </span>
            <span className="absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5" style={{ left: C.client }}>
              {r.client ? (
                <>
                  <Ava2 who={r.client} size={20} /> {r.client}
                </>
              ) : (
                <span className="italic" style={{ color: '#B45309' }}>
                  No client
                </span>
              )}
            </span>
            <span className="absolute top-1/2 w-[230px] -translate-y-1/2 truncate" style={{ left: C.work, color: K.pri }}>
              {r.work}
            </span>
            <span className="absolute top-1/2 -translate-y-1/2" style={{ left: C.hrs }}>
              {dur(r.min)}
            </span>
            <span className="absolute top-1/2 -translate-y-1/2" style={{ left: C.rate }}>
              USD {r.rate.toFixed(2)}
            </span>
            <span className="absolute top-1/2 -translate-y-1/2 font-medium" style={{ left: C.amt }}>
              {usd(amt(r))}
            </span>
            <span className="absolute top-1/2 inline-flex h-[20px] -translate-y-1/2 items-center rounded-full px-2 text-[11px] font-medium transition-colors duration-500" style={{ left: C.st, background: bg, color: fg }}>
              {r.st}
            </span>
          </div>
        );
      })}
    </Panel>
  );
}

export function TimeAppLedgerScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<LgSt>(LG_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<LgSt>) => setSt((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // A row with no client: assign one
      await clickOn(s, R(), setCur, 'lg-l4');
      set({ sel: ['l4'] });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'lg-assign', { travel: 700 });
      set({ dlg: true });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'lg-client', { travel: 500 });
      set({ cMenu: true, cHot: CLIENT_OPTS[0] });
      await s.wait(600);
      await clickOn(s, R(), setCur, `lc-${CLIENT_OPTS[0]}`, { travel: 350 });
      set({ client: CLIENT_OPTS[0], cMenu: false, cHot: null });
      await s.wait(500);
      await clickOn(s, R(), setCur, 'lg-assign-ok', { travel: 500 });
      set({ dlg: false, assigned: true, sel: [] });
      await s.wait(1300);
      // Only what is not invoiced yet
      await clickOn(s, R(), setCur, 'lfilter', { travel: 700 });
      set({ fMenu: true, fHot: 'Not invoiced' });
      await s.wait(600);
      await clickOn(s, R(), setCur, 'lf-Not invoiced', { travel: 350 });
      set({ filter: 'Not invoiced', fMenu: false, fHot: null });
      await s.wait(1100);
      // Pick Fabrikam's rows and generate the invoice
      await clickOn(s, R(), setCur, 'lg-l1', { travel: 600 });
      set({ sel: ['l1'] });
      await s.wait(350);
      await clickOn(s, R(), setCur, 'lg-l2', { travel: 350 });
      set({ sel: ['l1', 'l2'] });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'lg-gen', { travel: 700 });
      set({ busy: true });
      await s.wait(1100);
      set({ busy: false, drafted: true, sel: [] });
      await s.wait(1400);
      // Back to all statuses: the rows now sit in a draft invoice
      await clickOn(s, R(), setCur, 'lfilter', { travel: 700 });
      set({ fMenu: true, fHot: 'All' });
      await s.wait(500);
      await clickOn(s, R(), setCur, 'lf-All', { travel: 350 });
      set({ filter: 'All', fMenu: false, fHot: null });
      await s.wait(600);
      setCur(CURSOR_HIDDEN);
      await s.wait(2400);
    },
    {
      reset: () => {
        setSt(LG_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...LG_START, assigned: true, drafted: true });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1200,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell2
          tab="Billable Ledger"
          overlay={
            <Dialog on={st.dlg} title="Assign a client to this row" sub="These hours are on CRM tasks, which have no project. Choose the client to bill.">
              <div className="relative mt-3">
                <div data-t="lg-client" className="flex h-[38px] items-center justify-between rounded-md border px-3 text-[13px]" style={{ borderColor: st.cMenu ? K.pri : K.line, color: st.client ? K.fg : K.muted }}>
                  <span className="flex items-center gap-2">
                    {st.client && <Ava2 who={st.client} size={20} />}
                    {st.client ?? 'Select a client'}
                  </span>
                  <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted }} />
                </div>
                {st.cMenu && (
                  <div className="absolute z-10 mt-1 w-full rounded-md border bg-white p-1" style={{ borderColor: K.line, boxShadow: '0 8px 20px rgba(0,0,0,.1)' }}>
                    {CLIENT_OPTS.map((c) => (
                      <div key={c} data-t={`lc-${c}`} className="flex h-[30px] items-center gap-2 rounded px-2 text-[13px]" style={{ background: st.cHot === c ? K.soft : undefined }}>
                        <Ava2 who={c} size={20} /> {c}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <span className="flex h-[34px] items-center rounded-md border px-3 text-[13px]" style={{ borderColor: K.line }}>
                  Cancel
                </span>
                <span data-t="lg-assign-ok" className="flex h-[34px] items-center rounded-md border px-3 text-[13px] font-medium transition-colors" style={{ borderColor: st.client ? K.pri : K.line, background: st.client ? K.pri : K.soft, color: st.client ? '#fff' : K.fg }}>
                  Assign
                </span>
              </div>
            </Dialog>
          }
        >
          <LedgerPanel st={st} />
        </Shell2>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}
