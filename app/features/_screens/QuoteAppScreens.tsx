'use client';

import { useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowLeft,
  Building2,
  ClipboardList,
  Database,
  Folder,
  Globe,
  Headset,
  Receipt,
  Shield,
  SlidersHorizontal,
  Store,
  Target,
  User,
  BellRing,
  Briefcase,
  Brain,
  Check,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronsUpDown,
  CircleQuestionMark,
  Copy,
  Download,
  Earth,
  Ellipsis,
  ExternalLink,
  Eye,
  FileText,
  Funnel,
  History,
  House,
  Inbox,
  KeyRound,
  Languages,
  LayoutGrid,
  ListChecks,
  Mail,
  PenLine,
  MessageCircle,
  Play,
  Plus,
  Printer,
  Search,
  Send,
  Settings,
  SquarePen,
  Sparkles,
  Trash2,
  Columns3,
  UsersRound,
  X,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';

/*
 * The quotations page, drawn from the live Taskip app (app.taskip.net, Quotations): the collapsed
 * icon rail and white top bar, the Quotations list with its Quick summary, the Create New Quotation
 * sheet with the client picker, and the quotation page (document preview, status, actions menu and
 * the Activity panel). Colours are the app's own CSS variables and every size was measured on the
 * live page, then laid out at a 1600px wide viewport. Names, numbers and the brand are fictional.
 *
 * Steps 1 and 2 (QuoteAppManageScreen, QuoteAppBuildScreen) reuse the same shell: Sort By Date, Filter and
 * the row status menu; then Create New Quotation and the quotation editor (items, discount, tax, currency).
 *
 * Hero: create a quotation, open one that was sent, the client views and accepts it, convert it to
 * an invoice, back to the list.
 */

const W = 1600;
const H = 956;
const RAIL = 72;
const TOP = 72;

const K = {
  bg: '#F9F8F6',
  fg: '#312E2B',
  muted: '#706B66',
  soft: '#F2F1ED',
  line: '#E4E2DD',
  lineSoft: 'rgba(228,226,221,.6)',
  side: '#EAE8E1',
  sideText: '#44403C',
  pri: '#00B389',
  okBg: 'rgba(33,196,93,.2)',
  okEm: '#126E34',
  infoBg: 'rgba(60,131,246,.2)',
  infoEm: '#175DCF',
  brainBg: 'rgba(59,130,246,.12)',
  doc: '#525CEB',
};
const FONT = "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

type IconT = ComponentType<{ size?: number; strokeWidth?: number; className?: string; style?: CSSProperties }>;

function Wa({ size = 16, strokeWidth = 1.75 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 3 6.4 6.3 6.4l1-1.5-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />
    </svg>
  );
}

function Mark({ size = 28 }: { size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center rounded-md" style={{ width: size, height: size, background: '#1F1D1A' }}>
      <svg viewBox="0 0 24 24" width={size * 0.57} height={size * 0.57}>
        <path d="M5 6h9a5 5 0 0 1 0 10H9v3H5z" fill="#fff" />
        <path d="M9 10h5a1.5 1.5 0 0 1 0 3H9z" fill="#1F1D1A" />
      </svg>
    </span>
  );
}

const PAL: [string, string][] = [
  ['#DCFCE7', '#15803D'],
  ['#EDE9FE', '#6D28D9'],
  ['#DBEAFE', '#1D4ED8'],
  ['#FEF3C7', '#92400E'],
];
function Ava({ name, size = 24 }: { name: string; size?: number }) {
  const c = name[0].toUpperCase();
  const [bg, fg] = 'AEFR'.includes(c) ? PAL[0] : 'NMOH'.includes(c) ? PAL[1] : 'LJGT'.includes(c) ? PAL[2] : PAL[3];
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full font-semibold" style={{ width: size, height: size, background: bg, color: fg, fontSize: Math.round(size * 0.46) }}>
      {c}
    </span>
  );
}

/* ── Shell: the collapsed icon rail and the top bar ── */

const RAIL_TOP: [IconT, number][] = [
  [Search, 104],
  [LayoutGrid, 143],
  [ListChecks, 181],
  [Mail, 219],
  [Wa as IconT, 257],
];
const RAIL_MID: [IconT, number][] = [
  [Copy, 342],
  [KeyRound, 381],
  [UsersRound, 420],
  [FileText, 461],
  [Settings, 501],
];

function Rail() {
  const icon = (I: IconT, y: number) => (
    <span key={y} className="absolute flex items-center justify-center" style={{ left: 0, width: RAIL, top: y - 12, height: 24, color: K.sideText }}>
      <I size={17} strokeWidth={1.75} />
    </span>
  );
  return (
    <div className="absolute top-0 bottom-0 left-0" style={{ width: RAIL, background: K.side }}>
      <span className="absolute" style={{ left: 22, top: 22 }}>
        <Mark size={28} />
      </span>
      {RAIL_TOP.map(([I, y]) => icon(I, y))}
      <span className="absolute flex items-center justify-center" style={{ left: 0, width: RAIL, top: 280, height: 18, color: 'rgba(68,64,60,.5)' }}>
        <Plus size={12} strokeWidth={2} />
      </span>
      <span className="absolute h-px" style={{ left: 14, right: 14, top: 312, background: 'rgba(0,0,0,.08)' }} />
      {RAIL_MID.map(([I, y]) => icon(I, y))}
      <span className="absolute flex items-center justify-center" style={{ left: 0, width: RAIL, bottom: 64, height: 24, color: K.pri }}>
        <CircleQuestionMark size={21} strokeWidth={1.75} />
      </span>
      <span className="absolute flex items-center justify-center" style={{ left: 0, width: RAIL, bottom: 18, height: 24, color: '#5865F2' }}>
        <MessageCircle size={19} strokeWidth={2.2} />
      </span>
    </div>
  );
}

function Topbar({ t, edit, crumbs }: { t?: string; edit?: boolean; crumbs?: string[] }) {
  const circle = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.fg) => (
    <span className="absolute flex items-center justify-center rounded-full" style={{ right, top: 20, width: 32, height: 32, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left: RAIL, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      <div className="absolute flex items-center gap-2" style={{ left: 34, top: 22, height: 28 }}>
        <House size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        <ChevronRight size={13} strokeWidth={1.75} style={{ color: '#A8A29E' }} />
        {crumbs ? (
          crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              {i > 0 && <ChevronRight size={13} strokeWidth={1.75} style={{ color: '#A8A29E' }} />}
              <span
                className="flex h-7 items-center rounded-md px-2 text-[13px]"
                style={{ background: i === crumbs.length - 1 ? K.soft : 'transparent', fontWeight: i === crumbs.length - 1 ? 600 : 400, color: i === crumbs.length - 1 ? K.fg : K.muted }}
              >
                {c}
              </span>
            </span>
          ))
        ) : (
          <>
            <span
              data-t={t}
              className="flex h-7 items-center rounded-md px-2 text-[13px]"
              style={{ background: edit ? 'transparent' : K.soft, fontWeight: edit ? 400 : 600, color: edit ? K.muted : K.fg }}
            >
              Quotations
            </span>
            {edit && (
              <>
                <ChevronRight size={13} strokeWidth={1.75} style={{ color: '#A8A29E' }} />
                <span className="flex h-7 items-center rounded-md px-2 text-[13px] font-semibold" style={{ background: K.soft }}>
                  Edit
                </span>
              </>
            )}
          </>
        )}
      </div>
      <span className="absolute flex items-center justify-center rounded-full text-white" style={{ right: 368, top: 18, width: 36, height: 36, background: K.pri }}>
        <Plus size={18} strokeWidth={2} />
      </span>
      <span className="absolute flex items-center gap-2 rounded-full px-4 text-[13px] font-medium whitespace-nowrap" style={{ right: 245, top: 18, width: 113, height: 36, background: K.soft }}>
        <Play size={14} strokeWidth={2} style={{ color: K.pri }} />
        Track time
      </span>
      {circle(204, <Brain size={16} strokeWidth={1.75} />, K.brainBg, K.infoEm)}
      {circle(
        159,
        <>
          <BellRing size={15} strokeWidth={1.75} />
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

/* ── Quotations list ── */

type Status = 'Draft' | 'Sent' | 'Accepted';
type Quote = { id: string; no: string; subject: string; to: string; due: string; amount: string; status: Status; link?: boolean };

const QUOTES: Quote[] = [
  { id: 'q1003', no: 'Quo-Dec-2026-1003', subject: 'Website redesign', to: 'Noah Müller', due: '15 Jan 2027', amount: '$6400.00', status: 'Sent', link: true },
  { id: 'q1002', no: 'Quo-Dec-2026-1002', subject: 'Brand refresh', to: 'Olivia Chen', due: '08 Jan 2027', amount: '$3250.00', status: 'Accepted', link: true },
  { id: 'q1001', no: 'Quo-Dec-2026-1001', subject: 'SEO retainer', to: 'Liam Garcia', due: '28 Dec 2026', amount: 'N/A', status: 'Draft' },
  { id: 'q1000', no: 'Quo-Nov-2026-1000', subject: 'Social media kit', to: 'Mia Rossi', due: '30 Nov 2026', amount: '$1500.00', status: 'Accepted' },
];
const NEW_QUOTE: Quote = { id: 'q1004', no: 'Quo-Dec-2026-1004', subject: 'Mobile app MVP', to: 'Ava Thompson', due: '31 Jan 2027', amount: 'N/A', status: 'Draft' };

const COLS = [44, 430, 302, 215, 174, 186, 137];

function StatusBadge({ s }: { s: Status }) {
  const st: Record<Status, [string, string]> = { Draft: [K.soft, K.muted], Sent: [K.infoBg, K.infoEm], Accepted: [K.okBg, K.okEm] };
  const [bg, fg] = st[s];
  return (
    <span className="inline-flex h-[22px] items-center gap-1 rounded-md px-2 text-[12px] font-medium transition-colors duration-500" style={{ background: bg, color: fg }}>
      {s}
      {s !== 'Accepted' && <ChevronDown size={11} strokeWidth={2} />}
    </span>
  );
}

function Box16() {
  return <span className="block h-4 w-4 rounded border bg-white" style={{ borderColor: '#D6D3CD' }} />;
}

function QuoteRow({ q, fresh, hot }: { q: Quote; fresh?: boolean; hot?: boolean }) {
  return (
    <div
      className="flex items-center transition-colors duration-500"
      style={{ height: 53, borderBottom: `1px solid ${K.lineSoft}`, background: fresh ? 'rgba(0,179,137,.07)' : hot ? '#F4F3EF' : 'transparent' }}
    >
      <span className="flex justify-center" style={{ width: COLS[0] }}>
        <Box16 />
      </span>
      <span className="min-w-0" style={{ width: COLS[1], paddingLeft: 12 }}>
        <span className="flex items-center gap-2 text-[14px] leading-5">
          <span data-t={`row-${q.id}`} style={{ textDecoration: hot ? 'underline' : 'none' }}>
            {q.no}
          </span>
          {q.link && <ExternalLink size={14} strokeWidth={1.75} style={{ color: K.pri }} />}
        </span>
        <span className="block text-[12px] leading-[18px]" style={{ color: K.muted }}>
          {q.subject}
        </span>
      </span>
      <span className="flex items-center gap-2 text-[14px]" style={{ width: COLS[2], paddingLeft: 12 }}>
        <Ava name={q.to} size={20} />
        {q.to}
      </span>
      <span className="text-[14px]" style={{ width: COLS[3] }}>
        {q.due}
      </span>
      <span className="text-[14px]" style={{ width: COLS[4], paddingLeft: 12, fontSize: q.amount === 'N/A' ? 12 : 14 }}>
        {q.amount}
      </span>
      <span style={{ width: COLS[5], paddingLeft: 12 }}>
        <span data-t={`st-${q.id}`} className="inline-flex">
          <StatusBadge s={q.status} />
        </span>
      </span>
      <span className="flex justify-end" style={{ width: COLS[6], paddingRight: 110 }}>
        <span data-t={`more-${q.id}`} className="flex h-[22px] w-[26px] items-center justify-center rounded border bg-white" style={{ borderColor: K.line, color: K.muted }}>
          <Ellipsis size={13} strokeWidth={2} />
        </span>
      </span>
    </div>
  );
}

function SumCard({ title, sub, edge, w, icons }: { title: string; sub: string; edge: string; w?: number; icons?: boolean }) {
  return (
    <div className="relative flex h-14 shrink-0 flex-col justify-center rounded-lg border pl-4" style={{ width: w, background: K.bg, borderColor: K.line, borderLeft: `4px solid ${edge}` }}>
      <span className="text-[14px] leading-5 font-medium">{title}</span>
      <span className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
        {sub}
      </span>
      {icons && (
        <span className="absolute flex items-center gap-4" style={{ right: 20, top: 20, color: K.pri }}>
          <BellRing size={14} strokeWidth={1.75} />
          <Send size={14} strokeWidth={1.75} />
        </span>
      )}
    </div>
  );
}

type ListState = { rows: Quote[]; fresh: string | null; hot: string | null; accepted: boolean };

function QuotationsPage({ st, ui }: { st: ListState; ui?: ManageUI }) {
  const btn = (icon: ReactNode, l: string, h: number, t?: string, on?: boolean, caret?: boolean) => (
    <span
      data-t={t}
      className="inline-flex items-center gap-2 rounded-md border bg-white px-3.5 text-[14px] whitespace-nowrap"
      style={{ height: h, borderColor: on ? K.fg : K.line, fontWeight: h === 36 ? 500 : 400, boxShadow: on ? `0 0 0 1px ${K.fg}` : 'none' }}
    >
      {icon}
      {l}
      {caret && <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted, transform: on ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />}
    </span>
  );
  const rowIdx = ui?.status ? st.rows.findIndex((q) => q.id === ui.status!.id) : -1;
  return (
    <div className="absolute inset-0">
      <div className="absolute text-[24px] leading-8 font-semibold" style={{ left: 20, top: 21 }}>
        Quotations
      </div>

      {/* Quick summary */}
      <div
        className="absolute rounded-xl border"
        style={{ left: 20, right: 20, top: 65, height: 246, borderColor: '#E3E4F4', backgroundImage: 'linear-gradient(to right, rgb(245,243,255), rgb(238,242,255))' }}
      >
        <div className="absolute flex items-center gap-2 text-[14px] font-semibold" style={{ left: 25, top: 17 }}>
          <Sparkles size={14} strokeWidth={1.75} style={{ color: K.pri }} />
          Quick summary
          <ChevronUp size={14} strokeWidth={2} />
        </div>
        <X size={14} strokeWidth={1.75} className="absolute" style={{ right: 18, top: 20, color: K.muted }} />
        <div className="absolute text-[12px] font-semibold tracking-[.04em] uppercase" style={{ left: 25, top: 49, color: K.muted }}>
          Awaiting response
        </div>
        <div className="absolute" style={{ left: 25, right: 25, top: 75 }}>
          <div className="transition-opacity duration-500" style={{ opacity: st.accepted ? 0.45 : 1 }}>
            <SumCard title="Website redesign" sub="$6400 · sent 12 Dec 2026" edge="#FACC15" icons />
          </div>
        </div>
        <div className="absolute text-[12px] font-semibold tracking-[.04em] uppercase" style={{ left: 25, top: 147, color: K.muted }}>
          Recently accepted
        </div>
        <div className="absolute flex gap-2" style={{ left: 25, right: 25, top: 173 }}>
          {st.accepted && <SumCard title="Website redesign" sub="$6400" edge="#4ADE80" w={474} />}
          <SumCard title="Brand refresh" sub="$3250" edge="#4ADE80" w={474} />
          <SumCard title="Social media kit" sub="$1500" edge="#4ADE80" w={474} />
        </div>
      </div>

      {/* Toolbar */}
      <div className="absolute flex items-center gap-2 rounded-md border px-3" style={{ left: 20, top: 338, width: 236, height: 36, background: K.bg, borderColor: K.line }}>
        <Search size={15} strokeWidth={1.75} style={{ color: K.muted }} />
        <span className="text-[14px]" style={{ color: K.muted }}>
          Search quotations
        </span>
      </div>
      <div className="absolute flex items-center gap-2" style={{ right: 20, top: 335, height: 42 }}>
        <span className="relative z-20">
          {btn(<Funnel size={15} strokeWidth={1.75} />, 'Filter', 40, 'filter', !!ui?.filterOpen || !!ui?.filter, true)}
          {ui && <FilterMenu open={ui.filterOpen} hot={ui.filterHot} value={ui.filter} />}
        </span>
        <span className="relative z-20">
          {btn(null, 'Sort By Date', 40, 'sort', !!ui?.sortOpen, true)}
          {ui && <DatePopover open={ui.sortOpen} preset={ui.preset} />}
        </span>
        {btn(<Columns3 size={15} strokeWidth={1.75} />, 'Fields', 36)}
        {btn(<Settings size={15} strokeWidth={1.75} />, 'Quotation settings', 36)}
        <span data-t="create" className="inline-flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium whitespace-nowrap text-white" style={{ background: K.pri }}>
          <Plus size={15} strokeWidth={2} />
          Create quotation
        </span>
      </div>

      {/* Table */}
      <div className="absolute" style={{ left: 20, right: 20, top: 381 }}>
        <div className="flex items-center text-[10.5px] font-medium tracking-[.05em] uppercase" style={{ height: 36, color: K.muted, borderBottom: `1px solid ${K.line}` }}>
          <span className="flex justify-center" style={{ width: COLS[0] }}>
            <Box16 />
          </span>
          {['Quotation No', 'Bill To', 'Due Date', 'Amount', 'Status', 'Actions'].map((l, i) => (
            <span key={l} style={{ width: COLS[i + 1], paddingLeft: i === 2 ? 0 : 12, textAlign: l === 'Actions' ? 'right' : 'left', paddingRight: l === 'Actions' ? 10 : 0 }}>
              {l}
            </span>
          ))}
        </div>
        {st.rows.map((q) => (
          <div key={q.id} className="grid" style={{ gridTemplateRows: '1fr', animation: q.id === st.fresh ? 'qa-in .5s ease' : undefined }}>
            <QuoteRow q={q} fresh={q.id === st.fresh} hot={q.id === st.hot} />
          </div>
        ))}
        {ui?.status && rowIdx >= 0 && <StatusMenu st={ui.status} top={36 + rowIdx * 53 + 42} />}
        {ui?.row && st.rows.some((q) => q.id === ui.row!.id) && <RowMenu hot={ui.row.hot} top={36 + st.rows.findIndex((q) => q.id === ui.row!.id) * 53 + 44} />}
        <div className="flex items-center text-[12.5px]" style={{ height: 48, color: K.muted, background: K.bg }}>
          <span style={{ paddingLeft: 16 }}>
            1–{st.rows.length} of {st.rows.length}
          </span>
          <span className="ml-auto flex items-center gap-2">
            Rows per page
            <span className="flex h-7 items-center gap-1.5 rounded-md border bg-white px-2" style={{ borderColor: K.line, color: K.fg }}>
              10 <ChevronDown size={12} strokeWidth={1.75} />
            </span>
          </span>
          <span className="ml-5 flex items-center gap-1.5" style={{ paddingRight: 12 }}>
            {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
              <span key={i} className="flex h-7 w-7 items-center justify-center rounded-md border bg-white" style={{ borderColor: K.line, color: I ? K.muted : K.fg, fontWeight: I ? 400 : 500 }}>
                {I ? <I size={13} strokeWidth={1.75} /> : '1'}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Create New Quotation sheet ── */

type SheetState = { on: boolean; picker: boolean; pickHot: string | null; client: string; subject: string; date: string; focus: 'subject' | null; busy: boolean };
const SHEET_START: SheetState = { on: false, picker: false, pickHot: null, client: '', subject: '', date: '', focus: null, busy: false };

const PICK = ['Liam Garcia', 'Mia Rossi', 'Noah Müller', 'Olivia Chen'];

function SheetField({ label, top, children }: { label: string; top: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute text-[14px] font-medium" style={{ left: 25, top }}>
        {label}
      </div>
      {children}
    </>
  );
}

function CreateSheet({ st }: { st: SheetState }) {
  const box = (top: number, h: number, t: string, children: ReactNode, focus?: boolean) => (
    <div
      data-t={t}
      className="absolute flex items-center gap-2.5 rounded-md border bg-white px-4 text-[14px]"
      style={{ left: 25, right: 28, top, height: h, borderColor: focus ? K.pri : K.line, boxShadow: focus ? '0 0 0 3px rgba(0,179,137,.15)' : 'none' }}
    >
      {children}
    </div>
  );
  return (
    <>
      <div className="absolute inset-0 z-30 transition-opacity duration-300" style={{ background: 'rgba(0,0,0,.4)', opacity: st.on ? 1 : 0, pointerEvents: 'none' }} />
      <div
        className="absolute top-0 bottom-0 z-40 transition-transform duration-500 ease-out"
        style={{ right: 0, width: 500, background: K.bg, transform: st.on ? 'translateX(0)' : 'translateX(105%)', boxShadow: '-8px 0 24px rgba(0,0,0,.08)' }}
      >
        <div className="absolute text-[20px] leading-7 font-semibold" style={{ left: 25, top: 24 }}>
          Create New Quotation
        </div>
        <div className="absolute text-[14px]" style={{ left: 25, top: 59, color: K.muted }}>
          Generate professional invoices in just a few clicks.
        </div>

        <SheetField label="Quote For" top={106}>
          <div className="absolute flex gap-2" style={{ left: 25, right: 28, top: 133, height: 30 }}>
            <span className="flex flex-1 items-center justify-center rounded text-[14px] font-medium text-white" style={{ background: K.pri }}>
              Contact
            </span>
            <span className="flex flex-1 items-center justify-center rounded border bg-white text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
              Company
            </span>
          </div>
        </SheetField>

        <SheetField label="Select Contact" top={179}>
          {box(
            206,
            45,
            'pick',
            <>
              {st.client ? (
                <>
                  <Ava name={st.client} size={20} />
                  <span>{st.client}</span>
                </>
              ) : (
                <span style={{ color: K.muted }}>Select A Client...</span>
              )}
              <ChevronDown size={15} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
            </>,
            st.picker,
          )}
        </SheetField>

        <SheetField label="Subject" top={266}>
          {box(
            292,
            40,
            'subject',
            <span className="flex items-center" style={{ color: st.subject ? K.fg : K.muted }}>
              {st.subject || (st.focus === 'subject' ? '' : 'Enter quotation subject')}
              {st.focus === 'subject' && <Caret />}
            </span>,
            st.focus === 'subject',
          )}
        </SheetField>

        <SheetField label="Currency" top={348}>
          {box(
            374,
            45,
            'currency',
            <>
              <span className="text-[11px]" style={{ color: K.muted }}>
                us
              </span>
              <span>United States dollar (USD) ($)</span>
              <ChevronsUpDown size={15} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
            </>,
          )}
        </SheetField>

        <SheetField label="Expiry Date" top={435}>
          {box(
            461,
            40,
            'date',
            <>
              <CalendarDays size={16} strokeWidth={1.75} style={{ color: K.muted }} />
              <span style={{ color: st.date ? K.fg : K.muted }}>{st.date || 'Select a date'}</span>
            </>,
          )}
        </SheetField>

        {/* Client picker */}
        <div
          className="absolute z-10 overflow-hidden rounded-md border bg-white transition-all duration-200"
          style={{
            left: 25,
            top: 257,
            width: 298,
            borderColor: K.line,
            boxShadow: '0 8px 24px rgba(0,0,0,.1)',
            opacity: st.picker ? 1 : 0,
            transform: st.picker ? 'translateY(0)' : 'translateY(-4px)',
          }}
        >
          <div className="flex h-9 items-center gap-2 border-b px-3 text-[13.5px]" style={{ borderColor: K.line, color: K.muted }}>
            <Search size={14} strokeWidth={1.75} />
            Search client...
          </div>
          <div className="px-1.5 pt-2 pb-1">
            <div className="px-1.5 pb-1 text-[11px] font-medium" style={{ color: K.muted }}>
              Recent
            </div>
            {['Ava Thompson', ...PICK].map((n, i) => (
              <div key={n + i}>
                <div
                  data-t={i === 0 ? 'pick-recent' : `pick-${n}`}
                  className="flex h-[30px] items-center gap-2 rounded px-1.5 text-[13.5px]"
                  style={{ background: (i === 0 && !st.pickHot) || st.pickHot === n ? K.soft : 'transparent' }}
                >
                  <Ava name={n} size={18} />
                  {n}
                </div>
                {i === 0 && <div className="my-1.5 h-px" style={{ background: K.line }} />}
              </div>
            ))}
          </div>
          <div className="flex h-[46px] items-center justify-center border-t text-[13.5px] font-medium" style={{ borderColor: K.line, color: K.pri }}>
            + New Client
          </div>
        </div>

        <div className="absolute flex gap-3" style={{ right: 28, bottom: 10 }}>
          <span className="flex h-10 items-center rounded-md border bg-white px-4 text-[14px] font-medium" style={{ borderColor: K.line }}>
            Cancel
          </span>
          <span data-t="sheet-create" className="flex h-10 items-center gap-2 rounded-md px-4 text-[14px] font-medium text-white" style={{ background: K.pri }}>
            {st.busy && <Spinner size={14} />}
            Create quotation
          </span>
        </div>
      </div>
    </>
  );
}

/* ── The quotation page ── */

type Act = { id: string; who: string; text: string; ago: string };

const ACT_BASE: Act[] = [
  { id: 'a-mail', who: 'Emma Davis', text: 'Quotation sent to client (noah.mueller@example.com) by mail', ago: '10 days ago' },
  { id: 'a-sent', who: 'Emma Davis', text: 'Quotation #Quo-Dec-2026-1003 status changed to Sent', ago: '10 days ago' },
  { id: 'a-new', who: 'Emma Davis', text: 'Quotation #Quo-Dec-2026-1003 was created', ago: '10 days ago' },
];
const ACT_LIVE: Act[] = [
  { id: 'a-view', who: 'Noah Müller', text: 'Quotation #Quo-Dec-2026-1003 was viewed by the client (via email link)', ago: 'just now' },
  { id: 'a-acc', who: 'Noah Müller', text: 'Quotation #Quo-Dec-2026-1003 status changed to Accepted', ago: 'just now' },
  { id: 'a-inv', who: 'Emma Davis', text: 'Quotation #Quo-Dec-2026-1003 was converted to invoice', ago: 'just now' },
];

const ITEMS: [string, string, string, string][] = [
  ['Discovery & UX audit', '1', '$1200', '$1200.00'],
  ['UI design (12 screens)', '1', '$2800', '$2800.00'],
  ['Front-end build', '1', '$2400', '$2400.00'],
];

function DocLogo({ size = 1, light }: { size?: number; light?: boolean }) {
  return (
    <span className="flex items-center gap-2" style={{ transform: `scale(${size})`, transformOrigin: 'left center' }}>
      <Mark size={34} />
      <span className="leading-none">
        <span className="block text-[19px] font-extrabold tracking-[-.01em]" style={{ color: light ? '#fff' : '#1F1D1A' }}>
          Brightline
        </span>
        <span className="block text-[9px] font-semibold tracking-[.18em] uppercase" style={{ color: light ? 'rgba(255,255,255,.8)' : K.pri }}>
          Studio
        </span>
      </span>
    </span>
  );
}

function DocHead({ billTo, email, meta }: { billTo: string; email: string; meta: [string, string][] }) {
  return (
    <>
      <div className="absolute top-0 bottom-0 left-0" style={{ width: 26, background: K.doc }} />
      <div className="absolute" style={{ left: 64, top: 46 }}>
        <DocLogo />
      </div>
      <div className="absolute flex items-center gap-2.5 text-[12px]" style={{ left: 416, top: 46, color: '#444' }}>
        <span className="flex h-7 w-7 items-center justify-center text-white" style={{ background: K.doc }}>
          <Mail size={14} strokeWidth={1.75} />
        </span>
        hello@brightline.studio
      </div>
      <div className="absolute text-center text-[46px] leading-none font-extrabold tracking-[.04em]" style={{ left: 416, right: 0, top: 104, color: K.doc }}>
        QUOTATION
      </div>
      <div className="absolute" style={{ left: 416, right: 0, top: 157, height: 4, background: K.doc }} />

      <div className="absolute" style={{ left: 64, top: 110, width: 324 }}>
        <div className="text-[16px] font-extrabold tracking-[.03em]">BILL TO:</div>
        <div className="mt-1.5 text-[12.5px] leading-[21px] font-bold" style={{ color: '#333' }}>
          {billTo}
        </div>
        <div className="text-[12.5px] leading-[21px]" style={{ color: '#333' }}>
          {email}
        </div>
        <div className="mt-6 text-[16px] font-extrabold tracking-[.03em]">QUOTATION</div>
        <div className="mt-1.5">
          {meta.map(([l, v]) => (
            <div key={l} className="flex text-[12.5px] leading-[21px]">
              <span className="uppercase" style={{ width: 98, color: '#6B6B6B' }}>
                {l}
              </span>
              <span style={{ color: '#333' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function QuoteDoc({ accepted }: { accepted: boolean }) {
  return (
    <div className="absolute overflow-hidden bg-white" style={{ left: 191, top: 112, width: 768, height: 1084, color: '#222' }}>
      <DocHead
        billTo="Noah Müller · Fabrikam GmbH"
        email="noah.mueller@example.com"
        meta={[
          ['Quotation', 'Quo-Dec-2026-1003'],
          ['Created at', '12 Dec 2026'],
          ['Expired at', '15 Jan 2027'],
          ['Subject', 'Website redesign'],
        ]}
      />

      {/* Items */}
      <div className="absolute" style={{ left: 34, right: 0, top: 349 }}>
        <div className="flex h-10 items-center text-[12.5px] font-semibold tracking-[.03em] text-white" style={{ background: K.doc }}>
          <span style={{ width: 448, paddingLeft: 30 }}>ITEM(S)</span>
          <span className="text-center" style={{ width: 70 }}>
            QTY.
          </span>
          <span className="text-right" style={{ width: 76 }}>
            PRICE
          </span>
          <span className="text-right" style={{ width: 90 }}>
            AMOUNT
          </span>
        </div>
        {ITEMS.map(([n, q, p, a]) => (
          <div key={n} className="flex h-10 items-center border-b text-[12.5px]" style={{ borderColor: '#E5E5E5', color: '#333' }}>
            <span className="font-semibold" style={{ width: 448, paddingLeft: 30 }}>
              {n}
            </span>
            <span className="text-center" style={{ width: 70 }}>
              {q}
            </span>
            <span className="text-right" style={{ width: 76 }}>
              {p}
            </span>
            <span className="text-right" style={{ width: 90 }}>
              {a}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute" style={{ left: 64, top: 519 }}>
        <div className="text-[15px] font-extrabold tracking-[.03em]">DEFAULT NOTE</div>
        <div className="text-[12.5px]" style={{ color: '#555' }}>
          50% upfront, the rest on launch.
        </div>
      </div>
      <div className="absolute flex flex-col gap-2" style={{ left: 416, top: 519, width: 300 }}>
        {[
          ['SUBTOTAL', '$6400.00'],
          ['TOTAL TAX', '$0.00'],
          ['TOTAL', '$6400.00'],
        ].map(([l, v]) => (
          <div key={l} className="flex gap-2.5">
            <span className="flex h-[33px] items-center justify-center text-[12.5px] font-semibold tracking-[.02em] text-white" style={{ width: 186, background: K.doc }}>
              {l}
            </span>
            <span
              className="flex h-[33px] items-center justify-center text-[13px] font-semibold"
              style={{ width: 104, border: `1.5px solid ${K.doc}`, background: l === 'TOTAL' ? '#EEF0FD' : '#fff' }}
            >
              {v}
            </span>
          </div>
        ))}
      </div>

      {/* Signature + stamp */}
      <div className="absolute flex flex-col items-center" style={{ left: 416, top: 660, width: 300 }}>
        <DocLogo size={0.9} />
        <div className="mt-3 h-px w-full" style={{ background: '#C9CCF5' }} />
        <div className="mt-1 text-[12px] tracking-[.08em]" style={{ color: '#6B6B6B' }}>
          SIGNATURE
        </div>
      </div>
      <div
        className="absolute flex items-center justify-center rounded-lg text-[32px] font-extrabold tracking-[.06em]"
        style={{
          left: 238,
          top: 640,
          width: 236,
          height: 118,
          color: 'rgba(76,160,80,.75)',
          border: '9px solid rgba(76,160,80,.6)',
          transform: accepted ? 'rotate(-14deg) scale(1)' : 'rotate(-14deg) scale(1.6)',
          opacity: accepted ? 1 : 0,
          transition: 'transform .35s cubic-bezier(.3,1.6,.5,1), opacity .25s ease',
        }}
      >
        ACCEPTED
      </div>
    </div>
  );
}

const MENU: [IconT, string][] = [
  [Earth, 'Publish'],
  [Copy, 'Duplicate'],
  [Send, 'Send to Client'],
  [FileText, 'Convert to Invoice'],
];

type DetailState = { status: 'Sent' | 'Accepted'; acts: Act[]; menu: boolean; menuHot: string | null };
const DETAIL_START: DetailState = { status: 'Sent', acts: [], menu: false, menuHot: null };

function ActRow({ a, fresh }: { a: Act; fresh: boolean }) {
  return (
    <div className="grid" style={{ gridTemplateRows: '1fr', animation: fresh ? 'qa-in .5s ease' : undefined }}>
      <div className="relative flex gap-2.5 pb-4">
        <span className="relative z-10 mt-0.5">
          <Ava name={a.who} size={17} />
        </span>
        <div className="min-w-0 flex-1 text-[13.5px] leading-[19px]" style={{ color: K.muted }}>
          <span className="font-medium" style={{ color: K.fg }}>
            {a.who}
          </span>{' '}
          {a.text}
          <div className="mt-1 text-[12px]">{a.ago}</div>
        </div>
      </div>
    </div>
  );
}

function QuotePage({ st }: { st: DetailState }) {
  const acc = st.status === 'Accepted';
  const acts = [...st.acts, ...ACT_BASE];
  return (
    <div className="absolute inset-0">
      <div className="absolute text-[20px] leading-7 font-semibold" style={{ left: 20, top: 28 }}>
        Quotation
      </div>
      <div className="absolute flex items-center gap-2" style={{ right: 24, top: 21 }}>
        <span className="mr-1 flex h-8 w-8 items-center justify-center rounded-full" style={{ background: K.brainBg, color: K.infoEm }}>
          <Brain size={15} strokeWidth={1.75} />
        </span>
        <span
          className="flex h-[42px] items-center gap-1.5 rounded-lg px-4 text-[14px] font-medium transition-colors duration-500"
          style={{ background: acc ? K.okBg : K.infoBg, color: acc ? K.okEm : K.infoEm }}
        >
          {st.status}
          {!acc && <ChevronDown size={14} strokeWidth={2} />}
        </span>
        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-lg" style={{ background: K.soft }}>
          <Printer size={16} strokeWidth={1.75} />
        </span>
        <span className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium" style={{ background: K.soft }}>
          <Download size={15} strokeWidth={1.75} />
          Download
        </span>
        <span className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium text-white" style={{ background: K.pri }}>
          <SquarePen size={15} strokeWidth={1.75} />
          Edit Quotation
        </span>
        <span data-t="more" className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border bg-white" style={{ borderColor: K.line }}>
          <Ellipsis size={17} strokeWidth={2} />
        </span>
      </div>
      <div className="absolute h-px" style={{ left: 20, right: 24, top: 79, background: K.line }} />

      <QuoteDoc accepted={acc} />

      {/* Activity panel */}
      <div className="absolute overflow-hidden rounded-lg border" style={{ right: 24, top: 112, width: 350, bottom: 24, background: K.soft, borderColor: K.line }}>
        <div className="mx-4 border-b pt-2.5 pb-2 text-[14px] font-semibold" style={{ borderColor: K.line }}>
          Activity
        </div>
        <div className="mx-4 mt-2.5 flex text-[14px] font-medium">
          <span className="border-b-2 px-2.5 pb-1.5" style={{ borderColor: K.pri, color: K.pri }}>
            Activity
          </span>
          <span className="px-2.5 pb-1.5">Comments</span>
        </div>
        <div className="relative mx-4 mt-4">
          <span className="absolute top-2 bottom-4 w-px" style={{ left: 8, background: K.line }} />
          {acts.map((a) => (
            <ActRow key={a.id} a={a} fresh={st.acts.includes(a)} />
          ))}
        </div>
      </div>

      {/* More menu */}
      <div
        className="absolute z-20 rounded-lg border bg-white p-1 transition-all duration-200"
        style={{ right: 24, top: 70, width: 176, borderColor: K.line, boxShadow: '0 8px 24px rgba(0,0,0,.1)', opacity: st.menu ? 1 : 0, transform: st.menu ? 'translateY(0)' : 'translateY(-4px)' }}
      >
        {MENU.map(([I, l]) => (
          <div key={l} data-t={`menu-${l}`} className="flex h-8 items-center gap-2.5 rounded px-2.5 text-[13.5px]" style={{ background: st.menuHot === l ? K.soft : 'transparent' }}>
            <I size={14} strokeWidth={1.75} />
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Hero ── */

const LIST_START: ListState = { rows: QUOTES, fresh: null, hot: null, accepted: false };

export function QuoteAppScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<ListState>(LIST_START);
  const [sh, setSh] = useState<SheetState>(SHEET_START);
  const [dt, setDt] = useState<DetailState>(DETAIL_START);
  const [page, setPage] = useState<'list' | 'detail'>('list');
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const lset = (p: Partial<ListState>) => setList((o) => ({ ...o, ...p }));
  const sset = (p: Partial<SheetState>) => setSh((o) => ({ ...o, ...p }));
  const dset = (p: Partial<DetailState>) => setDt((o) => ({ ...o, ...p }));
  const addAct = (a: Act) => setDt((o) => ({ ...o, acts: [a, ...o.acts] }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Create a quotation
      await clickOn(s, R(), setCur, 'create');
      sset({ on: true });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'pick', { travel: 650 });
      sset({ picker: true });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'pick-recent', { travel: 500 });
      sset({ picker: false, client: 'Ava Thompson' });
      await s.wait(450);
      await clickOn(s, R(), setCur, 'subject', { travel: 500 });
      sset({ focus: 'subject' });
      await s.type((v) => sset({ subject: v }), 'Mobile app MVP', 60);
      await s.wait(300);
      await clickOn(s, R(), setCur, 'date', { travel: 550 });
      sset({ focus: null, date: '31 Jan 2027' });
      await s.wait(600);
      await clickOn(s, R(), setCur, 'sheet-create', { travel: 650 });
      sset({ busy: true });
      await s.wait(900);
      setSh(SHEET_START);
      lset({ rows: [NEW_QUOTE, ...QUOTES], fresh: NEW_QUOTE.id });
      await s.wait(1700);
      lset({ fresh: null });

      // Open the one waiting on the client
      await clickOn(s, R(), setCur, 'row-q1003', { travel: 700, dx: -20 });
      lset({ hot: 'q1003' });
      await s.wait(250);
      setPage('detail');
      await s.wait(1800);

      // The client opens the link and accepts
      setCur(CURSOR_HIDDEN);
      addAct(ACT_LIVE[0]);
      await s.wait(1500);
      addAct(ACT_LIVE[1]);
      dset({ status: 'Accepted' });
      await s.wait(2000);

      // Turn it into an invoice
      await clickOn(s, R(), setCur, 'more', { travel: 800 });
      dset({ menu: true });
      await s.wait(600);
      await clickOn(s, R(), setCur, 'menu-Convert to Invoice', { travel: 450 });
      dset({ menuHot: 'Convert to Invoice' });
      await s.wait(220);
      dset({ menu: false, menuHot: null });
      addAct(ACT_LIVE[2]);
      await s.wait(2000);

      // Back to the list
      await clickOn(s, R(), setCur, 'crumb', { travel: 900 });
      setList((o) => ({ ...o, hot: null, accepted: true, rows: o.rows.map((q) => (q.id === 'q1003' ? { ...q, status: 'Accepted' } : q)) }));
      setPage('list');
      await s.wait(1600);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setList(LIST_START);
        setSh(SHEET_START);
        setDt(DETAIL_START);
        setPage('list');
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSh(SHEET_START);
        setDt({ status: 'Accepted', acts: [ACT_LIVE[2], ACT_LIVE[1], ACT_LIVE[0]], menu: false, menuHot: null });
        setPage('detail');
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  const detail = page === 'detail';
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
          <style>{'@keyframes qa-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'}</style>
          <Rail />
          <Topbar t="crumb" />
          <span
            className="absolute z-10 flex items-center justify-center rounded-full border bg-white"
            style={{ left: RAIL - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}
          >
            <ChevronRight size={12} strokeWidth={2} />
          </span>
          <div className="absolute overflow-hidden" style={{ left: RAIL, top: TOP, right: 0, bottom: 0 }}>
            <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: detail ? 0 : 1 }}>
              <QuotationsPage st={list} />
            </div>
            <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: detail ? 1 : 0, background: K.bg, pointerEvents: 'none' }}>
              <QuotePage st={dt} />
            </div>
          </div>
          <CreateSheet st={sh} />
        </div>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── List controls: the Filter menu, the Sort By Date popover and a row's status menu ── */

type StatusMenuSt = { id: string; tab: 'ACTIVE' | 'OUTCOME' | 'CLOSED'; hot: string | null };
type ManageUI = {
  filterOpen: boolean;
  filterHot: string | null;
  filter: string | null;
  sortOpen: boolean;
  preset: string | null;
  status: StatusMenuSt | null;
  row?: { id: string; hot: string | null } | null;
};
const UI_START: ManageUI = { filterOpen: false, filterHot: null, filter: null, sortOpen: false, preset: null, status: null };

const pop = (open: boolean): CSSProperties => ({
  opacity: open ? 1 : 0,
  transform: open ? 'translateY(0)' : 'translateY(-4px)',
  pointerEvents: 'none',
  borderColor: K.line,
  boxShadow: '0 8px 24px rgba(0,0,0,.1)',
});

const FILTERS = ['No Filter', 'Draft', 'Sent', 'Accepted', 'Rejected', 'Expired', 'Closed', 'Converted to Invoice', 'Viewed'];

function FilterMenu({ open, hot, value }: { open: boolean; hot: string | null; value: string | null }) {
  return (
    <div className="absolute rounded-md border bg-white p-1 transition-all duration-200" style={{ left: 0, top: 46, width: 185, ...pop(open) }}>
      {FILTERS.map((f) => (
        <div
          key={f}
          data-t={`f-${f}`}
          className="flex h-8 items-center rounded px-3 text-[14px] whitespace-nowrap"
          style={{ background: (hot ?? value ?? 'No Filter') === f ? K.soft : 'transparent' }}
        >
          {f}
        </div>
      ))}
    </div>
  );
}

const PRESETS = ['Yesterday', 'Last 7 days', 'Last 14 days', 'Last 30 days', 'This Week', 'Last Week', 'Last Month'];
type Day = { d: number; m: number };
const days = (m: number, a: number, b: number): Day[] => Array.from({ length: b - a + 1 }, (_, i) => ({ d: a + i, m }));
const NOV: Day[] = [...days(11, 1, 30), ...days(12, 1, 5)];
const DEC: Day[] = [...days(11, 29, 30), ...days(12, 1, 31), ...days(1, 1, 2)];

function Month({ x, title, cells, month, on, side }: { x: number; title: string; cells: Day[]; month: number; on: boolean; side: 'l' | 'r' }) {
  const inRange = (c: Day) => on && ((c.m === 11 && c.d >= 23) || (c.m === 12 && c.d <= 22));
  const end = (c: Day) => (c.m === 12 && c.d === 22) || (on && c.m === 11 && c.d === 23);
  const Chev = side === 'l' ? ChevronLeft : ChevronRight;
  return (
    <>
      <span className="absolute flex items-center justify-center" style={{ left: side === 'l' ? x - 16 : x + 198 - 16, top: 39, width: 32, height: 24 }}>
        <Chev size={15} strokeWidth={1.75} />
      </span>
      <span className="absolute text-center text-[13.5px] font-medium" style={{ left: x, width: 198, top: 41 }}>
        {title}
      </span>
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((w, i) => (
        <span key={w} className="absolute text-center text-[12.5px]" style={{ left: x + i * 33 - 16, width: 32, top: 82, color: K.muted }}>
          {w}
        </span>
      ))}
      {cells.map((c, i) => {
        const own = c.m === month;
        const e = own && end(c);
        const r = own && inRange(c);
        return (
          <span
            key={i}
            className="absolute flex items-center justify-center rounded-md text-[13px] transition-colors duration-300"
            style={{
              left: x + (i % 7) * 33 - 16,
              top: 113 + Math.floor(i / 7) * 40,
              width: 32,
              height: 32,
              color: e ? '#fff' : own ? K.fg : '#A8A29E',
              background: e ? K.pri : r ? 'rgba(0,179,137,.12)' : 'transparent',
              fontWeight: e ? 600 : 400,
            }}
          >
            {c.d}
          </span>
        );
      })}
    </>
  );
}

function DatePopover({ open, preset }: { open: boolean; preset: string | null }) {
  const on = preset === 'Last 30 days';
  const box = (left: number, v: string) => (
    <span className="absolute flex items-center justify-center rounded-md border bg-white text-[13px] tracking-[.02em]" style={{ left, top: 388, width: 124, height: 38, borderColor: K.line }}>
      {v}
    </span>
  );
  return (
    <div className="absolute rounded-lg border bg-white transition-all duration-200" style={{ right: 0, top: 46, width: 687, height: 457, ...pop(open) }}>
      {PRESETS.map((p, i) => (
        <span
          key={p}
          data-t={`p-${p}`}
          className="absolute flex h-8 items-center rounded-md px-3 text-[14px] whitespace-nowrap transition-colors"
          style={{ left: 18, top: 28 + i * 44, background: preset === p ? K.soft : 'transparent', fontWeight: preset === p ? 500 : 400 }}
        >
          {p}
        </span>
      ))}
      <Month x={210} title="November 2026" cells={NOV} month={11} on={on} side="l" />
      <Month x={449} title="December 2026" cells={DEC} month={12} on={on} side="r" />
      <span className="absolute h-px" style={{ left: 0, right: 0, top: 368, background: K.line }} />
      {box(17, on ? '11 / 23 / 2026' : '12 / 22 / 2026')}
      <span className="absolute text-[13px]" style={{ left: 147, top: 397, color: K.muted }}>
        –
      </span>
      {box(162, '12 / 22 / 2026')}
      <span className="absolute flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={{ left: 442, top: 388, width: 112, height: 38, borderColor: K.line }}>
        Cancel
      </span>
      <span
        data-t="apply"
        className="absolute flex items-center justify-center rounded-md text-[14px] font-medium text-white"
        style={{ left: 563, top: 388, width: 106, height: 38, background: K.pri }}
      >
        Apply Filter
      </span>
    </div>
  );
}

const ST_TABS: Record<StatusMenuSt['tab'], [string, string, string][]> = {
  ACTIVE: [
    ['Draft', K.soft, K.muted],
    ['Sent', K.infoBg, K.infoEm],
  ],
  OUTCOME: [
    ['Accepted', K.okBg, K.okEm],
    ['Rejected', 'rgba(239,68,68,.16)', '#B42318'],
    ['Expired', 'rgba(245,158,11,.18)', '#93370D'],
  ],
  CLOSED: [['Closed', K.soft, K.muted]],
};

function StatusMenu({ st, top }: { st: StatusMenuSt; top: number }) {
  return (
    <div className="absolute z-20 rounded-lg border bg-white p-1.5" style={{ left: 1106, top, width: 196, borderColor: K.line, boxShadow: '0 8px 24px rgba(0,0,0,.1)', animation: 'qa-in .2s ease' }}>
      <div className="flex rounded-md p-0.5" style={{ background: K.soft }}>
        {(['ACTIVE', 'OUTCOME', 'CLOSED'] as const).map((t) => (
          <span
            key={t}
            data-t={`tab-${t}`}
            className="flex h-6 flex-1 items-center justify-center rounded text-[10px] font-medium tracking-[.04em]"
            style={{ background: st.tab === t ? '#fff' : 'transparent', color: st.tab === t ? K.fg : K.muted, boxShadow: st.tab === t ? '0 1px 2px rgba(0,0,0,.08)' : 'none' }}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-1.5 flex flex-col gap-1">
        {ST_TABS[st.tab].map(([l, bg, fg]) => (
          <span
            key={l}
            data-t={`o-${l}`}
            className="flex h-[30px] items-center rounded-md px-2.5 text-[13px]"
            style={{ background: bg, color: fg, boxShadow: st.hot === l ? `inset 0 0 0 1.5px ${fg}` : 'none' }}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Shared frame for the step screens ── */

function Shell({ children, edit, after, crumbs }: { children: ReactNode; edit?: boolean; after?: ReactNode; crumbs?: string[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
      <style>{'@keyframes qa-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'}</style>
      <Rail />
      <Topbar edit={edit} crumbs={crumbs} />
      <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: RAIL - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}>
        <ChevronRight size={12} strokeWidth={2} />
      </span>
      <div className="absolute overflow-hidden" style={{ left: RAIL, top: TOP, right: 0, bottom: 0 }}>
        {children}
      </div>
      {after}
    </div>
  );
}

/* ── Step 1: manage every quotation — sort by date, filter, set the status ── */

const MANAGE_ROWS: Quote[] = [
  { id: 'q1006', no: 'Quo-Dec-2026-1006', subject: 'Landing page', to: 'Ethan Brooks', due: '20 Jan 2027', amount: '$2100.00', status: 'Sent', link: true },
  QUOTES[0],
  QUOTES[1],
  QUOTES[2],
  { ...QUOTES[3], due: '14 Nov 2026' },
  { id: 'q0999', no: 'Quo-Nov-2026-0999', subject: 'Logo design', to: 'Henry Clark', due: '09 Nov 2026', amount: '$800.00', status: 'Sent', link: true },
];
const RECENT = MANAGE_ROWS.slice(0, 4);
const MANAGE_START: ListState = { rows: MANAGE_ROWS, fresh: null, hot: null, accepted: false };
const acceptQ = (rows: Quote[]) => rows.map((q) => (q.id === 'q1003' ? { ...q, status: 'Accepted' as const } : q));

export function QuoteAppManageScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<ListState>(MANAGE_START);
  const [ui, setUi] = useState<ManageUI>(UI_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const uset = (p: Partial<ManageUI>) => setUi((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Sort by date: the last 30 days
      await clickOn(s, R(), setCur, 'sort');
      uset({ sortOpen: true });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'p-Last 30 days', { travel: 600 });
      uset({ preset: 'Last 30 days' });
      await s.wait(1000);
      await clickOn(s, R(), setCur, 'apply', { travel: 650 });
      uset({ sortOpen: false });
      setList((o) => ({ ...o, rows: RECENT }));
      await s.wait(1300);

      // Filter: only the quotes the client has opened
      await clickOn(s, R(), setCur, 'filter', { travel: 600 });
      uset({ filterOpen: true });
      await s.wait(650);
      await clickOn(s, R(), setCur, 'f-Viewed', { travel: 550 });
      uset({ filterHot: 'Viewed' });
      await s.wait(200);
      uset({ filterOpen: false, filterHot: null, filter: 'Viewed' });
      setList((o) => ({ ...o, rows: o.rows.filter((q) => q.id === 'q1003') }));
      await s.wait(1400);

      // The client said yes: set the status
      await clickOn(s, R(), setCur, 'st-q1003', { travel: 700 });
      uset({ status: { id: 'q1003', tab: 'ACTIVE', hot: null } });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'tab-OUTCOME', { travel: 400 });
      uset({ status: { id: 'q1003', tab: 'OUTCOME', hot: null } });
      await s.wait(600);
      await clickOn(s, R(), setCur, 'o-Accepted', { travel: 400 });
      uset({ status: { id: 'q1003', tab: 'OUTCOME', hot: 'Accepted' } });
      await s.wait(220);
      uset({ status: null });
      setList((o) => ({ ...o, accepted: true, rows: acceptQ(o.rows) }));
      await s.wait(1800);

      // Clear the filter
      await clickOn(s, R(), setCur, 'filter', { travel: 650 });
      uset({ filterOpen: true });
      await s.wait(550);
      await clickOn(s, R(), setCur, 'f-No Filter', { travel: 450 });
      uset({ filterHot: 'No Filter' });
      await s.wait(200);
      uset({ filterOpen: false, filterHot: null, filter: null });
      setList((o) => ({ ...o, rows: acceptQ(RECENT) }));
      await s.wait(1700);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setList(MANAGE_START);
        setUi(UI_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setList({ rows: acceptQ(RECENT), fresh: null, hot: null, accepted: true });
        setUi({ ...UI_START, preset: 'Last 30 days' });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell>
          <QuotationsPage st={list} ui={ui} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 2: create a quotation and build it — items, quantities, discount, tax, currency ── */

type Line = { name: string; qty: string; price: string };
type EdState = { lines: Line[]; focus: string | null; disc: string; tax: string; cur: 'USD' | 'EUR'; curOpen: boolean; curQ: string; saving: boolean; saved: boolean };
const ED_START: EdState = { lines: [], focus: null, disc: '', tax: '', cur: 'USD', curOpen: false, curQ: '', saving: false, saved: false };
const LINES: Line[] = [
  { name: 'UX & UI design', qty: '1', price: '2400' },
  { name: 'iOS & Android app', qty: '2', price: '3000' },
  { name: 'QA & launch', qty: '1', price: '1200' },
];

const num = (v: string) => parseFloat(v) || 0;
const sums = (st: EdState) => {
  const sub = st.lines.reduce((a, l) => a + num(l.qty) * num(l.price), 0);
  const disc = (sub * num(st.disc)) / 100;
  const tax = ((sub - disc) * num(st.tax)) / 100;
  return { sub, disc, tax, total: sub - disc + tax };
};

const CURS: [string, string][] = [
  ['sh', 'Saint Helena pound (SHP)'],
  ['kr', 'Won (KRW)'],
  ['ag', 'Eastern Caribbean dollar (XCD)'],
  ['cd', 'Congolese Franc (CDF)'],
  ['et', 'Ethiopian birr (ETB)'],
  ['eu', 'Euro (EUR)'],
  ['pl', 'Polish zloty (PLN)'],
];

function LineRow({ l, i, focus, sym }: { l: Line; i: number; focus: string | null; sym: string }) {
  const on = !!focus && focus.endsWith(`-${i}`);
  const f = (k: string) => focus === `${k}-${i}`;
  const cell = (k: string, v: string, w: number) =>
    on ? (
      <span
        data-t={`${k}-${i}`}
        className="flex items-center rounded border bg-white px-2 text-[12.5px]"
        style={{ width: w, height: 30, borderColor: f(k) ? K.doc : '#D4D4D4', boxShadow: f(k) ? '0 0 0 2px rgba(82,92,235,.15)' : 'none', justifyContent: k === 'q' ? 'center' : 'flex-start' }}
      >
        {v}
        {f(k) && <Caret />}
      </span>
    ) : (
      <span data-t={`${k}-${i}`}>{v}</span>
    );
  const amt = num(l.qty) * num(l.price);
  return (
    <div className="relative flex border-b text-[12.5px]" style={{ height: 65, borderColor: '#E5E5E5', color: '#333', animation: 'qa-in .3s ease' }}>
      <div style={{ width: 448, paddingLeft: 30, paddingTop: 12 }}>
        <div data-t={`n-${i}`} className="flex items-center text-[14px]" style={{ height: 20, color: l.name ? '#222' : '#9A9A9A', fontWeight: l.name ? 500 : 400 }}>
          {l.name || (f('n') ? '' : 'Enter item name')}
          {f('n') && <Caret />}
        </div>
        <div className="mt-1 text-[12px]" style={{ color: '#A3A3A3' }}>
          Enter description...
        </div>
      </div>
      {on && (
        <span className="absolute flex gap-1" style={{ left: 339, top: 12, color: '#737373' }}>
          {[Plus, Copy, X].map((I, k) => (
            <span key={k} className="flex h-[18px] w-[18px] items-center justify-center rounded-sm border bg-white" style={{ borderColor: '#D4D4D4' }}>
              <I size={10} strokeWidth={2} />
            </span>
          ))}
        </span>
      )}
      <span className="flex items-center justify-center" style={{ width: 70 }}>
        {cell('q', l.qty, 52)}
      </span>
      <span className="flex items-center justify-end gap-1.5" style={{ width: 76 }}>
        {sym}
        {cell('p', l.price, 58)}
      </span>
      <span className="flex items-center justify-end" style={{ width: 90 }}>
        {sym}
        {amt.toFixed(2)}
      </span>
    </div>
  );
}

function EditDoc({ st }: { st: EdState }) {
  const sym = st.cur === 'EUR' ? '€' : '$';
  const t = sums(st);
  const money = (n: number) => `${sym}${n.toFixed(2)}`;
  const rows: [string, string, string][] = [
    ['sub', 'SUBTOTAL', money(t.sub)],
    ['tax', num(st.tax) ? `TAX (${num(st.tax)}%)` : 'TOTAL TAX', money(t.tax)],
    ...(num(st.disc) ? [['disc', `DISCOUNT (${num(st.disc)}%)`, money(t.disc)] as [string, string, string]] : []),
    ['total', 'TOTAL', money(t.total)],
  ];
  const tTop = 389 + st.lines.length * 65 + 56 + 28;
  const bottom = 112 + tTop + rows.length * 41 + 30;
  const scroll = Math.max(0, bottom - (H - TOP));
  return (
    <div
      className="absolute overflow-hidden bg-white transition-transform duration-500"
      style={{ left: 191, top: 112, width: 768, height: 1084, color: '#222', transform: `translateY(-${scroll}px)` }}
    >
      <DocHead
        billTo="Ava Thompson"
        email="ava.thompson@example.com"
        meta={[
          ['Quotation', 'Quo-Dec-2026-1004'],
          ['Created at', '22 Dec 2026'],
          ['Expired at', '31 Jan 2027'],
          ['Subject', 'Mobile app MVP'],
        ]}
      />
      <div className="absolute" style={{ left: 34, right: 0, top: 349 }}>
        <div className="flex h-10 items-center text-[12.5px] font-semibold tracking-[.03em] text-white" style={{ background: K.doc }}>
          <span style={{ width: 448, paddingLeft: 30 }}>ITEM(S)</span>
          <span className="text-center" style={{ width: 70 }}>
            QTY.
          </span>
          <span className="text-right" style={{ width: 76 }}>
            PRICE
          </span>
          <span className="text-right" style={{ width: 90 }}>
            AMOUNT
          </span>
        </div>
        {st.lines.map((l, i) => (
          <LineRow key={i} l={l} i={i} focus={st.focus} sym={sym} />
        ))}
        <div className="flex items-center gap-5 text-[14px] font-medium" style={{ height: 56, paddingLeft: 18, color: K.pri }}>
          <span data-t="add-item" className="flex items-center gap-1.5">
            <Plus size={15} strokeWidth={2} />
            Add Item
          </span>
          <span className="flex items-center gap-1.5">
            <Briefcase size={14} strokeWidth={1.75} />
            From Services
          </span>
        </div>
      </div>
      <div className="absolute" style={{ left: 64, top: tTop + 4 }}>
        <div className="text-[15px] font-extrabold tracking-[.03em]">DEFAULT NOTE</div>
        <div className="text-[12.5px]" style={{ color: '#555' }}>
          Default description
        </div>
      </div>
      <div className="absolute flex flex-col gap-2" style={{ left: 416, top: tTop, width: 300 }}>
        {rows.map(([k, l, v]) => (
          <div key={k} className="flex gap-2.5" style={{ animation: k === 'disc' ? 'qa-in .3s ease' : undefined }}>
            <span className="flex h-[33px] items-center justify-center text-[12.5px] font-semibold tracking-[.02em] text-white" style={{ width: 186, background: K.doc }}>
              {l}
            </span>
            <span
              className="flex h-[33px] items-center justify-center text-[13px] font-semibold"
              style={{ width: 104, border: `1.5px solid ${K.doc}`, background: k === 'total' ? '#EEF0FD' : '#fff' }}
            >
              {v}
            </span>
          </div>
        ))}
      </div>
      <div className="absolute flex flex-col items-center" style={{ left: 416, top: tTop + rows.length * 41 + 40, width: 300 }}>
        <DocLogo size={0.9} />
        <div className="mt-3 h-px w-full" style={{ background: '#C9CCF5' }} />
        <div className="mt-1 text-[12px] tracking-[.08em]" style={{ color: '#6B6B6B' }}>
          SIGNATURE
        </div>
      </div>
    </div>
  );
}

function EditPanel({ st }: { st: EdState }) {
  const label = (top: number, l: string) => (
    <div className="absolute text-[14px] font-medium" style={{ left: 16, top }}>
      {l}
    </div>
  );
  const box = (top: number, h: number, children: ReactNode, o: { t?: string; focus?: boolean; left?: number; right?: number; bg?: string } = {}) => (
    <div
      data-t={o.t}
      className="absolute flex items-center gap-2 rounded-md border px-3 text-[14px]"
      style={{
        left: o.left ?? 16,
        right: o.right ?? 16,
        top,
        height: h,
        background: o.bg ?? '#fff',
        borderColor: o.focus ? K.pri : K.line,
        boxShadow: o.focus ? '0 0 0 3px rgba(0,179,137,.15)' : 'none',
      }}
    >
      {children}
    </div>
  );
  const eur = st.cur === 'EUR';
  const list = st.curQ ? CURS.filter(([, l]) => l.toLowerCase().includes(st.curQ)) : CURS;
  const val = (v: string, k: string) => (
    <>
      <span className="flex items-center" style={{ color: v ? K.fg : K.muted }}>
        {v || (st.focus === k ? '' : '0')}
        {st.focus === k && <Caret />}
      </span>
      <span className="ml-auto" style={{ color: K.muted }}>
        %
      </span>
    </>
  );
  return (
    <div className="absolute rounded-lg border" style={{ right: 24, top: 112, width: 350, height: 512, background: K.soft, borderColor: K.line }}>
      <div className="absolute text-[14px] font-semibold" style={{ left: 16, top: 12 }}>
        Quotation
      </div>
      <span className="absolute h-px" style={{ left: 16, right: 16, top: 44, background: K.line }} />
      {label(62, 'Bill To')}
      {box(
        88,
        38,
        <>
          Ava Thompson
          <span className="ml-auto text-[13px] font-medium" style={{ color: K.pri }}>
            Change
          </span>
        </>,
      )}
      {label(144, 'Currency')}
      {box(
        170,
        40,
        <>
          <span className="text-[11px]" style={{ color: K.muted }}>
            {eur ? 'eu' : 'us'}
          </span>
          <span>{eur ? 'Euro (EUR) (€)' : 'United States dollar (USD) ($)'}</span>
          <ChevronsUpDown size={15} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
        </>,
        { t: 'cur', focus: st.curOpen },
      )}
      {label(233, 'Discount Type')}
      {box(
        259,
        38,
        <>
          Percentage
          <ChevronDown size={15} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
        </>,
        { bg: K.bg },
      )}
      {label(317, 'Discount')}
      {box(343, 38, val(st.disc, 'disc'), { t: 'disc', focus: st.focus === 'disc', bg: K.bg })}
      {label(401, 'Tax')}
      {box(427, 38, <span style={{ color: K.muted }}>Select tax</span>, { right: 115, bg: K.bg })}
      {box(427, 38, val(st.tax, 'tax'), { t: 'tax', focus: st.focus === 'tax', left: 243, bg: K.bg })}
      <div className="absolute text-[12px] font-medium underline" style={{ left: 16, top: 482, color: K.pri }}>
        Manage taxes
      </div>

      {/* Currency list */}
      <div className="absolute z-10 overflow-hidden rounded-md border bg-white transition-all duration-200" style={{ left: 16, right: 16, top: 216, ...pop(st.curOpen) }}>
        <div className="flex h-10 items-center gap-2 border-b px-3 text-[13.5px]" style={{ borderColor: K.line }}>
          <Search size={14} strokeWidth={1.75} style={{ color: K.muted }} />
          <span className="flex items-center" style={{ color: st.curQ ? K.fg : K.muted }}>
            {st.curOpen && !st.curQ && <Caret />}
            {st.curQ || 'Search Currency'}
            {st.curOpen && st.curQ && <Caret />}
          </span>
        </div>
        <div className="p-1">
          {list.map(([c, l], i) => (
            <div key={c} data-t={c === 'eu' ? 'cur-Euro' : undefined} className="flex h-8 items-center gap-2 rounded px-2 text-[13.5px]" style={{ background: i === 0 ? K.soft : 'transparent' }}>
              <span className="text-[10px] uppercase" style={{ color: K.muted }}>
                {c}
              </span>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EditPage({ st }: { st: EdState }) {
  const sq = (node: ReactNode, o: { bg?: string; border?: boolean } = {}) => (
    <span className="flex h-[42px] w-[42px] items-center justify-center rounded-lg" style={{ background: o.bg ?? K.soft, border: o.border ? `1px solid ${K.line}` : 'none' }}>
      {node}
    </span>
  );
  return (
    <div className="absolute inset-0">
      <span className="absolute" style={{ left: 20, top: 21 }}>
        {sq(<ArrowLeft size={16} strokeWidth={1.75} />, { bg: '#fff', border: true })}
      </span>
      <div className="absolute text-[20px] leading-7 font-semibold" style={{ left: 76, top: 28 }}>
        Quotation
      </div>
      <div className="absolute flex items-center gap-2" style={{ right: 24, top: 21 }}>
        <span className="mr-1 flex h-8 w-8 items-center justify-center rounded-md" style={{ background: K.brainBg, color: K.infoEm }}>
          <Brain size={15} strokeWidth={1.75} />
        </span>
        {sq(<History size={16} strokeWidth={1.75} />)}
        {sq(<Printer size={16} strokeWidth={1.75} />)}
        <span className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium" style={{ background: K.soft }}>
          <Download size={15} strokeWidth={1.75} />
          Download
        </span>
        <span data-t="save" className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium text-white" style={{ background: K.pri }}>
          {st.saving && <Spinner size={14} />}
          Save Changes
        </span>
        {sq(<Ellipsis size={17} strokeWidth={2} />, { bg: '#fff', border: true })}
      </div>
      <div className="absolute h-px" style={{ left: 20, right: 24, top: 79, background: K.line }} />
      <EditDoc st={st} />
      <EditPanel st={st} />
    </div>
  );
}

const BUILD_DONE: EdState = { ...ED_START, lines: LINES, disc: '10', tax: '8', cur: 'EUR' };

export function QuoteAppBuildScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [sh, setSh] = useState<SheetState>(SHEET_START);
  const [ed, setEd] = useState<EdState>(ED_START);
  const [page, setPage] = useState<'list' | 'edit'>('list');
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const sset = (p: Partial<SheetState>) => setSh((o) => ({ ...o, ...p }));
  const eset = (p: Partial<EdState>) => setEd((o) => ({ ...o, ...p }));
  const line = (i: number, p: Partial<Line>) => setEd((o) => ({ ...o, lines: o.lines.map((l, j) => (j === i ? { ...l, ...p } : l)) }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // Create New Quotation
      await clickOn(s, R(), setCur, 'create');
      sset({ on: true });
      await s.wait(750);
      await clickOn(s, R(), setCur, 'pick', { travel: 650 });
      sset({ picker: true });
      await s.wait(600);
      await clickOn(s, R(), setCur, 'pick-recent', { travel: 450 });
      sset({ picker: false, client: 'Ava Thompson' });
      await s.wait(400);
      await clickOn(s, R(), setCur, 'subject', { travel: 450 });
      sset({ focus: 'subject' });
      await s.type((v) => sset({ subject: v }), 'Mobile app MVP', 55);
      await s.wait(250);
      await clickOn(s, R(), setCur, 'date', { travel: 500 });
      sset({ focus: null, date: '31 Jan 2027' });
      await s.wait(500);
      await clickOn(s, R(), setCur, 'sheet-create', { travel: 600 });
      sset({ busy: true });
      await s.wait(900);
      setSh(SHEET_START);
      setPage('edit');
      await s.wait(1300);

      // Line items, quantities and rates
      for (let i = 0; i < LINES.length; i++) {
        const L = LINES[i];
        await clickOn(s, R(), setCur, 'add-item', { travel: i ? 650 : 800 });
        setEd((o) => ({ ...o, lines: [...o.lines, { name: '', qty: '1', price: '' }], focus: `n-${i}` }));
        await s.wait(300);
        await s.type((v) => line(i, { name: v }), L.name, 45);
        await s.wait(200);
        if (L.qty !== '1') {
          await clickOn(s, R(), setCur, `q-${i}`, { travel: 450 });
          eset({ focus: `q-${i}` });
          line(i, { qty: '' });
          await s.type((v) => line(i, { qty: v }), L.qty, 120);
          await s.wait(150);
        }
        await clickOn(s, R(), setCur, `p-${i}`, { travel: 400 });
        eset({ focus: `p-${i}` });
        await s.type((v) => line(i, { price: v }), L.price, 90);
        await s.wait(350);
      }
      eset({ focus: null });

      // Discount and tax
      await clickOn(s, R(), setCur, 'disc', { travel: 750 });
      eset({ focus: 'disc' });
      await s.type((v) => eset({ disc: v }), '10', 140);
      await s.wait(700);
      await clickOn(s, R(), setCur, 'tax', { travel: 450 });
      eset({ focus: 'tax' });
      await s.type((v) => eset({ tax: v }), '8', 140);
      await s.wait(700);
      eset({ focus: null });

      // Switch the currency
      await clickOn(s, R(), setCur, 'cur', { travel: 550 });
      eset({ curOpen: true });
      await s.wait(500);
      await s.type((v) => eset({ curQ: v }), 'eur', 130);
      await s.wait(400);
      await clickOn(s, R(), setCur, 'cur-Euro', { travel: 400 });
      eset({ cur: 'EUR', curOpen: false, curQ: '' });
      await s.wait(1300);

      // Save
      await clickOn(s, R(), setCur, 'save', { travel: 700 });
      eset({ saving: true });
      await s.wait(1000);
      eset({ saving: false });
      await s.wait(1600);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setSh(SHEET_START);
        setEd(ED_START);
        setPage('list');
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSh(SHEET_START);
        setEd(BUILD_DONE);
        setPage('edit');
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  const edit = page === 'edit';
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell edit={edit} after={<CreateSheet st={sh} />}>
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: edit ? 0 : 1 }}>
            <QuotationsPage st={LIST_START} />
          </div>
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: edit ? 1 : 0, background: K.bg, pointerEvents: 'none' }}>
            <EditPage st={ed} />
          </div>
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Documents: the colour-band layout (Minimal 1, also the invoice page) and the side-bar layout (Minimal 11) ── */

type DocData = { title: string; from: string[]; to: string[]; subject: string; meta: [string, string][]; items: [string, string, string, string][]; totals: [string, string][] };

const SAMPLE: DocData = {
  title: 'Quotation',
  from: ['Your Company', 'hello@yourcompany.com', '89 Banani, Qamarul Zaman Avenue'],
  to: ['Sample Client', 'House #11, Main Road, Block C', 'client@example.com'],
  subject: 'Website Redesign Proposal',
  meta: [
    ['Quotation', 'INV-0001'],
    ['Created At', '08 Dec 2026'],
    ['Expired At', '18 Dec 2026'],
  ],
  items: [
    ['1', 'Design & Development', '1', '$2199'],
    ['2', 'App Installation', '1', '$300'],
  ],
  totals: [
    ['Subtotal', '$2499.00'],
    ['Total Tax', '$249.90'],
    ['Discount', '$40.00'],
    ['Total', '$2708.90'],
  ],
};

const DOC_H = 1014;

function BandDoc({ c, d, logo }: { c: string; d: DocData; logo?: boolean }) {
  const cols = [70, 250, 90, 110, 184];
  return (
    <div className="absolute inset-0 overflow-hidden border" style={{ background: '#FCFBFA', borderColor: K.line, color: K.fg }}>
      <div className="absolute inset-x-0 top-0 transition-colors duration-500" style={{ height: 373, background: c }}>
        <div className="absolute text-[32px] leading-none font-semibold text-white" style={{ left: 32, top: 56 }}>
          {d.title}
        </div>
        {logo && (
          <span className="absolute" style={{ right: 40, top: 52 }}>
            <DocLogo light />
          </span>
        )}
        <span className="absolute h-px" style={{ left: 32, right: 32, top: 132, background: 'rgba(255,255,255,.22)' }} />
        {[
          ['Bill From', d.from, 32],
          ['Bill To', d.to, 593],
        ].map(([l, v, x]) => (
          <div key={l as string} className="absolute text-[16px] leading-6 font-medium" style={{ left: x as number, top: 161 }}>
            <div style={{ color: 'rgba(225,232,255,.85)' }}>{l as string}</div>
            {(v as string[]).map((t, i) => (
              <div key={t} className="text-white" style={{ fontSize: i ? 15 : 16, fontWeight: i ? 400 : 500, marginTop: i === 1 ? 4 : 0 }}>
                {t}
              </div>
            ))}
          </div>
        ))}
        <div className="absolute text-[16px] leading-6 font-medium" style={{ left: 32, top: 285 }}>
          <div style={{ color: 'rgba(225,232,255,.85)' }}>Subject</div>
          <div className="mt-1 text-white">{d.subject}</div>
        </div>
      </div>
      <div className="absolute" style={{ left: 32, top: 409 }}>
        {d.meta.map(([l, v]) => (
          <div key={l} className="flex text-[16px] leading-[26px]">
            <span className="font-medium" style={{ width: 110 }}>
              {l}
            </span>
            <span style={{ color: K.muted }}>{v}</span>
          </div>
        ))}
      </div>
      <span className="absolute h-px" style={{ left: 32, right: 32, top: 500, background: K.line }} />
      <div className="absolute" style={{ left: 32, right: 32, top: 535 }}>
        <div className="flex border text-[14px] font-medium" style={{ height: 53, background: '#F2F1ED', borderColor: K.line }}>
          {['Id', 'Item(s)', 'Qty.', 'Price', 'Amount'].map((h, i) => (
            <span key={h} className="flex items-center px-3.5" style={{ width: cols[i], borderLeft: i ? `1px solid ${K.line}` : 'none', justifyContent: i === 4 ? 'flex-end' : 'flex-start' }}>
              {h}
            </span>
          ))}
        </div>
        {d.items.map((r) => (
          <div key={r[0]} className="flex border-x border-b text-[14px]" style={{ height: 53, borderColor: K.line }}>
            {[r[0], r[1], r[2], r[3], r[3].replace(/[^\d.]/g, '') ? `${r[3][0]}${(Number(r[3].replace(/[^\d.]/g, '')) * Number(r[2])).toFixed(2)}` : r[3]].map((v, i) => (
              <span key={i} className="flex items-center px-3.5" style={{ width: cols[i], justifyContent: i === 4 ? 'flex-end' : 'flex-start' }}>
                {v}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute flex flex-col" style={{ left: 416, width: 310, top: 535 + 53 * (d.items.length + 1) + 32 }}>
        {d.totals.map(([l, v], i) => {
          const last = i === d.totals.length - 1;
          return (
            <div
              key={l}
              className="flex items-center justify-between rounded-md px-4 text-[16px]"
              style={{ height: last ? 54 : 48, marginTop: last ? 2 : 0, background: last ? '#F2F1ED' : 'transparent' }}
            >
              <span className="font-medium" style={{ color: last ? K.fg : K.muted }}>
                {l}
              </span>
              <span className="font-semibold">{v}</span>
            </div>
          );
        })}
      </div>
      <div className="absolute flex flex-col items-center" style={{ left: 560, width: 180, top: 535 + 53 * (d.items.length + 1) + 32 + 48 * (d.totals.length - 1) + 56 + 100 }}>
        <span className="text-[16px] font-medium">Signature</span>
        {logo && (
          <span className="mt-3">
            <DocLogo size={0.85} />
          </span>
        )}
      </div>
    </div>
  );
}

function SideDoc({ c }: { c: string }) {
  const meta: [string, string][] = [
    ['QUOTATION', 'INV-0001'],
    ['CREATED AT', '08 Dec 2026'],
    ['EXPIRED AT', '18 Dec 2026'],
    ['SUBJECT', 'Website Redesign Proposal'],
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-white" style={{ color: '#222' }}>
      <div className="absolute top-0 bottom-0 left-0 transition-colors duration-500" style={{ width: 26, background: c }} />
      <div className="absolute" style={{ left: 64, top: 50, width: 330 }}>
        <div className="text-[16px] font-extrabold tracking-[.03em]">BILL TO:</div>
        <div className="mt-1.5 text-[12.5px] leading-[21px] font-bold">{SAMPLE.to[0]}</div>
        {[SAMPLE.to[1], 'Dhaka, Dhaka, Bangladesh', SAMPLE.to[2]].map((t) => (
          <div key={t} className="text-[12.5px] leading-[21px]" style={{ color: '#333' }}>
            {t}
          </div>
        ))}
        <div className="mt-6 text-[16px] font-extrabold tracking-[.03em]">QUOTATION</div>
        <div className="mt-1.5">
          {meta.map(([l, v]) => (
            <div key={l} className="flex text-[12.5px] leading-[21px]">
              <span style={{ width: 98, color: '#6B6B6B' }}>{l}</span>
              <span style={{ color: '#333' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute flex flex-col gap-1.5" style={{ left: 416, top: 46 }}>
        {[SAMPLE.from[1], '89 Banani, Qamarul Zaman Avenue, Dhaka', 'Tax/VAT ID: 104-216-196'].map((t) => (
          <div key={t} className="flex items-center gap-2.5 text-[12px]" style={{ color: '#444' }}>
            <span className="h-[22px] w-[22px] transition-colors duration-500" style={{ background: c }} />
            {t}
          </div>
        ))}
      </div>
      <div className="absolute text-center text-[46px] leading-none font-extrabold tracking-[.04em] transition-colors duration-500" style={{ left: 416, right: 0, top: 150, color: c }}>
        QUOTATION
      </div>
      <div className="absolute transition-colors duration-500" style={{ left: 416, right: 0, top: 203, height: 4, background: c }} />
      <div className="absolute" style={{ left: 34, right: 0, top: 330 }}>
        <div className="flex h-10 items-center text-[12.5px] font-semibold tracking-[.03em] text-white transition-colors duration-500" style={{ background: c }}>
          <span style={{ width: 448, paddingLeft: 30 }}>ITEM(S)</span>
          <span className="text-center" style={{ width: 70 }}>
            QTY.
          </span>
          <span className="text-right" style={{ width: 76 }}>
            PRICE
          </span>
          <span className="text-right" style={{ width: 90 }}>
            AMOUNT
          </span>
        </div>
        {SAMPLE.items.map(([, n, q, p]) => (
          <div key={n} className="flex h-10 items-center border-b text-[12.5px]" style={{ borderColor: '#E5E5E5', color: '#333' }}>
            <span style={{ width: 448, paddingLeft: 30 }}>{n}</span>
            <span className="text-center" style={{ width: 70 }}>
              {q}
            </span>
            <span className="text-right" style={{ width: 76 }}>
              {p}
            </span>
            <span className="text-right" style={{ width: 90 }}>
              {p}.00
            </span>
          </div>
        ))}
      </div>
      <div className="absolute" style={{ left: 64, top: 470 }}>
        <div className="text-[15px] font-extrabold tracking-[.03em]">TERMS</div>
        <div className="text-[12.5px]" style={{ color: '#555' }}>
          Payment due within 14 days.
        </div>
      </div>
      <div className="absolute flex flex-col gap-2" style={{ left: 416, top: 470, width: 300 }}>
        {SAMPLE.totals.map(([l, v]) => (
          <div key={l} className="flex gap-2.5">
            <span className="flex h-[33px] items-center justify-center text-[12.5px] font-semibold text-white uppercase transition-colors duration-500" style={{ width: 186, background: c }}>
              {l}
            </span>
            <span className="flex h-[33px] items-center justify-center text-[13px] font-semibold" style={{ width: 104, border: `1.5px solid ${c}` }}>
              {v}
            </span>
          </div>
        ))}
      </div>
      <div className="absolute flex flex-col items-center" style={{ left: 416, top: 700, width: 300 }}>
        <div className="h-px w-full" style={{ background: '#C9CCF5' }} />
        <div className="mt-1 text-[12px] tracking-[.08em]" style={{ color: '#6B6B6B' }}>
          SIGNATURE
        </div>
      </div>
    </div>
  );
}

/* Thumbnails of the other layouts: at this size the text is only lines, so they are drawn as bars. */
type Variant = 'band' | 'side' | 'plain' | 'dark' | 'top' | 'grid';

function Bars({ x, y, w, n, gap = 26, c = '#D9D6D0', h = 10 }: { x: number; y: number; w: number[]; n?: number; gap?: number; c?: string; h?: number }) {
  return (
    <>
      {Array.from({ length: n ?? w.length }, (_, i) => (
        <span key={i} className="absolute rounded-sm" style={{ left: x, top: y + i * gap, width: w[i % w.length], height: h, background: c }} />
      ))}
    </>
  );
}

function SketchDoc({ v, c }: { v: Variant; c: string }) {
  const head = v === 'dark' ? '#1E293B' : c;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: v === 'plain' || v === 'grid' ? '#FCFBFA' : '#fff' }}>
      {(v === 'top' || v === 'dark') && <div className="absolute inset-x-0 top-0 transition-colors duration-500" style={{ height: v === 'dark' ? 120 : 220, background: head }} />}
      {v === 'grid' && (
        <span className="absolute text-[64px] font-bold" style={{ left: 40, top: 30, fontFamily: 'Georgia, serif', color: '#222' }}>
          Quotation
        </span>
      )}
      {v === 'plain' && <div className="absolute rounded" style={{ left: 40, right: 40, top: 150, height: 230, background: '#EFEDE8' }} />}
      <Bars x={40} y={v === 'top' ? 260 : 170} w={[150, 210, 180, 120]} n={4} c={v === 'plain' ? '#C9C5BE' : '#D9D6D0'} />
      <Bars x={430} y={v === 'top' ? 40 : 170} w={[200, 160, 230, 120]} n={4} c={v === 'top' ? 'rgba(255,255,255,.75)' : v === 'plain' ? '#C9C5BE' : '#D9D6D0'} />
      {v === 'dark' && <span className="absolute rounded-sm" style={{ left: 40, top: 44, width: 200, height: 26, background: 'rgba(255,255,255,.85)' }} />}
      <div className="absolute transition-colors duration-500" style={{ left: 40, right: 40, top: 470, height: 44, background: v === 'plain' || v === 'grid' ? '#E7E4DE' : c }} />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute border-b"
          style={{
            left: 40,
            right: 40,
            top: 514 + i * 50,
            height: 50,
            borderColor: '#E5E2DC',
            borderLeft: v === 'grid' ? '1px solid #E5E2DC' : 'none',
            borderRight: v === 'grid' ? '1px solid #E5E2DC' : 'none',
          }}
        >
          <span className="absolute rounded-sm" style={{ left: 16, top: 20, width: 200, height: 10, background: '#D9D6D0' }} />
          <span className="absolute rounded-sm" style={{ right: 16, top: 20, width: 80, height: 10, background: '#D9D6D0' }} />
        </div>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute flex justify-between"
          style={{ left: 440, right: 40, top: 700 + i * 40, height: 30, background: i === 3 ? (v === 'plain' || v === 'grid' ? '#E7E4DE' : c) : 'transparent' }}
        >
          <span className="mt-2.5 ml-3 rounded-sm" style={{ width: 90, height: 10, background: i === 3 && v !== 'plain' && v !== 'grid' ? 'rgba(255,255,255,.8)' : '#D9D6D0' }} />
          <span className="mt-2.5 mr-3 rounded-sm" style={{ width: 70, height: 10, background: i === 3 && v !== 'plain' && v !== 'grid' ? 'rgba(255,255,255,.8)' : '#C9C5BE' }} />
        </div>
      ))}
    </div>
  );
}

function TplDoc({ v, c }: { v: Variant; c: string }) {
  if (v === 'band') return <BandDoc c={c} d={SAMPLE} />;
  if (v === 'side') return <SideDoc c={c} />;
  return <SketchDoc v={v} c={c} />;
}

function Scaled({ w, children }: { w: number; children: ReactNode }) {
  const s = w / 768;
  return (
    <div className="relative overflow-hidden" style={{ width: w, height: DOC_H * s }}>
      <div className="absolute top-0 left-0" style={{ width: 768, height: DOC_H, transform: `scale(${s})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  );
}

/* ── Step 3: Settings › Quotations › Template ── */

const SWATCHES = ['#525CEB', '#00379D', '#00672F', '#6D1786', '#000000', '#F2A024', '#1C5CA8', '#3B3B3B', '#E8A39B', '#FFC40C', '#0B2E91'];
const TPLS: [string, Variant][] = [
  ['Minimal 1', 'band'],
  ['Modern 2', 'plain'],
  ['Modern 3', 'plain'],
  ['Classic 4', 'plain'],
  ['Classic 5', 'plain'],
  ['Minimal 6', 'plain'],
  ['Colorful 7', 'band'],
  ['Colorful 8', 'top'],
  ['Colorful 9', 'top'],
  ['Colorful 10', 'dark'],
  ['Minimal 11', 'side'],
  ['Modern 12', 'plain'],
  ['Classic 13', 'plain'],
  ['Minimal 14', 'grid'],
  ['Modern 15', 'plain'],
  ['Colorful 16', 'top'],
  ['Modern 17', 'top'],
  ['Classic 18', 'plain'],
];
const CATS = ['All', 'Minimal', 'Modern', 'Classic', 'Colorful'];

const SET_NAV: [string | null, string[]][] = [
  [null, ['Overview']],
  ['Account', ['My Account']],
  ['Workspace', ['General', 'Domain & Security', 'People & Access', 'Customization', 'Data & Files']],
  ['Modules', ['Projects & Tasks', 'Contacts & CRM', 'Inbox', 'Email & WhatsApp', 'Support', 'Meetings', 'Forms', 'Service Catalog', 'Invoices', 'Quotations', 'Client Portal']],
  ['Billing & Payments', []],
];

const NAV_ICON: Record<string, IconT> = {
  Overview: LayoutGrid,
  'My Account': User,
  General: Building2,
  'Domain & Security': Shield,
  'People & Access': UsersRound,
  Customization: SlidersHorizontal,
  'Data & Files': Database,
  'Projects & Tasks': Folder,
  'Contacts & CRM': Target,
  Inbox: Inbox,
  'Email & WhatsApp': Mail,
  Support: Headset,
  Meetings: CalendarDays,
  Forms: ClipboardList,
  'Service Catalog': Store,
  Invoices: Receipt,
  Quotations: FileText,
  'Client Portal': Globe,
};

function SettingsNav() {
  let y = 88;
  const rows: ReactNode[] = [];
  SET_NAV.forEach(([h, items]) => {
    if (h) {
      rows.push(
        <div key={h} className="absolute text-[11.5px] font-semibold tracking-[.05em] uppercase" style={{ left: 20, top: y + 8, color: K.muted }}>
          {h}
        </div>,
      );
      y += 33;
    }
    items.forEach((it) => {
      const on = it === 'Quotations';
      rows.push(
        <div
          key={it}
          className="absolute flex h-8 items-center rounded-md px-2 text-[14px]"
          style={{ left: 12, right: 12, top: y, background: on ? K.soft : 'transparent', fontWeight: on ? 500 : 400 }}
        >
          {(() => {
            const I = NAV_ICON[it] ?? FileText;
            return <I size={15} strokeWidth={1.75} className="mr-2.5" style={{ color: '#57534E' }} />;
          })()}
          {it}
        </div>,
      );
      y += 33;
    });
  });
  return (
    <div className="absolute top-0 bottom-0 left-0 border-r" style={{ width: 256, borderColor: K.line, background: K.bg }}>
      <div className="absolute text-[16px] font-semibold" style={{ left: 20, top: 14 }}>
        Settings
      </div>
      <div className="absolute flex items-center gap-2 rounded-md border bg-white px-3 text-[14px]" style={{ left: 12, right: 12, top: 50, height: 32, borderColor: K.line, color: K.muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search settings
      </div>
      {rows}
    </div>
  );
}

type TplState = { color: string; hotColor: string | null; cat: string; tpl: string; scroll: number };
const TPL_START: TplState = { color: '#525CEB', hotColor: null, cat: 'All', tpl: 'Minimal 11', scroll: 0 };

function TemplatePage({ st }: { st: TplState }) {
  const L = 412;
  const CARD = 232;
  const list = st.cat === 'All' ? TPLS : TPLS.filter(([n]) => n.startsWith(st.cat));
  const variant = TPLS.find(([n]) => n === st.tpl)![1];
  const divider = (top: number) => <span className="absolute h-px" style={{ left: 25, width: 538, top, background: K.line }} />;
  return (
    <div className="absolute inset-0">
      <SettingsNav />
      <div className="absolute inset-0 transition-transform duration-700 ease-in-out" style={{ transform: `translateY(-${st.scroll}px)` }}>
        <div className="absolute" style={{ left: L, top: 21 }}>
          <div className="text-[24px] leading-8 font-semibold">Quotations</div>
          <div className="text-[14px]" style={{ color: K.muted }}>
            The design and theme color used for generated documents.
          </div>
        </div>
        <div className="absolute flex border-b" style={{ left: L, width: 960, top: 89, height: 40, borderColor: K.line }}>
          {['General', 'Reminder', 'Template', 'Note', 'Labels', 'Default Items'].map((t) => (
            <span
              key={t}
              className="flex items-center px-3 text-[14px]"
              style={{
                fontWeight: t === 'Template' ? 600 : 400,
                color: t === 'Template' ? K.fg : K.muted,
                borderBottom: t === 'Template' ? `2px solid ${K.pri}` : '2px solid transparent',
                marginBottom: -1,
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <div
          className="absolute flex items-center rounded-lg border px-4 text-[14px]"
          style={{ left: L, width: 960, top: 150, height: 61, background: 'rgba(0,179,137,.1)', borderColor: 'rgba(0,179,137,.25)' }}
        >
          <span className="mr-3 h-2 w-2 rounded-full" style={{ background: K.pri }} />
          <span className="font-semibold">Quotations is on for everyone.</span>
          <span className="ml-1.5" style={{ color: K.muted }}>
            Turn modules on or off in one place.
          </span>
          <span className="ml-auto flex h-9 items-center rounded-md border bg-white px-3 font-medium" style={{ borderColor: K.line }}>
            Open Modules & Menu
          </span>
        </div>

        <div className="absolute rounded-lg border bg-white" style={{ left: L, width: 960, top: CARD, height: 1620, borderColor: K.line }}>
          <div className="absolute" style={{ left: 25, top: 20 }}>
            <div className="text-[16px] font-semibold">Theme Color</div>
            <div className="text-[14px]" style={{ color: K.muted }}>
              Used for headers, table heads and accents.
            </div>
          </div>
          {SWATCHES.map((c, i) => (
            <span
              key={c}
              data-t={`sw-${c}`}
              className="absolute flex items-center justify-center rounded-full text-white transition-shadow"
              style={{
                left: 25 + i * 44,
                top: 82,
                width: 32,
                height: 32,
                background: c,
                boxShadow: st.color === c ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : st.hotColor === c ? `0 0 0 2px #fff, 0 0 0 3px ${K.line}` : 'none',
              }}
            >
              {st.color === c && <Check size={15} strokeWidth={2.5} />}
            </span>
          ))}
          <span className="absolute flex items-center gap-2 rounded-md border px-3 text-[14px]" style={{ left: 25, top: 126, height: 36, borderColor: K.line }}>
            <span className="h-3.5 w-3.5 rounded-[3px] transition-colors" style={{ background: st.color }} />
            <span className="text-[11px] font-medium">{st.color.toUpperCase()}</span>
            Custom Color
          </span>
          {divider(182)}
          <div className="absolute" style={{ left: 25, top: 203, width: 538 }}>
            <div className="text-[16px] font-semibold">Highlight Text Color</div>
            <div className="text-[14px]" style={{ color: K.muted }}>
              Colour of the names and item titles in templates that highlight them (Eighteenth). Leave it unset to use the theme color.
            </div>
          </div>
          <span className="absolute flex items-center gap-2 rounded-md border px-3 text-[13px]" style={{ left: 25, top: 285, height: 36, borderColor: K.line }}>
            <span className="h-3.5 w-3.5 rounded-[3px] transition-colors" style={{ background: st.color }} />
            Using the theme color
          </span>
          {divider(341)}
          <div className="absolute" style={{ left: 25, top: 373 }}>
            <div className="text-[16px] font-semibold">Template</div>
            <div className="text-[14px]" style={{ color: K.muted }}>
              Pick a layout. The preview updates as you choose.
            </div>
          </div>
          <div className="absolute flex rounded-md p-1" style={{ left: 25, top: 424, height: 36, background: K.soft }}>
            {CATS.map((c) => (
              <span
                key={c}
                data-t={`cat-${c}`}
                className="flex items-center rounded px-3 text-[14px]"
                style={{ background: st.cat === c ? '#fff' : 'transparent', color: st.cat === c ? K.fg : K.muted, boxShadow: st.cat === c ? '0 1px 2px rgba(0,0,0,.08)' : 'none' }}
              >
                {c}
              </span>
            ))}
          </div>
          {list.map(([n, v], i) => {
            const on = st.tpl === n;
            return (
              <div
                key={n}
                data-t={`tpl-${n}`}
                className="absolute rounded-lg border bg-white"
                style={{
                  left: 25 + (i % 3) * 185,
                  top: 476 + Math.floor(i / 3) * 262,
                  width: 169,
                  height: 246,
                  borderColor: on ? K.pri : K.line,
                  boxShadow: on ? `0 0 0 1px ${K.pri}` : 'none',
                  animation: 'qa-in .3s ease',
                }}
              >
                <span className="absolute overflow-hidden rounded border" style={{ left: 9, top: 9, borderColor: K.lineSoft }}>
                  <Scaled w={150}>
                    <TplDoc v={v} c={st.color} />
                  </Scaled>
                </span>
                {on && (
                  <span className="absolute flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ right: 16, top: 16, background: K.pri }}>
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
                <span className="absolute text-[14px]" style={{ left: 9, top: 215 }}>
                  {n}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live preview: sticks to the top as the page scrolls */}
      <div
        className="absolute rounded-lg border transition-[top] duration-700 ease-in-out"
        style={{ left: L + 595, top: Math.max(37, CARD + 20 - st.scroll), width: 340, height: 473, background: K.bg, borderColor: K.line }}
      >
        <div className="absolute text-[14px] font-semibold" style={{ left: 17, top: 14 }}>
          Live preview
        </div>
        <div className="absolute text-[13px]" style={{ right: 17, top: 15, color: K.muted }}>
          {st.tpl}
        </div>
        <span key={st.tpl} className="absolute overflow-hidden" style={{ left: 18, top: 49, boxShadow: '0 1px 3px rgba(0,0,0,.12)', animation: 'qa-in .35s ease' }}>
          <Scaled w={304}>
            <TplDoc v={variant} c={st.color} />
          </Scaled>
        </span>
      </div>
    </div>
  );
}

export function QuoteAppBrandScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<TplState>(TPL_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<TplState>) => setSt((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(1000);
      // Theme colour
      await clickOn(s, R(), setCur, 'sw-#00379D');
      set({ hotColor: '#00379D' });
      await s.wait(250);
      await clickOn(s, R(), setCur, 'sw-#00672F', { travel: 350 });
      set({ color: '#00672F', hotColor: null });
      await s.wait(1500);

      // Scroll to the templates and narrow them to Minimal
      setCur(CURSOR_HIDDEN);
      set({ scroll: 360 });
      await s.wait(1000);
      await clickOn(s, R(), setCur, 'cat-Minimal', { travel: 700 });
      set({ cat: 'Minimal' });
      await s.wait(1100);

      // Pick another layout
      await clickOn(s, R(), setCur, 'tpl-Minimal 1', { travel: 550, dy: -30 });
      set({ tpl: 'Minimal 1' });
      await s.wait(2600);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setSt(TPL_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ color: '#00672F', hotColor: null, cat: 'Minimal', tpl: 'Minimal 1', scroll: 360 });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell crumbs={['Settings']}>
          <TemplatePage st={st} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 4: convert the accepted quote to an invoice, then print or download it ── */

const ROW_MENU: [IconT, string][] = [
  [Eye, 'View'],
  [SquarePen, 'Edit'],
  [PenLine, 'Rename'],
  [Earth, 'Publish'],
  [Copy, 'Duplicate'],
  [Send, 'Send to Client'],
  [FileText, 'Convert to Invoice'],
];

function RowMenu({ hot, top }: { hot: string | null; top: number }) {
  const item = (I: IconT, l: string, red?: boolean) => (
    <div key={l} data-t={`rm-${l}`} className="flex h-8 items-center gap-2.5 rounded px-2.5 text-[14px] whitespace-nowrap" style={{ background: hot === l ? K.soft : 'transparent', color: red ? '#DC2626' : K.fg }}>
      <I size={15} strokeWidth={1.75} />
      {l}
    </div>
  );
  return (
    <div className="absolute z-20 rounded-lg border bg-white p-1.5" style={{ left: 1192, top, width: 186, borderColor: K.line, boxShadow: '0 8px 24px rgba(0,0,0,.1)', animation: 'qa-in .2s ease' }}>
      {ROW_MENU.map(([I, l]) => item(I, l))}
      <div className="my-1.5 h-px" style={{ background: K.line }} />
      {item(Trash2, 'Delete', true)}
      {item(Download, 'Download')}
    </div>
  );
}

const INVOICE: DocData = {
  title: 'Invoice',
  from: ['Brightline Studio', 'hello@brightline.studio'],
  to: ['Noah Müller', 'Fabrikam GmbH'],
  subject: 'Website redesign',
  meta: [
    ['Invoice', 'Inv-Dec-2026-1007'],
    ['Issue Date', '22 Dec 2026'],
    ['Due Date', '15 Jan 2027'],
  ],
  items: ITEMS.map(([n, q, p], i) => [String(i + 1), n, q, p]),
  totals: [
    ['Subtotal', '$6400.00'],
    ['Total Tax', '$0.00'],
    ['Total', '$6400.00'],
  ],
};

type InvState = { scroll: number; press: 'print' | 'download' | null; busy: boolean };
const INV_START: InvState = { scroll: 0, press: null, busy: false };

function InvoicePage({ st }: { st: InvState }) {
  const soft = (on: boolean) => (on ? '#E6E4DE' : K.soft);
  return (
    <div className="absolute inset-0">
      <div className="absolute text-[24px] leading-8 font-semibold" style={{ left: 20, top: 26 }}>
        Invoice
      </div>
      <div className="absolute flex items-center gap-2" style={{ right: 24, top: 21 }}>
        <span className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: K.brainBg, color: K.infoEm }}>
          <Brain size={15} strokeWidth={1.75} />
        </span>
        <span className="mr-6 flex h-[42px] items-center gap-1.5 rounded-lg px-4 text-[14px] font-medium" style={{ background: K.soft, color: K.muted }}>
          Draft
          <ChevronDown size={14} strokeWidth={2} />
        </span>
        <span
          data-t="print"
          className="flex h-[42px] w-[42px] items-center justify-center rounded-lg transition-colors"
          style={{ background: soft(st.press === 'print'), transform: st.press === 'print' ? 'scale(.96)' : 'none' }}
        >
          <Printer size={16} strokeWidth={1.75} />
        </span>
        <span data-t="download" className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium transition-colors" style={{ background: soft(st.press === 'download') }}>
          {st.busy ? <Spinner size={14} /> : <Download size={15} strokeWidth={1.75} />}
          Download
        </span>
        <span className="flex h-[42px] items-center gap-2 rounded-lg px-4 text-[14px] font-medium text-white" style={{ background: K.pri }}>
          <SquarePen size={15} strokeWidth={1.75} />
          Edit Invoice
        </span>
        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border bg-white" style={{ borderColor: K.line }}>
          <Ellipsis size={17} strokeWidth={2} />
        </span>
      </div>
      <div className="absolute h-px" style={{ left: 20, right: 24, top: 79, background: K.line }} />
      <div className="absolute transition-transform duration-700 ease-in-out" style={{ left: 191, top: 100, width: 768, height: DOC_H, transform: `translateY(-${st.scroll}px)` }}>
        <BandDoc c={K.doc} d={INVOICE} logo />
      </div>
      <div className="absolute rounded-lg border" style={{ right: 24, top: 100, width: 350, height: 118, background: K.soft, borderColor: K.line }}>
        <div className="mx-4 border-b pt-3 pb-2.5 text-[14px] font-semibold" style={{ borderColor: K.line }}>
          Activity
        </div>
        <div className="mx-4 mt-2.5 flex text-[14px] font-medium">
          <span className="border-b-2 px-2.5 pb-1.5" style={{ borderColor: K.pri, color: K.pri }}>
            Activity
          </span>
        </div>
        <div className="mx-4 mt-4 text-[14px]" style={{ color: K.muted }}>
          No activity yet.
        </div>
      </div>
    </div>
  );
}

const CONVERT_LIST: ListState = { rows: acceptQ(RECENT), fresh: null, hot: null, accepted: true };

export function QuoteAppConvertScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [ui, setUi] = useState<ManageUI>(UI_START);
  const [inv, setInv] = useState<InvState>(INV_START);
  const [page, setPage] = useState<'list' | 'invoice'>('list');
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const iset = (p: Partial<InvState>) => setInv((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(900);
      // The accepted quote's actions menu
      await clickOn(s, R(), setCur, 'more-q1003');
      setUi({ ...UI_START, row: { id: 'q1003', hot: null } });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'rm-Convert to Invoice', { travel: 550 });
      setUi({ ...UI_START, row: { id: 'q1003', hot: 'Convert to Invoice' } });
      await s.wait(250);
      setUi(UI_START);
      await s.wait(350);
      setPage('invoice');
      await s.wait(1600);

      // Read down to the totals
      setCur(CURSOR_HIDDEN);
      iset({ scroll: 250 });
      await s.wait(1700);
      iset({ scroll: 0 });
      await s.wait(900);

      // Print it
      await clickOn(s, R(), setCur, 'print', { travel: 800 });
      iset({ press: 'print' });
      await s.wait(350);
      iset({ press: null });
      await s.wait(900);

      // Or download the PDF
      await clickOn(s, R(), setCur, 'download', { travel: 450 });
      iset({ press: 'download', busy: true });
      await s.wait(1200);
      iset({ press: null, busy: false });
      await s.wait(1800);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setUi(UI_START);
        setInv(INV_START);
        setPage('list');
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setUi(UI_START);
        setInv(INV_START);
        setPage('invoice');
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  const on = page === 'invoice';
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell crumbs={on ? ['Invoices', 'Inv-Dec-2026-1007'] : ['Quotations']}>
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: on ? 0 : 1 }}>
            <QuotationsPage st={CONVERT_LIST} ui={ui} />
          </div>
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: on ? 1 : 0, background: K.bg, pointerEvents: 'none' }}>
            <InvoicePage st={inv} />
          </div>
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}
