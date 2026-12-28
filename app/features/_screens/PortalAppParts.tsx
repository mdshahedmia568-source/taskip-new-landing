'use client';

import type { CSSProperties, ReactNode } from 'react';
import {
  Bell,
  Brain,
  Building,
  Calendar,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  CircleQuestionMark,
  CreditCard,
  Database,
  Download,
  FileText,
  Files,
  Folder,
  Folders,
  Globe,
  House,
  Inbox,
  KeyRound,
  Languages,
  LayoutGrid,
  LayoutList,
  LifeBuoy,
  ListChecks,
  Mail,
  Megaphone,
  MessageCircle,
  Monitor,
  Package,
  Play,
  Plus,
  Receipt,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  SlidersVertical,
  Sparkles,
  Target,
  TextCursorInput,
  Ticket,
  User,
  UserCog,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import { Cursor, ScaleFrame, Spinner, type CursorState } from '../../(homepage)/_mockups/kit';
import { WorkspaceMark } from '../../(homepage)/_mockups/app/ui';
import { At, FONT, H, K, KEYFRAMES, SIDE, TOP, W, Wa, type IconT } from './ServiceAppScreens';

/*
 * Shared parts of the Client Portal screens, drawn from the live Taskip app (app.taskip.net) at
 * a 1600px wide viewport: the menu, the top bar, cards, the project header and the public
 * invoice. The client's own view has the client menu and none of the team's tools.
 * Everything in the brand colour reads `--cp-pri`, so the branding step can recolour it.
 */

export const P = 'var(--cp-pri, #00B389)';
export const pa = (n: number) => `color-mix(in srgb, ${P} ${n}%, transparent)`;
export const EASE = 'cubic-bezier(.45,.05,.25,1)';
export const CARD = '#FBFAF9';
export const usd0 = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Moves a page column as if it had been scrolled by `y`. */
export const scrolled = (y: number): CSSProperties => ({ transform: `translateY(${-y}px)`, transition: `transform 700ms ${EASE}` });

/* ── Menu ── */

type Group = { l: string; I: IconT; c: string; items: { l: string; I: IconT }[] };
const TEAM: Group[] = [
  {
    l: 'Main menu',
    I: Folders,
    c: '#3C83F6',
    items: [
      { l: 'Dashboard', I: LayoutGrid },
      { l: 'Tasks', I: ListChecks },
      { l: 'Emails', I: Mail },
      { l: 'Time Tracking', I: CalendarClock },
      { l: 'Discussions', I: MessageCircle },
      { l: 'Projects', I: Folders },
      { l: 'WhatsApp', I: Wa },
    ],
  },
  {
    l: 'Client portal',
    I: KeyRound,
    c: '#F59F0A',
    items: [
      { l: 'Welcome Wizard', I: Sparkles },
      { l: 'Shared Projects', I: UsersRound },
      { l: 'Client Access', I: KeyRound },
      { l: 'Announcements', I: Megaphone },
      { l: 'Portal Settings', I: UserCog },
      { l: 'Services', I: Package },
    ],
  },
  { l: 'CRM', I: UsersRound, c: '#21C45D', items: [] },
  { l: 'Docs & finance', I: FileText, c: '#7C5CFF', items: [] },
  { l: 'Administrative', I: Settings, c: '#706B66', items: [] },
];
export const CLIENT_MENU = ['Dashboard', 'Discussions', 'Projects'];
const ICONS: Record<string, IconT> = { Dashboard: LayoutGrid, Tasks: ListChecks, Emails: Mail, Discussions: MessageCircle, Projects: Folders, WhatsApp: Wa };
const clientGroups = (main: string[]): Group[] => [
  { l: 'Main menu', I: Folders, c: '#3C83F6', items: main.map((l) => ({ l, I: ICONS[l] })) },
  {
    l: 'Docs & finance',
    I: FileText,
    c: '#7C5CFF',
    items: [
      { l: 'Quotations', I: FileText },
      { l: 'Invoices', I: Receipt },
      { l: 'Documents', I: Files },
    ],
  },
  { l: 'Administrative', I: Settings, c: '#706B66', items: [{ l: 'Tickets', I: Ticket }] },
];
const DIM = 'rgba(68,64,60,.5)';

export const Discord = () => (
  <svg width={23} height={23} viewBox="0 0 24 24" fill="#5865F2">
    <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.88-.9.08.08 0 0 1 0-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6.01-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.22 0 2.18 1.1 2.16 2.42 0 1.33-.94 2.42-2.16 2.42z" />
  </svg>
);

/** The workspace's logo before the agency adds its own: its first letter. */
export function Mark({ size = 28, own = true }: { size?: number; own?: boolean }) {
  if (own) return <WorkspaceMark size={size} />;
  return (
    <span className="flex shrink-0 items-center justify-center font-semibold" style={{ width: size, height: size, borderRadius: size * 0.25, fontSize: size * 0.5, background: K.soft, color: K.muted }}>
      B
    </span>
  );
}

function Menu({ client, open, active, main, logo }: { client?: boolean; open: string[]; active?: string; main: string[]; logo: boolean }) {
  const quick = client ? [{ l: 'Dashboard', I: LayoutGrid as IconT }] : TEAM[0].items.filter((i) => ['Tasks', 'Emails', 'WhatsApp'].includes(i.l));
  const groups = client ? clientGroups(main) : TEAM;
  const inQuick = client ? active === 'Dashboard' && !open.includes('Main menu') : active === 'WhatsApp';
  return (
    <div className="absolute top-0 bottom-0 left-0 overflow-hidden" style={{ width: SIDE, background: K.side, color: K.sideText }}>
      <div className="absolute flex items-center gap-2 rounded-lg bg-white px-2.5" style={{ left: 28, top: 14, width: 220, height: 44, boxShadow: '0 1px 2px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04)' }}>
        <Mark own={logo} />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">Brightline Studio</span>
        <ChevronsUpDown size={15} strokeWidth={1.75} style={{ color: K.muted }} />
      </div>
      <div className="absolute flex items-center gap-2 rounded-md border bg-white px-3 text-[14px]" style={{ left: 8, top: 86, width: 272, height: 36, borderColor: 'rgba(0,0,0,.06)', color: 'rgba(68,64,60,.6)' }}>
        <Search size={16} strokeWidth={1.75} />
        <span className="flex-1">Search</span>
        <span className="flex h-[22px] items-center rounded border px-1.5 text-[10px]" style={{ color: DIM, background: 'rgba(0,0,0,.04)', borderColor: 'rgba(0,0,0,.06)' }}>
          Ctrl K
        </span>
      </div>
      <div className="absolute right-0 left-0" style={{ top: 142 }}>
        <div className="pl-4 text-[10px] font-semibold tracking-[.06em] uppercase" style={{ height: 19, color: DIM }}>
          Quick access
        </div>
        {quick.map(({ l, I }) => {
          const on = inQuick && l === active;
          return (
            <div key={l} className="mx-2 mb-0.5 flex h-9 items-center gap-2.5 rounded-lg px-4 text-[14px]" style={{ background: on ? CARD : undefined, color: on ? P : undefined, fontWeight: on ? 500 : 400 }}>
              <I size={17} strokeWidth={1.75} />
              {l}
            </div>
          );
        })}
        <div className="flex items-center gap-1.5 pl-6 text-[11px]" style={{ height: 32, color: DIM }}>
          <Plus size={11} strokeWidth={2} />
          Pin a page
        </div>
        <div className="mx-3 mb-2 h-px" style={{ background: 'rgba(0,0,0,.07)' }} />
        {groups.map((g) => {
          const on = open.includes(g.l) && g.items.length > 0;
          return (
            <div key={g.l}>
              <div data-t={`g-${g.l}`} className="relative flex h-[34px] items-center gap-2 px-4 text-[12px] font-semibold tracking-[.02em] uppercase">
                {on && <span className="absolute left-0 h-[30px] w-[3px] rounded-r" style={{ background: g.c }} />}
                <g.I size={15} strokeWidth={1.9} />
                <span className="flex-1">{g.l}</span>
                <ChevronDown size={14} strokeWidth={1.75} style={{ color: DIM, transform: on ? 'rotate(180deg)' : undefined, transition: 'transform .2s' }} />
              </div>
              <div className="overflow-hidden" style={{ height: on ? g.items.length * 38 + 2 : 0, transition: `height 260ms ${EASE}` }}>
                {g.items.map(({ l, I }) => (
                  <div key={l} data-t={`s-${l}`} className="mx-2 mt-0.5 flex h-9 items-center gap-2 rounded-lg pl-7 text-[14px]" style={{ background: l === active ? CARD : undefined, color: l === active ? P : undefined, fontWeight: l === active ? 500 : 400 }}>
                    <I size={16} strokeWidth={1.75} />
                    {l}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute right-0 bottom-0 left-0 flex items-center border-t pr-4 pl-5" style={{ height: 80, background: K.side, borderColor: 'rgba(0,0,0,.07)' }}>
        <CircleQuestionMark size={23} strokeWidth={1.75} style={{ color: P }} />
        <div className="ml-3 min-w-0 flex-1">
          <div className="text-[14px] font-medium">Need Help?</div>
          <div className="truncate text-[12px]" style={{ color: 'rgba(68,64,60,.6)' }}>
            Chat with our support assistant
          </div>
        </div>
        <Discord />
      </div>
    </div>
  );
}

/** The collapsed menu used by the settings and discussion pages. */
function Rail({ logo, client, active }: { logo: boolean; client?: boolean; active?: string }) {
  const ICO: [IconT, number][] = client
    ? [
        [Search, 104],
        [LayoutGrid, 143],
        [Folders, 228],
        [FileText, 266],
        [Settings, 306],
      ]
    : [
    [Search, 104],
    [LayoutList, 143],
    [Mail, 182],
    [Wa, 220],
    [Folders, 305],
    [KeyRound, 343],
    [UsersRound, 383],
    [FileText, 423],
    [Settings, 464],
  ];
  return (
    <div className="absolute top-0 bottom-0 left-0" style={{ width: 73, background: K.side, color: K.sideText }}>
      <span className="absolute" style={{ left: 21, top: 20 }}>
        <Mark size={32} own={logo} />
      </span>
      {ICO.map(([I, y]) => {
        const on = (active === 'Emails' && I === Mail) || (active === 'WhatsApp' && I === Wa);
        return (
          <span key={y} data-t={I === Wa ? 'rail-WhatsApp' : undefined} className="absolute flex h-9 w-14 items-center justify-center rounded-lg" style={{ left: 8, top: y - 18, background: on ? CARD : undefined, color: on ? P : undefined }}>
            <I size={17} strokeWidth={1.75} />
          </span>
        );
      })}
      <Plus size={11} className="absolute" style={{ left: 31, top: client ? 169 : 246, color: DIM }} />
      <span className="absolute h-px" style={{ left: 12, right: 12, top: client ? 197 : 274, background: 'rgba(0,0,0,.07)' }} />
      <CircleQuestionMark size={22} strokeWidth={1.75} className="absolute" style={{ left: 25, top: 869, color: P }} />
      <span className="absolute" style={{ left: 25, top: 915 }}>
        <Discord />
      </span>
    </div>
  );
}

function Bar({ crumbs, left, client }: { crumbs: string[]; left: number; client?: boolean }) {
  const dot = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.muted) => (
    <span className="absolute flex h-9 w-9 items-center justify-center rounded-full" style={{ right, top: 18, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      {crumbs.length > 0 && (
        <div className="absolute flex items-center gap-1 text-[13px]" style={{ left: 26, top: 22, height: 28 }}>
          <House size={17} strokeWidth={1.75} className="mr-1" style={{ color: K.muted }} />
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <span key={c} className="flex items-center gap-1">
                <ChevronRight size={14} strokeWidth={1.75} style={{ color: K.muted }} />
                <span className="flex h-7 items-center rounded-lg" style={{ padding: last ? '0 8px' : '0 6px', background: last ? '#EEECE8' : undefined, color: last ? K.fg : K.muted, fontWeight: last ? 600 : 500 }}>
                  {c}
                </span>
              </span>
            );
          })}
        </div>
      )}
      {!client && (
        <>
          {dot(366, <Plus size={18} strokeWidth={2} />, P, '#fff')}
          <span className="absolute flex h-9 items-center gap-1.5 rounded-full pl-3 text-[13px] font-medium whitespace-nowrap" style={{ right: 245, top: 18, width: 113, background: K.soft }}>
            <Play size={16} strokeWidth={1.75} style={{ color: P }} />
            Track time
          </span>
          {dot(201, <Brain size={18} strokeWidth={1.75} />, K.infoBg, K.info)}
        </>
      )}
      {dot(
        157,
        <>
          <Bell size={17} strokeWidth={1.75} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full" style={{ background: P }} />
        </>,
      )}
      {dot(115, <Inbox size={17} strokeWidth={1.75} />)}
      {dot(73, <Languages size={17} strokeWidth={1.75} />)}
      <span className="absolute w-px" style={{ right: 63, top: 26, height: 20, background: K.line }} />
      <span className="absolute flex h-8 w-8 items-center justify-center rounded-full text-[14px] font-medium" style={{ right: 22, top: 20, background: client ? '#FEF9C3' : '#EDE9FE', color: '#374151' }}>
        {client ? 'E' : 'N'}
      </span>
    </div>
  );
}

export function Toast({ text }: { text: string }) {
  return (
    <div
      className="absolute z-40 flex items-center gap-3 overflow-hidden rounded border pl-3.5"
      style={{ right: 24, top: 24, minWidth: 300, height: 48, borderColor: K.line, background: `linear-gradient(to right, rgba(18,110,52,.08), transparent), ${CARD}`, boxShadow: '0 20px 25px -5px rgba(0,0,0,.1), 0 8px 10px -6px rgba(0,0,0,.1)', animation: 'svc-in .3s ease-out' }}
    >
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[7px] text-white" style={{ background: '#21C45D' }}>
        <Check size={14} strokeWidth={2.6} />
      </span>
      <span className="flex-1 pr-3 text-[13.5px] font-semibold whitespace-nowrap">{text}</span>
      <X size={14} strokeWidth={2.2} className="mr-3" style={{ color: K.muted }} />
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left" style={{ background: K.ok, animation: 'svc-bar 4s linear forwards' }} />
    </div>
  );
}

export type Shell = 'team' | 'client' | 'clientRail' | 'settings' | 'bare';

/** The app window: page, menu, top bar, toast and pointer. */
export function Stage({
  shell,
  children,
  crumbs = [],
  active,
  open = [],
  main = CLIENT_MENU,
  logo = true,
  brand,
  toast,
  cur,
}: {
  shell: Shell;
  children: ReactNode;
  crumbs?: string[];
  active?: string;
  open?: string[];
  main?: string[];
  logo?: boolean;
  brand?: string;
  toast?: string | null;
  cur: CursorState;
}) {
  const rail = shell === 'settings' || shell === 'clientRail';
  const client = shell === 'client' || shell === 'clientRail';
  const left = rail ? 73 : SIDE;
  return (
    <ScaleFrame w={W} h={H}>
      <style>{KEYFRAMES}</style>
      <div
        className="absolute inset-0 overflow-hidden text-left antialiased"
        style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'", ...(brand ? ({ '--cp-pri': brand } as CSSProperties) : {}) }}
      >
        {children}
        {shell !== 'bare' && (
          <>
            {rail ? <Rail logo={logo} client={client} active={active} /> : <Menu client={client} open={open} active={active} main={main} logo={logo} />}
            <Bar crumbs={crumbs} left={left} client={client} />
            <span className="absolute z-10 flex h-6 w-6 items-center justify-center rounded-full border bg-white" style={{ left: left - 12, top: 22, borderColor: K.line, color: K.muted }}>
              {rail ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </span>
          </>
        )}
        {toast && <Toast key={toast} text={toast} />}
      </div>
      <Cursor state={cur} />
    </ScaleFrame>
  );
}

/* ── Small pieces ── */

export function PBtn({ children, t, primary, h = 32, w, style }: { children: ReactNode; t?: string; primary?: boolean; h?: number; w?: number; style?: CSSProperties }) {
  return (
    <span
      data-t={t}
      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[7px] border px-3 text-[13px] font-medium whitespace-nowrap"
      style={{ height: h, width: w, background: primary ? P : '#fff', borderColor: primary ? P : K.line, color: primary ? K.onPri : K.fg, ...style }}
    >
      {children}
    </span>
  );
}

export const Pick = ({ children, t }: { children: ReactNode; t?: string }) => (
  <PBtn t={t} style={{ background: K.bg, borderRadius: 8 }}>
    {children}
    <ChevronDown size={16} strokeWidth={1.75} className="ml-1" style={{ color: K.muted }} />
  </PBtn>
);

export const Pill = ({ children, bg, color, round, t }: { children: ReactNode; bg: string; color: string; round?: boolean; t?: string }) => (
  <span data-t={t} className="inline-flex h-[22px] shrink-0 items-center gap-1.5 px-2 text-[12px] font-medium whitespace-nowrap" style={{ background: bg, color, borderRadius: round ? 99 : 6 }}>
    {children}
  </span>
);

export function Avatar({ name, size = 24 }: { name: string; size?: number }) {
  const C: Record<string, string> = { E: '#FEF9C3', N: '#EDE9FE', O: '#FFEDD5', L: '#DCFCE7', S: '#E0F2FE' };
  return (
    <span className="flex shrink-0 items-center justify-center rounded-full font-medium" style={{ width: size, height: size, fontSize: Math.max(10, size * 0.4), background: C[name[0]] ?? '#FEF3C7', color: '#374151' }}>
      {name[0]}
    </span>
  );
}

export function Meter({ v, h = 6, color = P, className = '' }: { v: number; h?: number; color?: string; className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-full ${className}`} style={{ height: h, background: K.soft }}>
      <span className="block h-full rounded-full" style={{ width: `${v}%`, background: color, transition: 'width 800ms cubic-bezier(.3,.9,.4,1)' }} />
    </span>
  );
}

export function Toggle({ on, t }: { on: boolean; t?: string }) {
  return (
    <span data-t={t} className="relative inline-block h-5 w-9 shrink-0 rounded-full transition-colors duration-200" style={{ background: on ? P : '#C7C3BD' }}>
      <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200" style={{ transform: on ? 'translateX(16px)' : undefined }} />
    </span>
  );
}

const BARS = [23, 27, 23, 31, 29, 29, 36, 31, 37, 39, 35, 44, 40, 43];
const BARS_2 = [23, 26, 21, 28, 25, 24, 30, 24, 29, 30, 26, 34, 29, 30];
export type Stat = { l: string; v: string; sub: string; c: string; note: ReactNode; down?: boolean };

/** The five number cards on top of the dashboard. */
export function Stats({ items, y, drawn, bg = '#fff' }: { items: Stat[]; y: number; drawn: boolean; bg?: string }) {
  return (
    <>
      {items.map((s, i) => (
        <At key={s.l} x={308 + i * 256.7} y={y} w={241} h={165} className="rounded-lg" style={{ background: bg, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
          <span className="absolute text-[15px] leading-[19px] font-medium" style={{ left: 18, top: 16, color: K.muted }}>
            {s.l}
          </span>
          <svg className="absolute" style={{ left: 206, top: 16 }} width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={K.muted} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
          <span className="absolute text-[34px] leading-[34px] font-extrabold tracking-[-.02em]" style={{ left: 18, top: 46 }}>
            {s.v}
          </span>
          <span className="absolute text-[15px] leading-[15px]" style={{ left: 18, top: 86, color: K.muted }}>
            {s.sub}
          </span>
          <span className="absolute flex items-end gap-[1.6px]" style={{ left: 147, top: 57, height: 44 }}>
            {(i === 0 || i === 2 ? BARS : BARS_2).map((b, n) => (
              <span key={n} className="w-[3.9px] rounded-[2px]" style={{ height: drawn ? b : 3, background: s.c, transition: `height 550ms cubic-bezier(.3,.9,.4,1) ${i * 70 + n * 25}ms` }} />
            ))}
          </span>
          <span className="absolute flex items-center gap-1.5 truncate border-t pt-3 text-[13px] whitespace-nowrap" style={{ left: 18, top: 117, width: 205, borderColor: K.line, color: K.muted }}>
            <span style={{ color: s.down ? K.danger : '#21C45D' }}>{s.down ? '↓' : '↑'}</span>
            <span className="truncate">{s.note}</span>
          </span>
        </At>
      ))}
    </>
  );
}

export function PagerRow({ y, n, x = 308, per = 10 }: { y: number; n: number; x?: number; per?: number }) {
  const box = 'flex h-7 w-7 items-center justify-center rounded-md border';
  return (
    <At x={x} y={y + 10} w={1576 - x} className="flex items-center gap-1 px-3 text-[12.5px]" style={{ color: K.muted }}>
      <span className="flex-1">
        1–{n} of {n}
      </span>
      Rows per page
      <span className="mx-2 flex h-7 items-center gap-2 rounded-md border bg-white px-2 font-medium" style={{ borderColor: K.line, color: K.fg }}>
        {per}
        <ChevronDown size={14} />
      </span>
      <span className={box} style={{ borderColor: K.line }}>
        <ChevronsLeft size={14} />
      </span>
      <span className={box} style={{ borderColor: K.line }}>
        <ChevronLeft size={14} />
      </span>
      <span className="flex h-7 w-7 items-center justify-center rounded-md font-semibold" style={{ background: K.soft, color: K.fg }}>
        1
      </span>
      <span className={box} style={{ borderColor: K.line }}>
        <ChevronRight size={14} />
      </span>
      <span className={box} style={{ borderColor: K.line }}>
        <ChevronsRight size={14} />
      </span>
    </At>
  );
}

/* ── Settings pages ── */

const SETTINGS: (string | [string])[] = [
  'Overview',
  ['Account'],
  'My Account',
  ['Workspace'],
  'General',
  'Domain & Security',
  'People & Access',
  'Customization',
  'Data & Files',
  ['Modules'],
  'Projects & Tasks',
  'Contacts & CRM',
  'Inbox',
  'Email & WhatsApp',
  'Support',
  'Meetings',
  'Forms',
  'Service Catalog',
  'Invoices',
  'Quotations',
  'Client Portal',
  ['Billing & Payments'],
  'Billing',
];
const SET_ICON: Record<string, IconT> = {
  Overview: LayoutGrid,
  'My Account': User,
  General: Building,
  'Domain & Security': Shield,
  'People & Access': Users,
  Customization: SlidersVertical,
  'Data & Files': Database,
  'Projects & Tasks': Folder,
  'Contacts & CRM': Target,
  Inbox,
  'Email & WhatsApp': Mail,
  Support: LifeBuoy,
  Meetings: Calendar,
  Forms: TextCursorInput,
  'Service Catalog': ShoppingBag,
  'Client Portal': Globe,
  Billing: CreditCard,
  Embed: Monitor,
};

export function SettingsNav({ active, w = 253, items = SETTINGS }: { active: string; w?: number; items?: (string | [string])[] }) {
  return (
    <div className="absolute border-r bg-white" style={{ left: 73, top: TOP, bottom: 0, width: w, borderColor: K.line }}>
      <div className="border-b text-[16px] font-semibold" style={{ height: 56, padding: '16px 20px', borderColor: K.line }}>
        Settings
      </div>
      <div className="mx-3 mt-3 mb-2.5 flex h-8 items-center gap-2 rounded-md border px-2 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={16} strokeWidth={1.75} />
        Search settings
      </div>
      {items.map((s) => {
        if (Array.isArray(s))
          return (
            <div key={s[0]} className="px-5 text-[12px] font-semibold tracking-[.02em] uppercase" style={{ height: 37, paddingTop: 15, color: 'rgba(49,46,43,.8)' }}>
              {s[0]}
            </div>
          );
        const I = SET_ICON[s] ?? FileText;
        const on = s === active;
        return (
          <div key={s} data-t={`nav-${s}`} className="mx-3 mb-px flex h-8 items-center gap-2.5 rounded-md px-2 text-[14px]" style={{ background: on ? '#EEECE8' : undefined, color: on ? K.fg : K.muted, fontWeight: on ? 500 : 400 }}>
            <I size={16} strokeWidth={1.75} />
            {s}
          </div>
        );
      })}
    </div>
  );
}

/** Title, tabs and white card of a settings page. */
export function SettingsPage({ x, w, title, sub, tabs, tab, h, children }: { x: number; w: number; title: string; sub: string; tabs: string[]; tab: string; h: number; children: ReactNode }) {
  return (
    <>
      <At x={x} y={93} className="text-[24px] leading-7 font-semibold">
        {title}
      </At>
      <At x={x} y={125} className="text-[14px] leading-5 whitespace-nowrap" style={{ color: K.muted }}>
        {sub}
      </At>
      <At x={x} y={161} w={w} h={40} className="flex border-b text-[14px]" style={{ borderColor: K.line }}>
        {tabs.map((t) => (
          <span key={t} data-t={`set-${t}`} className="flex h-10 items-center border-b-2 px-3" style={{ borderColor: t === tab ? P : 'transparent', color: t === tab ? K.fg : K.muted, fontWeight: t === tab ? 600 : 400 }}>
            {t}
          </span>
        ))}
      </At>
      <At x={x} y={221} w={w} h={h} className="rounded-md border bg-white" style={{ borderColor: K.line }} />
      {children}
    </>
  );
}

export const Label = ({ x, y, title, sub }: { x: number; y: number; title: string; sub: string }) => (
  <At x={x} y={y} w={240}>
    <div className="text-[16px] leading-6 font-semibold">{title}</div>
    <div className="mt-1 text-[14px] leading-5" style={{ color: K.muted }}>
      {sub}
    </div>
  </At>
);

/* ── Public invoice ── */

export type Pay = 'idle' | 'busy' | 'paid';

export type Bill = { amt: number; no: string; item: string; subject: string };
const PHASE_1: Bill = { amt: 2450, no: 'Inv-Dec-2026-1018', item: 'Website design and build', subject: 'Website Redesign, Phase 1' };

/** The invoice itself: 728px wide on the public page, 768px (`wide`) inside the app. */
export function Paper({ x, y, paid, wide, bill = PHASE_1 }: { x: number; y: number; paid: boolean; wide?: boolean; bill?: Bill }) {
  const dx = wide ? 40 : 0;
  const pale = '#C6D8FF';
  const cols: [string, string, number][] = [
    ['Id', '1.', 46],
    ['Item(s)', bill.item, wide ? 213 : 236],
    ['Qty.', '1', wide ? 117 : 80],
    ['Price', `$${bill.amt}`, wide ? 143 : 128],
    ['Amount', `$${bill.amt}.00`, wide ? 185 : 174],
  ];
  const sum = (l: string, v: string, top: number) => (
    <div className="absolute flex justify-between text-[16px]" style={{ left: 396 + dx, width: 285, top }}>
      <span className="font-medium" style={{ color: K.muted }}>
        {l}
      </span>
      <span className="font-semibold">{v}</span>
    </div>
  );
  return (
    <At x={x} y={y} w={728 + dx} h={1258} className="rounded" style={{ background: CARD }}>
      <div className="absolute inset-x-0 top-0 rounded-t text-[16px] leading-6 text-white" style={{ height: 373, background: '#525CEB' }}>
        <span className="absolute text-[30px] leading-[45px] font-semibold" style={{ left: 32, top: 49 }}>
          Invoice
        </span>
        <span className="absolute" style={{ right: 34, top: 36 }}>
          <Mark size={68} />
        </span>
        <span className="absolute h-px" style={{ left: 32, right: 32, top: 132, background: 'rgba(255,255,255,.25)' }} />
        <div className="absolute" style={{ left: 32, top: 161, color: pale }}>
          <div>Bill From</div>
          <div className="mt-1 font-medium text-white">Brightline Studio</div>
          <div className="mt-1">billing@brightline.example</div>
        </div>
        <div className="absolute" style={{ left: wide ? 558 : 480, top: 161, color: pale }}>
          <div>Bill To</div>
          <div className="mt-1 font-medium text-white">Emma Davis</div>
          <div className="mt-1">emma@davis.example</div>
          <div>Davis Interiors</div>
        </div>
        <div className="absolute" style={{ left: 32, top: 285, color: pale }}>
          <div>Subject</div>
          <div className="mt-1 font-medium text-white">{bill.subject}</div>
        </div>
      </div>
      <div className="absolute text-[16px] leading-[26px]" style={{ left: 32, top: 404 }}>
        {[
          ['Invoice', bill.no],
          ['Issue Date', '10 Dec 2026'],
          ['Due Date', '28 Dec 2026'],
        ].map(([l, v]) => (
          <div key={l} className="flex">
            <span className="w-24 font-medium">{l}</span>
            <span style={{ color: K.muted }}>{v}</span>
          </div>
        ))}
      </div>
      <span className="absolute h-px" style={{ left: 32, right: 32, top: 501, background: K.line }} />
      <div className="absolute flex border text-[14px]" style={{ left: 32, top: 534, width: 664 + dx, height: 107, borderColor: K.line }}>
        {cols.map(([h, v, w], i) => (
          <div key={h} className="border-l first:border-l-0" style={{ width: w, borderColor: K.line, textAlign: i === 4 ? 'right' : 'left' }}>
            <div className="flex h-[53px] items-center border-b px-3.5 font-medium" style={{ background: K.soft, borderColor: K.line, justifyContent: i === 4 ? 'flex-end' : undefined }}>
              {h}
            </div>
            <div className="flex h-[52px] items-center px-3.5 whitespace-nowrap" style={{ fontWeight: i === 1 ? 700 : 500, justifyContent: i === 4 ? 'flex-end' : undefined }}>
              {v}
            </div>
          </div>
        ))}
      </div>
      {sum('Subtotal', `$${bill.amt}.00`, 685)}
      {sum('Total Tax', '$0.00', 733)}
      <div className="absolute rounded-md" style={{ left: 376 + dx, top: 777, width: 310, height: 54, background: K.soft }} />
      {sum('Total', `$${bill.amt}.00`, 792)}
      {paid && (
        <div className="absolute flex items-center justify-center" style={{ left: 272 + dx, top: 690, width: 250, height: 130, animation: 'svc-pop .35s ease-out' }}>
          <span className="flex items-center justify-center rounded-lg text-[62px] leading-none font-black tracking-[.04em]" style={{ width: 226, height: 104, transform: 'rotate(-20deg)', color: '#4CA64F', border: '9px solid #4CA64F', outline: '2px solid #4CA64F', outlineOffset: -16, opacity: 0.75 }}>
            PAID
          </span>
        </div>
      )}
    </At>
  );
}

/** The invoice page a client opens: pay on the right, then the paid copy with its PDF. */
export function PublicInvoice({ pay, gw, got, bill = PHASE_1 }: { pay: Pay; gw: 'stripe' | 'mollie'; got?: boolean; bill?: Bill }) {
  if (pay === 'paid')
    return (
      <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .35s ease-out' }}>
        <Paper x={434} y={86} paid bill={bill} />
        <At x={1016} y={40}>
          <PBtn t="pdf" h={34} w={146} style={{ background: got ? K.soft : K.bg, borderRadius: 8, fontSize: 14, fontWeight: 400 }}>
            <Download size={16} strokeWidth={1.75} />
            Download PDF
          </PBtn>
        </At>
      </div>
    );
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .35s ease-out' }}>
      <div className="absolute top-0 bottom-0 left-0 border-r" style={{ width: 933, background: K.soft, borderColor: K.line }} />
      <Paper x={99} y={52} paid={false} bill={bill} />
      <At x={973} y={28} w={587} h={386} className="rounded-lg text-[14px]" style={{ background: K.soft }}>
        <div className="flex h-10 items-center rounded-t-lg px-4 font-semibold" style={{ background: '#EEECE8' }}>
          Invoice For Payment
        </div>
        {[
          ['Total Amount', `$${bill.amt}`],
          ['Now Payable Amount', `$${bill.amt}`],
          ['Due Amount After Payment', '$0'],
        ].map(([l, v], i) => (
          <div key={l} className="absolute flex justify-between leading-5" style={{ left: 24, right: 24, top: 64 + i * 36 }}>
            <span className="font-medium">{l}</span>
            <span className="font-semibold">{v}</span>
          </div>
        ))}
        <span className="absolute leading-5" style={{ left: 24, top: 180 }}>
          Choose Payment Gateway
        </span>
        {(['stripe', 'mollie'] as const).map((g, i) => (
          <div key={g} data-t={`gw-${g}`} className="absolute flex items-center gap-2 rounded-lg border px-2 font-medium" style={{ left: 24, width: 539, height: 42, top: 208 + i * 50, background: K.bg, borderColor: K.line, color: K.muted }}>
            <span className="flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: P }}>
              {gw === g && <span className="h-2.5 w-2.5 rounded-full" style={{ background: P }} />}
            </span>
            <span className="flex-1">Pay with {g} payment</span>
            <span className="mr-2 flex h-5 w-5 items-center justify-center rounded text-[13px] leading-none font-bold text-white" style={{ background: g === 'stripe' ? '#635BFF' : '#000' }}>
              {g === 'stripe' ? 'S' : 'm'}
            </span>
          </div>
        ))}
        <div data-t="confirm" className="absolute flex items-center justify-center gap-2 rounded-lg font-medium" style={{ left: 24, width: 539, height: 46, top: 316, background: P, color: K.onPri, opacity: pay === 'busy' ? 0.7 : 1 }}>
          {pay === 'busy' ? (
            <>
              <Spinner size={15} />
              Processing...
            </>
          ) : (
            `Confirm To Pay - $${bill.amt}`
          )}
        </div>
      </At>
    </div>
  );
}
