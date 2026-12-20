'use client';

import '@fontsource-variable/inter';
import clsx from 'clsx';
import {
  BarChart3,
  Bell,
  Brain,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  Clock,
  Copy,
  FileSignature,
  FileText,
  FolderKanban,
  FormInput,
  Handshake,
  Home,
  Inbox,
  KeyRound,
  Languages,
  LayoutGrid,
  ListTodo,
  Mail,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  PiggyBank,
  Play,
  Plus,
  Receipt,
  ReceiptText,
  Search,
  Settings,
  Share2,
  Sparkles,
  Store,
  Ticket,
  TrendingUp,
  UserRoundCheck,
  Users,
  Building2,
  Wallet,
  Wand2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

/*
 * The redesigned Taskip app (app.taskip.net, December 2026): warm grey canvas, white top bar,
 * a 72px icon rail (or a 288px menu), blue primary and Inter. Colours and sizes were measured
 * on the live app; every product screen on the homepage is built from these pieces.
 */

export const T = {
  bg: '#F9F8F6', // page canvas
  card: '#FFFFFF',
  ink: '#312E2B',
  text: '#45413D',
  muted: '#706B66',
  faint: '#A29E98',
  line: '#E4E2DD',
  soft: '#F2F1ED', // inputs, columns, chips
  side: '#E9E8E3', // rail and menu
  active: '#FBFAF8',
  /* Primary accent, themeable through CSS variables: feature pages set the live app's green,
     the homepage sets none and keeps these blue fallbacks. */
  blue: 'var(--app-pri, #1D4ED8)',
  blueHi: 'var(--app-pri-hi, #2563EB)',
  blueSoft: 'var(--app-pri-soft, #EAF1FE)',
  blueText: 'var(--app-pri-text, #1E40AF)',
  green: '#16A34A',
  greenSoft: '#E6F6EC',
  amber: '#D97706',
  amberSoft: '#FFF1DC',
  red: '#DC2626',
  redSoft: '#FDE8E8',
  violet: '#7C3AED',
  teal: '#0D9488',
  indigo: '#515CEC', // invoice header
};

export const FONT = "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
export const card: CSSProperties = { background: T.card, borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,.05)' };

/** Full-size app canvas: Inter, ink text and the warm grey page colour. */
export function AppRoot({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={clsx('app-ui absolute inset-0 overflow-hidden text-left antialiased', className)}
      style={{ fontFamily: FONT, color: T.ink, background: T.bg, fontFeatureSettings: "'cv11'", ...style }}
    >
      {children}
    </div>
  );
}

/** WhatsApp has no lucide glyph: a chat bubble with a handset, drawn to match the 1.6 stroke. */
export function WhatsApp({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 3 6.4 6.3 6.4l1-1.5-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />
    </svg>
  );
}

/* ── Workspace mark ── */
export function WorkspaceMark({ size = 32 }: { size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center bg-white" style={{ width: size, height: size, borderRadius: size * 0.25, boxShadow: '0 1px 2px rgba(0,0,0,.08)' }}>
      <svg viewBox="0 0 24 24" style={{ width: size * 0.62, height: size * 0.62 }}>
        <path d="M10.6 3.2 2.4 18.6a1.4 1.4 0 0 0 1.25 2.05h3.1l6.9-13.1z" fill="#1D4ED8" />
        <path d="M15.2 11.4 11.4 18.6a1.4 1.4 0 0 0 1.24 2.05h7.6a1.4 1.4 0 0 0 1.24-2.05l-3.8-7.2a1.4 1.4 0 0 0-2.48 0z" fill="#7C9CF5" />
      </svg>
    </span>
  );
}

/* ── Rail (collapsed menu) ── */
export type NavKey =
  | 'search'
  | 'dashboard'
  | 'tasks'
  | 'emails'
  | 'whatsapp'
  | 'projects'
  | 'main'
  | 'portal'
  | 'crm'
  | 'docs'
  | 'admin';

const RAIL: { k: NavKey; I: LucideIcon | typeof WhatsApp; dot?: boolean }[] = [
  { k: 'dashboard', I: LayoutGrid },
  { k: 'tasks', I: ListTodo },
  { k: 'emails', I: Mail },
  { k: 'whatsapp', I: WhatsApp },
];
const RAIL_SECTIONS: { k: NavKey; I: LucideIcon; dot?: boolean }[] = [
  { k: 'main', I: Copy },
  { k: 'portal', I: KeyRound },
  { k: 'crm', I: Users },
  { k: 'docs', I: FileText },
  { k: 'admin', I: Settings, dot: true },
];

export const RAIL_W = 72;
export const TOP_H = 72;

function RailButton({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span
      className="relative flex h-[34px] w-[54px] items-center justify-center rounded-[8px]"
      style={on ? { background: T.active, color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.06)' } : { color: '#55514C' }}
    >
      {children}
    </span>
  );
}

export function AppRail({ active, height }: { active?: NavKey; height: number }) {
  return (
    <aside className="absolute top-0 left-0 flex flex-col items-center" style={{ width: RAIL_W, height, background: T.side }}>
      <div className="relative flex h-[72px] w-full items-center justify-center">
        <WorkspaceMark size={34} />
        <span className="absolute top-[24px] right-[-12px] z-10 flex size-[22px] items-center justify-center rounded-full border bg-white" style={{ borderColor: T.line }}>
          <ChevronRight className="size-[12px]" style={{ color: T.muted }} strokeWidth={2} />
        </span>
      </div>
      <div className="mt-[14px] flex flex-col items-center gap-[4px]">
        <RailButton on={active === 'search'}>
          <Search className="size-[17px]" strokeWidth={1.7} />
        </RailButton>
        {RAIL.map(({ k, I }) => (
          <RailButton key={k} on={active === k}>
            <I className="size-[17px]" strokeWidth={1.7} />
          </RailButton>
        ))}
        <RailButton>
          <Plus className="size-[13px] opacity-60" strokeWidth={1.7} />
        </RailButton>
      </div>
      <div className="mt-[18px] flex flex-col items-center gap-[6px]">
        {RAIL_SECTIONS.map(({ k, I, dot }) => (
          <RailButton key={k} on={active === k}>
            <I className="size-[17px]" strokeWidth={1.7} />
            {dot && <span className="absolute top-[6px] right-[13px] size-[5px] rounded-full" style={{ background: '#EF4444' }} />}
          </RailButton>
        ))}
      </div>
      <div className="mt-auto mb-[18px] flex flex-col items-center gap-[20px]" style={{ display: height < 680 ? 'none' : undefined }}>
        <CircleHelp className="size-[19px]" style={{ color: T.blue }} strokeWidth={1.8} />
        <svg viewBox="0 0 24 24" className="size-[20px]" fill="#5865F2">
          <path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1.1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.4 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7ZM8.7 14.6c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
        </svg>
      </div>
    </aside>
  );
}

/* ── Expanded menu ── */
type MenuItem = { label: string; I: LucideIcon | typeof WhatsApp; badge?: string };
export const MENU: Record<'main' | 'portal' | 'crm' | 'docs' | 'admin', { title: string; I: LucideIcon; items: MenuItem[] }> = {
  main: {
    title: 'MAIN MENU',
    I: Copy,
    items: [
      { label: 'Dashboard', I: LayoutGrid },
      { label: 'Tasks', I: ListTodo },
      { label: 'Emails', I: Mail },
      { label: 'Time Tracking', I: Clock },
      { label: 'Discussions', I: MessagesSquare },
      { label: 'Projects', I: FolderKanban },
      { label: 'WhatsApp', I: WhatsApp },
    ],
  },
  portal: {
    title: 'CLIENT PORTAL',
    I: KeyRound,
    items: [
      { label: 'Welcome Wizard', I: Wand2 },
      { label: 'Shared Projects', I: Share2 },
      { label: 'Client Access', I: UserRoundCheck },
      { label: 'Announcements', I: Megaphone },
      { label: 'Portal Settings', I: Settings },
      { label: 'Services', I: Store },
    ],
  },
  crm: {
    title: 'CRM',
    I: Users,
    items: [
      { label: 'Deals', I: Handshake },
      { label: 'Contacts', I: Users },
      { label: 'Companies', I: Building2 },
      { label: 'Booking', I: CalendarDays },
    ],
  },
  docs: {
    title: 'DOCS & FINANCE',
    I: FileText,
    items: [
      { label: 'Quotations', I: FileSignature },
      { label: 'Invoices', I: ReceiptText },
      { label: 'Profit', I: TrendingUp },
      { label: 'Expenses', I: Wallet },
      { label: 'Forms', I: FormInput },
      { label: 'Documents', I: FileText },
    ],
  },
  admin: {
    title: 'ADMINISTRATIVE',
    I: Settings,
    items: [
      { label: 'Workflows', I: Workflow },
      { label: 'Reports', I: BarChart3 },
      { label: 'Tickets', I: Ticket, badge: '2' },
      { label: 'Settings', I: Settings },
    ],
  },
};

const QUICK: MenuItem[] = [
  { label: 'Dashboard', I: LayoutGrid },
  { label: 'Tasks', I: ListTodo },
  { label: 'Projects', I: FolderKanban },
  { label: 'Emails', I: Mail },
  { label: 'WhatsApp', I: WhatsApp },
];

export const MENU_W = 288;

function MenuRow({ item, on, small }: { item: MenuItem; on: boolean; small?: boolean }) {
  const I = item.I;
  return (
    <div
      data-t={`menu-${item.label}`}
      className="flex items-center gap-[10px] rounded-[8px] px-[12px] transition-colors duration-300"
      style={{ height: small ? 32 : 34, ...(on ? { background: T.active, color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.06)' } : { color: T.text }) }}
    >
      <I className="size-[16px] shrink-0" strokeWidth={1.7} />
      <span className="text-[14px] leading-none font-medium">{item.label}</span>
      {item.badge && <span className="ml-auto rounded-full px-[6px] py-[2px] text-[11px] font-semibold text-white" style={{ background: '#EF4444' }}>{item.badge}</span>}
    </div>
  );
}

/**
 * The 288px menu. `active` is the highlighted label, `open` the section shown expanded.
 * Rows in Quick Access stay pinned; sections fold open with a height transition.
 */
export function AppMenu({ active, open, height }: { active: string; open?: keyof typeof MENU; height: number }) {
  return (
    <aside className="absolute top-0 left-0 flex flex-col" style={{ width: MENU_W, height, background: T.side }}>
      <div className="relative flex h-[72px] shrink-0 items-center px-[24px]">
        <div className="flex h-[42px] flex-1 items-center gap-[10px] rounded-[8px] bg-white/90 px-[10px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.06)' }}>
          <WorkspaceMark size={24} />
          <span className="text-[14px] font-semibold">Brightline Studio</span>
          <ChevronsUpDown className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
        </div>
        <span className="absolute top-[24px] right-[-12px] z-10 flex size-[22px] items-center justify-center rounded-full border bg-white" style={{ borderColor: T.line }}>
          <ChevronLeft className="size-[12px]" style={{ color: T.muted }} strokeWidth={2} />
        </span>
      </div>
      <div className="mx-[10px] mt-[6px] flex h-[36px] items-center gap-[8px] rounded-[6px] border bg-white px-[10px]" style={{ borderColor: T.line }}>
        <Search className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
        <span className="text-[14px]" style={{ color: T.muted }}>
          Search
        </span>
        <span className="ml-auto rounded-[4px] px-[5px] py-[2px] text-[10px]" style={{ background: T.soft, color: T.muted }}>
          ⌘K
        </span>
      </div>
      <div className="mt-[16px] px-[10px]">
        <p className="px-[6px] pb-[6px] text-[11px] font-medium tracking-[.06em]" style={{ color: T.muted }}>
          QUICK ACCESS
        </p>
        {QUICK.map((it) => (
          <MenuRow key={it.label} item={it} on={active === it.label} />
        ))}
        <p className="flex items-center gap-[6px] px-[14px] pt-[6px] text-[12px]" style={{ color: T.muted }}>
          <Plus className="size-[11px]" strokeWidth={1.8} /> Pin a page
        </p>
      </div>
      <div className="mt-[14px] px-[10px]">
        {(Object.keys(MENU) as (keyof typeof MENU)[]).map((k) => {
          const sec = MENU[k];
          const isOpen = open === k;
          const SI = sec.I;
          return (
            <div key={k}>
              <div data-t={`sec-${k}`} className="flex h-[34px] items-center gap-[10px] px-[8px]" style={{ color: T.text }}>
                <SI className="size-[15px]" strokeWidth={1.7} />
                <span className="text-[12.5px] font-semibold tracking-[.03em]">{sec.title}</span>
                {k === 'admin' && <span className="ml-auto size-[5px] rounded-full" style={{ background: '#EF4444' }} />}
                <ChevronDown
                  className={clsx('size-[14px] transition-transform duration-300', k !== 'admin' && 'ml-auto')}
                  style={{ color: T.muted, transform: isOpen ? 'rotate(180deg)' : 'none' }}
                  strokeWidth={1.8}
                />
              </div>
              <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                <div className="overflow-hidden pl-[10px]">
                  {sec.items.map((it) => (
                    <MenuRow key={it.label} item={it} on={active === it.label} small />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-auto flex items-center gap-[12px] px-[22px] pb-[18px]">
        <CircleHelp className="size-[20px]" style={{ color: T.blue }} strokeWidth={1.8} />
        <div className="leading-tight">
          <p className="text-[13.5px] font-medium">Need Help?</p>
          <p className="text-[12px]" style={{ color: T.muted }}>
            Chat with our support assistant
          </p>
        </div>
      </div>
    </aside>
  );
}

/* ── Top bar ── */
function RoundIcon({ children, bg = T.soft, color = T.text, dot }: { children: ReactNode; bg?: string; color?: string; dot?: boolean }) {
  return (
    <span className="relative flex size-[34px] items-center justify-center rounded-full" style={{ background: bg, color }}>
      {children}
      {dot && <span className="absolute top-[6px] right-[7px] size-[7px] rounded-full border-[1.5px] border-white" style={{ background: T.blueHi }} />}
    </span>
  );
}

export function AppTopbar({ crumbs, left, taspiOn }: { crumbs?: string[]; left: number; taspiOn?: boolean }) {
  return (
    <header className="absolute top-0 right-0 flex items-center border-b bg-white pr-[22px]" style={{ left, height: TOP_H, borderColor: T.line }}>
      <div className="flex items-center gap-[8px] pl-[34px] text-[13.5px]" style={{ color: T.muted }}>
        {crumbs && crumbs.length > 0 && (
          <>
            <Home className="size-[15px]" strokeWidth={1.8} />
            {crumbs.map((c, i) => (
              <span key={c + i} className="flex items-center gap-[8px]">
                <ChevronRight className="size-[13px]" strokeWidth={1.8} />
                {i === crumbs.length - 1 ? (
                  <span className="rounded-[6px] px-[8px] py-[4px] font-medium" style={{ background: T.soft, color: T.ink }}>
                    {c}
                  </span>
                ) : (
                  <span>{c}</span>
                )}
              </span>
            ))}
          </>
        )}
      </div>
      <div className="ml-auto flex items-center gap-[8px]">
        <span className="flex size-[36px] items-center justify-center rounded-full text-white" style={{ background: 'var(--app-pri-btn, #2956F7)' }}>
          <Plus className="size-[18px]" strokeWidth={2} />
        </span>
        <span className="flex h-[36px] items-center gap-[7px] rounded-full px-[14px] text-[13.5px] font-medium" style={{ background: T.soft }}>
          <Play className="size-[13px]" style={{ color: T.blue }} strokeWidth={2} />
          Track time
        </span>
        <RoundIcon bg={taspiOn ? 'var(--app-pri-wash, #DCE7FD)' : T.blueSoft} color={T.blue}>
          <Brain className="size-[17px]" strokeWidth={1.7} />
        </RoundIcon>
        <RoundIcon dot>
          <Bell className="size-[16px]" strokeWidth={1.7} />
        </RoundIcon>
        <RoundIcon>
          <Inbox className="size-[16px]" strokeWidth={1.7} />
        </RoundIcon>
        <RoundIcon>
          <Languages className="size-[16px]" strokeWidth={1.7} />
        </RoundIcon>
        <span className="mx-[4px] h-[22px] w-px" style={{ background: T.line }} />
        <span className="flex size-[34px] items-center justify-center rounded-full text-[14px] font-medium" style={{ background: '#DBF7E8', color: '#15803D' }}>
          A
        </span>
      </div>
    </header>
  );
}

/**
 * App frame: rail or menu on the left, the top bar, and `children` in the content area
 * (absolutely positioned under the bar, page padding not included).
 */
export function AppShell({
  w,
  h,
  nav = 'rail',
  active,
  menuActive,
  open,
  crumbs,
  taspiOn,
  children,
  contentClassName,
  contentStyle,
}: {
  w: number;
  h: number;
  nav?: 'rail' | 'menu';
  active?: NavKey;
  menuActive?: string;
  open?: keyof typeof MENU;
  crumbs?: string[];
  taspiOn?: boolean;
  children?: ReactNode;
  contentClassName?: string;
  contentStyle?: CSSProperties;
}) {
  const left = nav === 'rail' ? RAIL_W : MENU_W;
  return (
    <AppRoot style={{ width: w, height: h }}>
      <div className={clsx('absolute overflow-hidden', contentClassName)} style={{ left, top: TOP_H, right: 0, bottom: 0, ...contentStyle }}>
        {children}
      </div>
      <AppTopbar crumbs={crumbs} left={left} taspiOn={taspiOn} />
      {nav === 'rail' ? <AppRail active={active} height={h} /> : <AppMenu active={menuActive ?? ''} open={open} height={h} />}
    </AppRoot>
  );
}

/* ── Primitives ── */
type BtnKind = 'primary' | 'outline' | 'soft' | 'ghost' | 'green';
export function Btn({
  kind = 'outline',
  children,
  className,
  style,
  h = 36,
  pressed,
  t,
}: {
  kind?: BtnKind;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  h?: number;
  pressed?: boolean;
  /** Target id for scripted cursors (data-t). */
  t?: string;
}) {
  const k: Record<BtnKind, CSSProperties> = {
    primary: { background: T.blue, color: '#F8FAFC' },
    green: { background: T.green, color: '#fff' },
    outline: { background: '#fff', color: T.ink, border: `1px solid ${T.line}`, boxShadow: '0 1px 2px rgba(0,0,0,.04)' },
    soft: { background: T.soft, color: T.ink },
    ghost: { color: T.text },
  };
  return (
    <span
      data-t={t}
      className={clsx('inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[6px] px-[14px] text-[13.5px] font-medium whitespace-nowrap transition-[transform,filter] duration-150', className)}
      style={{ height: h, ...k[kind], transform: pressed ? 'scale(.96)' : undefined, filter: pressed ? 'brightness(.92)' : undefined, ...style }}
    >
      {children}
    </span>
  );
}

export function Chip({ children, bg = T.soft, color = T.text, dot, className, style }: { children: ReactNode; bg?: string; color?: string; dot?: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={clsx('inline-flex items-center gap-[5px] rounded-[6px] px-[7px] py-[3px] text-[11.5px] leading-[14px] font-medium whitespace-nowrap', className)} style={{ background: bg, color, ...style }}>
      {dot && <span className="size-[6px] rounded-full" style={{ background: dot }} />}
      {children}
    </span>
  );
}

export function Avatar({ l, size = 26, bg = '#DBF7E8', fg = '#15803D', className, style }: { l: string; size?: number; bg?: string; fg?: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={clsx('inline-flex shrink-0 items-center justify-center rounded-full font-medium', className)}
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.46, ...style }}
    >
      {l}
    </span>
  );
}

/** Text input as drawn in the app (40px, sand fill, hairline border). */
export function Input({
  value,
  placeholder,
  focus,
  caret,
  className,
  style,
  right,
  left,
  t,
}: {
  t?: string;
  value?: string;
  placeholder?: string;
  focus?: boolean;
  caret?: boolean;
  className?: string;
  style?: CSSProperties;
  right?: ReactNode;
  left?: ReactNode;
}) {
  return (
    <div
      data-t={t}
      className={clsx('flex h-[40px] items-center gap-[8px] rounded-[6px] border px-[12px] text-[14px] transition-[border-color,box-shadow] duration-200', className)}
      style={{
        background: T.bg,
        borderColor: focus ? T.blueHi : T.line,
        boxShadow: focus ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : '0 1px 2px rgba(0,0,0,.04)',
        ...style,
      }}
    >
      {left}
      <span className="min-w-0 flex-1 truncate" style={{ color: value ? T.ink : T.muted }}>
        {value || placeholder}
        {caret && <span aria-hidden className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />}
      </span>
      {right}
    </div>
  );
}

export function Select({ value, placeholder, className, style, focus, t }: { value?: string; placeholder?: string; className?: string; style?: CSSProperties; focus?: boolean; t?: string }) {
  return <Input t={t} value={value} placeholder={placeholder} className={className} style={style} focus={focus} right={<ChevronDown className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />} />;
}

export function Field({ label, req, children, className, hint }: { label: string; req?: boolean; children: ReactNode; className?: string; hint?: string }) {
  return (
    <div className={clsx('flex flex-col gap-[7px]', className)}>
      <span className="text-[14px] leading-none font-medium">
        {label}
        {req && <span style={{ color: T.red }}> *</span>}
      </span>
      {children}
      {hint && (
        <span className="text-[12px]" style={{ color: T.muted }}>
          {hint}
        </span>
      )}
    </div>
  );
}

/** Underlined tab strip (blue active). */
export function UTabs({ items, active, className, gap = 22, size = 14 }: { items: { label: string; I?: LucideIcon }[]; active: string; className?: string; gap?: number; size?: number }) {
  return (
    <div className={clsx('flex items-end border-b', className)} style={{ gap, borderColor: T.line }}>
      {items.map(({ label, I }) => {
        const on = label === active;
        return (
          <span
            key={label}
            className="relative flex items-center gap-[6px] pb-[10px] font-medium transition-colors duration-300"
            style={{ fontSize: size, color: on ? T.blue : T.muted }}
          >
            {I && <I className="size-[14px]" strokeWidth={1.8} />}
            {label}
            <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full transition-opacity duration-300" style={{ background: T.blue, opacity: on ? 1 : 0 }} />
          </span>
        );
      })}
    </div>
  );
}

/** Toast that slides in from the bottom right. */
export function Toast({ on, children, className, style }: { on: boolean; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={clsx('absolute flex items-center gap-[10px] rounded-[10px] bg-white px-[16px] py-[12px] text-[13.5px] font-medium', className)}
      style={{
        boxShadow: '0 10px 30px rgba(30,27,22,.16), 0 1px 3px rgba(0,0,0,.08)',
        border: `1px solid ${T.line}`,
        opacity: on ? 1 : 0,
        transform: on ? 'none' : 'translateY(14px)',
        transition: 'opacity .35s ease, transform .45s cubic-bezier(.3,1.4,.5,1)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Confetti burst from the frame's centre while `on`. */
const CONF_COLORS = ['#2563EB', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];
export function Confetti({ on, x = '50%', y = '42%' }: { on: boolean; x?: string; y?: string }) {
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
      <style>{`@keyframes conf { 0% { transform: translate(0,0) rotate(0); opacity: 1 } 100% { transform: translate(var(--dx), var(--dy)) rotate(var(--r)); opacity: 0 } }`}</style>
      {Array.from({ length: 42 }, (_, i) => {
        const a = (i / 42) * Math.PI * 2 + (i % 3) * 0.4;
        const d = 160 + ((i * 53) % 170);
        return (
          <span
            key={i}
            className="absolute block"
            style={
              {
                left: x,
                top: y,
                width: i % 2 ? 7 : 10,
                height: i % 2 ? 12 : 6,
                borderRadius: i % 4 === 0 ? 99 : 2,
                background: CONF_COLORS[i % CONF_COLORS.length],
                '--dx': `${Math.cos(a) * d}px`,
                '--dy': `${Math.sin(a) * d + 140}px`,
                '--r': `${(i % 2 ? 1 : -1) * (240 + i * 9)}deg`,
                animation: `conf ${1.3 + (i % 5) * 0.12}s cubic-bezier(.2,.7,.4,1) forwards`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** Fade + rise helper for script-driven reveals. */
export const rise = (on: boolean, y = 10, ms = 450): CSSProperties => ({
  opacity: on ? 1 : 0,
  transform: on ? 'none' : `translateY(${y}px)`,
  transition: `opacity ${ms}ms ease, transform ${ms}ms ease`,
});

export { Sparkles, Receipt, PiggyBank };
