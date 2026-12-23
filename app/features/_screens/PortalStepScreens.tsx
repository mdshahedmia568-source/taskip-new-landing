'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  Activity,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Archive,
  ArrowUpDown,
  AtSign,
  Bold,
  Brain,
  Calendar,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheck,
  CircleDollarSign,
  Clock,
  Code,
  Columns3,
  Copy,
  Download,
  Ellipsis,
  Eye,
  FileText,
  Filter,
  Flag,
  FolderInput,
  Forward,
  Globe,
  Hash,
  Heading1,
  Heading2,
  Heading3,
  Inbox,
  Info,
  Italic,
  Layers,
  Link,
  List,
  ListChecks,
  ListOrdered,
  ListTodo,
  Mail,
  MailOpen,
  MailX,
  Maximize,
  MessageSquareText,
  MessagesSquare,
  Mic,
  Paperclip,
  Pencil,
  Pilcrow,
  Pin,
  Plus,
  Printer,
  Receipt,
  RefreshCw,
  Reply,
  Rows3,
  ScanEye,
  Search,
  Send,
  Settings,
  Smile,
  Sparkles,
  SquareKanban,
  SquarePen,
  Star,
  Strikethrough,
  Table2,
  Tag,
  Trash2,
  TrendingUp,
  Type,
  Underline,
  Upload,
  Users,
  Volume2,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react';
import { Caret, CURSOR_HIDDEN, Spinner, at, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, K, type IconT } from './ServiceAppScreens';
import { Avatar, Label, Mark, Meter, P, PBtn, Paper, PublicInvoice, SettingsNav, SettingsPage, Stage, pa, scrolled, type Pay } from './PortalAppParts';
import { ClientDash } from './PortalAppScreens';

/*
 * "How Client Portal Works in Taskip": the four steps, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: Projects and a project's page, Emails and
 * Discussions, an invoice and its public payment page, and Settings → Workspace → General.
 * Positions, sizes, colours and copy were read off those pages. Names, projects, messages
 * and numbers are sample data.
 */

const useCur = () => useState<CursorState>(CURSOR_HIDDEN);
const INPUT = '#C7C3BD';
const FLAG = { Medium: '#3C83F6', Low: '#21C45D', High: '#F59F0A' };
type Prio = keyof typeof FLAG;
const cap = 'text-[10.5px] leading-4 font-medium tracking-[.06em] uppercase whitespace-nowrap';

/* ── 1. Projects: the list, a project's board and its overview ── */

type Row = { name: string; who: string[]; prio: Prio; pct: number; time: string; status: 'Working' | 'Draft'; health: number; team: string[] };
const ROWS: Row[] = [
  { name: 'Website Redesign', who: ['Emma Davis'], prio: 'Medium', pct: 29, time: '01 Dec 2026 – 28 Dec 2026', status: 'Working', health: 5, team: ['Olivia Reed', 'Noah Kim', 'Lucas Hart'] },
  { name: 'Brand Identity Package', who: ['Liam Carter'], prio: 'Medium', pct: 64, time: '20 Nov 2026 – 15 Jan 2027', status: 'Working', health: 4, team: ['Olivia Reed', 'Sofia Lane'] },
  { name: 'SEO Audit', who: [], prio: 'Low', pct: 25, time: '20 Dec 2026 – —', status: 'Draft', health: 5, team: ['Sofia Lane'] },
  { name: 'Mobile App Development', who: ['Emma Davis', 'Liam Carter'], prio: 'High', pct: 0, time: '—', status: 'Working', health: 5, team: ['Lucas Hart', 'Noah Kim', 'Sofia Lane'] },
];
const HEADS: [string, number][] = [
  ['Project', 160],
  ['Client', 431],
  ['Program', 510],
  ['Manager', 620],
  ['Priority', 741],
  ['Progress', 887],
  ['Timeline', 1020],
  ['Status', 1168],
  ['Health', 1312],
  ['Team', 1414],
];
const Box = () => <span className="block h-4 w-4 rounded border" style={{ borderColor: INPUT }} />;
const Faces = ({ who, size }: { who: string[]; size?: number }) => (
  <span className="flex -space-x-1.5">
    {who.map((n) => (
      <Avatar key={n} name={n} size={size} />
    ))}
  </span>
);

function ProjectsList({ hot }: { hot: boolean }) {
  const tool = (x: number, w: number, node: ReactNode, on?: boolean) => (
    <At x={x} y={152} w={w} h={36} className="flex items-center gap-1.5 rounded-[7px] border px-3 text-[13px] font-medium whitespace-nowrap" style={{ borderColor: on ? pa(40) : K.line, background: on ? pa(5) : '#fff', color: on ? P : K.fg }}>
      {node}
    </At>
  );
  const top = (x: number, w: number, I: IconT, l: string, primary?: boolean) => (
    <At x={x} y={93}>
      <PBtn h={34} w={w} primary={primary} style={{ borderRadius: 8 }}>
        <I size={15} strokeWidth={1.75} />
        {l}
      </PBtn>
    </At>
  );
  const page = 'absolute flex h-7 w-7 items-center justify-center rounded-md border';
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={92} y={93} className="flex items-center gap-2 text-[24px] leading-[34px] font-semibold">
        Projects
        <span className="rounded-full px-2 text-[12px] leading-5 font-medium" style={{ background: K.soft, color: K.muted }}>
          4
        </span>
      </At>
      {top(1132, 97, TrendingUp, 'Insights')}
      {top(1237, 82, TrendingUp, 'Profit')}
      {top(1327, 108, Receipt, 'Expenses')}
      {top(1443, 137, Plus, 'Create Project', true)}
      <At x={92} y={139} w={1488} h={378} className="rounded-lg bg-white" />
      {tool(
        104,
        236,
        <span className="flex items-center gap-2 font-normal" style={{ color: K.muted }}>
          <Search size={15} strokeWidth={1.75} />
          Search projects
        </span>,
      )}
      {tool(
        349,
        75,
        <>
          <Filter size={14} strokeWidth={1.75} />
          Filter
        </>,
      )}
      {tool(
        432,
        70,
        <>
          <ArrowUpDown size={14} strokeWidth={1.75} />
          Sort
        </>,
      )}
      {tool(
        510,
        147,
        <>
          <Rows3 size={14} strokeWidth={1.75} />
          Group: Category
        </>,
        true,
      )}
      {tool(
        665,
        99,
        <>
          <Columns3 size={14} strokeWidth={1.75} />
          Columns
        </>,
      )}
      <At x={104} y={201} w={1464} h={36} className="border-y" style={{ borderColor: K.line }} />
      <At x={418} y={201} w={1} h={257} style={{ background: K.line }} />
      <At x={116} y={211}>
        <Box />
      </At>
      {HEADS.map(([l, x], i) => (
        <At key={l} x={x} y={211} className={`flex items-center gap-1 ${cap}`} style={{ color: K.muted }}>
          {l}
          {[0, 4, 5, 6, 7].includes(i) && <ArrowUpDown size={11} strokeWidth={1.75} />}
        </At>
      ))}
      <At x={104} y={237} w={1464} h={44} className="flex items-center gap-2 border-b px-3 text-[13px] font-medium" style={{ borderColor: K.line }}>
        <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
        No category
        <span className="rounded-full px-2 text-[11px] leading-[18px]" style={{ background: K.soft, color: K.muted }}>
          4
        </span>
      </At>
      {ROWS.map((r, i) => {
        const y = 281 + i * 44;
        const dash = <span style={{ color: K.muted }}>—</span>;
        const cell = (x: number, node: ReactNode) => (
          <At x={x} y={y} h={44} className="flex items-center text-[12.5px] whitespace-nowrap">
            {node}
          </At>
        );
        const chip = 'flex h-6 items-center gap-1.5 rounded-full border px-2.5 font-medium';
        return (
          <div key={r.name}>
            <At x={104} y={y} w={1464} h={44} t={`row-${i}`} className="border-b transition-colors" style={{ borderColor: K.line, background: hot && !i ? K.soft : undefined }} />
            {cell(116, <Box />)}
            {cell(160, <span className="text-[14px] font-medium">{r.name}</span>)}
            {cell(431, r.who.length ? <Faces who={r.who} /> : dash)}
            {cell(510, dash)}
            {cell(620, i ? dash : <Avatar name="Olivia Reed" />)}
            {cell(
              741,
              <span className={chip} style={{ borderColor: K.line, color: K.muted }}>
                <Flag size={14} strokeWidth={1.75} style={{ color: FLAG[r.prio] }} />
                {r.prio}
                <ChevronDown size={12} />
              </span>,
            )}
            {cell(
              887,
              <span className="flex items-center gap-2.5">
                <Meter v={r.pct} className="w-[63px]" />
                {r.pct}%
              </span>,
            )}
            {cell(1020, <span className="w-[140px] truncate">{r.time}</span>)}
            {cell(
              1168,
              <span className={chip} style={{ borderColor: K.line }}>
                <span className="h-2 w-2 rounded-full" style={{ background: r.status === 'Working' ? FLAG.Medium : K.muted }} />
                {r.status}
                <ChevronDown size={12} style={{ color: K.muted }} />
              </span>,
            )}
            {cell(
              1312,
              <span className="leading-4">
                On track
                <span className="mt-1 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="h-1.5 w-3 rounded-[2px]" style={{ background: n <= r.health ? '#21C45D' : K.soft }} />
                  ))}
                </span>
              </span>,
            )}
            {cell(1426, <Faces who={r.team} />)}
            {cell(1533, <Ellipsis size={16} strokeWidth={1.75} style={{ color: K.muted }} />)}
          </div>
        );
      })}
      <At x={116} y={467} h={28} className="flex items-center text-[12.5px]" style={{ color: K.muted }}>
        1–4 of 4
      </At>
      <At x={1248} y={467} w={148} h={28} className="flex items-center justify-between text-[12.5px]" style={{ color: K.muted }}>
        Rows per page
        <span className="flex h-7 items-center justify-between rounded-md border px-2 font-medium" style={{ width: 53, borderColor: K.line, color: K.fg }}>
          15
          <ChevronDown size={14} />
        </span>
      </At>
      <At x={0} y={467} className="text-[12.5px]" style={{ color: K.muted }}>
        {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
          <span key={i} className={page} style={{ left: 1412 + i * 32, borderColor: I ? K.line : 'transparent', background: I ? undefined : K.soft, color: K.fg }}>
            {I ? <I size={14} /> : <b className="font-semibold">1</b>}
          </span>
        ))}
      </At>
    </div>
  );
}

const TABS: [string, IconT][] = [
  ['Tasks', SquareKanban],
  ['Calendar', Calendar],
  ['Gantt', ListTodo],
  ['Backlog', Layers],
  ['Timesheet', Clock],
  ['Inbox', MessageSquareText],
  ['Feedback', Inbox],
  ['Milestones', Flag],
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

function TeamHead({ tab, more, pct }: { tab: string; more: boolean; pct: number }) {
  return (
    <>
      <At x={100} y={89} className="flex items-center gap-2.5 text-[21px] leading-[25px] font-semibold whitespace-nowrap">
        Website Redesign
        <span className="rounded px-[5px] font-mono text-[12px] leading-[22px] font-normal" style={{ background: 'rgba(242,241,237,.6)', color: K.muted }}>
          WR
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(60,131,246,.2)', color: K.info }}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#3C83F6' }} />
          Working
          <ChevronDown size={12} className="ml-1" />
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: '#21C45D' }}>
          On track <span>100</span>
        </span>
        <span className="flex h-6 items-center gap-1 rounded-full border px-2.5 text-[12px] font-medium" style={{ borderColor: K.line, color: K.muted }}>
          <Flag size={14} strokeWidth={1.75} style={{ color: FLAG.Medium }} />
          Medium
          <ChevronDown size={12} />
        </span>
      </At>
      <At x={100} y={119} className="flex items-center gap-2 text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        Website Redesign
        <span className="h-[3px] w-[3px] rounded-full" style={{ background: K.line }} />
        <span className="flex items-center gap-1">
          <CalendarDays size={12} strokeWidth={1.75} />
          01 Dec 2026 – 28 Dec 2026
        </span>
      </At>
      <At x={1159} y={92} className={cap} style={{ color: K.muted }}>
        Progress
      </At>
      <At x={1159} y={120} w={104}>
        <Meter v={pct} h={5} />
      </At>
      <At x={1271} y={113} className="text-[12px] leading-[18px] font-medium">
        {pct}%
      </At>
      <At x={1318} y={94} w={1} h={34} style={{ background: K.line }} />
      <At x={1340} y={91} className={cap} style={{ color: K.muted }}>
        Project Lead
      </At>
      <At x={1340} y={111}>
        <Avatar name="Olivia Reed" size={22} />
      </At>
      <At x={1442} y={94} w={1} h={34} style={{ background: K.line }} />
      <At x={1464} y={91} className={cap} style={{ color: K.muted }}>
        Members
      </At>
      <At x={1464} y={111}>
        <Faces who={['Noah Kim', 'Lucas Hart']} size={22} />
      </At>
      <At x={1540} y={100} w={32} h={32} className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line }}>
        <Ellipsis size={13} />
      </At>
      <At x={100} y={149} w={1472} h={37} className="flex overflow-hidden border-b text-[13px] whitespace-nowrap" style={{ borderColor: K.line }}>
        {[...TABS, ...(more ? MORE : [])].map(([l, I]) => (
          <span key={l} data-t={`tab-${l}`} className="flex h-[36px] shrink-0 items-center gap-1.5 border-b-2 px-[11px]" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? P : K.muted, fontWeight: l === tab ? 500 : 400 }}>
            <I size={15} strokeWidth={1.75} />
            {l}
            {l === 'Backlog' && (
              <span className="rounded-full px-1.5 text-[11px] leading-[17px] font-semibold" style={{ background: P, color: K.onPri }}>
                6
              </span>
            )}
          </span>
        ))}
        <span data-t="more" className="flex h-[36px] shrink-0 items-center gap-1.5 px-[11px]" style={{ color: K.muted }}>
          {more ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
          {more ? 'See less' : 'See more'}
        </span>
      </At>
      {!more && (
        <At x={1480} y={153} w={91} h={28} className="flex items-center justify-between rounded-[7px] border px-2.5 text-[12.5px]" style={{ borderColor: K.line, color: K.muted }}>
          All tasks
          <ChevronDown size={14} />
        </At>
      )}
    </>
  );
}

type Task = { id: string; t: string; col: number; date?: string; prio: Prio; who: string; status: string };
const S_DOT: Record<string, string> = { 'To Do': K.muted, 'In Progress': '#3C83F6', Review: '#F59F0A', Done: '#21C45D' };
const STAGES: [string, string][] = [
  ['Planning', '#00B389'],
  ['Design', '#3C83F6'],
  ['Review', '#F59F0A'],
  ['Completed', '#21C45D'],
  ['Support', '#706B66'],
];
const TASKS: Task[] = [
  { id: 'WR-6', t: 'Write the homepage copy', col: 0, date: '20 Dec → 27 Dec', prio: 'Medium', who: 'Sofia Lane', status: 'To Do' },
  { id: 'WR-7', t: 'Contact form setup', col: 0, date: '26 Dec → 28 Dec', prio: 'Low', who: 'Lucas Hart', status: 'To Do' },
  { id: 'WR-5', t: 'Services page design', col: 1, date: '18 Dec → 26 Dec', prio: 'Medium', who: 'Olivia Reed', status: 'In Progress' },
  { id: 'WR-3', t: 'Mobile layouts', col: 1, date: '21 Dec → 28 Dec', prio: 'Medium', who: 'Noah Kim', status: 'In Progress' },
  { id: 'WR-4', t: 'Homepage design', col: 2, date: '14 Dec → 24 Dec', prio: 'High', who: 'Olivia Reed', status: 'Review' },
  { id: 'WR-1', t: 'Project brief and sitemap', col: 3, date: '01 Dec → 04 Dec', prio: 'Medium', who: 'Noah Kim', status: 'Done' },
  { id: 'WR-2', t: 'Brand moodboard', col: 3, date: '05 Dec → 11 Dec', prio: 'Low', who: 'Olivia Reed', status: 'Done' },
];
const MOVER = 'WR-4';
const PITCH = 322;

function TaskCard({ t, drag }: { t: Task; drag: number }) {
  const done = t.status === 'Done';
  const pill = 'flex h-6 items-center gap-1 rounded-full border px-2 text-[12px] font-medium';
  return (
    <div
      data-t={t.id}
      className="relative mb-2 rounded-lg border px-3 pt-2.5"
      style={{
        height: 132,
        borderColor: K.line,
        background: K.bg,
        transform: drag ? `translateX(${drag > 1 ? PITCH : 0}px) rotate(1.5deg)` : undefined,
        transition: drag ? 'transform 650ms cubic-bezier(.45,.05,.25,1)' : undefined,
        boxShadow: drag ? '0 12px 28px rgba(0,0,0,.16)' : undefined,
      }}
    >
      <span className="rounded px-1.5 font-mono text-[11px] leading-[18px]" style={{ background: K.soft, color: K.muted }}>
        {t.id}
      </span>
      <div className="mt-1.5 flex items-center gap-1.5 text-[15px] leading-[21px] font-medium" style={{ color: done ? K.muted : K.fg }}>
        <CircleCheck size={16} strokeWidth={1.75} style={{ color: done ? '#21C45D' : K.muted }} />
        <span className="truncate">{t.t}</span>
      </div>
      <div className="mt-1 flex items-center gap-1 text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        <CalendarDays size={13} strokeWidth={1.75} />
        {t.date}
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className={pill} style={{ borderColor: K.line }}>
          <span className="h-2 w-2 rounded-full" style={{ background: S_DOT[t.status] }} />
          {t.status}
          <ChevronDown size={12} style={{ color: K.muted }} />
        </span>
        <span className={pill} style={{ borderColor: K.line }}>
          <Flag size={13} strokeWidth={1.75} style={{ color: FLAG[t.prio] }} />
          <ChevronDown size={12} style={{ color: K.muted }} />
        </span>
        <span className={pill} style={{ borderColor: K.line, color: K.muted }}>
          <Eye size={13} strokeWidth={1.75} />1
        </span>
        <span className="ml-auto">
          <Avatar name={t.who} />
        </span>
      </div>
    </div>
  );
}

function TeamBoard({ moved, drag }: { moved: boolean; drag: number }) {
  const tool = (x: number, w: number, node: ReactNode) => (
    <At x={x} y={196} w={w} h={32} className="flex items-center gap-1.5 rounded-[7px] border px-2.5 text-[13px] whitespace-nowrap" style={{ borderColor: K.line, background: K.bg }}>
      {node}
    </At>
  );
  const list = TASKS.map((t) => (t.id === MOVER && moved ? { ...t, col: 3, status: 'Done' } : t));
  return (
    <>
      <At x={100} y={196} w={236} h={32} className="flex items-center rounded-[7px] border px-0.5 text-[13px]" style={{ background: 'rgba(242,241,237,.6)', borderColor: K.line, color: K.muted }}>
        {(
          [
            ['Kanban', SquareKanban],
            ['List', List],
            ['Table', Table2],
          ] as const
        ).map(([l, I], i) => (
          <span key={l} className="flex h-7 flex-1 items-center justify-center gap-1.5 rounded-[5px]" style={i ? undefined : { background: K.bg, color: K.fg, fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,.06)' }}>
            <I size={15} strokeWidth={1.75} />
            {l}
          </span>
        ))}
      </At>
      {tool(
        343,
        236,
        <span className="flex items-center gap-2" style={{ color: K.muted }}>
          <Search size={14} strokeWidth={1.75} />
          Search tasks…
        </span>,
      )}
      {tool(
        587,
        73,
        <b className="flex items-center gap-1.5 font-medium">
          <Filter size={14} strokeWidth={1.75} />
          Filter
        </b>,
      )}
      {tool(
        668,
        126,
        <>
          <Rows3 size={14} strokeWidth={1.75} style={{ color: K.muted }} />
          <span style={{ color: K.muted }}>Group:</span>
          <b className="font-medium">Stage</b>
        </>,
      )}
      {tool(
        802,
        136,
        <>
          <Columns3 size={14} strokeWidth={1.75} />
          Manage stages
        </>,
      )}
      {tool(
        946,
        90,
        <>
          <ListChecks size={14} strokeWidth={1.75} />
          Fields…
        </>,
      )}
      <At x={1453} y={203} className="text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        Select all
      </At>
      <At x={1521} y={203} className="text-[12.5px] leading-[19px] whitespace-nowrap" style={{ color: K.muted }}>
        13 tasks
      </At>
      {STAGES.map(([l, dot], c) => {
        const col = list.filter((t) => t.col === c).sort((a, b) => Number(b.id === MOVER) - Number(a.id === MOVER));
        return (
          <At key={l} x={100 + c * PITCH} y={238} w={308} h={693} className="rounded-[10px] border px-[7px]" style={{ background: K.soft, borderColor: K.line, zIndex: drag && c === 2 ? 5 : undefined }}>
            <div className="-mx-[7px] mb-[9px] flex h-[37px] items-center gap-2 border-b px-3 text-[13.5px] font-semibold" style={{ borderColor: K.line }}>
              <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
              {l}
              <span className="flex-1 text-[12px] font-normal" style={{ color: K.muted }}>
                {col.length}
              </span>
              <Plus size={15} strokeWidth={1.75} style={{ color: K.muted }} />
              <ChevronLeft size={15} strokeWidth={1.75} style={{ color: K.muted }} />
            </div>
            {col.map((t) => (
              <TaskCard key={t.id} t={t} drag={t.id === MOVER ? drag : 0} />
            ))}
            {col.length === 0 && (
              <div className="flex h-[53px] items-center justify-center rounded-lg border border-dashed text-[12.5px]" style={{ borderColor: K.line, color: K.muted }}>
                No tasks yet
              </div>
            )}
            <div className="absolute flex h-8 items-center gap-1.5 text-[13px]" style={{ left: 14, bottom: 6, color: K.muted }}>
              <Plus size={14} strokeWidth={1.75} />
              Add task
            </div>
          </At>
        );
      })}
    </>
  );
}

const TILES: [string, string, string, string][] = [
  ['In progress', '2', 'Working & review', K.info],
  ['Overdue', '0', 'On schedule', K.fg],
  ['Due in 7 days', '4', 'Upcoming deadlines', K.fg],
  ['Time tracked', '42h', '36h billable', K.fg],
];
const HEALTH: [string, string][] = [
  ['Overdue tasks', 'No overdue tasks.'],
  ['Schedule', 'On schedule.'],
  ['Budget', 'No budget set.'],
  ['Activity', 'Active today.'],
  ['Client requests waiting', 'No client requests waiting.'],
];
const BY_STAGE: [number, number, number][] = [
  [2, 29, 0],
  [2, 29, 0],
  [0, 0, 0],
  [3, 43, 3],
  [0, 0, 0],
];

export function TeamOverview({ drawn, y }: { drawn: boolean; y: number }) {
  const len = 2 * Math.PI * 41;
  const card = 'rounded-[14px] border';
  return (
    <div className="absolute overflow-hidden" style={{ left: 73, right: 0, top: 187, bottom: 0 }}>
      <div className="absolute" style={{ left: -73, top: -187, ...scrolled(y) }}>
        <At x={99} y={208} w={1469} h={156} className={`${card} flex overflow-hidden`} style={{ borderColor: K.line, background: K.bg }}>
          <span className="flex items-center gap-5 pl-[22px]" style={{ width: 537, background: '#E8E6E1' }}>
            <span className="relative flex h-24 w-24 items-center justify-center text-[17px] font-semibold">
              <svg className="absolute inset-0" width={96} height={96}>
                <circle cx={48} cy={48} r={41} fill="none" stroke={K.soft} strokeWidth={11} />
                <circle cx={48} cy={48} r={41} fill="none" stroke={P} strokeWidth={11} strokeLinecap="round" strokeDasharray={`${drawn ? len * 0.43 : 0} ${len}`} transform="rotate(-90 48 48)" style={{ transition: 'stroke-dasharray 1s ease-out' }} />
              </svg>
              43%
            </span>
            <span>
              <span className={`block ${cap}`} style={{ color: K.muted }}>
                Project progress
              </span>
              <span className="mt-1.5 flex items-baseline gap-2 text-[17px] leading-[26px] font-semibold">
                3 of 7 tasks completed
                <span className="text-[12.5px] font-normal" style={{ color: K.muted }}>
                  · 6 in backlog
                </span>
              </span>
              <span className="mt-2.5 flex">
                <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: '#21C45D' }}>
                  On track <span>100</span>
                </span>
              </span>
            </span>
          </span>
          {TILES.map(([l, v, s, c]) => (
            <span key={l} className="flex-1 border-l pt-[18px] pl-5" style={{ borderColor: K.line }}>
              <span className="block text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
                {l}
              </span>
              <span className="mt-[7px] mb-[5px] block text-[26px] leading-[27px] font-semibold" style={{ color: c }}>
                {v}
              </span>
              <span className="block text-[11.5px] leading-4" style={{ color: K.muted }}>
                {s}
              </span>
            </span>
          ))}
        </At>
        <At x={99} y={379} w={1469} h={427} className={card} style={{ borderColor: K.line, background: K.bg }}>
          <div className="flex h-[49px] items-center justify-between border-b px-5 text-[14px] font-semibold" style={{ borderColor: K.line }}>
            Health
            <span className="text-[12.5px] font-normal" style={{ color: K.muted }}>
              Updated just now
            </span>
          </div>
          <div className="absolute flex items-center gap-2.5 text-[20px] font-semibold" style={{ left: 21, top: 65 }}>
            <span className="flex h-6 items-center rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: '#21C45D' }}>
              On track
            </span>
            100
          </div>
          <span className="absolute" style={{ right: 20, top: 64 }}>
            <PBtn h={28} w={109} style={{ borderRadius: 6, fontSize: 12 }}>
              <RefreshCw size={15} strokeWidth={1.75} />
              Recompute
            </PBtn>
          </span>
          {HEALTH.map(([l, note], i) => (
            <div key={l} className="absolute" style={{ left: 20, right: 20, top: 109 + i * 63 }}>
              <div className="flex justify-between text-[12.5px] leading-[19px] font-medium">
                {l}
                <span className="text-[11px] font-normal" style={{ color: K.muted }}>
                  0
                </span>
              </div>
              <div className="mt-1 h-1.5 rounded-full" style={{ background: K.soft }} />
              <div className="mt-1 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                {note}
              </div>
            </div>
          ))}
        </At>
        <At x={99} y={820} w={1469} h={243} className={card} style={{ borderColor: K.line, background: K.bg }}>
          <div className="flex h-[49px] items-center justify-between border-b px-5 text-[14px] font-semibold" style={{ borderColor: K.line }}>
            Work by stage
            <span className="text-[12.5px] font-normal" style={{ color: K.muted }}>
              5 stages · 7 tasks
            </span>
          </div>
          {BY_STAGE.map(([n, pct, ok], i) => {
            const c = i === 3 ? '#21C45D' : K.muted;
            return (
              <div key={i} className="absolute rounded-[11px] px-4 pt-[15px]" style={{ left: 21 + i * 287.6, top: 64, width: 276, height: 128, background: `color-mix(in srgb, ${c} 15%, transparent)` }}>
                <div className="flex items-center gap-2 text-[13.5px] leading-[18px] font-medium">
                  <span className="h-2 w-2 rounded" style={{ background: c }} />
                  {STAGES[i][0]}
                </div>
                <div className="mt-3 flex items-baseline gap-1.5 text-[26px] leading-[26px] font-semibold">
                  {n}
                  <span className="text-[12px] font-normal" style={{ color: K.muted }}>
                    {pct}% of project
                  </span>
                </div>
                <span className="mt-3 block h-1 overflow-hidden rounded-full" style={{ background: `color-mix(in srgb, ${K.muted} 20%, transparent)` }}>
                  <span className="block h-full rounded-full" style={{ width: drawn && n ? `${(ok / n) * 100}%` : 0, background: c, transition: 'width 900ms ease-out' }} />
                </span>
                <div className="mt-2 text-[11.5px] leading-4" style={{ color: K.muted }}>
                  {ok} of {n} completed
                </div>
              </div>
            );
          })}
          <div className="absolute text-[12px]" style={{ left: 21, bottom: 16, color: K.muted }}>
            6 in backlog
          </div>
        </At>
      </div>
    </div>
  );
}

type ProgSt = { page: 'list' | 'Tasks' | 'Overview'; hot: boolean; drag: number; moved: boolean; more: boolean; drawn: boolean; y: number };
const PROG: ProgSt = { page: 'list', hot: false, drag: 0, moved: false, more: false, drawn: false, y: 0 };
const PROG_END: ProgSt = { ...PROG, page: 'Overview', moved: true, more: true, drawn: true };

export function PortalProgressScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ProgSt>(PROG_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ProgSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(1400);
      await clickOn(k, ref.current, setCur, 'row-0', { dx: -620 });
      set({ hot: true });
      await k.wait(250);
      set({ page: 'Tasks', hot: false });
      await k.wait(1200);
      const a = at(ref.current, MOVER, -40);
      setCur({ ...a, down: false, shown: true });
      await k.wait(750);
      setCur({ ...a, down: true, shown: true });
      set({ drag: 1 });
      await k.wait(250);
      setCur({ x: a.x + PITCH, y: a.y, down: true, shown: true });
      set({ drag: 2 });
      await k.wait(720);
      setCur({ x: a.x + PITCH, y: a.y, down: false, shown: true });
      set({ drag: 0, moved: true });
      await k.wait(1500);
      await clickOn(k, ref.current, setCur, 'more');
      set({ more: true });
      await k.wait(550);
      await clickOn(k, ref.current, setCur, 'tab-Overview', { travel: 350 });
      set({ page: 'Overview' });
      await k.wait(100);
      set({ drawn: true });
      await k.wait(2300);
      set({ y: 150 });
      await k.wait(2800);
    },
    {
      reset: () => {
        setS(PROG);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(PROG_END),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={s.page === 'list' ? ['Projects'] : ['Projects', 'Website Redesign']} cur={cur}>
        {s.page === 'list' ? (
          <ProjectsList hot={s.hot} />
        ) : (
          <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
            <TeamHead tab={s.page} more={s.more} pct={s.moved ? 43 : 29} />
            {s.page === 'Tasks' ? <TeamBoard moved={s.moved} drag={s.drag} /> : <TeamOverview drawn={s.drawn} y={s.y} />}
          </div>
        )}
      </Stage>
    </div>
  );
}

/* ── 2. Emails and Discussions ── */

const ME = 'Noah Kim';
const MY_MAIL = 'noah@brightline.example';
const FOLDERS: [string, IconT][] = [
  ['Inbox', Inbox],
  ['Favorites', Star],
  ['Sent', Send],
  ['Drafts', Pencil],
  ['Outbox', Clock],
  ['Archive', Archive],
  ['Trash', Trash2],
  ['Spam', MailX],
];
const MAILS: [string, string, string, boolean][] = [
  ['Emma Davis', 'Feedback on the homepage draft', '5m ago', true],
  ['Liam Carter', 'Logo files for the brand package', '1h ago', true],
  ['Emma Davis', 'Photos for the About page', '3h ago', false],
  ['Liam Carter', 'Kick-off call notes', 'Yesterday', false],
  ['Sofia Lane', 'SEO audit, first findings', '2 days ago', false],
];
const REPLY = 'Hi Emma, thank you! We will use the lighter green on the button and share the new version today.';

function MailArticle({ who, from, to, when, sent, children }: { who: string; from: string; to: string; when: string; sent?: boolean; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border" style={{ borderColor: sent ? pa(40) : K.line, background: K.bg, animation: 'svc-in .3s ease-out' }}>
      <div className="flex items-center gap-2.5 px-3.5 py-2.5">
        <Avatar name={who} size={32} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[14px] leading-5 font-medium">
            {who}
            {sent && (
              <span className="inline-flex items-center gap-1 rounded-full px-1.5 text-[10px] leading-[19px] font-semibold" style={{ color: P, background: pa(10) }}>
                <Send size={10} />
                Sent
              </span>
            )}
          </div>
          <div className="text-[12px] leading-4" style={{ color: K.muted }}>
            {from} → {to}
          </div>
        </div>
        <span className="text-[11px]" style={{ color: K.muted }}>
          {when}
        </span>
        <ChevronDown size={16} style={{ color: K.muted, transform: 'rotate(180deg)' }} />
      </div>
      <div className="px-3.5 pt-1 pb-3.5 text-[14px] leading-[22px]">{children}</div>
    </div>
  );
}

const TOOLS: (IconT | null)[] = [Pilcrow, Heading1, Heading2, Heading3, null, Bold, Italic, Underline, Strikethrough, null, List, ListOrdered, Code, null, AlignLeft, AlignCenter, AlignRight, null, Link, Smile, Paperclip, Sparkles, null, Maximize];

function ReplyBox({ v, focus, busy }: { v: string; focus: boolean; busy: boolean }) {
  const line = 'flex h-9 items-center gap-2 border-b px-4 text-[14px]';
  return (
    <div className="mt-8 rounded-lg border" style={{ borderColor: K.line, background: K.bg, animation: 'svc-in .3s ease-out' }}>
      <div className="flex items-center justify-between rounded-t-lg border-b px-4 py-2.5 text-[14px] leading-5 font-medium" style={{ borderColor: K.line, background: K.soft }}>
        Reply
        <X size={18} strokeWidth={1.75} style={{ color: K.muted }} />
      </div>
      <div className={line} style={{ borderColor: K.line }}>
        <span className="font-medium" style={{ color: K.muted }}>
          From:
        </span>
        <span className="flex-1">
          {ME} &lt;{MY_MAIL}&gt;
        </span>
        <ChevronDown size={16} style={{ color: K.muted }} />
      </div>
      <div className={line} style={{ borderColor: K.line }}>
        <span className="font-medium" style={{ color: K.muted }}>
          To:
        </span>
        <span className="flex items-center gap-1.5 rounded-full px-2 py-0.5" style={{ background: K.soft }}>
          <Avatar name="Emma Davis" size={20} />
          Emma Davis
        </span>
        <span className="flex flex-1 items-center justify-end gap-1" style={{ color: K.muted }}>
          <Zap size={14} strokeWidth={1.75} />
          Quick Reply
        </span>
        <span className="flex gap-2 pl-1 text-[12px] font-medium" style={{ color: P }}>
          <span>CC</span>
          <span>BCC</span>
        </span>
      </div>
      <div className="p-4">
        <div className="rounded-md border" style={{ borderColor: K.line }}>
          <div className="flex h-[45px] items-center gap-3.5 rounded-t-md border-b px-3.5" style={{ background: K.soft, borderColor: K.line, color: K.muted }}>
            {TOOLS.map((I, i) => (I ? <I key={i} size={16} strokeWidth={1.75} style={I === Sparkles ? { color: K.info } : undefined} /> : <span key={i} className="h-5 w-px" style={{ background: K.line }} />))}
          </div>
          <div data-t="mail-body" className="px-3 py-3 text-[14px] leading-[22px]" style={{ height: 118, color: v ? K.fg : K.muted }}>
            {v || (focus ? '' : 'Write your message...')}
            <Caret on={focus} />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-[14px]">
          <span data-t="mail-send" className="flex h-10 items-center rounded-lg font-medium" style={{ background: P, color: K.onPri, opacity: v && !busy ? 1 : 0.6 }}>
            <span className="flex h-10 items-center gap-2 border-r border-white/20 px-4">
              <Send size={16} strokeWidth={1.75} />
              {busy ? 'Sending...' : 'Send'}
            </span>
            <ChevronDown size={14} className="mx-2.5" />
          </span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium" style={{ color: P }}>
              <WandSparkles size={16} strokeWidth={1.75} />
              Rewrite
            </span>
            <span className="flex h-9 w-32 items-center justify-between rounded-md border px-3" style={{ borderColor: K.line }}>
              Professional
              <ChevronDown size={16} style={{ color: K.muted }} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

type TalkSt = { page: 'mail' | 'chat'; open: boolean; reply: boolean; v: string; focus: boolean; busy: boolean; sent: boolean; toast: string | null; msg: string; typing: boolean; posted: boolean; back: boolean };
const TALK: TalkSt = { page: 'mail', open: false, reply: false, v: '', focus: false, busy: false, sent: false, toast: null, msg: '', typing: false, posted: false, back: false };

function Emails({ s }: { s: TalkSt }) {
  const unread = s.open ? 1 : 2;
  const act = 'flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium';
  const bar = <span className="h-5 w-px" style={{ background: K.line }} />;
  const count = (n: number) => (
    <span className="rounded-full px-1.5 text-[11px] leading-[15px] font-medium" style={{ background: P, color: K.onPri }}>
      {n}
    </span>
  );
  return (
    <>
      <At x={73} y={73} w={249} h={883} className="border-r" style={{ background: K.soft, borderColor: K.line }} />
      <At x={322} y={73} w={385} h={883} className="border-r" style={{ background: K.soft, borderColor: K.line }} />
      <At x={80} y={85} w={238} h={36} className="flex items-center justify-center gap-2 rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        <Plus size={16} />
        Compose
      </At>
      <At x={88} y={145} className="flex items-center gap-1.5 text-[12px] leading-[18px] font-semibold tracking-[.03em] uppercase" style={{ color: K.muted }}>
        <ChevronDown size={14} />
        Folders
      </At>
      {FOLDERS.map(([l, I], i) => (
        <At key={l} x={80} y={171 + i * 33} w={238} h={29} className="flex items-center gap-2 rounded-md px-2 text-[14px]" style={i ? undefined : { background: K.bg, color: P, fontWeight: 500 }}>
          <I size={18} strokeWidth={1.75} style={{ color: i ? K.muted : P }} />
          {l}
        </At>
      ))}
      <At x={338} y={85} w={231} h={36} className="flex items-center gap-2.5 rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={16} strokeWidth={1.75} />
        Search emails...
      </At>
      {[Filter, RefreshCw, ArrowUpDown].map((I, i) => (
        <At key={i} x={575 + i * 42} y={85} w={36} h={36} className="flex items-center justify-center rounded-md border" style={{ background: K.bg, borderColor: K.line }}>
          <I size={16} strokeWidth={1.75} />
        </At>
      ))}
      <At x={334} y={145} w={365} h={32} className="flex gap-4 border-b text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
        <span className="flex h-8 items-center gap-1.5 border-b-2 font-semibold" style={{ borderColor: P, color: P }}>
          All {count(MAILS.length)}
        </span>
        <span className="flex h-8 items-center gap-1.5">
          <MailOpen size={14} strokeWidth={1.75} />
          Read {count(MAILS.length - unread)}
        </span>
        <span className="flex h-8 items-center gap-1.5">
          <Mail size={14} strokeWidth={1.75} />
          Unread {count(unread)}
        </span>
      </At>
      <At x={326} y={177} w={381}>
        {MAILS.map(([who, sub, when, fresh], i) => {
          const on = s.open && !i;
          const bold = fresh && !on;
          return (
            <div key={sub} data-t={`mail-${i}`} className="flex items-start gap-2 border-b py-1.5 pr-3" style={{ borderColor: K.line, background: on ? K.bg : undefined, boxShadow: on ? `inset 2px 0 0 ${P}` : undefined, paddingLeft: on ? 14 : 12 }}>
              <Avatar name={who} size={32} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-[14px] leading-[17.5px]" style={{ fontWeight: bold ? 600 : 400, color: bold ? K.fg : K.muted }}>
                    {who}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[10px]" style={{ color: K.muted }}>
                    {MY_MAIL}
                  </span>
                  <span className="text-[12px]" style={{ color: K.muted }}>
                    {when}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-[13px] leading-[17px]" style={{ fontWeight: bold ? 600 : 400, color: bold ? K.fg : K.muted }}>
                  {sub}
                </div>
                {s.sent && !i && (
                  <span className="mt-1 inline-flex h-4 items-center gap-1 rounded-full px-1 text-[10px] font-medium" style={{ background: pa(10), color: P }}>
                    <Reply size={12} />
                    <Avatar name={ME} size={12} />
                    You
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </At>
      {!s.open && (
        <At x={708} y={73} w={892} h={883} className="flex flex-col items-center justify-center text-center">
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: K.soft, color: K.muted }}>
            <Mail size={22} strokeWidth={1.75} />
          </span>
          <div className="text-[16px] leading-6 font-semibold">No email selected</div>
          <div className="mt-1 w-[380px] text-[14px] leading-5" style={{ color: K.muted }}>
            Select an email from your inbox to view its details, reply, or manage attachments.
          </div>
        </At>
      )}
      {s.open && (
        <At x={708} y={73} w={892} h={883} style={{ animation: 'svc-fade .25s ease-out' }}>
          <div className="border-b px-6 pt-3 pb-4" style={{ borderColor: K.line }}>
            <div className="flex h-8 items-center gap-3 text-[16px] font-semibold">
              <span className="flex-1">{MAILS[0][1]}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border" style={{ background: K.infoBg, borderColor: 'rgba(60,131,246,.2)', color: K.info }}>
                <Brain size={16} strokeWidth={1.75} />
              </span>
              <span className="flex h-[30px] items-center gap-2 rounded-lg border px-3 text-[14px] font-normal" style={{ borderColor: P, color: P }}>
                <Sparkles size={14} strokeWidth={1.75} />
                Summary
              </span>
              <Star size={20} strokeWidth={1.75} className="mx-1.5" />
              <Tag size={20} strokeWidth={1.75} className="mx-1.5" />
            </div>
            <div className="mt-4 inline-flex items-center gap-0.5 rounded-full border p-1 shadow-sm" style={{ borderColor: K.line, background: K.bg }}>
              <span data-t="reply" className={act} style={{ background: P, color: K.onPri, padding: '0 16px' }}>
                <Reply size={14} strokeWidth={1.75} />
                Reply
              </span>
              <span className={act}>
                <Forward size={14} strokeWidth={1.75} />
                Forward
              </span>
              {bar}
              <span className={act}>
                <FolderInput size={14} strokeWidth={1.75} />
                Move to
              </span>
              {bar}
              <span className={act}>
                <Link size={14} strokeWidth={1.75} />
                Link to task
              </span>
              {bar}
              <span className={act} style={{ color: K.danger }}>
                <Trash2 size={14} strokeWidth={1.75} />
                Delete
              </span>
              {bar}
              <span className={act}>
                <Mail size={14} strokeWidth={1.75} />
                Mark as Unread
              </span>
            </div>
          </div>
          <div className="space-y-3 px-6 py-6">
            <MailArticle who="Emma Davis" from="emma@davis.example" to={MY_MAIL} when="5 minutes ago">
              Hi Noah,
              <br />
              The homepage draft looks great! Can we use the lighter green on the button?
              <br />
              Emma
            </MailArticle>
            {s.sent && (
              <>
                <div className="pt-1 text-[11px] font-medium" style={{ color: K.muted }}>
                  Replies (1)
                </div>
                <MailArticle who={ME} from={MY_MAIL} to="emma@davis.example" when="1 second ago" sent>
                  {REPLY}
                </MailArticle>
              </>
            )}
            {s.reply && <ReplyBox v={s.v} focus={s.focus} busy={s.busy} />}
          </div>
        </At>
      )}
    </>
  );
}

const CHANNEL = 'Website Redesign';
const POST = 'Hi Emma! The lighter green is on the button now. Here is the new version.';
export type Chat = { who: string; at: string; text: ReactNode; file?: string };

function Line({ m, react }: { m: Chat; react?: boolean }) {
  return (
    <div className="flex gap-3 px-4 py-2.5" style={{ animation: 'svc-in .3s ease-out' }}>
      <span className="relative h-9">
        <Avatar name={m.who} size={36} />
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white" style={{ background: '#21C45D' }} />
      </span>
      <div className="text-[14px] leading-[21px]">
        <div className="flex items-center gap-2 font-semibold">
          {m.who}
          <span className="text-[10px] font-normal" style={{ color: K.muted }}>
            {m.at}
          </span>
        </div>
        <div>{m.text}</div>
        {m.file && (
          <span data-t="file" className="mt-2 flex items-center gap-3 rounded-lg border p-2.5" style={{ width: 300, borderColor: K.line }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md" style={{ background: pa(10), color: P }}>
              <FileText size={18} strokeWidth={1.75} />
            </span>
            <span className="flex-1 leading-4">
              <span className="block text-[12px] font-semibold">{m.file}</span>
              <span className="text-[10px]" style={{ color: K.muted }}>
                2.4 MB
              </span>
            </span>
            <Download size={16} strokeWidth={1.75} style={{ color: K.muted }} />
          </span>
        )}
        {react && (
          <span className="mt-1.5 inline-flex h-6 items-center gap-1 rounded-full border px-2 text-[12px]" style={{ borderColor: pa(40), background: pa(10), animation: 'svc-pop .25s ease-out' }}>
            👍 1
          </span>
        )}
      </div>
    </div>
  );
}

const HISTORY: Chat[] = [
  { who: 'Lucas Hart', at: '09:12 AM', text: 'Good morning Emma! The wireframes are approved, so Olivia has started the visual design.' },
  { who: 'Emma Davis', at: '09:20 AM', text: 'Perfect, thank you. I added our new photos to the project files.' },
];

export type ChatView = { focus: boolean; msg: ReactNode; typing: string | null; lines: Chat[]; liked?: number };
const CLIENT_CHAT = { people: ['Emma Davis', ME, 'Olivia Reed', 'Lucas Hart'], note: '4 members · 3 online' };

/** The Discussions page, on the client's channel or (`inbox`) on the project's own inbox. */
export function Discussions({ v, inbox, people = CLIENT_CHAT.people, note = CLIENT_CHAT.note }: { v: ChatView; inbox?: boolean; people?: string[]; note?: string }) {
  const mute = { size: 16, strokeWidth: 1.75, style: { color: K.muted } };
  const head = (l: string, y: number, n?: number) => (
    <At x={92} y={y} w={260} className="flex justify-between text-[12px] leading-[18px]">
      {l}
      <span className="text-[10px] font-semibold" style={{ color: K.muted }}>
        {n}
      </span>
    </At>
  );
  const row = (y: number, icon: ReactNode, l: string, on?: boolean) => (
    <At x={92} y={y} w={268} h={25} className="flex items-center gap-2 rounded-md px-1.5 text-[14px]" style={{ background: on ? '#fff' : undefined, fontWeight: on ? 600 : 400 }}>
      {icon}
      {l}
    </At>
  );
  const hash = (
    <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: pa(10), color: P }}>
      <Hash size={14} />
    </span>
  );
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .35s ease-out' }}>
      <At x={84} y={88} className="text-[16px] leading-6 font-semibold">
        Discussion
      </At>
      {[Search, SquarePen, Plus].map((I, i) => (
        <At key={i} x={280 + i * 28} y={92}>
          <I {...mute} />
        </At>
      ))}
      <At x={74} y={127} w={290} h={1} style={{ background: K.line }} />
      {(
        [
          ['All', 80, 30],
          ['Unread', 117, 47],
          ['Channels', 172, 58],
          ['DMs', 238, 32],
        ] as [string, number, number][]
      ).map(([l, x, w], i) => (
        <At key={l} x={x} y={133} w={w} h={24} className="flex items-center justify-center rounded-md text-[11px] font-semibold" style={i ? { color: K.muted } : { background: P, color: K.onPri }}>
          {l}
        </At>
      ))}
      <At x={74} y={161} w={290} h={1} style={{ background: K.line }} />
      {(
        [
          ['Threads', MessagesSquare],
          ['Later', Clock],
        ] as const
      ).map(([l, I], i) => (
        <At key={l} x={88} y={170 + i * 31} className="flex items-center gap-2 text-[14px] leading-[21px]" style={{ color: K.muted }}>
          <I {...mute} />
          {l}
        </At>
      ))}
      <At x={84} y={232} w={272} h={1} style={{ background: K.line }} />
      {head('Channels', 241, 2)}
      {row(267, hash, 'General')}
      {row(298, hash, inbox ? 'Design team' : CHANNEL, !inbox)}
      {head('Project Inboxes', 335, 1)}
      {row(
        360,
        <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: K.bg, color: K.warn }}>
          <Inbox size={14} strokeWidth={1.75} />
        </span>,
        inbox ? CHANNEL : 'Brand Identity Package',
        inbox,
      )}
      {head('Direct Messages', 398)}
      {['Noah Kim (You)', 'Olivia Reed', 'Lucas Hart'].map((n, i) => (
        <div key={n}>
          {row(
            426 + i * 31,
            <span className="relative">
              <Avatar name={n} />
              <span className="absolute right-0 bottom-0 h-2 w-2 rounded-full border" style={{ background: '#21C45D', borderColor: K.bg }} />
            </span>,
            n,
          )}
        </div>
      ))}
      <At x={368} y={85} w={1220} h={859} className="rounded-t-lg bg-white" />
      <At x={384} y={91}>
        <Hash size={24} strokeWidth={1.75} style={{ color: K.muted }} />
      </At>
      <At x={414} y={95} className="text-[14px] leading-4 font-semibold">
        {CHANNEL}
      </At>
      <At x={384} y={117} className="text-[11px] leading-[17px]" style={{ color: K.muted }}>
        Messages and files for this project
      </At>
      <At x={1210} y={101}>
        <Faces who={people} />
      </At>
      <At x={1303} y={105} className="text-[10px] leading-[15px]" style={{ color: K.muted }}>
        {note}
      </At>
      {[Search, Rows3, Volume2, Info].map((I, i) => (
        <At key={i} x={1416 + i * 44} y={105}>
          <I {...mute} />
        </At>
      ))}
      <At x={368} y={141} w={1220} h={37} className="flex border-b text-[12px] font-semibold" style={{ borderColor: K.line }}>
        {(
          [
            ['Messages', MessageSquareText],
            ['Files', Paperclip],
            ['Pins', Pin],
          ] as const
        ).map(([l, I], i) => (
          <span key={l} className="flex h-[37px] items-center gap-2 border-b-2 px-4" style={{ borderColor: i ? 'transparent' : P, color: i ? K.muted : '#008E6D' }}>
            <I size={14} strokeWidth={1.75} />
            {l}
          </span>
        ))}
      </At>
      <At x={368} y={178} w={1220} h={629} className="flex flex-col justify-end overflow-hidden pb-2">
        <div className="my-3 flex items-center gap-3">
          <span className="h-px flex-1" style={{ background: K.line }} />
          <span className="rounded-full border px-3 text-[10px] leading-[23px] font-semibold tracking-[.05em] uppercase" style={{ borderColor: K.line, background: K.soft, color: K.muted }}>
            Wednesday, December 23, 2026
          </span>
          <span className="h-px flex-1" style={{ background: K.line }} />
        </div>
        {v.lines.map((m, i) => (
          <Line key={m.at} m={m} react={v.liked === i} />
        ))}
        {v.typing && (
          <div className="px-4 py-2 text-[12px]" style={{ color: K.muted }}>
            {v.typing} is typing...
          </div>
        )}
      </At>
      <At x={384} y={817} w={1188} h={111} t="composer" className="rounded-[24px] border bg-white px-6 pt-[22px]" style={{ borderColor: v.focus ? P : pa(30), boxShadow: `0 0 0 2px ${pa(12)}, 0 8px 20px rgba(0,0,0,.06)` }}>
        <span className="text-[14px]" style={{ color: v.msg ? K.fg : K.muted }}>
          {v.msg || (v.focus ? '' : `Message #${CHANNEL}`)}
          <Caret on={v.focus} />
        </span>
        <span className="absolute flex items-center gap-4" style={{ left: 8, bottom: 8 }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: K.soft }}>
            <Plus {...mute} size={18} />
          </span>
          {[Type, Smile, AtSign, Mic].map((I, i) => (
            <I key={i} {...mute} size={18} />
          ))}
        </span>
        <span className="absolute text-[11px]" style={{ right: 60, bottom: 16, color: K.muted }}>
          Enter to send · Shift+Enter for new line · Max 2 GB per file
        </span>
        <span data-t="send" className="absolute flex h-9 w-9 items-center justify-center rounded-full" style={{ right: 11, bottom: 7, background: P, color: K.onPri }}>
          <Send size={16} strokeWidth={1.75} />
        </span>
      </At>
    </div>
  );
}

export function PortalChatScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TalkSt>({ ...TALK, open: true, sent: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<TalkSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click = (id: string, travel = 650, dx = 0) => clickOn(k, ref.current, setCur, id, { travel, dx });
      await k.wait(1200);
      await click('mail-0');
      set({ open: true });
      await k.wait(1300);
      await click('reply');
      set({ reply: true });
      await k.wait(500);
      await click('mail-body', 500, -260);
      set({ focus: true });
      await k.type((v) => set({ v }), REPLY, 26);
      await k.wait(300);
      await click('mail-send', 500);
      set({ busy: true, focus: false });
      await k.wait(900);
      set({ busy: false, reply: false, sent: true, toast: 'Email sent successfully' });
      await k.wait(2300);
      setCur(CURSOR_HIDDEN);
      set({ page: 'chat', toast: null });
      await k.wait(1400);
      await click('composer', 600, -300);
      set({ focus: true });
      await k.type((msg) => set({ msg }), POST, 26);
      await k.wait(300);
      await click('send', 550);
      set({ msg: '', focus: false, posted: true });
      await k.wait(900);
      set({ typing: true });
      await k.wait(1500);
      set({ typing: false, back: true });
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(TALK);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...TALK, open: true, sent: true }),
      loopDelay: 500,
    },
  );
  const lines: Chat[] = [
    ...HISTORY,
    ...(s.posted ? [{ who: ME, at: '11:16 AM', text: POST, file: 'homepage-draft-v2.pdf' }] : []),
    ...(s.back ? [{ who: 'Emma Davis', at: '11:18 AM', text: 'I love it, approved! It is so easy to follow everything in one place.' }] : []),
  ];
  return (
    <div ref={ref}>
      <Stage shell="settings" active={s.page === 'mail' ? 'Emails' : undefined} crumbs={[s.page === 'mail' ? 'Emails' : 'Discussions']} toast={s.toast} cur={cur}>
        {s.page === 'mail' ? <Emails s={s} /> : <Discussions v={{ focus: s.focus, msg: s.msg, typing: s.typing ? 'Emma Davis' : null, lines, liked: s.back ? 2 : undefined }} />}
      </Stage>
    </div>
  );
}

/* ── 3. An invoice, from the app to the client's payment page ── */

type PaySt = { page: 'admin' | 'public'; menu: boolean; ask: boolean; busy: boolean; live: boolean; pay: Pay; done: boolean; got: boolean; toast: string | null };
const PAY: PaySt = { page: 'admin', menu: false, ask: false, busy: false, live: false, pay: 'idle', done: false, got: false, toast: null };

function AdminInvoice({ s }: { s: PaySt }) {
  const w = s.done ? 80 : 89;
  const btn = 'flex items-center justify-center gap-2 rounded-lg border text-[14px] font-medium';
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={92} y={93} w={1484} h={55} className="border-b text-[24px] leading-[42px] font-semibold" style={{ borderColor: K.line }}>
        Invoice
      </At>
      <At x={1174 - w - 40} y={98} w={32} h={32} className="flex items-center justify-center rounded-full border" style={{ background: K.infoBg, borderColor: 'rgba(60,131,246,.2)', color: K.info }}>
        <Brain size={16} strokeWidth={1.75} />
      </At>
      <At x={1174 - w} y={93} w={w} h={42} className="flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium" style={{ background: s.done ? K.okBg : K.soft, color: s.done ? K.ok : K.muted }}>
        {s.done ? 'Paid' : 'Draft'}
        <ChevronDown size={16} strokeWidth={1.75} />
      </At>
      <At x={1206} y={95} w={50} h={38} className={btn} style={{ background: K.soft, borderColor: K.line }}>
        <Printer size={16} strokeWidth={1.75} />
      </At>
      <At x={1264} y={93} w={123} h={42} className={btn} style={{ background: K.soft, borderColor: K.line }}>
        <Download size={16} strokeWidth={1.75} />
        Download
      </At>
      <At x={1395} y={93} w={133} h={42} className={btn} style={{ background: P, borderColor: K.line, color: K.onPri }}>
        <SquarePen size={16} strokeWidth={1.75} />
        Edit Invoice
      </At>
      <At x={1537} y={94} w={39} h={39} t="dots" className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line }}>
        <Ellipsis size={20} />
      </At>
      <Paper x={263} y={172} paid={false} wide />
      <At x={1226} y={172} w={350} h={s.done ? 187 : 143} className="rounded-[10px] border px-4" style={{ borderColor: K.line }}>
        <div className="flex h-[39px] items-center border-b text-[14px] font-semibold" style={{ borderColor: K.line }}>
          Activity
        </div>
        <span className="mt-3 inline-flex h-[34px] items-center border-b-2 px-3 text-[14px] font-medium" style={{ borderColor: P, color: P }}>
          Activity
        </span>
        {s.done ? (
          <div className="mt-5 flex gap-3 text-[13px] leading-[19px]">
            <Avatar name={ME} />
            <span style={{ color: K.muted }}>
              <b className="font-semibold" style={{ color: K.fg }}>
                {ME}
              </b>{' '}
              Invoice #Inv-Dec-2026-1018 was updated
              <span className="mt-1 block text-[11px]">1 minute ago</span>
            </span>
          </div>
        ) : (
          <div className="mt-5 text-[13px]" style={{ color: K.muted }}>
            No activity yet.
          </div>
        )}
      </At>
      {s.menu && (
        <At x={1399} y={138} w={151} h={114} className="rounded-md border bg-white p-2 text-[14px]" style={{ borderColor: K.line, boxShadow: '0 10px 24px rgba(0,0,0,.12)', animation: 'svc-pop .15s ease-out' }}>
          {(
            [
              ['Publish', Globe],
              ['Duplicate', Copy],
              ['Send to Client', Send],
            ] as const
          ).map(([l, I], i) => (
            <div key={l} data-t={`m-${l}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: s.ask && !i ? K.soft : undefined }}>
              <I size={16} strokeWidth={1.75} />
              {l}
            </div>
          ))}
        </At>
      )}
      {s.ask && (
        <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }}>
          <At x={544} y={399} w={512} h={158} className="rounded-lg border px-5 pt-5" style={{ background: K.bg, borderColor: K.line }}>
            <div className="flex justify-between text-[14px] leading-5 font-semibold">
              Publish To Web
              <X size={16} strokeWidth={1.75} className="-mt-1 -mr-1" />
            </div>
            <div className="mt-1.5 text-[14px] leading-5" style={{ color: K.muted }}>
              If you make it publish to the web, anyone will be able to access this with the link.
            </div>
            <div className="mt-2 flex gap-4 text-[14px] font-medium">
              <span className="flex h-[42px] flex-1 items-center justify-center rounded-lg border" style={{ borderColor: K.line }}>
                Cancel
              </span>
              <span data-t="publish" className="flex h-[42px] flex-1 items-center justify-center gap-2 rounded-lg" style={{ background: P, color: K.onPri, opacity: s.busy ? 0.7 : 1 }}>
                {s.busy && <Spinner size={15} />}
                Publish Now
              </span>
            </div>
          </At>
        </div>
      )}
    </div>
  );
}

export function PortalPayScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<PaySt>({ ...PAY, page: 'public' });
  const [cur, setCur] = useCur();
  const set = (p: Partial<PaySt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click = (id: string, travel = 700, dx = 0) => clickOn(k, ref.current, setCur, id, { travel, dx });
      await k.wait(1300);
      await click('dots');
      set({ menu: true });
      await k.wait(500);
      await click('m-Publish', 400);
      set({ ask: true });
      await k.wait(800);
      await click('publish');
      set({ busy: true });
      await k.wait(800);
      set({ busy: false, ask: false, menu: false, live: true, toast: 'Invoice published and link copied to clipboard.' });
      await k.wait(2000);
      setCur(CURSOR_HIDDEN);
      set({ page: 'public', toast: null });
      await k.wait(1400);
      await click('gw-stripe', 700, -180);
      await k.wait(500);
      await click('confirm', 500);
      set({ pay: 'busy' });
      await k.wait(1400);
      set({ pay: 'paid' });
      await k.wait(1400);
      await click('pdf');
      set({ got: true });
      await k.wait(1300);
      setCur(CURSOR_HIDDEN);
      set({ page: 'admin', done: true });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(PAY);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...PAY, page: 'public' }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      {s.page === 'public' ? (
        <Stage shell="bare" cur={cur}>
          <PublicInvoice pay={s.pay} gw="stripe" got={s.got} />
        </Stage>
      ) : (
        <Stage shell="settings" crumbs={['Invoices', 'Inv-Dec-2026-1018']} toast={s.toast} cur={cur}>
          <AdminInvoice s={s} />
        </Stage>
      )}
    </div>
  );
}

/* ── 4. Settings → Workspace → General: company details, logo and brand colour ── */

const SET_TABS = ['Company', 'Appearance', 'Country & Region', 'Business Hours', 'Holidays', 'Workspace Info'];
const SITE = 'https://brightline.example';

function Field({ x, y, w, h = 40, l, req, v, hint, focus, t }: { x: number; y: number; w: number; h?: number; l?: string; req?: boolean; v?: string; hint?: string; focus?: boolean; t?: string }) {
  return (
    <>
      {l && (
        <At x={x} y={y - 26} className="text-[14px] leading-[17px] font-medium">
          {l} {req && <span style={{ color: K.danger }}>*</span>}
        </At>
      )}
      <At x={x} y={y} w={w} h={h} t={t} className="rounded-md border bg-white px-3 text-[14px] leading-[38px]" style={{ borderColor: focus ? P : INPUT, color: v ? K.fg : K.muted, lineHeight: h > 40 ? '34px' : undefined }}>
        {v || (focus ? '' : hint)}
        <Caret on={!!focus} />
      </At>
    </>
  );
}

function Company({ site, focus, logo, y }: { site: string; focus: boolean; logo: boolean; y: number }) {
  const rule = (top: number) => <At x={483} y={top} w={958} h={1} style={{ background: K.line }} />;
  const file = (top: number, l: string, where: string, node: ReactNode, t?: string) => (
    <>
      <At x={787} y={top - 25} className="text-[14px] leading-[17px] font-medium">
        {l}
      </At>
      <At x={787} y={top} w={630} h={90} className="rounded-md border bg-white" style={{ borderColor: K.line }}>
        <span className="absolute flex h-16 w-16 items-center justify-center rounded-md border" style={{ left: 12, top: 12, borderColor: K.line, background: K.soft }}>
          {node}
        </span>
        <span className="absolute flex items-center text-[14px] font-medium" style={{ left: 92, top: 14 }}>
          <PBtn t={t} h={36} w={104} style={{ borderColor: INPUT, borderRadius: 6, fontSize: 14 }}>
            <Upload size={16} strokeWidth={1.75} />
            Replace
          </PBtn>
          <span className="px-5">Remove</span>
        </span>
        <span className="absolute text-[12px] leading-[18px] whitespace-nowrap" style={{ left: 92, top: 56, color: K.muted }}>
          Shown at the {where} of invoices and quotations · SVG, PNG, JPG or GIF
        </span>
      </At>
    </>
  );
  return (
    <div className="absolute inset-0" style={scrolled(y)}>
      <SettingsPage x={482} w={960} h={1062} title="General" sub="Your company name, contact details, address and branding." tabs={SET_TABS} tab="Company">
        <Label x={507} y={246} title="Company details" sub="Shown on your invoices, quotations and emails." />
        <Field x={787} y={272} w={630} l="Company Name" req v="Brightline Studio" />
        <Field x={787} y={358} w={305} l="Email Address" req v="hello@brightline.example" />
        <Field x={1112} y={358} w={305} l="Company Website" v={site} hint="Enter company website" focus={focus} t="site" />
        <Field x={787} y={444} w={630} l="Tax/VAT ID" hint="Enter tax or VAT ID" />
        {rule(508)}
        <Label x={507} y={533} title="Address and industry" sub="Where your business is based." />
        <Field x={787} y={559} w={630} l="Address" hint="Enter full address" />
        <Field x={787} y={645} w={360} l="Select Industry" v="Select an industry" />
        <At x={1118} y={657}>
          <ChevronDown size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        </At>
        {rule(709)}
        <Label x={507} y={734} title="About your company" sub="A short description of what your company does." />
        <Field x={787} y={734} w={630} h={98} hint="What does your company do?" />
        {rule(856)}
        <Label x={507} y={881} title="Branding" sub="Your logo and signature on invoices and quotations." />
        {file(907, 'Logo', 'top', <Mark size={44} own={logo} />, 'logo')}
        {file(
          1043,
          'Signature',
          'bottom',
          <svg width={48} height={28} viewBox="0 0 48 28" fill="none" stroke={K.fg} strokeWidth={1.6} strokeLinecap="round">
            <path d="M3 21C8 6 13 3 14 8c1 6-7 13-5 14 3 1 7-9 9-9s-1 7 1 7 4-6 6-6 0 5 2 5 4-4 6-4 2 3 5 3 4-2 8-3" />
          </svg>,
        )}
        <At x={787} y={1151}>
          <Info size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        </At>
        <At x={807} y={1149} w={612} className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
          This logo and signature are only shown on invoices and quotations. To change your workspace logo, go to <span style={{ color: P }}>Settings → Workspace → Appearance</span>.
        </At>
        {rule(1209)}
        <At x={1288} y={1226}>
          <PBtn t="save-co" primary h={40} w={128} style={{ borderRadius: 6, fontSize: 14 }}>
            Save Changes
          </PBtn>
        </At>
      </SettingsPage>
    </div>
  );
}

const GREEN = '#00B389';
const VIOLET = '#6D28D9';
const PRESETS = [GREEN, '#0E7490', '#475569', '#1D4ED8', VIOLET, '#A21CAF', '#BE185D', '#B91C1C', '#F26B4E', '#4D7C0F'];
const CONTRAST: Record<string, [string, string][]> = {
  [GREEN]: [
    ['Light', '2.57 Fail · 2.53 Fail'],
    ['Dark', '1.98 Fail · 7.91 AAA'],
  ],
  [VIOLET]: [
    ['Light', '6.78 AA · 6.70 AA'],
    ['Dark', '3.41 AA Large · 4.60 AA'],
  ],
};

function BrandPreview({ x, dark, c }: { x: number; dark?: boolean; c: string }) {
  const fg = dark ? '#F2F1ED' : K.fg;
  const link = dark && c === VIOLET ? '#A78BFA' : c;
  return (
    <At x={x} y={752} w={307} h={242} className="rounded-lg border p-4 text-[12px]" style={{ background: dark ? '#1C1A18' : '#fff', borderColor: dark ? '#38342F' : K.line, color: fg }}>
      <div className="mb-3 font-medium" style={{ opacity: 0.7 }}>
        {dark ? 'Dark' : 'Light'}
      </div>
      <div className="flex items-center gap-2 font-medium">
        <span className="rounded-md px-3 py-1.5 transition-colors" style={{ background: c, color: K.onPri }}>
          Primary action
        </span>
        <span className="rounded-md border px-3 py-1.5" style={{ borderColor: dark ? '#38342F' : K.line }}>
          Secondary
        </span>
        <span className="underline" style={{ color: link }}>
          A link
        </span>
      </div>
      <div className="mt-3 rounded-md px-3 py-1.5 font-medium" style={{ background: `color-mix(in srgb, ${c} 14%, transparent)`, color: link }}>
        Active nav item
      </div>
      <div className="mt-1 px-3 py-1.5" style={{ opacity: 0.7 }}>
        Inactive nav item
      </div>
    </At>
  );
}

function Appearance({ logo, c, dirty, y }: { logo: boolean; c: string; dirty: boolean; y: number }) {
  return (
    <div className="absolute inset-0" style={{ ...scrolled(y) }}>
      <SettingsPage x={482} w={960} h={870} title="General" sub="Customize the look and feel of your Workspace - logo, brand colors, page background and calendar view." tabs={SET_TABS} tab="Appearance">
        <Label x={507} y={246} title="Brand / Profile Image" sub="Your logo across the workspace." />
        <At x={787} y={246}>
          <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border" style={{ borderColor: K.line, background: '#fff' }}>
            <Mark size={44} own={logo} />
          </span>
        </At>
        <At x={867} y={250}>
          <span className="flex gap-2">
            <PBtn t="logo">
              <Upload size={14} />
              Replace
            </PBtn>
            <PBtn style={{ color: K.danger }}>Remove</PBtn>
          </span>
          <span className="mt-2 block text-[12px]" style={{ color: K.muted }}>
            SVG, PNG, JPG or GIF
          </span>
        </At>
        <At x={787} y={330} w={260} h={48} className="flex items-center gap-2 rounded-lg border px-3 text-[14px] font-semibold" style={{ borderColor: K.line, background: K.side }}>
          <Mark own={logo} />
          Brightline Studio
        </At>
        <At x={787} y={388} className="text-[12px]" style={{ color: K.muted }}>
          Shown at the top of the sidebar and on sign-in pages
        </At>
        <At x={483} y={424} w={958} h={1} style={{ background: K.line }} />
        <Label x={507} y={449} title="Upload Favicon" sub="The icon shown in the browser tab." />
        <At x={787} y={449} w={300} h={44} className="flex items-center gap-2 rounded-t-lg border px-3 text-[13px]" style={{ borderColor: K.line, background: K.soft }}>
          <Mark size={18} own={logo} />
          Brightline Studio
        </At>
        <At x={483} y={567} w={958} h={1} style={{ background: K.line }} />
        <Label x={507} y={592} title="Brand Color" sub="Used for buttons, links and active items." />
        {PRESETS.map((p, i) => (
          <At key={p} x={787 + i * 36} y={620} t={p === VIOLET ? 'violet' : undefined}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: p, boxShadow: p === c ? `0 0 0 2px #fff, 0 0 0 4px ${p}` : undefined }}>
              {p === c && <Check size={14} strokeWidth={2.6} />}
            </span>
          </At>
        ))}
        <At x={787} y={664} w={184} h={40} className="flex items-center gap-2 rounded-md border px-3 font-mono text-[14px]" style={{ borderColor: '#C7C3BD' }}>
          <span className="h-5 w-5 rounded" style={{ background: c }} />
          {c.toLowerCase()}
        </At>
        <At x={1000} y={664} className="text-[12px] leading-5" style={{ color: K.muted }}>
          {CONTRAST[c].map(([l, v]) => (
            <span key={l} className="flex gap-3">
              <b className="w-10 font-medium" style={{ color: K.fg }}>
                {l}
              </b>
              {v}
            </span>
          ))}
        </At>
        <At x={787} y={724} className="text-[14px] font-medium">
          Preview
        </At>
        <BrandPreview x={787} c={c} />
        <BrandPreview x={1110} dark c={c} />
        <At x={787} y={1014} className="flex items-center gap-3 text-[13px]" style={{ color: K.muted }}>
          <PBtn t="save" primary h={36} style={{ opacity: dirty ? 1 : 0.5 }}>
            Save
          </PBtn>
          <PBtn h={36}>Reset to default</PBtn>
          {dirty && 'Unsaved changes'}
        </At>
      </SettingsPage>
    </div>
  );
}

type BrSt = { page: 'Company' | 'Appearance' | 'client'; site: string; focus: boolean; logo: boolean; c: string; saved: boolean; y: number; toast: string | null };
const BR: BrSt = { page: 'Company', site: '', focus: false, logo: false, c: GREEN, saved: false, y: 0, toast: null };
const BR_END: BrSt = { ...BR, page: 'client', logo: true, c: VIOLET, saved: true };

export function PortalBrandScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BrSt>(BR_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<BrSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(1100);
      await clickOn(k, ref.current, setCur, 'site', { dx: -90 });
      set({ focus: true });
      await k.type((site) => set({ site }), SITE, 45);
      await k.wait(350);
      set({ focus: false, y: 481 });
      await k.wait(950);
      await clickOn(k, ref.current, setCur, 'logo');
      await k.wait(500);
      set({ logo: true });
      await k.wait(900);
      await clickOn(k, ref.current, setCur, 'save-co');
      await k.wait(400);
      set({ toast: 'Workspace updated successfully' });
      await k.wait(1500);
      set({ y: 0, toast: null });
      await k.wait(800);
      await clickOn(k, ref.current, setCur, 'set-Appearance');
      set({ page: 'Appearance' });
      await k.wait(900);
      set({ y: 170 });
      await k.wait(850);
      await clickOn(k, ref.current, setCur, 'violet');
      set({ c: VIOLET });
      await k.wait(1000);
      await clickOn(k, ref.current, setCur, 'save');
      await k.wait(350);
      set({ saved: true, toast: 'Brand color updated successfully' });
      await k.wait(1700);
      setCur(CURSOR_HIDDEN);
      set({ page: 'client', toast: null });
      await k.wait(3600);
    },
    {
      reset: () => {
        setS(BR);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(BR_END),
      loopDelay: 500,
    },
  );
  const brand = s.saved ? VIOLET : GREEN;
  return (
    <div ref={ref}>
      {s.page === 'client' ? (
        <Stage shell="client" active="Dashboard" brand={brand} cur={cur}>
          <ClientDash drawn />
        </Stage>
      ) : (
        <Stage shell="settings" crumbs={['Settings', 'Workspace']} brand={brand} toast={s.toast} cur={cur}>
          {s.page === 'Company' ? <Company site={s.site} focus={s.focus} logo={s.logo} y={s.y} /> : <Appearance logo c={s.c} dirty={s.c !== brand} y={s.y} />}
          <SettingsNav active="General" />
        </Stage>
      )}
    </div>
  );
}
