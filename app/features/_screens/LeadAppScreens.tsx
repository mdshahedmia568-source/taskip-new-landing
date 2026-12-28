'use client';

import { useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  Bell,
  Brain,
  Briefcase,
  Building2,
  CalendarClock,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  ChevronsUpDown,
  CircleQuestionMark,
  ClipboardList,
  Columns3,
  Contact,
  Copy,
  Download,
  EllipsisVertical,
  Earth,
  FileBadge,
  FileInput,
  FileText,
  Files,
  Funnel,
  GitBranch,
  History,
  House,
  Inbox,
  KeyRound,
  Languages,
  Layers,
  LayoutGrid,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Minus,
  PanelRightClose,
  Phone,
  Play,
  Plus,
  Receipt,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Target,
  Ticket,
  Upload,
  UsersRound,
  Video,
  X,
  Zap,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';

/*
 * The lead management page, drawn from the live Taskip app (app.taskip.net, Contacts):
 * the beige sidebar and white top bar, the Contacts list, the New contact sheet, the Import
 * contacts wizard, the contact page (aside, Activities, Activity and Bookings panels), the
 * New event dialog and the Contact type menu. Colours are the app's own CSS variables and every
 * size was measured on the live page; the screens are laid out at a 1600px wide viewport.
 *
 * Hero: the Contacts list switches to the Leads view.
 * Steps: capture (import + New contact), the activity timeline, booking a meeting, Lead → Client.
 */

const W = 1600;
const H = 956;
const SIDE = 288;
const TOP = 72;

/* ── The app's palette (its :root variables, resolved) ── */
const K = {
  bg: '#F9F8F6', // --background
  white: '#FFFFFF', // --surface-plain
  fg: '#312E2B', // --foreground
  muted: '#706B66', // --muted-foreground
  soft: '#F2F1ED', // --muted
  accent: '#EEECE8', // --accent
  line: '#E4E2DD', // --border
  side: '#EAE8E1', // --sidebar-background
  sideText: '#44403C',
  pri: '#00B389', // --primary
  priInk: '#006B52', // --primary-700
  pri5: 'rgba(0,179,137,.05)',
  pri10: 'rgba(0,179,137,.1)',
  pri12: 'rgba(0,179,137,.12)',
  pri30: 'rgba(0,179,137,.3)',
  warnBg: 'rgba(245,158,11,.1)',
  warnEm: '#9B5208',
  okBg: 'rgba(34,197,94,.1)',
  okEm: '#126E34',
  info: '#3B82F6',
  infoBg: 'rgba(59,130,246,.12)',
  infoEm: '#175DCF',
};
const FONT = "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

type IconT = ComponentType<{ size?: number; strokeWidth?: number; className?: string; style?: CSSProperties }>;

/** WhatsApp glyph in the app's outline style (lucide has none). */
function Wa({ size = 16, strokeWidth = 1.75, className, style }: { size?: number; strokeWidth?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 3 6.4 6.3 6.4l1-1.5-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />
    </svg>
  );
}

function useCur() {
  return useState<CursorState>(CURSOR_HIDDEN);
}

function Collapse({ on, children, ms = 500 }: { on: boolean; children: ReactNode; ms?: number }) {
  return (
    <div className="grid" style={{ gridTemplateRows: on ? '1fr' : '0fr', opacity: on ? 1 : 0, transition: `grid-template-rows ${ms}ms ease, opacity ${ms}ms ease` }}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function Root({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
      {children}
    </div>
  );
}

/* ── Avatars and badges ── */

const PAL: Record<string, [string, string]> = {
  yellow: ['#FEF3C7', '#92400E'],
  violet: ['#EDE9FE', '#6D28D9'],
  blue: ['#DBEAFE', '#1D4ED8'],
  green: ['#DCFCE7', '#15803D'],
  pink: ['#FCE7F3', '#BE185D'],
};
function palOf(name: string): [string, string] {
  const c = name[0].toUpperCase();
  if ('CDSB'.includes(c)) return PAL.yellow;
  if ('NMOH'.includes(c)) return PAL.violet;
  if ('LJGT'.includes(c)) return PAL.blue;
  if ('AEFR'.includes(c)) return PAL.green;
  return PAL.pink;
}

function Ava({ name, size = 24, fs }: { name: string; size?: number; fs?: number }) {
  const [bg, fg] = palOf(name);
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full font-semibold" style={{ width: size, height: size, background: bg, color: fg, fontSize: fs ?? Math.round(size * 0.45) }}>
      {name[0].toUpperCase()}
    </span>
  );
}

type CType = 'Lead' | 'Client';

function TypeBadge({ t }: { t: CType }) {
  const lead = t === 'Lead';
  return (
    <span
      className="inline-flex h-5 items-center gap-1.5 rounded-md px-1.5 text-[11px] font-semibold transition-colors duration-500"
      style={{ background: lead ? K.warnBg : K.okBg, color: lead ? K.warnEm : K.okEm }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {t}
    </span>
  );
}

function Tag({ l }: { l: string }) {
  return (
    <span className="inline-flex h-[22px] items-center gap-1.5 rounded-md border bg-white px-1.5 text-[11.5px] font-medium" style={{ borderColor: K.line }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#A8A29E' }} />
      {l}
    </span>
  );
}

function OutlineBtn({ children, t, w, h = 36, className, style }: { children: ReactNode; t?: string; w?: number; h?: number; className?: string; style?: CSSProperties }) {
  return (
    <span
      data-t={t}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border bg-white px-3 text-[13px] font-medium ${className ?? ''}`}
      style={{ borderColor: K.line, height: h, width: w, color: K.fg, ...style }}
    >
      {children}
    </span>
  );
}

function PrimaryBtn({ children, t, h = 36, className, style, busy }: { children: ReactNode; t?: string; h?: number; className?: string; style?: CSSProperties; busy?: boolean }) {
  return (
    <span
      data-t={t}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 text-[14px] font-medium text-white ${className ?? ''}`}
      style={{ background: K.pri, height: h, ...style }}
    >
      {busy && <Spinner size={14} />}
      {children}
    </span>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className="relative inline-block shrink-0 rounded-full transition-colors duration-300" style={{ width: 36, height: 20, background: on ? K.pri : '#E7E5E0' }}>
      <span className="absolute top-[2px] rounded-full bg-white shadow transition-[left] duration-300" style={{ width: 16, height: 16, left: on ? 18 : 2 }} />
    </span>
  );
}

/* ── App shell: sidebar + top bar ── */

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
      {/* Workspace switcher */}
      <div className="absolute flex items-center gap-2 rounded-lg bg-white px-2.5" style={{ left: 28, top: 14, width: 220, height: 44, boxShadow: '0 1px 2px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04)' }}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md" style={{ background: '#1F1D1A' }}>
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path d="M5 6h9a5 5 0 0 1 0 10H9v3H5z" fill="#fff" />
            <path d="M9 10h5a1.5 1.5 0 0 1 0 3H9z" fill="#1F1D1A" />
          </svg>
        </span>
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">Brightline</span>
        <ChevronsUpDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
      </div>

      {/* Search */}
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

      {/* Help */}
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

function Topbar({ crumb }: { crumb: string }) {
  const circle = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.fg) => (
    <span className="absolute flex items-center justify-center rounded-full" style={{ right, top: 20, width: 32, height: 32, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left: SIDE, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      <div className="absolute flex items-center gap-2" style={{ left: 26, top: 22, height: 28 }}>
        <House size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        <ChevronRight size={13} strokeWidth={1.75} style={{ color: '#A8A29E' }} />
        <span className="flex h-7 items-center rounded-md px-2 text-[13px] font-semibold" style={{ background: K.soft }}>
          {crumb}
        </span>
      </div>
      <span className="absolute flex items-center justify-center rounded-full text-white" style={{ right: 368, top: 18, width: 36, height: 36, background: K.pri }}>
        <Plus size={18} strokeWidth={2} />
      </span>
      <span className="absolute flex items-center gap-2 rounded-full px-4 text-[13px] font-medium whitespace-nowrap" style={{ right: 245, top: 18, width: 113, height: 36, background: K.soft }}>
        <Play size={14} strokeWidth={2} style={{ color: K.pri }} />
        Track time
      </span>
      {circle(204, <Brain size={16} strokeWidth={1.75} />, K.infoBg, K.infoEm)}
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

function Shell({ crumb, children, overlay }: { crumb: string; children: ReactNode; overlay?: ReactNode }) {
  return (
    <Root>
      <Sidebar />
      <Topbar crumb={crumb} />
      <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 10, top: 26, width: 20, height: 20, borderColor: K.line, color: K.muted }}>
        <ChevronLeft size={12} strokeWidth={2} />
      </span>
      <div className="absolute" style={{ left: SIDE, top: TOP, right: 0, bottom: 0 }}>
        {children}
      </div>
      {overlay}
    </Root>
  );
}

function Dim({ on }: { on: boolean }) {
  return <div className="absolute inset-0 z-30 transition-opacity duration-300" style={{ background: 'rgba(0,0,0,.32)', opacity: on ? 1 : 0, pointerEvents: 'none' }} />;
}

/* ── Contacts list ── */

type Row = { id: string; name: string; email: string; phone: string; company?: string; type: CType; owner?: string; tags: string[]; last: string };

const ROWS: Row[] = [
  { id: 'noah', name: 'Noah Müller', email: 'noah.mueller@example.com', phone: '+49305550101', company: 'Fabrikam GmbH', type: 'Lead', owner: 'Emma Davis', tags: ['Trial'], last: '2h ago' },
  { id: 'liam', name: 'Liam Garcia', email: 'liam.garcia@example.com', phone: '+34915550144', company: 'Contoso Ltd', type: 'Client', owner: 'Emma Davis', tags: ['VIP'], last: '5h ago' },
  { id: 'ava', name: 'Ava Thompson', email: 'ava.thompson@example.com', phone: '+14155550132', company: 'Northwind Traders', type: 'Lead', owner: 'Daniel Kim', tags: ['Newsletter', 'Webinar'], last: 'yesterday' },
  { id: 'olivia', name: 'Olivia Chen', email: 'olivia@brightpixel.io', phone: '—', company: 'Bright Pixel', type: 'Client', owner: 'Daniel Kim', tags: [], last: 'yesterday' },
  { id: 'doris', name: 'Doris Justice', email: 'doris.justice@example.com', phone: '+13411863148', company: 'Acme Corp', type: 'Lead', owner: 'Emma Davis', tags: ['Referral'], last: '2d ago' },
  { id: 'abdul', name: 'Abdul Aziz', email: 'abdul.aziz@example.com', phone: '—', company: 'Acme Corp', type: 'Client', tags: [], last: '3d ago' },
  { id: 'ethan', name: 'Ethan Brooks', email: 'ethan@hollowpine.com', phone: '+16465550178', company: 'Hollow Pine', type: 'Lead', owner: 'Daniel Kim', tags: ['Website'], last: 'last wk.' },
  { id: 'james', name: 'James Martinez', email: 'james@martinezlaw.com', phone: '—', type: 'Client', tags: [], last: 'last wk.' },
  { id: 'mia', name: 'Mia Rossi', email: 'mia.rossi@example.com', phone: '+390255501234', company: 'Studio Rossi', type: 'Client', owner: 'Emma Davis', tags: [], last: '2w ago' },
  { id: 'hannah', name: 'Hannah Schmidt', email: 'hannah@nordlicht.de', phone: '+49405550188', company: 'Nordlicht', type: 'Lead', tags: ['Webinar'], last: '2w ago' },
  { id: 'aurelia', name: 'Aurelia Torres', email: 'aurelia@torres.co', phone: '3589042719', company: 'Aurelia Torres', type: 'Client', tags: [], last: '3w ago' },
  { id: 'jakeem', name: 'Jakeem Pitts', email: 'jakeem@pittsdesign.com', phone: '—', company: 'Pitts Design', type: 'Client', tags: [], last: '—' },
  { id: 'lucas', name: 'Lucas Weber', email: 'lucas.weber@example.com', phone: '+43155550199', company: 'Weber & Co', type: 'Client', tags: [], last: '—' },
  { id: 'grace', name: 'Grace Turner', email: 'grace@turnerhq.com', phone: '—', type: 'Client', tags: [], last: '—' },
];

const SOFIA: Row = { id: 'sofia', name: 'Sofia Bennett', email: 'sofia@lumenstudio.co', phone: '+442079460321', company: 'Lumen Studio', type: 'Lead', owner: 'Emma Davis', tags: ['Website'], last: 'just now' };

const COLS: { l: string; w: number }[] = [
  { l: 'Full name', w: 244 },
  { l: 'Email', w: 222 },
  { l: 'Phone', w: 132 },
  { l: 'Company', w: 170 },
  { l: 'Contact type', w: 120 },
  { l: 'Assigned to', w: 150 },
  { l: 'Tags', w: 189 },
  { l: 'Last activity', w: 141 },
];

function Check16() {
  return <span className="inline-block rounded border" style={{ width: 16, height: 16, borderColor: '#D6D3CE', background: '#fff' }} />;
}

function ContactRow({ r, fresh, hot }: { r: Row; fresh?: boolean; hot?: boolean }) {
  return (
    <div className="relative flex items-center text-[14px] transition-colors duration-1000" style={{ height: 45, borderBottom: `1px solid ${K.line}`, background: fresh ? 'rgba(0,179,137,.06)' : hot ? '#F7F6F3' : '#fff' }}>
      <div className="flex shrink-0 items-center justify-center" style={{ width: 44 }}>
        <Check16 />
      </div>
      <div data-t={`row-${r.id}`} className="flex shrink-0 items-center gap-2.5 px-3" style={{ width: COLS[0].w, borderRight: `1px solid ${K.line}`, height: '100%' }}>
        <Ava name={r.name} size={24} fs={11} />
        <span className="truncate font-medium" style={hot ? { color: K.pri, textDecoration: 'underline' } : undefined}>{r.name}</span>
      </div>
      <div className="shrink-0 truncate px-3" style={{ width: COLS[1].w }}>
        {r.email}
      </div>
      <div className="shrink-0 truncate px-3" style={{ width: COLS[2].w }}>
        {r.phone}
      </div>
      <div className="flex shrink-0 items-center gap-2 px-3" style={{ width: COLS[3].w }}>
        {r.company ? (
          <>
            <Ava name={r.company} size={20} fs={10} />
            <span className="truncate">{r.company}</span>
          </>
        ) : (
          '—'
        )}
      </div>
      <div className="shrink-0 px-3" style={{ width: COLS[4].w }}>
        <TypeBadge t={r.type} />
      </div>
      <div className="flex shrink-0 items-center gap-2 px-3" style={{ width: COLS[5].w }}>
        {r.owner ? (
          <>
            <Ava name={r.owner} size={20} fs={10} />
            <span className="truncate">{r.owner}</span>
          </>
        ) : (
          '—'
        )}
      </div>
      <div className="flex shrink-0 items-center gap-1 px-3" style={{ width: COLS[6].w }}>
        {r.tags.length ? r.tags.map((t) => <Tag key={t} l={t} />) : '—'}
      </div>
      <div className="shrink-0 truncate px-3" style={{ width: COLS[7].w }}>
        {r.last}
      </div>
    </div>
  );
}

type ListState = {
  view: 'All contacts' | 'Leads';
  viewOpen: boolean;
  viewHot: string | null;
  rows: Row[];
  fresh: string | null;
  rowHot?: string | null;
};

function ContactsPage({ st }: { st: ListState }) {
  const leadCount = st.rows.filter((r) => r.type === 'Lead').length;
  const count = st.view === 'Leads' ? leadCount : st.rows.length;
  return (
    <div className="absolute inset-0">
      {/* Title */}
      <div className="absolute flex items-baseline gap-2.5" style={{ left: 20, top: 21 }}>
        <span className="text-[24px] font-semibold tracking-tight">Contacts</span>
        <span className="text-[13px]" style={{ color: K.muted }}>
          {st.rows.length} total
        </span>
      </div>
      <div className="absolute flex items-center gap-2" style={{ right: 20, top: 22 }}>
        <OutlineBtn t="import" w={96} className="text-[14px]">
          <Upload size={15} strokeWidth={1.75} />
          Import
        </OutlineBtn>
        <OutlineBtn w={36} className="px-0">
          <EllipsisVertical size={16} strokeWidth={1.75} />
        </OutlineBtn>
        <PrimaryBtn t="add">
          <Plus size={16} strokeWidth={2} />
          Add contact
        </PrimaryBtn>
      </div>

      {/* Tabs */}
      <div className="absolute flex" style={{ left: 20, right: 20, top: 66, height: 40, borderBottom: `1px solid ${K.line}` }}>
        {(
          [
            [Contact, 'Contacts'],
            [Building2, 'Companies'],
            [ListChecks, 'Tasks'],
            [History, 'Bulk actions'],
            [SlidersHorizontal, 'Custom fields'],
          ] as [IconT, string][]
        ).map(([I, l], i) => (
          <div key={l} className="relative flex items-center gap-1.5 px-3 text-[13px] font-medium" style={{ color: i === 0 ? K.fg : K.muted }}>
            <I size={14} strokeWidth={1.75} />
            {l}
            {l === 'Custom fields' && <ArrowUpRight size={12} strokeWidth={1.75} />}
            {i === 0 && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="absolute overflow-hidden rounded-xl border bg-white" style={{ left: 20, right: 20, top: 122, bottom: 20, borderColor: K.line }}>
        {/* Toolbar */}
        <div className="absolute flex items-center gap-2" style={{ left: 12, right: 12, top: 12, height: 34 }}>
          <span data-t="views" className="inline-flex h-[34px] shrink-0 items-center gap-2 rounded-md border px-2.5 text-[13px] font-medium" style={{ borderColor: K.line, width: 171 }}>
            <Layers size={14} strokeWidth={1.75} style={{ color: K.muted }} />
            <span className="truncate">{st.view}</span>
            <span className="rounded px-1.5 text-[11px] leading-[18px]" style={{ background: K.soft, color: K.muted }}>
              {count}
            </span>
            <ChevronDown size={14} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
          </span>
          <span className="inline-flex h-[34px] shrink-0 items-center gap-2 rounded-md border px-2.5 text-[13px]" style={{ borderColor: K.line, width: 260, color: K.muted }}>
            <Search size={14} strokeWidth={1.75} />
            Search by name, email or phone
          </span>
          <OutlineBtn h={34}>
            <Funnel size={14} strokeWidth={1.75} />
            Filter
          </OutlineBtn>
          <OutlineBtn h={34}>
            <ArrowUpDown size={14} strokeWidth={1.75} />
            Sort
          </OutlineBtn>
          <OutlineBtn h={34}>
            <Columns3 size={14} strokeWidth={1.75} />
            Columns
          </OutlineBtn>
          <span className="inline-flex h-[34px] min-w-0 flex-1 items-center gap-2 rounded-md border pr-1 pl-2.5 text-[13px]" style={{ borderColor: K.pri30, background: K.pri5, color: K.muted }}>
            <Sparkles size={14} strokeWidth={1.75} style={{ color: K.pri }} />
            <span className="min-w-0 flex-1 truncate">Ask Taspi to filter, e.g. leads from this week</span>
            <span className="rounded px-2 text-[12px] leading-[24px]" style={{ background: K.pri10, color: 'rgba(0,179,137,.7)' }}>
              Search
            </span>
          </span>
          <span className="inline-flex h-[34px] shrink-0 items-center gap-2 rounded-md border px-3.5 text-[14px] font-semibold" style={{ borderColor: K.pri30, background: K.pri10, color: K.pri }}>
            <Sparkles size={14} strokeWidth={1.9} />
            Do with Taspi
          </span>
        </div>

        {/* Table */}
        <div className="absolute overflow-hidden" style={{ left: 12, right: 0, top: 62, bottom: 0 }}>
          <div className="flex items-center text-[10.5px] font-medium tracking-[.05em] uppercase" style={{ height: 36, color: K.muted, borderBottom: `1px solid ${K.line}` }}>
            <div className="flex shrink-0 justify-center" style={{ width: 44 }}>
              <Check16 />
            </div>
            {COLS.map((c, i) => (
              <div key={c.l} className="flex h-full shrink-0 items-center px-3" style={{ width: c.w, borderRight: i === 0 ? `1px solid ${K.line}` : undefined }}>
                {c.l}
              </div>
            ))}
          </div>
          {st.rows.map((r) => (
            <Collapse key={r.id} on={st.view === 'All contacts' || r.type === 'Lead'} ms={450}>
              <ContactRow r={r} fresh={st.fresh === r.id} hot={st.rowHot === r.id} />
            </Collapse>
          ))}
        </div>
        {/* Sticky actions column */}
        <div className="absolute flex flex-col bg-white" style={{ right: 0, top: 62, width: 56, bottom: 0, boxShadow: '-6px 0 8px -6px rgba(0,0,0,.08)' }}>
          <div style={{ height: 36, borderBottom: `1px solid ${K.line}` }} />
          {st.rows.map((r) => (
            <Collapse key={r.id} on={st.view === 'All contacts' || r.type === 'Lead'} ms={450}>
              <div className="flex items-center justify-center" style={{ height: 45, borderBottom: `1px solid ${K.line}`, color: K.muted }}>
                <EllipsisVertical size={15} strokeWidth={1.75} />
              </div>
            </Collapse>
          ))}
        </div>

        {/* Views menu */}
        <div
          className="absolute z-20 rounded-md border bg-white"
          style={{
            left: 12,
            top: 52,
            width: 285,
            borderColor: K.line,
            boxShadow: '0 10px 24px rgba(0,0,0,.08), 0 2px 6px rgba(0,0,0,.04)',
            opacity: st.viewOpen ? 1 : 0,
            transform: st.viewOpen ? 'none' : 'translateY(-4px) scale(.98)',
            transition: 'opacity .2s, transform .2s',
          }}
        >
          <div className="flex h-10 items-center gap-2 px-3 text-[14px]" style={{ borderBottom: `1px solid ${K.line}`, color: K.muted }}>
            <Search size={15} strokeWidth={1.75} />
            Search views...
          </div>
          <div className="p-1">
            <div className="px-2 pt-1.5 pb-1 text-[12px] font-medium" style={{ color: K.muted }}>
              Views
            </div>
            {(
              [
                ['All contacts', st.rows.length],
                ['Leads', leadCount],
                ['My contacts', 0],
              ] as [string, number][]
            ).map(([l, n]) => {
              const sel = st.view === l;
              return (
                <div
                  key={l}
                  data-t={`view-${l}`}
                  className="flex h-[34px] items-center gap-2 rounded-sm px-2 text-[14px] transition-colors"
                  style={{ background: sel || st.viewHot === l ? K.accent : undefined, color: sel ? K.pri : K.fg, fontWeight: sel ? 500 : 400 }}
                >
                  <span className="w-4">{sel && <Check size={14} strokeWidth={2} />}</span>
                  <span className="flex-1">{l}</span>
                  <span className="rounded px-1.5 text-[11px] leading-[18px]" style={{ background: K.soft, color: K.muted }}>
                    {n}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex h-9 items-center gap-2 px-3 text-[14px]" style={{ borderTop: `1px solid ${K.line}`, color: K.muted }}>
            <Plus size={14} strokeWidth={1.75} />
            Save view
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Hero: Contacts list → Leads view → a lead's page ── */

const LIST_START: ListState = { view: 'All contacts', viewOpen: false, viewHot: null, rows: ROWS, fresh: null, rowHot: null };

const NOAH_TODAY: Item[] = [
  { id: 'n-wa', kind: 'whatsapp', title: 'WhatsApp received: Thanks! Inviting my team tomorrow', by: 'Noah Müller', time: '11:04 AM', ago: '58 min ago' },
  { id: 'n-mail', kind: 'email', title: 'Email sent: Your trial onboarding checklist', by: 'Emma Davis', time: '10:20 AM', ago: '2 hours ago' },
];
const NOAH_EARLIER: Item[] = [
  { id: 'n-tag', kind: 'system', title: 'Tag added: Trial', by: 'Emma Davis', time: '09:16 PM', ago: '13 days ago' },
  { id: 'n-created', kind: 'system', title: 'Contact created via Import', by: 'Emma Davis', time: '09:16 PM', ago: '13 days ago' },
];

type HeroPage = { page: 'list' | 'detail'; tab: 'Catch-up' | 'Activities'; brief: Brief; shown: Set<string> };
const HERO_PAGE: HeroPage = { page: 'list', tab: 'Catch-up', brief: 'idle', shown: new Set() };

export function LeadContactsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<ListState>(LIST_START);
  const [hp, setHp] = useState<HeroPage>(HERO_PAGE);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ListState>) => setSt((o) => ({ ...o, ...p }));
  const hset = (p: Partial<HeroPage>) => setHp((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(700);
      // Contacts → the Leads view
      await clickOn(s, R(), setCur, 'views');
      set({ viewOpen: true });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'view-Leads', { travel: 600 });
      set({ viewHot: 'Leads' });
      await s.wait(220);
      set({ view: 'Leads', viewOpen: false, viewHot: null });
      await s.wait(1400);
      // Open a lead
      await clickOn(s, R(), setCur, 'row-noah', { travel: 700, dx: -40 });
      set({ rowHot: 'noah' });
      await s.wait(250);
      hset({ page: 'detail' });
      await s.wait(1800);
      // Catch-up: ask Taspi for a brief
      await clickOn(s, R(), setCur, 'brief', { travel: 800 });
      hset({ brief: 'busy' });
      await s.wait(1300);
      hset({ brief: 'done' });
      await s.wait(2600);
      // Every interaction in Activities
      await clickOn(s, R(), setCur, 'tab-Activities', { travel: 700 });
      hset({ tab: 'Activities' });
      await s.wait(500);
      for (const it of [...NOAH_TODAY].reverse()) {
        setHp((o) => ({ ...o, shown: new Set([...o.shown, it.id]) }));
        await s.wait(800);
      }
      await s.wait(1800);
      // Back to the list
      await clickOn(s, R(), setCur, 'back', { travel: 800 });
      hset({ page: 'list' });
      set({ rowHot: null });
      await s.wait(1000);
      setCur(CURSOR_HIDDEN);
    },
    {
      reset: () => {
        setSt(LIST_START);
        setHp(HERO_PAGE);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...LIST_START, view: 'Leads' });
        setHp({ page: 'detail', tab: 'Catch-up', brief: 'done', shown: new Set() });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  const detail = hp.page === 'detail';
  const pageSt: PageState = { type: 'Lead', typeOpen: false, typeHot: null, filter: 'all', shown: hp.shown, panel: 'activity', booking: false };
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell crumb="Contacts">
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: detail ? 0 : 1 }}>
            <ContactsPage st={st} />
          </div>
          <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: detail ? 1 : 0, background: K.bg, pointerEvents: 'none' }}>
            <ContactPage st={pageSt} p={NOAH_P} tab={hp.tab} today={NOAH_TODAY} earlier={NOAH_EARLIER} brief={hp.brief} />
          </div>
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 1: Import contacts + New contact ── */

function SourceIcon({ k }: { k: string }) {
  const box = (n: ReactNode) => <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white shadow-sm" style={{ borderColor: K.line }}>{n}</span>;
  switch (k) {
    case 'HubSpot':
      return box(
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF7A59" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="15" cy="14" r="4" />
          <path d="M15 10V6M15 4.5v.01M11.8 16.6 7 20M12 11.5 6 7" />
          <circle cx="5.5" cy="6.5" r="1.6" fill="#FF7A59" stroke="none" />
        </svg>,
      );
    case 'Salesforce':
      return box(
        <svg width="22" height="16" viewBox="0 0 28 20">
          <path d="M11.5 3.5a5 5 0 0 1 8 .6 5.6 5.6 0 0 1 7 5.4 5.4 5.4 0 0 1-6 5.4 4.6 4.6 0 0 1-6.6 2 5.3 5.3 0 0 1-9.4-1.3A4.6 4.6 0 0 1 3 7.4a5 5 0 0 1 8.5-3.9z" fill="#00A1E0" />
        </svg>,
      );
    case 'Pipedrive':
      return box(<span className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[13px] font-bold text-white" style={{ background: '#017737' }}>p</span>);
    case 'Zoho CRM':
      return box(
        <span className="flex gap-[1px]">
          {['#E42527', '#089949', '#226DB4', '#F9B21D'].map((c) => (
            <span key={c} className="h-[7px] w-[5px] rounded-[1px] border-[1.5px]" style={{ borderColor: c }} />
          ))}
        </span>,
      );
    case 'GoHighLevel':
      return box(<span className="inline-flex size-5 items-center justify-center rounded-md text-[9px] leading-none font-bold" style={{ background: 'rgba(59,130,246,.15)', color: K.infoEm }}>HL</span>);
    case 'Google Contacts':
      return box(<span className="flex h-5 w-5 items-center justify-center rounded-full border-[2.5px] text-[0px]" style={{ borderColor: '#4285F4', borderRightColor: '#EA4335', borderBottomColor: '#34A853' }} />);
    case 'Outlook':
      return box(<span className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[11px] font-bold text-white" style={{ background: '#0F6CBD' }}>O</span>);
    case 'CSV file':
      return box(
        <span className="relative flex h-[22px] w-[18px] items-end justify-center rounded-[3px] pb-[2px] text-[6.5px] font-bold text-white" style={{ background: '#1D7044' }}>
          CSV
        </span>,
      );
    default:
      return box(<span className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[11px] font-bold text-white" style={{ background: '#107C41' }}>X</span>);
  }
}

const SOURCES: [string, string][] = [
  ['HubSpot', 'CSV · XLSX'],
  ['Salesforce', 'CSV'],
  ['Pipedrive', 'CSV · XLSX'],
  ['Zoho CRM', 'CSV'],
  ['GoHighLevel', 'CSV'],
  ['Google Contacts', 'CSV'],
  ['Outlook', 'CSV'],
  ['CSV file', 'CSV'],
  ['Excel file', 'XLSX'],
];

const STEPS: [string, string][] = [
  ['Source', 'Pick the tool and upload'],
  ['Columns', 'Map columns to fields'],
  ['Rules', 'Duplicates and defaults'],
  ['Values', 'Match types, owners and places'],
  ['Review', 'Check before importing'],
  ['Import', 'Progress and result'],
];

function ImportModal({ on, source }: { on: boolean; source: string }) {
  return (
    <div
      className="absolute z-40 flex flex-col overflow-hidden rounded-lg border"
      style={{
        left: (W - 1120) / 2,
        top: 48,
        width: 1120,
        height: 860,
        background: K.bg,
        borderColor: K.line,
        boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)',
        opacity: on ? 1 : 0,
        transform: on ? 'scale(1)' : 'scale(.95)',
        transition: 'opacity .2s, transform .2s',
      }}
    >
      <div className="relative px-6 pt-5 pb-4" style={{ borderBottom: `1px solid ${K.line}` }}>
        <span data-t="imp-close" className="absolute top-4 right-4 opacity-70">
          <X size={16} strokeWidth={2} />
        </span>
        <div className="flex items-start gap-3 pr-8">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl" style={{ background: K.pri10, color: K.pri }}>
            <FileInput size={20} strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <div className="text-[18px] font-semibold tracking-tight">Import contacts</div>
            <div className="text-[14px]" style={{ color: K.muted }}>
              Bring your contacts from HubSpot, Salesforce, Pipedrive, Zoho, Google, Outlook or any CSV or Excel file.
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2">
          {STEPS.map(([t, d], i) => (
            <div key={t} className="flex flex-1 items-center gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold"
                  style={i === 0 ? { background: K.pri10, color: K.pri, boxShadow: `0 0 0 2px ${K.pri}` } : { background: K.soft, color: K.muted }}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold" style={{ color: i === 0 ? K.fg : K.muted }}>
                    {t}
                  </span>
                  <span className="block truncate text-[11px]" style={{ color: K.muted }}>
                    {d}
                  </span>
                </span>
              </div>
              {i < 5 && <span className="h-px flex-1 rounded" style={{ background: K.line }} />}
            </div>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 px-6 py-5">
        <div className="grid gap-6" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.1fr)' }}>
          <div className="flex flex-col gap-3">
            <div>
              <div className="text-[14px] font-semibold">Where are you coming from?</div>
              <div className="text-[12px]" style={{ color: K.muted }}>
                We pre-match the columns of each tool&apos;s export for you.
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {SOURCES.map(([n, f]) => {
                const sel = source === n;
                return (
                  <div
                    key={n}
                    data-t={`src-${n}`}
                    className="flex items-center gap-2.5 rounded-lg border px-3 py-2.5 transition-all duration-200"
                    style={{ borderColor: sel ? K.pri : K.line, background: sel ? K.pri5 : undefined, boxShadow: sel ? `0 0 0 1px ${K.pri}` : undefined }}
                  >
                    <span className="transition-transform duration-200" style={{ transform: sel ? 'scale(1.05)' : 'none' }}>
                      <SourceIcon k={n} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-medium">{n}</span>
                      <span className="block truncate text-[11px] tracking-wide uppercase" style={{ color: K.muted }}>
                        {f}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="rounded-lg border p-4" style={{ borderColor: K.line, background: 'rgba(242,241,237,.3)' }}>
              <div className="mb-2 text-[12px] font-semibold tracking-wide uppercase" style={{ color: K.muted }}>
                How to export from {source}
              </div>
              <div className="flex flex-col gap-2">
                {(source === 'CSV file'
                  ? ['Put one contact per row, with column names in the first row.', 'Include at least a name, an email or a phone column.', 'Save it as CSV (UTF-8) or Excel and upload it here.']
                  : ['Open Contacts and select the records you want.', 'Choose Export, then pick all properties.', 'Download the file and upload it here.']
                ).map((t, i) => (
                  <div key={t} className="flex gap-2.5 text-[14px]">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold" style={{ background: K.pri10, color: K.pri }}>
                      {i + 1}
                    </span>
                    {t}
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <OutlineBtn h={32} className="px-2.5">
                  <Download size={14} strokeWidth={1.75} />
                  Sample CSV
                </OutlineBtn>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <div className="text-[14px] font-semibold">Upload your export</div>
              <div className="text-[12px]" style={{ color: K.muted }}>
                CSV or Excel, up to 20 MB and 50,000 rows.
              </div>
            </div>
            <div className="flex h-[260px] flex-col items-center justify-center rounded-xl border-2 border-dashed" style={{ borderColor: K.line }}>
              <span className="flex size-14 items-center justify-center rounded-full" style={{ background: K.pri10, color: K.pri }}>
                <Upload size={22} strokeWidth={1.9} />
              </span>
              <div className="mt-4 text-[14px] font-medium">Drop your {source === 'CSV file' ? 'CSV file' : source} export here</div>
              <div className="mt-1 text-[12px]" style={{ color: K.muted }}>
                .csv, .xlsx · or
              </div>
              <PrimaryBtn t="browse" className="mt-3">
                Browse files
              </PrimaryBtn>
            </div>
            <div className="text-[11.5px]" style={{ color: K.muted }}>
              Uploaded files are kept for 7 days. After that the import cannot be undone.
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end px-6 py-3.5" style={{ borderTop: `1px solid ${K.line}` }}>
        <PrimaryBtn h={40} style={{ opacity: 0.5 }}>
          Continue
          <ArrowRight size={16} strokeWidth={2} />
        </PrimaryBtn>
      </div>
    </div>
  );
}

type NcState = {
  on: boolean;
  first: string;
  last: string;
  email: string;
  phone: string;
  job: string;
  company: string;
  owner: string;
  tag: boolean;
  focus: string | null;
  scroll: number;
  saving: boolean;
};
const NC_START: NcState = { on: false, first: '', last: '', email: '', phone: '', job: '', company: '', owner: '', tag: false, focus: null, scroll: 0, saving: false };

function NcInput({ t, value, ph, focus, children, select }: { t: string; value: string; ph: string; focus: boolean; children?: ReactNode; select?: 'updown' | 'down' }) {
  return (
    <div
      data-t={t}
      className="flex h-10 items-center rounded-md border bg-white px-3 text-[14px] transition-colors"
      style={{ borderColor: focus ? 'rgba(49,46,43,.55)' : K.line, boxShadow: focus ? '0 0 0 3px rgba(49,46,43,.06)' : undefined }}
    >
      {children}
      <span className="min-w-0 flex-1 truncate" style={{ color: value ? K.fg : '#9C9792' }}>
        {value || ph}
        {focus && !select && <Caret />}
      </span>
      {select === 'updown' && <ChevronsUpDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />}
      {select === 'down' && <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />}
    </div>
  );
}

function NcField({ label, req, children, hint }: { label: string; req?: boolean; children: ReactNode; hint?: string }) {
  return (
    <div>
      <div className="mb-2 text-[14px] font-medium">
        {label}
        {req && <span style={{ color: '#EF4444' }}> *</span>}
      </div>
      {children}
      {hint && (
        <div className="mt-1.5 text-[12px]" style={{ color: K.muted }}>
          {hint}
        </div>
      )}
    </div>
  );
}

function NewContactSheet({ st }: { st: NcState }) {
  const f = st.focus;
  return (
    <div
      className="absolute top-0 right-0 bottom-0 z-40 flex flex-col bg-white"
      style={{ width: 500, borderLeft: `1px solid ${K.line}`, boxShadow: '-10px 0 30px rgba(0,0,0,.1)', transform: st.on ? 'none' : 'translateX(105%)', transition: 'transform .45s cubic-bezier(.32,.72,0,1)' }}
    >
      <div className="relative px-4 pt-4 pb-3">
        <span className="absolute top-[18px] right-4 opacity-70">
          <X size={16} strokeWidth={2} />
        </span>
        <div className="text-[18px] font-semibold">New contact</div>
        <div className="mt-1.5 text-[14px]" style={{ color: K.muted }}>
          Add a person to your CRM.
        </div>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="flex flex-col gap-[18px] px-4 pt-2 pb-6" style={{ transform: `translateY(${-st.scroll}px)`, transition: 'transform .6s ease' }}>
          <NcField label="First name" req>
            <NcInput t="f-first" value={st.first} ph="Enter first name" focus={f === 'first'} />
          </NcField>
          <NcField label="Last name">
            <NcInput t="f-last" value={st.last} ph="Enter last name" focus={f === 'last'} />
          </NcField>
          <NcField label="Email" req hint="Add at least a name or an email address.">
            <NcInput t="f-email" value={st.email} ph="name@company.com" focus={f === 'email'} />
          </NcField>
          <NcField label="Phone">
            <div className="flex gap-1.5">
              <span className="flex h-10 w-[50px] items-center justify-center gap-1 rounded-md border bg-white" style={{ borderColor: K.line }}>
                {st.phone ? (
                  <span className="flex h-[13px] w-[19px] flex-col overflow-hidden rounded-[2px]">
                    <span className="flex-1" style={{ background: '#1E3A8A' }} />
                    <span className="h-[3px]" style={{ background: '#fff' }} />
                    <span className="flex-1" style={{ background: '#B91C1C' }} />
                  </span>
                ) : (
                  <span className="h-[13px] w-[19px] rounded-[2px]" style={{ background: '#D6D3CE' }} />
                )}
                <ChevronsUpDown size={11} strokeWidth={2} style={{ color: K.muted }} />
              </span>
              <div className="flex-1">
                <NcInput t="f-phone" value={st.phone} ph="Enter phone number" focus={f === 'phone'} />
              </div>
            </div>
          </NcField>
          <NcField label="Job title">
            <NcInput t="f-job" value={st.job} ph="Enter job title" focus={f === 'job'} />
          </NcField>
          <NcField label="Company">
            <NcInput t="f-company" value={st.company} ph="Select a company" focus={f === 'company'} select="updown" />
          </NcField>
          <NcField label="Assigned to">
            <NcInput t="f-owner" value={st.owner || 'Unassigned'} ph="Unassigned" focus={f === 'owner'} select="down" />
          </NcField>
          <NcField label="Contact type">
            <NcInput t="f-type" value="Lead" ph="Lead" focus={false} select="down" />
          </NcField>
          <NcField label="Tags">
            <div data-t="f-tags" className="flex h-10 items-center gap-1.5 rounded-md border px-3 text-[12px]" style={{ borderColor: K.line, background: K.bg, color: K.muted }}>
              {st.tag && (
                <span>
                  <Tag l="Website" />
                </span>
              )}
              <Plus size={13} strokeWidth={1.75} />
              Add tag
            </div>
          </NcField>
          <div className="flex items-center justify-between rounded-lg border px-3 py-3" style={{ borderColor: K.line, background: K.bg }}>
            <div>
              <div className="text-[14px] font-medium">Give portal access</div>
              <div className="text-[12px]" style={{ color: K.muted }}>
                Sends an invitation so this contact can sign in to the client portal.
              </div>
            </div>
            <Switch on={false} />
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-2 px-4 py-3" style={{ borderTop: `1px solid ${K.line}` }}>
        <OutlineBtn h={40} className="text-[14px]">
          Cancel
        </OutlineBtn>
        <OutlineBtn h={40} className="text-[14px]">
          Save and add another
        </OutlineBtn>
        <PrimaryBtn t="create" h={40} busy={st.saving}>
          Create contact
        </PrimaryBtn>
      </div>
    </div>
  );
}

export function LeadCaptureScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<ListState>(LIST_START);
  const [nc, setNc] = useState<NcState>(NC_START);
  const [imp, setImp] = useState({ on: false, source: 'HubSpot' });
  const [cur, setCur] = useCur();
  const nset = (p: Partial<NcState>) => setNc((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(600);
      // Bulk import: open the wizard and pick the source
      await clickOn(s, R(), setCur, 'import');
      setImp({ on: true, source: 'HubSpot' });
      await s.wait(1100);
      await clickOn(s, R(), setCur, 'src-Pipedrive', { travel: 650 });
      setImp({ on: true, source: 'Pipedrive' });
      await s.wait(900);
      await clickOn(s, R(), setCur, 'src-CSV file', { travel: 650 });
      setImp({ on: true, source: 'CSV file' });
      await s.wait(1300);
      await clickOn(s, R(), setCur, 'browse', { travel: 700 });
      await s.wait(900);
      await clickOn(s, R(), setCur, 'imp-close', { travel: 700 });
      setImp((o) => ({ ...o, on: false }));
      await s.wait(700);

      // One by hand: the New contact sheet
      await clickOn(s, R(), setCur, 'add');
      nset({ on: true });
      await s.wait(700);
      await clickOn(s, R(), setCur, 'f-first', { travel: 500 });
      nset({ focus: 'first' });
      await s.type((v) => nset({ first: v }), 'Sofia', 70);
      await clickOn(s, R(), setCur, 'f-last', { travel: 380 });
      nset({ focus: 'last' });
      await s.type((v) => nset({ last: v }), 'Bennett', 60);
      await clickOn(s, R(), setCur, 'f-email', { travel: 380 });
      nset({ focus: 'email' });
      await s.type((v) => nset({ email: v }), 'sofia@lumenstudio.co', 38);
      await clickOn(s, R(), setCur, 'f-phone', { travel: 380 });
      nset({ focus: 'phone' });
      await s.type((v) => nset({ phone: v }), '+44 20 7946 0321', 40);
      await clickOn(s, R(), setCur, 'f-job', { travel: 380 });
      nset({ focus: 'job' });
      await s.type((v) => nset({ job: v }), 'Marketing Director', 38);
      nset({ scroll: 250 });
      await s.wait(650);
      await clickOn(s, R(), setCur, 'f-company', { travel: 450 });
      nset({ focus: 'company' });
      await s.wait(350);
      nset({ company: 'Lumen Studio' });
      await s.wait(350);
      await clickOn(s, R(), setCur, 'f-owner', { travel: 400 });
      nset({ focus: 'owner' });
      await s.wait(350);
      nset({ owner: 'Emma Davis' });
      await s.wait(350);
      await clickOn(s, R(), setCur, 'f-tags', { travel: 450 });
      nset({ focus: null, tag: true });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'create', { travel: 600 });
      nset({ saving: true });
      await s.wait(800);
      nset({ on: false, saving: false });
      setList((o) => ({ ...o, rows: [SOFIA, ...o.rows], fresh: 'sofia' }));
      setCur((c) => ({ ...c, shown: false }));
      await s.wait(2600);
    },
    {
      reset: () => {
        setList(LIST_START);
        setNc(NC_START);
        setImp({ on: false, source: 'HubSpot' });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setList({ ...LIST_START, rows: [SOFIA, ...ROWS], fresh: 'sofia' });
        setNc(NC_START);
        setImp({ on: false, source: 'HubSpot' });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell
          crumb="Contacts"
          overlay={
            <>
              <Dim on={nc.on || imp.on} />
              <ImportModal on={imp.on} source={imp.source} />
              <NewContactSheet st={nc} />
            </>
          }
        >
          <ContactsPage st={list} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── The contact page ── */

type Kind = 'email' | 'whatsapp' | 'sms' | 'call' | 'note' | 'meeting' | 'system';
type Item = { id: string; kind: Kind; title: string; by: string; time: string; ago: string };

const KIND_ICON: Record<Kind, IconT> = {
  email: Mail,
  whatsapp: Wa,
  sms: MessageSquareText,
  call: Phone,
  note: StickyNote,
  meeting: CalendarClock,
  system: Zap,
};

const CHIPS: [string, Kind | 'all' | 'other'][] = [
  ['All', 'all'],
  ['Notes', 'note'],
  ['Emails', 'email'],
  ['SMS', 'sms'],
  ['WhatsApp', 'whatsapp'],
  ['Calls', 'call'],
  ['Tasks', 'other'],
  ['Meetings', 'meeting'],
  ['Payments', 'other'],
  ['Deal changes', 'other'],
  ['System', 'system'],
];

const TODAY: Item[] = [
  { id: 'note', kind: 'note', title: 'Note added: Budget approved, wants a phased rollout', by: 'Daniel Kim', time: '11:40 AM', ago: '2 min ago' },
  { id: 'call', kind: 'call', title: 'Call logged · 12 min', by: 'Emma Davis', time: '11:30 AM', ago: '12 min ago' },
  { id: 'sms', kind: 'sms', title: 'SMS sent: Your proposal link is inside', by: 'Daniel Kim', time: '11:05 AM', ago: '37 min ago' },
  { id: 'wa', kind: 'whatsapp', title: 'WhatsApp received: Looks great, can we talk Thursday?', by: 'Sofia Bennett', time: '10:58 AM', ago: '44 min ago' },
  { id: 'mail', kind: 'email', title: 'Email sent: Proposal for the Q1 brand campaign', by: 'Emma Davis', time: '10:42 AM', ago: '1 hour ago' },
];
const EARLIER: Item[] = [
  { id: 'tag', kind: 'system', title: 'Tag added', by: 'Emma Davis', time: '09:16 AM', ago: '4 days ago' },
  { id: 'created', kind: 'system', title: 'Contact created', by: 'Emma Davis', time: '09:16 AM', ago: '4 days ago' },
];
const MEETING: Item = { id: 'meet', kind: 'meeting', title: 'Meeting booked: Discovery call, Q1 campaign', by: 'Emma Davis', time: '11:52 AM', ago: 'just now' };
const CONVERTED: Item = { id: 'conv', kind: 'system', title: 'Contact type changed from Lead to Client', by: 'Emma Davis', time: '12:05 PM', ago: 'just now' };

type Panel = 'activity' | 'bookings';

type PageState = {
  type: CType;
  typeOpen: boolean;
  typeHot: CType | null;
  filter: Kind | 'all';
  shown: Set<string>; // ids of today's items that have arrived
  panel: Panel;
  booking: boolean;
};

function Person({ name, size = 14 }: { name: string; size?: number }) {
  return (
    <span className="flex items-center gap-1.5 text-[12px]" style={{ color: K.muted }}>
      <Ava name={name} size={size} fs={8} />
      {name}
    </span>
  );
}

function TimelineRow({ it }: { it: Item }) {
  const I = KIND_ICON[it.kind];
  return (
    <div className="flex items-start gap-3 px-3.5" style={{ height: 62, paddingTop: 12 }}>
      <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full" style={{ background: K.soft, color: K.muted }}>
        <I size={13} strokeWidth={1.9} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-medium">{it.title}</div>
        <div className="mt-0.5">
          <Person name={it.by} />
        </div>
      </div>
      <span className="shrink-0 pt-0.5 text-[12px]" style={{ color: K.muted }}>
        {it.time}
      </span>
    </div>
  );
}

export type Profile = { name: string; initials: string; title: string; company: string; email: string; phone: string; location: string; owner: string; pager: string };

const SOFIA_P: Profile = {
  name: 'Sofia Bennett',
  initials: 'SB',
  title: 'Marketing Director',
  company: 'Lumen Studio',
  email: 'sofia@lumenstudio.co',
  phone: '+44 20 7946 0321',
  location: 'United Kingdom',
  owner: 'Emma Davis',
  pager: '1 / 15',
};
const NOAH_P: Profile = {
  name: 'Noah Müller',
  initials: 'NM',
  title: 'CTO',
  company: 'Fabrikam GmbH',
  email: 'noah.mueller@example.com',
  phone: '+49 30 5550101',
  location: 'Germany',
  owner: 'Emma Davis',
  pager: '1 / 5',
};

const ASIDE_ROWS = (c: Profile, t: CType) => [
  ['Contact type', t],
  ['Email', c.email],
  ['Phone', c.phone],
  ['Primary company', c.company],
  ['Location', c.location],
  ['Assigned to', c.owner],
];

function Aside({ st, p }: { st: PageState; p: Profile }) {
  const c = p;
  const rows = ASIDE_ROWS(c, st.type);
  return (
    <div className="absolute top-0 bottom-0 left-0 overflow-hidden bg-white" style={{ width: 316, borderRight: `1px solid ${K.line}` }}>
      {/* Back + pager */}
      <div className="absolute flex items-center justify-between" style={{ left: 18, right: 18, top: 17, height: 28 }}>
        <span data-t="back" className="flex items-center gap-1 text-[12px]" style={{ color: K.muted }}>
          <ArrowLeft size={14} strokeWidth={1.75} />
          Contacts
        </span>
        <span className="flex items-center gap-1">
          <span className="flex items-center rounded-md border bg-white" style={{ borderColor: K.line, color: K.muted }}>
            <span className="flex h-[26px] w-[26px] items-center justify-center">
              <ChevronLeft size={15} strokeWidth={1.75} />
            </span>
            <span className="min-w-[44px] px-1 text-center text-[11.5px]">{c.pager}</span>
            <span className="flex h-[26px] w-[26px] items-center justify-center">
              <ChevronRight size={15} strokeWidth={1.75} />
            </span>
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-md border" style={{ borderColor: K.line, color: K.muted }}>
            <Plus size={15} strokeWidth={1.75} />
          </span>
          <span className="flex h-7 w-7 items-center justify-center" style={{ color: K.muted }}>
            <EllipsisVertical size={15} strokeWidth={1.75} />
          </span>
        </span>
      </div>

      {/* Identity */}
      <div className="absolute flex gap-3.5" style={{ left: 18, right: 18, top: 59 }}>
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full text-[18px] font-semibold" style={{ background: K.pri12, color: K.pri }}>
          {c.initials}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1 pt-0.5">
          <div className="text-[18px] leading-tight font-semibold tracking-tight">{c.name}</div>
          <div className="mb-0.5">
            <TypeBadge t={st.type} />
          </div>
          {(
            [
              [Briefcase, c.title],
              [Building2, c.company],
              [Mail, c.email],
            ] as [IconT, string][]
          ).map(([I, t]) => (
            <div key={t} className="flex min-w-0 items-center gap-1.5 text-[12.5px]" style={{ color: K.muted }}>
              <I size={14} strokeWidth={1.75} className="shrink-0" />
              <span className="truncate">{t}</span>
              {I === Mail && <Copy size={13} strokeWidth={1.75} className="ml-1 shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="absolute grid grid-cols-5 gap-1" style={{ left: 18, right: 18, top: 198 }}>
        {(
          [
            [StickyNote, 'Note'],
            [Mail, 'Email'],
            [ClipboardList, 'Task'],
            [CalendarClock, 'Booking'],
            [Brain, 'Taspi'],
          ] as [IconT, string][]
        ).map(([I, l]) => {
          const taspi = l === 'Taspi';
          return (
            <div key={l} data-t={`qa-${l}`} className="flex flex-col items-center gap-[5px] py-1 text-[11px] font-medium" style={{ color: taspi ? K.pri : K.muted }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: taspi ? K.pri12 : 'rgba(242,241,237,.7)', color: taspi ? K.pri : K.fg }}>
                <I size={17} strokeWidth={1.75} />
              </span>
              {l}
            </div>
          );
        })}
      </div>
      <div className="absolute h-px" style={{ left: 0, right: 0, top: 282, background: K.line }} />

      {/* Details */}
      <div className="absolute" style={{ left: 10, right: 10, top: 294 }}>
        {rows.map(([k, v]) => (
          <div key={k} className="grid items-center gap-2 rounded-lg px-2" style={{ gridTemplateColumns: '104px minmax(0,1fr)', height: 36 }}>
            <span className="text-[12px]" style={{ color: K.muted }}>
              {k}
            </span>
            {k === 'Contact type' ? (
              <span
                data-t="ct-value"
                className="-ml-2 flex h-[30px] items-center rounded-md border px-2 text-[13px] transition-colors"
                style={{ borderColor: st.typeOpen ? K.line : 'transparent', background: st.typeOpen ? '#fff' : undefined }}
              >
                {v}
              </span>
            ) : (
              <span className="truncate text-[13px]">{v}</span>
            )}
          </div>
        ))}
        <div className="px-2 pt-3">
          <span className="inline-flex items-center gap-1 text-[12px] font-medium" style={{ color: K.pri }}>
            View all details
            <ArrowRight size={13} strokeWidth={1.9} />
          </span>
        </div>

        {/* Contact type menu */}
        <div
          className="absolute z-10 rounded-md border bg-white p-1"
          style={{
            left: 112,
            top: 38,
            width: 170,
            borderColor: K.line,
            boxShadow: '0 10px 24px rgba(0,0,0,.08), 0 2px 6px rgba(0,0,0,.04)',
            opacity: st.typeOpen ? 1 : 0,
            transform: st.typeOpen ? 'none' : 'translateY(-4px)',
            transition: 'opacity .18s, transform .18s',
          }}
        >
          {(['Lead', 'Client'] as CType[]).map((o) => (
            <div
              key={o}
              data-t={`opt-${o}`}
              className="flex h-[30px] items-center gap-2 rounded-sm px-2 text-[13px]"
              style={{ background: st.typeHot === o || (st.typeHot === null && st.type === o) ? K.accent : undefined }}
            >
              <span className="w-3.5">{st.type === o && <Check size={14} strokeWidth={2} />}</span>
              {o}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute h-px" style={{ left: 0, right: 0, top: 553, background: K.line }} />

      {/* Do not disturb */}
      <div className="absolute" style={{ left: 18, right: 18, top: 565 }}>
        <div className="flex h-6 items-center justify-between text-[12px] font-semibold">
          Do not disturb
          <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        </div>
        {(
          [
            [Bell, 'All channels'],
            [Mail, 'Email'],
            [MessageSquareText, 'SMS'],
            [Wa, 'WhatsApp'],
            [Phone, 'Calls'],
          ] as [IconT, string][]
        ).map(([I, l]) => (
          <div key={l} className="flex items-center gap-2 text-[13px]" style={{ height: 29.5 }}>
            <I size={14} strokeWidth={1.75} style={{ color: K.muted }} />
            <span className="flex-1">{l}</span>
            <span className="relative inline-block rounded-full" style={{ width: 28, height: 16, background: '#E7E5E0' }}>
              <span className="absolute top-[2px] left-[2px] rounded-full bg-white shadow-sm" style={{ width: 12, height: 12 }} />
            </span>
          </div>
        ))}
      </div>
      <div className="absolute flex items-center gap-2 rounded-lg border px-3 text-[13px] font-medium" style={{ left: 18, right: 18, top: 778, height: 40, borderColor: K.line }}>
        <KeyRound size={14} strokeWidth={1.75} />
        <span className="flex-1">Portal access</span>
        <span className="rounded px-1.5 text-[11px] leading-[18px] font-normal" style={{ background: K.soft, color: K.muted }}>
          No portal access
        </span>
      </div>
    </div>
  );
}

const RAIL: [IconT, Panel | null][] = [
  [Activity, 'activity'],
  [Building2, null],
  [Target, null],
  [Copy, null],
  [ClipboardList, null],
  [StickyNote, null],
  [CalendarClock, 'bookings'],
  [FileText, null],
  [Files, null],
  [Receipt, null],
  [FileBadge, null],
  [Ticket, null],
  [Brain, null],
  [GitBranch, null],
];

function SidePanel({ st, items, earlier }: { st: PageState; items: Item[]; earlier: Item[] }) {
  return (
    <div className="absolute top-0 bottom-0 bg-white" style={{ right: 54, width: 320, borderLeft: `1px solid ${K.line}` }}>
      <div className="flex items-center justify-between px-4" style={{ height: 52 }}>
        <span className="text-[14px] font-semibold">{st.panel === 'activity' ? 'Activity' : 'Bookings'}</span>
        <span className="flex items-center gap-3" style={{ color: K.muted }}>
          {st.panel === 'bookings' && (
            <span className="flex items-center gap-1 text-[13px] font-medium" style={{ color: K.fg }}>
              <Plus size={14} strokeWidth={1.75} />
              New
            </span>
          )}
          <PanelRightClose size={15} strokeWidth={1.75} />
        </span>
      </div>
      {st.panel === 'activity' ? (
        <div className="px-4">
          {items.map((it) => (
            <Collapse key={it.id} on={earlier.includes(it) || st.shown.has(it.id)}>
              <div className="flex gap-3" style={{ height: 60, paddingTop: 6 }}>
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full" style={{ background: K.soft, color: K.muted }}>
                  {(() => {
                    const I = KIND_ICON[it.kind];
                    return <I size={12} strokeWidth={1.9} />;
                  })()}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium">{it.title.split(':')[0]}</div>
                  <div className="truncate text-[12px]" style={{ color: K.muted }}>
                    {it.by} · {it.ago}
                  </div>
                </div>
              </div>
            </Collapse>
          ))}
          <div className="pt-1 text-[13px] font-medium" style={{ color: K.pri }}>
            View all activity
          </div>
        </div>
      ) : (
        <div className="px-4">
          <Collapse on={!st.booking}>
            <div className="flex flex-col items-center pt-10 text-center">
              <span className="flex size-12 items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
                <CalendarClock size={22} strokeWidth={1.75} />
              </span>
              <div className="mt-3 text-[14px] font-semibold">No bookings yet</div>
              <div className="mt-1 max-w-[200px] text-[12.5px]" style={{ color: K.muted }}>
                Bookings made by this contact will show up here.
              </div>
            </div>
          </Collapse>
          <Collapse on={st.booking}>
            <div className="rounded-lg border p-3" style={{ borderColor: K.line }}>
              <div className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-md" style={{ background: K.infoBg, color: K.infoEm }}>
                  <span className="text-[9.5px] leading-none font-semibold uppercase">Jan</span>
                  <span className="text-[16px] leading-tight font-bold">8</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium">Discovery call: Q1 campaign</div>
                  <div className="mt-0.5 text-[12px]" style={{ color: K.muted }}>
                    Fri, 11:00 – 11:30 am
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-[11.5px]" style={{ color: K.muted }}>
                    <Video size={12} strokeWidth={1.9} style={{ color: '#00897B' }} />
                    Google Meet · 2 attendees
                  </div>
                </div>
              </div>
            </div>
          </Collapse>
        </div>
      )}
    </div>
  );
}

type Brief = 'idle' | 'busy' | 'done';

/** The Catch-up tab of the contact page (status line, first steps, Taspi brief, up next). */
function CatchUp({ p, brief }: { p: Profile; brief: Brief }) {
  const card = 'rounded-lg border bg-white';
  return (
    <div className="flex flex-col gap-3 px-6 pt-5">
      <div className={`${card} flex h-12 items-center gap-4 px-3 text-[12.5px]`} style={{ borderColor: K.line, color: K.muted }}>
        <span className="flex h-6 items-center gap-1.5 rounded-full px-2 text-[12px] font-semibold" style={{ background: K.infoBg, color: K.infoEm }}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          New
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={13} strokeWidth={1.75} />
          Added 13 days ago · via Import
        </span>
        <span className="flex items-center gap-1.5 truncate">
          <UsersRound size={13} strokeWidth={1.75} />
          Owner: {p.owner}
        </span>
      </div>

      <div className={`${card} p-3`} style={{ borderColor: K.line }}>
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide uppercase" style={{ color: K.muted }}>
          First steps
          <span className="tracking-normal">0/4</span>
        </div>
        <div className="mt-2 flex gap-3">
          <div className="flex flex-1 flex-col">
            {(
              [
                [StickyNote, 'Log a first note'],
                [Mail, 'Send a first message'],
                [ClipboardList, 'Plan a follow-up task'],
                [CalendarClock, 'Book a meeting'],
              ] as [IconT, string][]
            ).map(([I, l]) => (
              <div key={l} className="flex h-9 items-center gap-2.5 text-[13.5px]">
                <span className="flex size-5 items-center justify-center rounded-full border" style={{ borderColor: K.line, color: K.muted }}>
                  <I size={11} strokeWidth={1.9} />
                </span>
                {l}
              </div>
            ))}
          </div>
          <div className="w-[200px] rounded-md p-3" style={{ background: K.soft }}>
            <div className="flex justify-between text-[12.5px]">
              <span className="font-medium">Profile</span>
              <span style={{ color: K.muted }}>6 of 6 filled</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full" style={{ background: '#22C55E' }} />
            <div className="mt-2 text-[12px] font-medium" style={{ color: K.okEm }}>
              Profile complete
            </div>
          </div>
        </div>
      </div>

      <div className={card} style={{ borderColor: K.pri30 }}>
        <div className="flex items-center justify-between rounded-t-lg px-3 py-2.5" style={{ background: K.pri5, borderBottom: `1px solid ${K.pri30}` }}>
          <span className="flex items-center gap-2 text-[14px] font-semibold">
            <span className="flex h-5 items-center gap-1 rounded px-1.5 text-[10.5px] font-semibold text-white" style={{ background: K.pri }}>
              <Brain size={10} strokeWidth={2} />
              Taspi
            </span>
            Taspi brief
          </span>
          <PrimaryBtn t="brief" h={32} className="px-3 text-[13px]" busy={brief === 'busy'}>
            {brief !== 'busy' && <Brain size={14} strokeWidth={1.9} />}
            {brief === 'done' ? 'Regenerate' : 'Generate brief'}
          </PrimaryBtn>
        </div>
        <div className="p-3">
          <Collapse on={brief !== 'done'}>
            <div className="text-[13px]" style={{ color: K.muted }}>
              Taspi reads everything about this contact and tells you what matters and what to do next.
            </div>
            <div className="mt-2 flex gap-1.5">
              {(
                [
                  [Sparkles, 'Key insights'],
                  [ListChecks, 'Next best action'],
                ] as [IconT, string][]
              ).map(([I, l]) => (
                <span key={l} className="flex h-6 items-center gap-1 rounded-md border px-2 text-[11.5px]" style={{ borderColor: K.line, color: K.muted }}>
                  <I size={11} strokeWidth={1.9} />
                  {l}
                </span>
              ))}
            </div>
          </Collapse>
          <Collapse on={brief === 'done'}>
            <div className="text-[11px] font-semibold tracking-wide uppercase" style={{ color: K.muted }}>
              Key insights
            </div>
            <ul className="mt-1.5 flex flex-col gap-1 text-[13px]">
              <li>• {p.title} at {p.company}, on a free trial since the import 13 days ago.</li>
              <li>• Opened the trial onboarding email twice, no reply yet.</li>
            </ul>
            <div className="mt-2.5 text-[11px] font-semibold tracking-wide uppercase" style={{ color: K.muted }}>
              Next best action
            </div>
            <div className="mt-1.5 text-[13px]">Send a short check-in about the trial and offer a 20 minute setup call.</div>
          </Collapse>
          <div className="mt-3 border-t pt-3" style={{ borderColor: K.line }}>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[13px] font-medium" style={{ borderColor: K.pri, color: K.pri }}>
              <Mail size={14} strokeWidth={1.75} />
              Draft a first email
            </span>
          </div>
        </div>
      </div>

      <div className={`${card} p-3`} style={{ borderColor: K.line }}>
        <div className="text-[11px] font-semibold tracking-wide uppercase" style={{ color: K.muted }}>
          Up next
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[13px]" style={{ color: K.muted }}>
            Nothing scheduled yet.
          </span>
          <span className="flex gap-1.5">
            <OutlineBtn h={28} className="px-2 text-[12px]">
              <Plus size={12} strokeWidth={1.9} />
              Task
            </OutlineBtn>
            <OutlineBtn h={28} className="px-2 text-[12px]">
              <CalendarClock size={12} strokeWidth={1.9} />
              Booking
            </OutlineBtn>
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-dashed px-3 py-2.5 text-[12.5px]" style={{ borderColor: K.line, color: K.muted }}>
        Not started yet
        {['Invoice', 'Deal', 'Quotation', 'Project', 'Ticket'].map((l) => (
          <span key={l} className="flex h-6 items-center gap-1 rounded-md border bg-white px-2 text-[12px]" style={{ borderColor: K.line, color: K.fg }}>
            <Plus size={11} strokeWidth={1.9} />
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ContactPage({
  st,
  extraTop,
  p = SOFIA_P,
  tab = 'Activities',
  today = TODAY,
  earlier = EARLIER,
  brief = 'idle',
  wrap,
}: {
  st: PageState;
  /** The chips take a second row, as beside the collapsed menu. */
  wrap?: boolean;
  extraTop?: Item | null;
  p?: Profile;
  tab?: 'Catch-up' | 'Activities';
  today?: Item[];
  earlier?: Item[];
  brief?: Brief;
}) {
  const vis = (it: Item) => (st.filter === 'all' || it.kind === st.filter) && (st.shown.has(it.id) || earlier.includes(it));
  const todayItems = [...(extraTop ? [extraTop] : []), ...today];
  const anyToday = todayItems.some(vis);
  const panelItems = [...(extraTop ? [extraTop] : []), ...today, ...earlier];
  return (
    <div className="absolute inset-0">
      {/* CRM sub-nav */}
      <div className="absolute flex items-center bg-white" style={{ left: 0, right: 0, top: 0, height: 44, borderBottom: `1px solid ${K.line}` }}>
        <span className="px-5 text-[14px] font-semibold">Contacts</span>
        {(
          [
            [Contact, 'Contacts'],
            [Building2, 'Companies'],
            [ListChecks, 'Tasks'],
            [History, 'Bulk actions'],
            [SlidersHorizontal, 'Custom fields'],
          ] as [IconT, string][]
        ).map(([I, l], i) => (
          <span key={l} className="relative flex h-full items-center gap-1.5 px-3 text-[13px] font-medium" style={{ color: i === 0 ? K.fg : K.muted }}>
            <I size={14} strokeWidth={1.75} />
            {l}
            {l === 'Custom fields' && <ArrowUpRight size={12} strokeWidth={1.75} />}
            {i === 0 && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
          </span>
        ))}
      </div>

      <div className="absolute" style={{ left: 0, right: 0, top: 44, bottom: 0 }}>
        <Aside st={st} p={p} />

        {/* Middle column */}
        <div className="absolute top-0 bottom-0 overflow-hidden" style={{ left: 316, right: 374 }}>
          <div className="flex bg-white px-6" style={{ height: 44, borderBottom: `1px solid ${K.line}` }}>
            {['Catch-up', 'About', 'Activities', 'Conversations'].map((t) => (
              <span key={t} data-t={`tab-${t}`} className="relative flex h-full items-center px-3 text-[13px]" style={{ color: t === tab ? K.pri : K.muted, fontWeight: t === tab ? 600 : 500 }}>
                {t}
                {t === tab && <span className="absolute right-0 bottom-[-1px] left-0 h-[2px]" style={{ background: K.pri }} />}
              </span>
            ))}
          </div>
          {tab === 'Catch-up' && <CatchUp p={p} brief={brief} />}
          <div className="px-6 pt-[22px]" style={{ display: tab === 'Activities' ? undefined : 'none' }}>
            <div className={`flex gap-1.5 overflow-hidden ${wrap ? 'flex-wrap' : ''}`}>
              {CHIPS.map(([l, k]) => {
                const on = k === st.filter;
                return (
                  <span
                    key={l}
                    data-t={`chip-${l}`}
                    className="flex h-7 shrink-0 items-center rounded-full border px-3 text-[12.5px] font-medium transition-colors duration-200"
                    style={{ background: on ? K.pri : '#fff', borderColor: on ? K.pri : K.line, color: on ? '#fff' : K.fg }}
                  >
                    {l}
                  </span>
                );
              })}
            </div>
            <div className="mt-3 flex gap-2">
              <span className="flex h-[34px] min-w-0 flex-1 items-center gap-2 rounded-md border bg-white px-2.5 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
                <Search size={14} strokeWidth={1.75} />
                Search activity
              </span>
              <OutlineBtn h={34}>
                <CalendarDays size={14} strokeWidth={1.75} />
                Date range
              </OutlineBtn>
              <OutlineBtn h={34} w={124} className="justify-between">
                Anyone
                <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted }} />
              </OutlineBtn>
              <OutlineBtn h={34}>
                <ChevronsDown size={14} strokeWidth={1.75} />
                Expand all
              </OutlineBtn>
            </div>

            <Collapse on={anyToday}>
              <div className="pt-5 pb-2 text-[12px] font-semibold">Today</div>
              <div className="rounded-lg border bg-white py-1" style={{ borderColor: K.line }}>
                {todayItems.map((it) => (
                  <Collapse key={it.id} on={vis(it)}>
                    <TimelineRow it={it} />
                  </Collapse>
                ))}
              </div>
            </Collapse>
            <Collapse on={earlier.some(vis)}>
              <div className="pt-5 pb-2 text-[12px] font-semibold">{earlier === EARLIER ? 'Dec 18' : 'Dec 9'}</div>
              <div className="rounded-lg border bg-white py-1" style={{ borderColor: K.line }}>
                {earlier.map((it) => (
                  <Collapse key={it.id} on={vis(it)}>
                    <TimelineRow it={it} />
                  </Collapse>
                ))}
              </div>
            </Collapse>
          </div>
        </div>

        <SidePanel st={st} items={panelItems} earlier={earlier} />

        {/* Icon rail */}
        <div className="absolute top-0 right-0 bottom-0 flex flex-col items-center gap-2 bg-white pt-[14px]" style={{ width: 54, borderLeft: `1px solid ${K.line}` }}>
          {RAIL.map(([I, p], i) => {
            const on = p === st.panel;
            return (
              <span key={i} className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: on ? K.pri10 : undefined, color: on ? K.pri : K.muted }}>
                <I size={16} strokeWidth={1.75} />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const ALL_TODAY = new Set(TODAY.map((t) => t.id));

/* ── Step 2: every interaction in the timeline ── */

export const ACT_START: PageState = { type: 'Lead', typeOpen: false, typeHot: null, filter: 'all', shown: new Set(), panel: 'activity', booking: false };

export function LeadActivityScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<PageState>(ACT_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<PageState>) => setSt((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      await s.wait(700);
      // Email, WhatsApp, SMS, a call and a note land on the timeline as they happen
      for (const it of [...TODAY].reverse()) {
        setSt((o) => ({ ...o, shown: new Set([...o.shown, it.id]) }));
        await s.wait(1000);
      }
      await s.wait(500);
      await clickOn(s, ref.current, setCur, 'chip-WhatsApp');
      set({ filter: 'whatsapp' });
      await s.wait(1500);
      await clickOn(s, ref.current, setCur, 'chip-Emails', { travel: 550 });
      set({ filter: 'email' });
      await s.wait(1500);
      await clickOn(s, ref.current, setCur, 'chip-Notes', { travel: 500 });
      set({ filter: 'note' });
      await s.wait(1500);
      await clickOn(s, ref.current, setCur, 'chip-All', { travel: 500 });
      set({ filter: 'all' });
      await s.wait(900);
      setCur(CURSOR_HIDDEN);
      await s.wait(1200);
    },
    {
      reset: () => {
        setSt(ACT_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...ACT_START, shown: ALL_TODAY });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1600,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell crumb="Contacts">
          <ContactPage st={st} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 3: book a meeting from the contact ── */

type EvState = {
  on: boolean;
  title: string;
  titleSel: boolean;
  focus: string | null;
  date: string;
  start: string;
  end: string;
  startOpen: boolean;
  startHot: string | null;
  format: string;
  attendees: string[];
  attTyping: string;
  reminders: string[];
  scroll: number;
  creating: boolean;
};
const EV_START: EvState = {
  on: false,
  title: 'Meeting with Sofia Bennett',
  titleSel: false,
  focus: null,
  date: 'Dec 22, 2026',
  start: '10:00 am',
  end: '10:30 am',
  startOpen: false,
  startHot: null,
  format: 'No format',
  attendees: ['Sofia Bennett'],
  attTyping: '',
  reminders: [],
  scroll: 0,
  creating: false,
};

const FORMATS: { l: string; I: IconT; color?: string }[] = [
  { l: 'No format', I: Minus },
  { l: 'In person', I: MapPin },
  { l: 'Phone', I: Phone },
  { l: 'Google Meet', I: Video, color: '#00897B' },
  { l: 'Zoom', I: Video, color: '#2D8CFF' },
];

function EvBox({ t, children, focus, className, style }: { t?: string; children: ReactNode; focus?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div
      data-t={t}
      className={`flex h-10 items-center rounded-md border bg-white px-3 text-[14px] transition-colors ${className ?? ''}`}
      style={{ borderColor: focus ? 'rgba(49,46,43,.55)' : K.line, boxShadow: focus ? '0 0 0 3px rgba(49,46,43,.06)' : undefined, ...style }}
    >
      {children}
    </div>
  );
}

function EvLabel({ children }: { children: ReactNode }) {
  return <div className="mb-2 text-[14px] font-medium">{children}</div>;
}

function EventModal({ st }: { st: EvState }) {
  const att = st.attendees.length;
  return (
    <div
      className="absolute z-40 overflow-hidden rounded-lg border"
      style={{
        left: (W - 560) / 2,
        top: 56,
        width: 560,
        height: 844,
        background: K.bg,
        borderColor: K.line,
        boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)',
        opacity: st.on ? 1 : 0,
        transform: st.on ? 'scale(1)' : 'scale(.95)',
        transition: 'opacity .2s, transform .2s',
      }}
    >
      <span className="absolute top-4 right-4 z-10 opacity-70">
        <X size={16} strokeWidth={2} />
      </span>
      <div className="flex flex-col gap-5 p-6" style={{ transform: `translateY(${-st.scroll}px)`, transition: 'transform .7s ease' }}>
        <div>
          <div className="text-[18px] font-semibold tracking-tight">New event</div>
          <div className="mt-1 text-[14px]" style={{ color: K.muted }}>
            Put anything on the calendar, with or without a meeting link, and invite people to it.
          </div>
        </div>
        <div>
          <EvLabel>Title</EvLabel>
          <EvBox t="ev-title" focus={st.focus === 'title'}>
            <span className="truncate" style={st.titleSel ? { background: 'rgba(59,130,246,.25)' } : undefined}>
              {st.title}
            </span>
            {st.focus === 'title' && !st.titleSel && <Caret />}
          </EvBox>
        </div>
        <div>
          <EvLabel>Description (optional)</EvLabel>
          <div className="h-20 rounded-md border bg-white" style={{ borderColor: K.line }} />
        </div>
        <div className="relative grid grid-cols-3 gap-2.5">
          <div>
            <EvLabel>Date</EvLabel>
            <EvBox t="ev-date" focus={st.focus === 'date'} className="gap-2">
              <CalendarDays size={15} strokeWidth={1.75} style={{ color: K.muted }} />
              {st.date}
            </EvBox>
          </div>
          <div>
            <EvLabel>Start</EvLabel>
            <EvBox t="ev-start" focus={st.focus === 'start'} className="justify-between">
              {st.start}
              <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
            </EvBox>
          </div>
          <div>
            <EvLabel>End</EvLabel>
            <EvBox className="justify-between">
              {st.end}
              <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
            </EvBox>
          </div>
          {/* Start time menu */}
          <div
            className="absolute z-10 rounded-md border bg-white p-1"
            style={{
              left: 'calc(33.33% + 4px)',
              top: 78,
              width: 172,
              borderColor: K.line,
              boxShadow: '0 10px 24px rgba(0,0,0,.08), 0 2px 6px rgba(0,0,0,.04)',
              opacity: st.startOpen ? 1 : 0,
              transform: st.startOpen ? 'none' : 'translateY(-4px)',
              transition: 'opacity .18s, transform .18s',
            }}
          >
            {['10:00 am', '10:30 am', '11:00 am', '11:30 am'].map((t) => (
              <div key={t} data-t={`opt-${t}`} className="flex h-[30px] items-center gap-2 rounded-sm px-2 text-[13px]" style={{ background: st.startHot === t ? K.accent : undefined }}>
                <span className="w-3.5">{st.start === t && <Check size={14} strokeWidth={2} />}</span>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div>
          <EvLabel>Time zone</EvLabel>
          <div className="flex items-center gap-3">
            <EvBox className="flex-1 gap-2">
              <Earth size={15} strokeWidth={1.75} style={{ color: K.muted }} />
              <span className="flex-1">Europe/London (GMT+00:00)</span>
              <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
            </EvBox>
            <span className="flex items-center gap-2 text-[14px]">
              <Switch on={false} />
              All day
            </span>
          </div>
        </div>
        <div>
          <EvLabel>Format</EvLabel>
          <div className="grid grid-cols-5 gap-2">
            {FORMATS.map(({ l, I, color }) => {
              const sel = st.format === l;
              const off = l === 'Zoom';
              return (
                <div
                  key={l}
                  data-t={`fmt-${l}`}
                  className="flex h-[58px] flex-col items-center justify-center gap-1 rounded-md border text-[12px] transition-colors duration-200"
                  style={{
                    borderColor: sel ? K.pri : K.line,
                    background: sel ? K.pri5 : '#fff',
                    boxShadow: sel ? `0 0 0 1px ${K.pri}` : undefined,
                    color: sel ? K.fg : K.muted,
                    fontWeight: sel ? 500 : 400,
                    opacity: off ? 0.5 : 1,
                  }}
                >
                  <I size={16} strokeWidth={1.75} style={color ? { color } : undefined} />
                  {l}
                </div>
              );
            })}
          </div>
          <div className="mt-2 text-[12px]" style={{ color: K.muted }}>
            Zoom needs a connected account. <span style={{ color: K.pri, fontWeight: 500 }}>Connect</span>
          </div>
          <div className="mt-3 rounded-md px-3 py-2.5 text-[12.5px]" style={{ background: K.soft, color: K.muted }}>
            {st.format === 'Google Meet'
              ? 'A Google Meet link is created with the event and added to the invite and the reminders.'
              : "No link or address. The event still goes to the calendar, the invite and the reminders. Good for focus blocks, internal check-ins, or anything you'll sort out later."}
          </div>
        </div>
        <div>
          <EvLabel>Attendees</EvLabel>
          <EvBox t="ev-att" focus={st.focus === 'att'} className="gap-1.5 px-1.5">
            {st.attendees.map((a, i) => (
              <span key={a} className="flex h-6 items-center gap-1 rounded px-1.5 text-[12.5px]" style={{ background: K.soft }}>
                {a}
                <span className="text-[9.5px]" style={{ color: K.muted }}>
                  {i === 0 ? 'client' : 'team'}
                </span>
                <X size={11} strokeWidth={2} style={{ color: K.muted }} />
              </span>
            ))}
            <span className="ml-1 truncate" style={{ color: st.attTyping ? K.fg : '#9C9792' }}>
              {st.attTyping || (att > 1 ? '' : 'Add team member, client or any email...')}
              {st.focus === 'att' && <Caret />}
            </span>
          </EvBox>
          <div className="mt-2 text-[12px]" style={{ color: K.muted }}>
            Press Enter to add. Clients and team members come from the workspace.
          </div>
        </div>
        <div>
          <EvLabel>Reminders</EvLabel>
          <div className="flex gap-2">
            {['10 min before', '30 min before', '1 hour before', '1 day before'].map((r) => {
              const on = st.reminders.includes(r);
              return (
                <span
                  key={r}
                  data-t={`rem-${r}`}
                  className="flex h-7 items-center gap-1 rounded-full border px-2.5 text-[12px] transition-colors duration-200"
                  style={{ borderColor: on ? K.pri : K.line, background: on ? K.pri10 : '#fff', color: on ? K.priInk : K.fg }}
                >
                  {on && <Check size={12} strokeWidth={2.2} />}
                  {r}
                </span>
              );
            })}
          </div>
          <div className="mt-2 text-[12px]" style={{ color: K.muted }}>
            Emailed to attendees and shown in-app for you. Defaults come from your reminder settings.
          </div>
        </div>
        {(
          [
            ['Add to Google Calendar', "Creates the event in the chosen account's calendar and keeps it updated when you edit or cancel.", true],
            ['Email an invite', 'Sends attendees an email with Add to Google, Outlook and Apple buttons and an .ics file.', true],
          ] as [string, string, boolean][]
        ).map(([t, d, on]) => (
          <div key={t} className="rounded-lg border bg-white p-3" style={{ borderColor: K.line }}>
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium">{t}</span>
              <Switch on={on} />
            </div>
            <div className="mt-1 text-[12.5px]" style={{ color: K.muted }}>
              {d}
            </div>
            {t === 'Add to Google Calendar' && (
              <EvBox className="mt-3 justify-between">
                emma@brightline.studio
                <ChevronDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
              </EvBox>
            )}
          </div>
        ))}
        <div className="text-[12px]" style={{ color: K.muted }}>
          {st.start} – {st.end} (Europe/London) · {att} attendees
        </div>
        <div className="flex justify-end gap-2">
          <OutlineBtn h={40} className="text-[14px]">
            Cancel
          </OutlineBtn>
          <PrimaryBtn t="ev-create" h={40} busy={st.creating}>
            Create event
          </PrimaryBtn>
        </div>
      </div>
    </div>
  );
}

const SCH_PAGE: PageState = { ...ACT_START, shown: ALL_TODAY, panel: 'bookings' };

export function LeadScheduleScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [pg, setPg] = useState<PageState>(SCH_PAGE);
  const [ev, setEv] = useState<EvState>(EV_START);
  const [meet, setMeet] = useState(false);
  const [cur, setCur] = useCur();
  const e = (p: Partial<EvState>) => setEv((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      const R = () => ref.current;
      await s.wait(600);
      await clickOn(s, R(), setCur, 'qa-Booking');
      e({ on: true });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'ev-title', { travel: 600 });
      e({ focus: 'title', titleSel: true });
      await s.wait(450);
      e({ titleSel: false, title: '' });
      await s.type((v) => e({ title: v }), 'Discovery call: Q1 campaign', 40);
      await clickOn(s, R(), setCur, 'ev-date', { travel: 500 });
      e({ focus: 'date' });
      await s.wait(400);
      e({ date: 'Jan 8, 2027' });
      await s.wait(350);
      await clickOn(s, R(), setCur, 'ev-start', { travel: 450 });
      e({ focus: 'start', startOpen: true });
      await s.wait(550);
      await clickOn(s, R(), setCur, 'opt-11:00 am', { travel: 450 });
      e({ startHot: '11:00 am' });
      await s.wait(160);
      e({ start: '11:00 am', end: '11:30 am', startOpen: false, startHot: null, focus: null });
      await s.wait(450);
      await clickOn(s, R(), setCur, 'fmt-Google Meet', { travel: 500 });
      e({ format: 'Google Meet' });
      await s.wait(700);
      e({ scroll: 250 });
      await s.wait(750);
      await clickOn(s, R(), setCur, 'ev-att', { travel: 500 });
      e({ focus: 'att' });
      await s.type((v) => e({ attTyping: v }), 'Daniel Kim', 55);
      await s.wait(250);
      setEv((o) => ({ ...o, attendees: [...o.attendees, 'Daniel Kim'], attTyping: '' }));
      await s.wait(500);
      await clickOn(s, R(), setCur, 'rem-30 min before', { travel: 500 });
      setEv((o) => ({ ...o, focus: null, reminders: [...o.reminders, '30 min before'] }));
      await s.wait(350);
      await clickOn(s, R(), setCur, 'rem-1 day before', { travel: 450 });
      setEv((o) => ({ ...o, reminders: [...o.reminders, '1 day before'] }));
      await s.wait(500);
      e({ scroll: 540 });
      await s.wait(800);
      await clickOn(s, R(), setCur, 'ev-create', { travel: 600 });
      e({ creating: true });
      await s.wait(850);
      e({ on: false, creating: false });
      setCur((c) => ({ ...c, shown: false }));
      await s.wait(350);
      setPg((o) => ({ ...o, booking: true, shown: new Set([...o.shown, 'meet']) }));
      setMeet(true);
      await s.wait(2600);
    },
    {
      reset: () => {
        setPg(SCH_PAGE);
        setEv(EV_START);
        setMeet(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setPg({ ...SCH_PAGE, booking: true, shown: new Set([...ALL_TODAY, 'meet']) });
        setEv(EV_START);
        setMeet(true);
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell
          crumb="Contacts"
          overlay={
            <>
              <Dim on={ev.on} />
              <EventModal st={ev} />
            </>
          }
        >
          <ContactPage st={pg} extraTop={meet ? MEETING : null} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}

/* ── Step 4: Lead → Client ── */

const CONV_START: PageState = { ...ACT_START, shown: ALL_TODAY };

export function LeadConvertScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<PageState>(CONV_START);
  const [done, setDone] = useState(false);
  const [cur, setCur] = useCur();
  const set = (p: Partial<PageState>) => setSt((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (s) => {
      await s.wait(900);
      await clickOn(s, ref.current, setCur, 'ct-value');
      set({ typeOpen: true });
      await s.wait(800);
      await clickOn(s, ref.current, setCur, 'opt-Client', { travel: 500 });
      set({ typeHot: 'Client' });
      await s.wait(180);
      set({ typeOpen: false, typeHot: null, type: 'Client' });
      setCur((c) => ({ ...c, shown: false }));
      await s.wait(450);
      setSt((o) => ({ ...o, shown: new Set([...o.shown, 'conv']) }));
      setDone(true);
      await s.wait(3200);
    },
    {
      reset: () => {
        setSt(CONV_START);
        setDone(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...CONV_START, type: 'Client', shown: new Set([...ALL_TODAY, 'conv']) });
        setDone(true);
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 1400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <Shell crumb="Contacts">
          <ContactPage st={st} extraTop={done ? CONVERTED : null} />
        </Shell>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}
