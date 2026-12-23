'use client';

import { useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  Bell,
  Bold,
  Brain,
  Check,
  ClipboardList,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  CircleCheck,
  CircleQuestionMark,
  Clock,
  Code,
  Copy,
  Ellipsis,
  FileText,
  FileUp,
  Files,
  Filter,
  Heading1,
  Heading2,
  Heading3,
  House,
  Image as ImageIcon,
  Inbox,
  Italic,
  KeyRound,
  Languages,
  LayoutGrid,
  LayoutTemplate,
  Link,
  List,
  ListChecks,
  ListOrdered,
  Mail,
  Maximize,
  Package,
  Paperclip,
  Pencil,
  Pilcrow,
  Play,
  Plus,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  Smile,
  Sparkles,
  SquareArrowOutUpRight,
  SquarePen,
  Strikethrough,
  TrendingUp,
  Trash2,
  Underline,
  UsersRound,
  Wallet,
  X,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { WorkspaceMark } from '../../(homepage)/_mockups/app/ui';

/*
 * The Services pages, drawn from the live Taskip app (app.taskip.net, Services): the Catalog
 * tab as a list and as a grid, the "Create a Service" dialog, the Create Service form with
 * its live preview and "Ready to publish" checklist, the Add Package dialog, a service's own
 * page and its public page. Positions, sizes, colours and copy were read off the live pages
 * at a 1600px wide viewport. Service names, prices and cover art are sample data.
 *
 * Hero: Catalog → grid and back → Create Service → Start from Scratch → name, description,
 * cover, a package → Create and publish → the service is in the catalog → open Web Design,
 * see its packages and delivery settings → Public Preview → compare packages.
 */

export const W = 1600;
export const H = 956;
export const SIDE = 288;
export const TOP = 73;
export const SCROLL_MS = 700;

export const K = {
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
  onPri: '#F8FAFC',
  pri10: 'rgba(0,179,137,.1)',
  pri35: 'rgba(0,179,137,.35)',
  okBg: 'rgba(33,196,93,.2)',
  ok: '#126E34',
  warnBg: 'rgba(245,159,10,.2)',
  warn: '#9B5208',
  danger: '#B42318',
  info: '#175DCF',
  infoBg: 'rgba(60,131,246,.1)',
};
export const FONT = "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
export const INPUT_SHADOW = '0 1px 2px rgba(0,0,0,.05)';

export type IconT = ComponentType<{ size?: number; strokeWidth?: number; className?: string; style?: CSSProperties }>;

/** Box at the live page's own viewport coordinates. */
export function At({ x, y, w, h, className = '', style, t, children }: { x: number; y: number; w?: number; h?: number; className?: string; style?: CSSProperties; t?: string; children?: ReactNode }) {
  return (
    <div data-t={t} className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

/* ── Sample data ── */

export type Pkg = { name: string; price: number; desc: string; days: number; rev: number; items: string[] };
type Art = 'web' | 'brand' | 'writing' | 'app';
export type Service = { id: string; name: string; desc: string; art: Art; pkgs: Pkg[] };

const COMMON = ['Mobile responsive design', 'Contact form integration', 'Custom animations', 'E-commerce functionality'];
export const WEB: Service = {
  id: 'web',
  name: 'Web Design',
  art: 'web',
  desc: 'A complete website design service template with three tiers, covering everything from a landing page to a full multi-page business site.',
  pkgs: [
    { name: 'Starter', price: 299, desc: 'Perfect for small businesses needing a clean, professional online presence.', days: 7, rev: 2, items: ['1-page landing site', ...COMMON] },
    { name: 'Business', price: 599, desc: 'A multi-page site with a polished design suited for growing businesses.', days: 14, rev: 4, items: ['Up to 5 pages', ...COMMON] },
    { name: 'Premium', price: 1199, desc: 'A full-featured website with advanced design, animations, and e-commerce ready.', days: 21, rev: 6, items: ['Up to 10 pages', ...COMMON] },
  ],
};
const price = (name: string, n: number): Pkg => ({ name, price: n, desc: '', days: 7, rev: 2, items: [] });
const CATALOG: Service[] = [
  WEB,
  {
    id: 'writing',
    name: 'Content Writing',
    art: 'writing',
    desc: 'Professional copywriting and content creation for blogs, websites, and marketing materials.',
    pkgs: [price('Starter', 149), price('Business', 349), price('Premium', 699)],
  },
  {
    id: 'app',
    name: 'App Development',
    art: 'app',
    desc: 'Custom mobile application development for iOS and Android, from MVP to full enterprise-grade apps.',
    pkgs: [price('Starter', 2499), price('Business', 4999), price('Premium', 9999)],
  },
];
const NEW: Service = {
  id: 'brand',
  name: 'Brand Identity & Logo',
  art: 'brand',
  desc: 'A professional brand identity service covering logo design and core visual assets.',
  pkgs: [{ name: 'Starter', price: 299, desc: 'A clean logo and the essentials to launch.', days: 7, rev: 2, items: ['2 logo concepts', 'Colour palette'] }],
};
const FAQS = ['What do you need from me to get started?', 'Do you provide hosting or domain services?', 'Will my website be mobile-friendly?', 'What happens after delivery?'];

export const usd = (n: number) => `$${n.toLocaleString('en-US')}.00`;

/** Sample cover images, drawn so they crop like a photo at any size. */
export function Cover({ art }: { art: Art }) {
  const bg = { web: ['#C7D7FE', '#E9D5FF'], brand: ['#FDE68A', '#FCA5A5'], writing: ['#BBF7D0', '#A5F3FC'], app: ['#BAE6FD', '#C7D2FE'] }[art];
  const id = `svc-${art}`;
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg[0]} />
          <stop offset="1" stopColor={bg[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill={`url(#${id})`} />
      {art === 'web' && (
        <>
          <rect x="70" y="38" width="260" height="200" rx="10" fill="#fff" />
          <circle cx="86" cy="52" r="3.5" fill="#F87171" />
          <circle cx="98" cy="52" r="3.5" fill="#FBBF24" />
          <circle cx="110" cy="52" r="3.5" fill="#34D399" />
          <rect x="88" y="74" width="112" height="12" rx="6" fill="#1E293B" />
          <rect x="88" y="94" width="88" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="88" y="107" width="98" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="88" y="126" width="54" height="18" rx="5" fill="#4F46E5" />
          <rect x="218" y="72" width="94" height="74" rx="8" fill="#DDD6FE" />
          <path d="M218 138l28-30 20 20 16-14 30 28v0a8 8 0 0 1-8 4h-78a8 8 0 0 1-8-8z" fill="#8B5CF6" />
          {[88, 165, 242].map((x) => (
            <rect key={x} x={x} y="164" width="70" height="60" rx="7" fill="#F1F5F9" />
          ))}
        </>
      )}
      {art === 'brand' && (
        <>
          <rect x="62" y="44" width="150" height="138" rx="12" fill="#fff" />
          <circle cx="122" cy="106" r="30" fill="#EA580C" />
          <circle cx="152" cy="106" r="30" fill="#1E293B" fillOpacity=".88" />
          <rect x="104" y="150" width="66" height="9" rx="4.5" fill="#1E293B" />
          {['#1E293B', '#EA580C', '#FBBF24', '#FFF7ED'].map((c, i) => (
            <rect key={c} x="232" y={44 + i * 36} width="106" height="30" rx="7" fill={c} />
          ))}
        </>
      )}
      {art === 'writing' && (
        <>
          <rect x="116" y="30" width="168" height="200" rx="10" fill="#fff" />
          <rect x="136" y="52" width="100" height="12" rx="6" fill="#134E4A" />
          {[78, 94, 110, 126, 142, 158].map((y, i) => (
            <rect key={y} x="136" y={y} width={i % 3 === 2 ? 84 : 128} height="7" rx="3.5" fill="#CBD5E1" />
          ))}
          <path d="M262 168l52-62 16 14-52 62-22 8z" fill="#0D9488" />
        </>
      )}
      {art === 'app' && (
        <>
          <rect x="112" y="28" width="92" height="210" rx="15" fill="#0F172A" />
          <rect x="118" y="35" width="80" height="203" rx="10" fill="#fff" />
          <rect x="126" y="48" width="64" height="46" rx="7" fill="#0EA5E9" />
          {[104, 126, 148, 170].map((y) => (
            <rect key={y} x="126" y={y} width="64" height="16" rx="5" fill="#E2E8F0" />
          ))}
          <rect x="222" y="58" width="92" height="190" rx="15" fill="#0F172A" />
          <rect x="228" y="65" width="80" height="183" rx="10" fill="#EEF2FF" />
          <circle cx="268" cy="106" r="22" fill="#6366F1" />
          <rect x="242" y="140" width="52" height="8" rx="4" fill="#312E81" />
          <rect x="236" y="158" width="64" height="18" rx="6" fill="#6366F1" />
        </>
      )}
    </svg>
  );
}

/* ── Sidebar and top bar ── */

export function Wa({ size = 16, strokeWidth = 1.75, style }: { size?: number; strokeWidth?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 8.6c0 3.3 3 6.4 6.3 6.4l1-1.5-2-1-1 .8a5 5 0 0 1-2.9-2.9l.8-1-1-2z" />
    </svg>
  );
}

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

/** Pages listed under "Docs & finance" when that group is open. */
const DOCS: { I: IconT; l: string }[] = [
  { I: FileText, l: 'Quotations' },
  { I: Receipt, l: 'Invoices' },
  { I: TrendingUp, l: 'Profit' },
  { I: Wallet, l: 'Expenses' },
  { I: ClipboardList, l: 'Forms' },
  { I: Files, l: 'Documents' },
];

export function Sidebar({ active, docs }: { active?: string; docs?: boolean }) {
  const shift = docs ? DOCS.length * 38 + 1 : 0;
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
      <div className="absolute text-[10.5px] font-semibold tracking-[.06em] uppercase" style={{ left: 16, top: 142, color: 'rgba(68,64,60,.55)' }}>
        Quick access
      </div>
      {QUICK.map(({ I, l }, i) => (
        <div key={l} className="absolute flex items-center gap-[10px] rounded-md px-4 text-[14px]" style={{ left: 8, top: 161 + i * 38, width: 272, height: 36, color: l === active ? K.pri : K.sideText, background: l === active ? "rgba(255,255,255,.75)" : undefined, fontWeight: l === active ? 500 : 400 }}>
          <I size={16} strokeWidth={1.75} />
          {l}
        </div>
      ))}
      <div className="absolute flex items-center gap-1.5 text-[11px]" style={{ left: 24, top: 313, height: 29, color: 'rgba(68,64,60,.5)' }}>
        <Plus size={11} strokeWidth={2} />
        Pin a page
      </div>
      <div className="absolute h-px" style={{ left: 12, right: 12, top: 354, background: 'rgba(0,0,0,.07)' }} />
      {SECTIONS.map(({ I, l }, i) => (
        <div key={l} data-t={i === 3 ? 'side-docs' : undefined} className="absolute flex items-center gap-2 text-[12px] font-semibold tracking-[.02em] uppercase transition-[top] duration-200" style={{ left: 0, top: 363 + i * 34 + (i > 3 ? shift : 0), width: SIDE, height: 34, paddingLeft: 16, paddingRight: 16, color: K.sideText }}>
          <I size={14} strokeWidth={1.9} />
          <span className="flex-1">{l}</span>
          <ChevronDown size={14} strokeWidth={1.75} style={{ color: 'rgba(68,64,60,.6)', transform: docs && i === 3 ? 'rotate(180deg)' : undefined }} />
        </div>
      ))}
      {docs &&
        DOCS.map(({ I, l }, i) => (
          <div key={l} data-t={`side-${l}`} className="absolute flex items-center gap-2 rounded-lg text-[14px]" style={{ left: 8, top: 499 + i * 38, width: 272, height: 36, paddingLeft: 28, color: l === active ? K.pri : K.sideText, background: l === active ? '#FBFAF9' : undefined, fontWeight: l === active ? 500 : 400, animation: 'svc-in .2s ease-out' }}>
            <I size={16} strokeWidth={1.75} />
            {l}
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
        <svg width={23} height={23} viewBox="0 0 24 24" fill="#5865F2" style={{ marginRight: 8 }}>
          <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.88-.9.08.08 0 0 1 0-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6.01-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.22 0 2.18 1.1 2.16 2.42 0 1.33-.94 2.42-2.16 2.42z" />
        </svg>
      </div>
    </div>
  );
}

export function Topbar({ crumbs }: { crumbs: string[] }) {
  const circle = (right: number, node: ReactNode, bg: string = K.soft, color: string = K.muted) => (
    <span className="absolute flex items-center justify-center rounded-full" style={{ right, top: 18, width: 36, height: 36, background: bg, color }}>
      {node}
    </span>
  );
  return (
    <div className="absolute top-0 right-0 bg-white" style={{ left: SIDE, height: TOP, borderBottom: `1px solid ${K.line}` }}>
      <House size={17} strokeWidth={1.75} className="absolute" style={{ left: 26, top: 28, color: K.muted }} />
      <div className="absolute flex items-center gap-1 text-[13px]" style={{ left: 52, top: 22, height: 28 }}>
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
      {circle(366, <Plus size={18} strokeWidth={2} />, K.pri, '#fff')}
      <span className="absolute flex items-center gap-1.5 rounded-full pl-3 text-[13px] font-medium whitespace-nowrap" style={{ right: 245, top: 18, width: 113, height: 36, background: K.soft }}>
        <Play size={16} strokeWidth={1.75} style={{ color: K.pri }} />
        Track time
      </span>
      {circle(201, <Brain size={18} strokeWidth={1.75} />, K.infoBg, K.info)}
      {circle(
        157,
        <>
          <Bell size={17} strokeWidth={1.75} />
          <span className="absolute h-2 w-2 rounded-full" style={{ right: 6, top: 6, background: K.pri }} />
        </>,
      )}
      {circle(115, <Inbox size={17} strokeWidth={1.75} />)}
      {circle(73, <Languages size={17} strokeWidth={1.75} />)}
      <span className="absolute w-px" style={{ right: 63, top: 26, height: 20, background: K.line }} />
      <span className="absolute flex items-center justify-center rounded-full text-[14px] font-medium" style={{ right: 22, top: 20, width: 32, height: 32, background: '#EDE9FE', color: '#374151' }}>
        E
      </span>
    </div>
  );
}

export const KEYFRAMES =
  '@keyframes svc-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}@keyframes svc-pop{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}@keyframes svc-fade{from{opacity:0}to{opacity:1}}@keyframes svc-bar{from{transform:scaleX(1)}to{transform:scaleX(0)}}';

/* ── Small pieces ── */

export function Btn({ children, kind = 'plain', t, w, h = 32, press, style }: { children: ReactNode; kind?: 'plain' | 'primary' | 'soft' | 'softPri'; t?: string; w?: number; h?: number; press?: boolean; style?: CSSProperties }) {
  const S = {
    plain: { background: K.bg, color: K.fg, borderColor: K.line },
    primary: { background: K.pri, color: K.onPri, borderColor: K.pri },
    soft: { background: K.soft, color: K.muted, borderColor: K.line },
    softPri: { background: K.soft, color: K.pri, borderColor: K.line },
  }[kind];
  return (
    <span
      data-t={t}
      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[7px] border text-[13px] font-medium whitespace-nowrap transition-[filter,opacity] duration-150"
      style={{ height: h, width: w, padding: w ? 0 : '0 12px', filter: press ? 'brightness(.93)' : undefined, ...S, ...style }}
    >
      {children}
    </span>
  );
}

function PriceChips({ pkgs }: { pkgs: Pkg[] }) {
  return (
    <span className="flex gap-1">
      {pkgs.map((p, i) => (
        <span
          key={p.name}
          className="flex h-[22px] items-center rounded-[5px] border px-[7px] text-[12px]"
          style={i ? { background: K.soft, borderColor: K.line, color: K.fg } : { background: K.pri10, borderColor: K.pri35, color: K.priInk, fontWeight: 600 }}
        >
          {usd(p.price)}
        </span>
      ))}
    </span>
  );
}

function Published({ h = 22 }: { h?: number }) {
  return (
    <span className="inline-flex w-[89px] items-center justify-center gap-1.5 rounded-md text-[12px] font-medium" style={{ height: h, background: K.okBg, color: K.ok }}>
      Published
      <ChevronDown size={12} strokeWidth={2} />
    </span>
  );
}

function Dot({ on }: { on: boolean }) {
  return (
    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300" style={{ background: on ? K.pri : 'transparent', borderColor: on ? K.pri : K.line, color: K.onPri }}>
      {on && <Check size={12} strokeWidth={2.5} />}
    </span>
  );
}

export const Box = ({ x, y }: { x: number; y: number }) => <At x={x} y={y} w={16} h={16} className="rounded border" style={{ borderColor: K.line }} />;

const Seg = ({ on, children, t, w }: { on?: boolean; children: ReactNode; t?: string; w: number }) => (
  <span
    data-t={t}
    className="flex h-7 items-center justify-center gap-1.5 rounded-[5px] text-[12.5px] transition-colors duration-200"
    style={{ width: w, background: on ? K.bg : 'transparent', color: on ? K.fg : K.muted, fontWeight: on ? 500 : 400, boxShadow: on ? '0 1px 2px rgba(0,0,0,.05)' : undefined }}
  >
    {children}
  </span>
);

/* ── Services: Catalog tab ── */

export function Pager({ y, n }: { y: number; n: number }) {
  const sq = 'absolute flex h-7 w-7 items-center justify-center rounded-md border';
  return (
    <At x={308} y={y} w={1272} h={48} className="text-[12.5px]" style={{ color: K.muted }}>
      <span className="absolute" style={{ left: 16, top: 15 }}>
        1–{n} of {n}
      </span>
      <span className="absolute" style={{ left: 934, top: 15 }}>
        Rows per page
      </span>
      <span className="absolute flex h-7 w-[53px] items-center justify-center gap-1.5 rounded-md border bg-white font-medium" style={{ left: 1030, top: 11, borderColor: K.line, color: K.fg }}>
        10
        <ChevronDown size={14} strokeWidth={1.75} />
      </span>
      {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
        <span key={i} className={sq} style={{ left: 1100 + i * 32, top: 11, borderColor: I ? K.line : K.soft, background: I ? undefined : K.soft, color: I ? K.muted : K.fg, fontWeight: 600 }}>
          {I ? <I size={14} strokeWidth={1.75} /> : 1}
        </span>
      ))}
    </At>
  );
}

const COLS: [string, number][] = [
  ['Service', 364],
  ['Service Category', 608],
  ['Service Type', 791],
  ['Packages', 932],
  ['Orders', 1256],
  ['Status', 1349],
];

function CatalogPage({ services, grid, hot }: { services: Service[]; grid: boolean; hot: string | null }) {
  return (
    <>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Services
      </At>
      <At x={308} y={137} w={1272} h={38} className="border-b text-[13px]" style={{ borderColor: K.line }}>
        <span className="absolute flex h-[38px] w-12 items-center border-b-2 font-medium" style={{ borderColor: K.pri }}>
          Catalog
        </span>
        <span className="absolute flex h-[36px] items-center" style={{ left: 63, color: K.muted }}>
          Orders
        </span>
      </At>
      <At x={308} y={186} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search Service
      </At>
      <At x={552} y={185} w={218} h={34} className="flex items-center gap-0.5 rounded-[7px] border px-0.5" style={{ background: K.soft, borderColor: K.line }}>
        <Seg on w={35}>
          All
        </Seg>
        <Seg w={78}>Published</Seg>
        <Seg w={94}>Unpublished</Seg>
      </At>
      <At x={777} y={186} w={120} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border bg-white text-[13px]" style={{ borderColor: K.line }}>
        <Filter size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        All Types
        <ChevronDown size={14} strokeWidth={1.75} style={{ color: K.muted }} />
      </At>
      <At x={1292} y={185} w={134} h={34} className="flex items-center gap-0.5 rounded-[7px] border px-0.5" style={{ background: K.soft, borderColor: K.line }}>
        <Seg on={!grid} w={62} t="list">
          <List size={14} strokeWidth={1.75} />
          List
        </Seg>
        <Seg on={grid} w={64} t="grid">
          <LayoutGrid size={14} strokeWidth={1.75} />
          Grid
        </Seg>
      </At>
      <At x={1434} y={186}>
        <Btn kind="primary" w={137} t="create">
          <Plus size={15} strokeWidth={2} />
          Create Service
        </Btn>
      </At>
      {grid ? (
        <>
          {services.map((s, i) => (
            <At key={s.id} x={308 + (i % 3) * 429} y={253 + Math.floor(i / 3) * 446} w={409} h={426} className="overflow-hidden rounded-lg border" style={{ borderColor: K.line, background: K.bg }}>
              <div className="relative overflow-hidden" style={{ height: 229, background: K.soft }}>
                <Cover art={s.art} />
                <span className="absolute rounded-md" style={{ right: 10, top: 10, background: K.bg }}>
                  <Published h={26} />
                </span>
              </div>
              <div className="px-4">
                <div className="mt-[14px] text-[12px] leading-[18px]" style={{ color: K.muted }}>
                  One-Time
                </div>
                <div className="mt-2 text-[14px] leading-5 font-semibold">{s.name}</div>
                <div className="mt-2 line-clamp-2 h-10 text-[13px] leading-5" style={{ color: K.muted }}>
                  {s.desc}
                </div>
                <div className="mt-2">
                  <PriceChips pkgs={s.pkgs} />
                </div>
              </div>
              <div className="absolute right-0 bottom-0 left-0 flex h-[45px] items-center border-t pr-4 pl-4 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
                <span className="flex-1">No orders yet</span>
                <Copy size={14} strokeWidth={1.75} className="mr-3" />
                <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border" style={{ borderColor: K.line }}>
                  <Ellipsis size={12} strokeWidth={2} />
                </span>
              </div>
            </At>
          ))}
          <Pager y={253 + Math.ceil(services.length / 3) * 446 + 8} n={services.length} />
        </>
      ) : (
        <>
          <At x={308} y={233} w={1272} h={36} className="border-b" style={{ borderColor: K.line }} />
          <Box x={320} y={240} />
          {COLS.map(([l, x]) => (
            <At key={l} x={x} y={243} className="text-[10.5px] leading-4 font-medium tracking-[.06em] whitespace-nowrap uppercase" style={{ color: K.muted }}>
              {l}
            </At>
          ))}
          <At x={1488} y={243} w={80} className="text-right text-[10.5px] leading-4 font-medium tracking-[.06em] uppercase" style={{ color: K.muted }}>
            Action
          </At>
          {services.map((s, i) => {
            const y = 269 + i * 53;
            return (
              <div key={s.id} style={{ animation: s.id === 'brand' ? 'svc-in .4s ease-out' : undefined }}>
                <At x={308} y={y} w={1272} h={53} className="border-b transition-colors duration-200" style={{ borderColor: K.line, background: hot === s.id ? K.soft : undefined }} />
                <Box x={320} y={y + 16} />
                <At x={364} y={y + 6} w={56} h={40} className="overflow-hidden rounded-md border" style={{ borderColor: K.line }}>
                  <Cover art={s.art} />
                </At>
                <At t={`row-${s.id}`} x={432} y={y + 16} className="text-[14px] leading-5 font-medium whitespace-nowrap">
                  {s.name}
                </At>
                <At x={608} y={y + 19} className="text-[12px] leading-[15px]">
                  N/A
                </At>
                <At x={791} y={y + 16} className="text-[14px] leading-5">
                  One-Time
                </At>
                <At x={932} y={y + 15}>
                  <PriceChips pkgs={s.pkgs} />
                </At>
                <At x={1256} y={y + 16} className="text-[14px] leading-5">
                  0
                </At>
                <At x={1349} y={y + 15} className="flex">
                  <Published />
                </At>
                <At x={1500} y={y + 14} w={24} h={24} className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line }}>
                  <Ellipsis size={12} strokeWidth={2} />
                </At>
              </div>
            );
          })}
          <Pager y={269 + services.length * 53} n={services.length} />
        </>
      )}
    </>
  );
}

/* ── Create Service form and a service's own page ── */

export type Form = { name: string; desc: string; cover: boolean; pkgs: Pkg[]; focus: string | null; creating: boolean };
const FORM_START: Form = { name: '', desc: '', cover: false, pkgs: [], focus: null, creating: false };

const TOOLS: (IconT | null)[] = [Pilcrow, Heading1, Heading2, Heading3, null, Bold, Italic, Underline, Strikethrough, null, List, ListOrdered, Code, null, AlignLeft, AlignCenter, AlignRight, null, Link, Smile, Paperclip, Sparkles, null, Maximize];

const Label = ({ children }: { children: ReactNode }) => <div className="mb-1.5 text-[14px] leading-[14px] font-medium">{children}</div>;

function Select({ value, muted, up, h = 44 }: { value: string; muted?: boolean; up?: boolean; h?: number }) {
  const I = up ? ChevronsUpDown : ChevronDown;
  return (
    <div className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ height: h, borderColor: K.line, background: muted ? K.bg : K.white, color: muted ? K.muted : K.fg, fontWeight: up ? 500 : 400 }}>
      <span className="truncate">{value}</span>
      <I size={16} strokeWidth={1.75} style={{ color: K.muted }} />
    </div>
  );
}

function Section({ id, title, sub, right, children }: { id: string; title: string; sub: string; right?: ReactNode; children?: ReactNode }) {
  return (
    <section data-sec={id} className="rounded-xl border p-5" style={{ borderColor: K.line, background: K.bg }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[16px] leading-6 font-semibold">{title}</div>
          <div className="mt-0.5 text-[14px] leading-5" style={{ color: K.muted }}>
            {sub}
          </div>
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

function PackageCard({ p }: { p: Pkg }) {
  const tool = (I: IconT, color: string) => (
    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-md border" style={{ borderColor: K.line, color }}>
      <I size={16} strokeWidth={1.75} />
    </span>
  );
  return (
    <div className="rounded-xl border p-5 text-[14px] leading-5" style={{ borderColor: K.line, animation: 'svc-in .35s ease-out' }}>
      <div className="flex gap-2">
        <div className="flex-1">
          <div className="text-[16px] leading-6 font-semibold">{p.name}</div>
          <div className="mt-1 text-[16px] leading-6 font-bold" style={{ color: K.pri }}>
            ${p.price}.00
          </div>
        </div>
        {tool(SquarePen, K.muted)}
        {tool(Trash2, K.danger)}
      </div>
      <div className="mt-4" style={{ color: K.muted }}>
        {p.desc}
      </div>
      <div className="mt-4 flex justify-between">
        <span style={{ color: K.muted }}>Delivery Time</span>
        <span className="font-medium">{p.days} Days</span>
      </div>
      <div className="mt-2 flex justify-between">
        <span style={{ color: K.muted }}>Revisions</span>
        <span className="font-medium">{p.rev}</span>
      </div>
      <div className="mt-4 mb-2 text-[12px] leading-[18px] font-medium uppercase" style={{ color: K.muted }}>
        What&apos;s Included
      </div>
      {p.items.slice(0, 4).map((x) => (
        <div key={x} className="mb-1.5 flex items-center gap-2 last:mb-0">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: K.pri }} />
          {x}
        </div>
      ))}
      {p.items.length > 4 && (
        <div className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
          +{p.items.length - 4} more items
        </div>
      )}
    </div>
  );
}

function SwitchRow({ title, sub, on, t, children }: { title: string; sub: string; on: boolean; t?: string; children?: ReactNode }) {
  return (
    <div className="mt-4 overflow-hidden rounded-lg border" style={{ borderColor: K.line }}>
      <div className="flex h-[72px] items-center justify-between px-4">
        <div>
          <div className="text-[14px] leading-5 font-medium">{title}</div>
          <div className="mt-0.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
            {sub}
          </div>
        </div>
        <span data-t={t} className="flex h-6 w-11 items-center rounded-full p-0.5 transition-colors duration-200" style={{ background: on ? K.pri : K.line }}>
          <span className="h-5 w-5 rounded-full transition-transform duration-200" style={{ background: K.bg, transform: on ? 'translateX(20px)' : undefined, boxShadow: '0 2px 5px rgba(0,0,0,.15)' }} />
        </span>
      </div>
      {children}
    </div>
  );
}

/** Finished work a service can show; the sample entries of the portfolio picker. */
export const WORKS: { name: string; desc: string; art: Art }[] = [
  { name: 'Northwind Studio Website', desc: 'Marketing site with a booking form.', art: 'web' },
  { name: 'Meadowlane Rebrand', desc: 'Logo, colours and brand guide.', art: 'brand' },
];
export const FAQ_OPEN = 2;
export const FAQ_ANSWER = 'Absolutely. All our websites are built with a mobile-first approach and tested across major devices and browsers.';

/** Parts of the service page that only the step screens change. */
export type Extra = { type?: string; typeOpen?: boolean; portOpen?: boolean; port?: number[]; faq?: boolean; project?: boolean; invoice?: boolean; dirty?: boolean };

/** `saved` draws the service's own page (tabs, public link); otherwise it is the Create form. */
export function ServicePage({ f, art, saved, demo, scroll, press, x = {} }: { f: Form; art: Art; saved: boolean; demo: boolean; scroll: number; press: string | null; x?: Extra }) {
  const type = x.type ?? 'One-Time';
  const port = x.port ?? [];
  const top = saved ? 272 : 229;
  const stick = Math.min(scroll, top - 109);
  const move = (y: number): CSSProperties => ({ transform: `translateY(${-y}px)`, transition: `transform ${SCROLL_MS}ms cubic-bezier(.45,.05,.25,1)` });
  const dirty = Boolean(f.name || f.desc);
  const checks: [string, boolean, boolean][] = [
    ['Name', Boolean(f.name), true],
    ['A package with a price', f.pkgs.length > 0, true],
    ['Description', Boolean(f.desc), true],
    ['Category', false, false],
    ['Cover Image', f.cover, false],
  ];
  const ready = checks.every(([, on, req]) => on || !req);
  const steps: [string, string, boolean][] = [
    ['basics', 'Basics', Boolean(f.name && f.desc)],
    ['packages', 'Service Packages', f.pkgs.length > 0],
    ['addons', 'Add-ons', false],
    ['delivery', 'Delivery and Automation', saved],
    ['portfolio', 'Portfolio', port.length > 0],
    ['faqs', 'FAQs', demo],
  ];
  const chip = (text: string, bg: string, color: string) => (
    <span className="flex h-[22px] items-center rounded-md px-2 text-[12px] font-medium" style={{ background: bg, color }}>
      {text}
    </span>
  );
  return (
    <>
      {/* Page header */}
      <div className="absolute inset-0" style={move(scroll)}>
        <At t="back" x={308} y={117} className="flex items-center gap-1.5 text-[14px] leading-5" style={{ color: K.muted }}>
          <ArrowLeft size={16} strokeWidth={1.75} />
          Services
        </At>
        <At x={308} y={149} className="text-[24px] leading-8 font-semibold whitespace-nowrap">
          {f.name || 'Create Service'}
        </At>
        <At x={308} y={187} className="flex items-center gap-2 text-[14px] whitespace-nowrap" style={{ color: K.muted }}>
          {saved ? chip('Published', K.okBg, K.ok) : chip('Draft', K.warnBg, K.warn)}
          {saved && !x.dirty ? 'All changes saved' : saved || dirty ? chip('Unsaved changes', K.warnBg, K.warn) : 'Not saved yet'}
        </At>
        <div className="absolute flex gap-2" style={{ right: 24, top: 163 }}>
          {saved ? (
            <>
              <Btn t="public" press={press === 'public'}>
                <SquareArrowOutUpRight size={15} strokeWidth={1.75} />
                Public Preview
              </Btn>
              <Btn>Unpublish</Btn>
              <Btn kind="primary" t="save" style={{ opacity: x.dirty ? 1 : 0.7 }}>
                Save Changes
              </Btn>
            </>
          ) : (
            <>
              <Btn style={{ opacity: f.creating ? 0.6 : 1 }}>Save draft</Btn>
              <Btn kind="primary" t="publish" style={{ opacity: f.creating ? 0.7 : 1 }}>
                {f.creating ? 'Creating Service...' : 'Create and publish'}
              </Btn>
            </>
          )}
        </div>
        {saved && (
          <At x={308} y={221} w={1268} h={31} className="flex border-b text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
            {['Edit Service', 'Orders', 'Edit Intake Form', 'Submissions'].map((l, i) => (
              <span key={l} className="mr-1 flex h-[31px] items-start px-3 pt-[1px]" style={i ? undefined : { color: K.fg, fontWeight: 500, borderBottom: `2px solid ${K.pri}` }}>
                {l}
              </span>
            ))}
          </At>
        )}
      </div>

      {/* Section menu */}
      <div className="absolute" style={{ left: 308, top, width: 190, ...move(stick) }}>
        {steps.map(([id, l, on]) => (
          <div key={id} data-t={`nav-${id}`} className="mb-1 flex h-9 items-center gap-2.5 px-2.5 text-[13.5px] leading-5">
            <Dot on={on} />
            {l}
          </div>
        ))}
      </div>

      {/* Form */}
      <div data-form className="absolute flex flex-col gap-4 pb-10" style={{ left: 518, top, width: 718, ...move(scroll) }}>
        <Section id="basics" title="Basics" sub="What clients see first.">
          <div className="mt-4">
            <Label>Service Name</Label>
            <div data-t="name" className="flex h-11 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: f.name ? K.fg : K.muted, boxShadow: INPUT_SHADOW }}>
              {f.name || (f.focus === 'name' ? '' : 'Enter service name')}
              <Caret on={f.focus === 'name'} />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <Label>Service Category</Label>
              <Select value="Select category" muted />
            </div>
            <div className="relative">
              <Label>Service Type</Label>
              <div data-t="type">
                <Select value={type} />
              </div>
              {x.typeOpen && (
                <div className="absolute right-0 left-0 z-10 rounded-md border bg-white p-1 text-[14px]" style={{ top: 68, borderColor: K.line, boxShadow: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)', animation: 'svc-pop .15s ease-out' }}>
                  {['One-Time', 'Subscription'].map((o) => (
                    <div key={o} data-t={`type-${o}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: o === type ? '#EEECE8' : undefined }}>
                      <Check size={16} strokeWidth={1.75} style={{ opacity: o === type ? 1 : 0 }} />
                      {o}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="mt-4">
            <Label>Service Description</Label>
            <div className="relative overflow-hidden rounded-md border" style={{ height: 188, borderColor: K.line }}>
              <div className="flex h-[45px] items-center border-b pl-[14px]" style={{ background: K.soft, borderColor: K.line, color: K.muted }}>
                {TOOLS.map((I, i) => (I ? <I key={i} size={16} strokeWidth={1.75} className="mr-[14px] shrink-0" style={I === Sparkles ? { color: K.info } : undefined} /> : <span key={i} className="mr-[10px] h-5 w-px shrink-0" style={{ background: K.line }} />))}
              </div>
              <div data-t="desc" className="h-[100px] px-[10px] pt-[10px] text-[14px] leading-[21px]" style={{ color: f.desc ? K.fg : K.muted }}>
                {f.desc || (f.focus === 'desc' ? '' : 'Write description')}
                <Caret on={f.focus === 'desc'} />
              </div>
              <span className="absolute text-[10px]" style={{ left: 12, bottom: 5, color: K.muted }}>
                Enter to send · Shift+Enter for new line
              </span>
              <span className="absolute h-1 w-12 rounded-full" style={{ left: 313, bottom: 3, background: K.line }} />
            </div>
          </div>
          <div className="mt-[22px] grid grid-cols-2 gap-4">
            <div>
              <Label>Cover Image</Label>
              <div data-t="cover" className="flex flex-col items-center rounded-lg border" style={{ height: f.cover ? 170 : 164, borderColor: K.line, background: K.soft }}>
                {f.cover ? (
                  <>
                    <span className="relative mt-10 h-[65px] w-[76px]" style={{ animation: 'svc-in .35s ease-out' }}>
                      <Cover art={art} />
                      <span className="absolute flex h-6 w-6 items-center justify-center rounded-full" style={{ right: -12, top: -12, background: '#EF4444', color: K.onPri }}>
                        <X size={16} strokeWidth={1.75} />
                      </span>
                    </span>
                    <span className="mt-[10px] text-[14px] leading-5 font-semibold">Uploaded</span>
                  </>
                ) : (
                  <>
                    <span className="mt-8 flex h-11 w-11 items-center justify-center rounded-md border" style={{ borderColor: K.line }}>
                      <FileUp size={24} strokeWidth={1.75} />
                    </span>
                    <span className="mt-2 text-[14px] leading-[17px] font-semibold" style={{ color: K.muted }}>
                      Drag a file
                    </span>
                    <span className="mt-[10px] text-[12px] leading-[18px]" style={{ color: K.muted }}>
                      Click to upload or drag and drop
                    </span>
                  </>
                )}
              </div>
            </div>
            <div>
              <Label>Currency</Label>
              <Select value="🇺🇸 United States dollar (USD) ($)" up h={45} />
              <div className="mt-1.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                Prices come from the packages. The catalog shows the lowest one as &quot;From&quot;.
              </div>
            </div>
          </div>
        </Section>

        <Section id="packages" title="Service Packages" sub="Each package is one price point. Clients pick one at checkout.">
          <div className="mt-3 flex gap-2">
            <Btn kind="soft">
              <LayoutTemplate size={15} strokeWidth={1.75} />
              From Template
            </Btn>
            <Btn kind="softPri" t="add-package">
              <Plus size={16} strokeWidth={1.75} />
              Add Package
            </Btn>
          </div>
          {f.pkgs.length ? (
            <div className="mt-4 grid grid-cols-2 gap-4">
              {f.pkgs.map((p) => (
                <PackageCard key={p.name} p={p} />
              ))}
            </div>
          ) : (
            <div className="mt-4 flex h-[204px] flex-col items-center rounded-lg border-2 border-dashed" style={{ borderColor: K.line }}>
              <span className="mt-9 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: K.pri10, color: K.pri }}>
                <Package size={24} strokeWidth={1.75} />
              </span>
              <span className="mt-3 text-[14px] leading-5 font-semibold">No packages yet</span>
              <span className="mt-1 w-[200px] text-center text-[12px] leading-[18px]" style={{ color: '#7A7771' }}>
                Add your first package to define pricing and features
              </span>
            </div>
          )}
        </Section>

        <Section
          id="addons"
          title="Add-ons"
          sub="Select add-ons available for this service"
          right={
            <span className="text-[14px] leading-5 font-medium" style={{ color: K.priInk }}>
              Manage Add-ons
            </span>
          }
        >
          <div className="mt-4 text-[14px] leading-5" style={{ color: K.muted }}>
            No global add-ons available. Create them in Settings → Addon Settings.
          </div>
        </Section>

        <Section id="delivery" title="Delivery and Automation" sub="What happens after someone orders.">
          <SwitchRow title="Enable Intake Form" sub="Collect information from clients when they purchase this service" on={demo}>
            {demo && (
              <div className="grid grid-cols-2 gap-3 border-t px-4 pt-[14px] pb-4" style={{ borderColor: K.line, background: 'rgba(242,241,237,.6)' }}>
                {(
                  [
                    ['Form Title', 'Web Design Project Brief'],
                    ['Show Form', 'After Purchase'],
                  ] as const
                ).map(([l, v], i) => (
                  <div key={l}>
                    <div className="mb-1 text-[14px] leading-[18px] font-medium">{l}</div>
                    <div className="flex h-10 items-center justify-between rounded-md border px-3 text-[14px]" style={{ borderColor: K.line, background: K.bg }}>
                      {v}
                      {i === 1 && <ChevronDown size={16} strokeWidth={1.75} style={{ color: K.muted }} />}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SwitchRow>
          <SwitchRow title="Auto Create Project on Order Success" sub="Tasks, time and files for the order live on the project." on={x.project ?? true} t="sw-project" />
          <SwitchRow title="Auto Create Invoice on Order Success" sub="Sent to the client when the order is paid." on={x.invoice ?? true} t="sw-invoice" />
        </Section>

        <Section id="portfolio" title="Portfolio" sub="Past work shown on the public page.">
          <div className="mt-4 text-[16px] leading-6 font-medium">Project Portfolio</div>
          <div className="mb-4 text-[14px] leading-5" style={{ color: K.muted }}>
            Showcase your previous work and projects
          </div>
          <div className="relative">
            <div data-t="port">
              <Select value={port.length ? `${port.length} portfolio(s) selected` : 'Select portfolios'} muted />
            </div>
            {x.portOpen && (
              <div className="absolute right-0 left-0 z-10 overflow-hidden rounded-lg border text-[14px]" style={{ top: 48, borderColor: K.line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .15s ease-out' }}>
                <div className="flex h-[41px] items-center gap-2 border-b px-3" style={{ borderColor: K.line, color: K.pri }}>
                  <Plus size={16} strokeWidth={1.75} />
                  Create New Portfolio
                </div>
                {WORKS.map((w, i) => {
                  const on = port.includes(i);
                  return (
                    <div key={w.name} data-t={`port-${i}`} className="flex h-[60px] items-center gap-3 px-3" style={{ background: on ? K.soft : undefined }}>
                      <span className="flex h-5 w-5 items-center justify-center rounded border" style={{ background: on ? K.pri : undefined, borderColor: on ? K.pri : K.line, color: K.onPri }}>
                        {on && <Check size={12} strokeWidth={2.5} />}
                      </span>
                      <span className="relative h-10 w-10 overflow-hidden rounded">
                        <Cover art={w.art} />
                      </span>
                      <span>
                        <span className="block leading-5 font-medium">{w.name}</span>
                        <span className="block text-[12px] leading-[18px]" style={{ color: K.muted }}>
                          {w.desc}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {port.length ? (
            <div className="mt-4 flex gap-4">
              {port.map((i) => (
                <div key={i} className="h-[212px] w-[215px] overflow-hidden rounded-lg border" style={{ borderColor: K.line, animation: 'svc-in .3s ease-out' }}>
                  <div className="relative h-[132px]" style={{ background: K.soft }}>
                    <Cover art={WORKS[i].art} />
                  </div>
                  <div className="flex items-center gap-1 px-4 pt-4 text-[14px] leading-5 font-medium">
                    <span className="min-w-0 flex-1 truncate">{WORKS[i].name}</span>
                    <Trash2 size={16} strokeWidth={1.75} style={{ color: K.danger }} />
                  </div>
                  <div className="mt-2 truncate px-4 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                    {WORKS[i].desc}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-4" />
          )}
        </Section>

        <Section id="faqs" title="FAQs" sub="Answer the questions clients ask before they buy.">
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[16px] font-semibold">Frequently Asked Questions (FAQ)</span>
            <Btn kind="softPri" h={42}>
              <Plus size={16} strokeWidth={1.75} />
              Add Question
            </Btn>
          </div>
          {demo &&
            FAQS.map((q, i) => {
              const open = Boolean(x.faq) && i === FAQ_OPEN;
              return (
                <div key={q} data-t={`faq-${i}`} className="mt-3 overflow-hidden rounded-lg border px-4 transition-[height] duration-300" style={{ borderColor: K.line, height: open ? 150 : 54 }}>
                  <div className="flex h-[52px] items-center justify-between text-[14px] font-medium">
                    {q}
                    <ChevronDown size={18} strokeWidth={1.75} style={{ color: K.muted, transform: open ? 'rotate(180deg)' : undefined, transition: 'transform .3s' }} />
                  </div>
                  <div className="text-[14px] leading-5" style={{ color: K.muted }}>
                    {FAQ_ANSWER}
                  </div>
                  <div className="mt-[18px] flex justify-end gap-5" style={{ color: K.muted }}>
                    <SquarePen size={16} strokeWidth={1.75} />
                    <Trash2 size={16} strokeWidth={1.75} />
                  </div>
                </div>
              );
            })}
        </Section>
      </div>

      {/* Preview column */}
      <div className="absolute" style={{ left: 1256, top, width: 320, ...move(stick) }}>
        <div className="text-[12px] leading-[18px] font-medium uppercase" style={{ color: K.muted }}>
          Preview
        </div>
        <div className="mt-3 overflow-hidden rounded-lg border" style={{ borderColor: K.line }}>
          <div className="relative flex h-[179px] items-center justify-center" style={{ background: K.soft, color: K.muted }}>
            {f.cover ? <Cover art={art} /> : <ImageIcon size={36} strokeWidth={1.6} />}
          </div>
          <div className="px-4 pt-[14px] pb-4">
            <div className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
              {type}
            </div>
            <div className="mt-2 text-[14px] leading-5 font-semibold">{f.name || 'Service Name'}</div>
            <div className="mt-2 line-clamp-2 text-[13px] leading-5" style={{ color: K.muted }}>
              {f.desc || 'No description'}
            </div>
            <div className="mt-2 text-[12px] leading-[18px]" style={{ color: K.muted }}>
              {f.pkgs.length ? <PriceChips pkgs={f.pkgs} /> : 'No price yet'}
            </div>
          </div>
        </div>
        <div className="mt-[11px] rounded-lg border px-4 pt-4 pb-[17px]" style={{ borderColor: K.line }}>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[14px] font-semibold">Ready to publish</span>
            {ready ? chip('Ready', K.okBg, K.ok) : chip('Needs work', K.warnBg, K.warn)}
          </div>
          {checks.map(([l, on, req]) => (
            <div key={l} className="mb-[7.5px] flex h-5 items-center gap-2.5 text-[13px] last:mb-0" style={{ color: on ? K.muted : K.fg }}>
              <Dot on={on} />
              <span className="flex-1">{l}</span>
              {req && !on && (
                <span className="text-[12px]" style={{ color: K.muted }}>
                  Required
                </span>
              )}
            </div>
          ))}
        </div>
        {saved && (
          <div className="mt-3 rounded-lg border p-4" style={{ borderColor: K.line }}>
            <div className="text-[14px] leading-5 font-semibold">Public link</div>
            <div className="mt-2 flex h-[38px] items-center gap-3 rounded-md border px-2.5 text-[13px]" style={{ borderColor: K.line, background: 'rgba(242,241,237,.4)' }}>
              <span className="min-w-0 flex-1 truncate">/public/brightline-studio/services/{f.name.toLowerCase().replace(/[^a-z]+/g, '-')}</span>
              <Copy size={16} strokeWidth={1.75} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ── Dialogs ── */

type Dialog = 'choose' | 'package' | null;
export type Draft = { name: string; desc: string; days: string; rev: string; price: string; items: string[]; focus: string | null };
export const DRAFT_START: Draft = { name: '', desc: '', days: '1', rev: '0', price: '0', items: [''], focus: null };

function Choose({ hot }: { hot: boolean }) {
  return (
    <div className="absolute rounded-lg border" style={{ left: 560, top: 339, width: 480, height: 278, background: K.bg, borderColor: K.line, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
      <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16, color: K.muted }} />
      <div className="absolute text-[20px] leading-5 font-semibold" style={{ left: 24, top: 24 }}>
        Create a Service
      </div>
      <div className="absolute text-[14px] leading-5" style={{ left: 24, top: 50, color: K.muted }}>
        How would you like to get started?
      </div>
      {(
        [
          [Pencil, 'Start from Scratch', 'Build your service your own way', 'scratch'],
          [LayoutTemplate, 'Use a Template', 'Start with a pre-built structure', 'template'],
        ] as [IconT, string, string, string][]
      ).map(([I, l, d, t], i) => (
        <div key={t} data-t={t} className="absolute flex flex-col items-center rounded-lg border px-5 text-center transition-colors duration-200" style={{ left: 24 + i * 221, top: 90, width: 209, height: 162, borderColor: hot && !i ? K.pri : K.line }}>
          <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: K.soft, color: K.muted }}>
            <I size={20} strokeWidth={1.75} />
          </span>
          <span className="mt-3 text-[14px] leading-5 font-semibold">{l}</span>
          <span className="mt-1 text-[12px] leading-[18px]" style={{ color: K.muted }}>
            {d}
          </span>
        </div>
      ))}
    </div>
  );
}

export function AddPackage({ d }: { d: Draft }) {
  const input = (id: string, v: string, ph = '') => (
    <div data-t={`pk-${id}`} className="flex h-11 flex-1 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: v ? K.fg : K.muted, boxShadow: INPUT_SHADOW }}>
      {v || (d.focus === id ? '' : ph)}
      <Caret on={d.focus === id} />
    </div>
  );
  const label = (l: string, right?: string) => (
    <div className="mb-2 flex h-5 items-center justify-between text-[14px] font-medium">
      {l}
      {right && (
        <span className="text-[12px] font-normal" style={{ color: K.muted }}>
          {right}
        </span>
      )}
    </div>
  );
  return (
    <div className="absolute rounded-lg border p-6" style={{ left: 464, top: [142, 100, 60][d.items.length - 1] ?? 60, width: 672, background: K.bg, borderColor: K.line, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
      <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16, color: K.muted }} />
      <div className="mb-[19px] text-[20px] leading-5 font-semibold">Add Package</div>
      {label('Package Name')}
      {input('name', d.name, 'Enter service name')}
      <div className="h-5" />
      {label('Package Description', `${d.desc.length}/190`)}
      <div data-t="pk-desc" className="h-[100px] rounded-md border bg-white px-3 py-2 text-[14px] leading-5" style={{ borderColor: K.line, color: d.desc ? K.fg : K.muted, boxShadow: INPUT_SHADOW }}>
        {d.desc || (d.focus === 'desc' ? '' : 'Write description')}
        <Caret on={d.focus === 'desc'} />
      </div>
      <div className="mt-[23px] grid grid-cols-2 gap-x-4 gap-y-6">
        <div>
          {label('Delivery Time')}
          {input('days', d.days)}
        </div>
        <div>
          {label('Delivery Period')}
          <Select value="Day" />
        </div>
        <div>
          {label('Number of Revisions')}
          {input('rev', d.rev)}
        </div>
        <div>
          {label('Price')}
          {input('price', d.price)}
        </div>
      </div>
      <div className="h-[7px]" />
      {d.items.map((x, i) => (
        <div key={i} className="pt-4">
          <div className="mb-1 h-5 text-[14px] leading-5 font-medium">What&apos;s included</div>
          <div className="flex items-center gap-2">
            {input(`item${i}`, x, 'Mention feature')}
            <span data-t={i ? undefined : 'pk-plus'} className="flex h-[42px] w-[42px] items-center justify-center rounded-lg border" style={{ borderColor: K.line }}>
              {i ? <Trash2 size={18} strokeWidth={1.75} style={{ color: K.muted }} /> : <Plus size={20} strokeWidth={1.75} />}
            </span>
          </div>
        </div>
      ))}
      <div className="mt-9 flex justify-end gap-3">
        <Btn h={42} w={80} style={{ fontSize: 14, borderRadius: 8 }}>
          Cancel
        </Btn>
        <Btn h={42} w={123} kind="primary" t="pk-add" style={{ fontSize: 14, borderRadius: 8 }}>
          Add Package
        </Btn>
      </div>
    </div>
  );
}

/* ── Public page ── */

export function PublicPage({ s, tab, scroll = 0, port = [], faq }: { s: Service; tab: number; scroll?: number; port?: number[]; faq?: boolean }) {
  const p = s.pkgs[tab];
  const rows = [...new Set(s.pkgs.flatMap((q) => q.items))];
  const move = (y: number): CSSProperties => ({ transform: `translateY(${-y}px)`, transition: `transform ${SCROLL_MS}ms cubic-bezier(.45,.05,.25,1)` });
  return (
    <div className="absolute inset-0 z-20 overflow-hidden" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <div data-pub className="absolute inset-0" style={move(scroll)}>
        <At x={222} y={24} w={1152} h={53} className="border-b" style={{ borderColor: K.line }}>
          <span className="absolute text-[20px] leading-[30px] font-semibold" style={{ top: 3 }}>
            {s.name}
          </span>
          <span data-t="copy" className="absolute top-0 right-0 flex h-9 w-[123px] items-center justify-center gap-2 rounded-lg text-[14px] font-medium" style={{ background: K.pri, color: K.onPri }}>
            <Link size={16} strokeWidth={1.75} />
            Copy Link
          </span>
        </At>
        <At x={222} y={101} w={760} h={428} className="overflow-hidden rounded-xl">
          <Cover art={s.art} />
        </At>
        <At x={222} y={552} w={760}>
          <div className="h-12 text-[14px] leading-6" style={{ color: K.muted }}>
            {s.desc}
          </div>
          <div className="mt-6 text-[18px] leading-[27px] font-semibold">Compare Price</div>
          <div data-sec="compare" className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: K.line }}>
            <div className="flex h-[151px] w-[819px] border-b" style={{ borderColor: K.line }}>
              <span className="flex w-[180px] shrink-0 items-center pl-5 text-[14px] font-medium" style={{ color: K.muted }}>
                Package
              </span>
              {s.pkgs.map((q) => (
                <span key={q.name} className="flex w-[213px] shrink-0 flex-col items-center border-l px-4 pt-4 text-center" style={{ borderColor: K.line }}>
                  <span className="text-[14px] leading-5 font-medium" style={{ color: K.muted }}>
                    {q.name}
                  </span>
                  <span className="mt-1 text-[24px] leading-8 font-bold">${q.price}.00</span>
                  <span className="mt-2 text-[12px] leading-[18px] font-bold" style={{ color: K.muted }}>
                    {q.desc}
                  </span>
                </span>
              ))}
            </div>
            {rows.map((r, i) => (
              <div key={r} className="flex min-h-[53px] w-[819px] items-stretch border-b text-[14px] leading-5" style={{ borderColor: K.line, background: i % 2 ? K.bg : 'rgba(242,241,237,.3)' }}>
                <span className="w-[180px] shrink-0 py-4 pr-4 pl-5">{r}</span>
                {s.pkgs.map((q) => (
                  <span key={q.name} className="flex w-[213px] shrink-0 items-center justify-center border-l" style={{ borderColor: K.line, color: q.items.includes(r) ? K.pri : K.muted }}>
                    {q.items.includes(r) ? <Check size={20} strokeWidth={1.75} /> : <X size={20} strokeWidth={1.75} />}
                  </span>
                ))}
              </div>
            ))}
            {(
              [
                ['Revision', (q: Pkg) => q.rev],
                [
                  'Delivery Time',
                  (q: Pkg) => (
                    <>
                      <span className="mr-2 h-[10px] w-[10px] rounded-full" style={{ background: K.pri }} />
                      {q.days} Days
                    </>
                  ),
                ],
              ] as [string, (q: Pkg) => ReactNode][]
            ).map(([l, cell], i) => (
              <div key={l} className="flex h-[53px] w-[819px] border-b text-[14px]" style={{ borderColor: K.line, background: (rows.length + i) % 2 ? K.bg : 'rgba(242,241,237,.3)' }}>
                <span className="flex w-[180px] shrink-0 items-center pl-5">{l}</span>
                {s.pkgs.map((q) => (
                  <span key={q.name} className="flex w-[213px] shrink-0 items-center justify-center border-l" style={{ borderColor: K.line }}>
                    {cell(q)}
                  </span>
                ))}
              </div>
            ))}
            <div className="flex h-[117px] w-[819px] text-[14px] font-medium">
              <span className="flex w-[180px] shrink-0 items-center pl-5">Total</span>
              {s.pkgs.map((q) => (
                <span key={q.name} className="flex w-[213px] shrink-0 flex-col items-center border-l pt-5" style={{ borderColor: K.line }}>
                  <span className="text-[20px] leading-7 font-bold">${q.price}.00</span>
                  <span className="mt-3 flex h-9 w-[106px] items-center justify-center rounded-md" style={{ background: K.pri, color: K.onPri }}>
                    Select
                  </span>
                </span>
              ))}
            </div>
          </div>
          {port.length > 0 && (
            <div data-sec="portfolio" className="mt-6 pt-8">
              <div className="mb-4 text-[18px] leading-[27px] font-semibold">Portfolio</div>
              <div className="flex gap-6">
                {port.map((i) => (
                  <div key={i}>
                    <div className="relative mb-2 h-[120px] w-[160px] overflow-hidden rounded-xl">
                      <Cover art={WORKS[i].art} />
                    </div>
                    <div data-t={`see-${i}`} className="text-[14px] leading-5 font-medium" style={{ color: K.pri }}>
                      See Details
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div data-sec="faq" className="mt-6 pt-8 pb-10">
            <div className="mb-4 text-[18px] leading-[27px] font-semibold">Frequently Asked Questions</div>
            {FAQS.map((q, i) => {
              const open = Boolean(faq) && i === FAQ_OPEN;
              return (
                <div key={q} data-t={`pfaq-${i}`} className="overflow-hidden transition-[height] duration-300" style={{ height: open ? 133 : 65, borderTop: i ? `1px solid ${K.line}` : undefined }}>
                  <div className="flex h-[64px] items-center justify-between pr-1.5 text-[16px] font-medium">
                    {q}
                    <ChevronDown size={20} strokeWidth={1.75} style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform .3s' }} />
                  </div>
                  <div className="text-[16px] leading-[26px]" style={{ color: K.muted }}>
                    {FAQ_ANSWER}
                  </div>
                </div>
              );
            })}
          </div>
        </At>
      </div>
      {/* The package card stays 48px from the top while the page scrolls */}
      <div className="absolute inset-0" style={move(Math.min(scroll, 53))}>
        <At x={1006} y={101} w={368} className="overflow-hidden rounded-xl border pb-6" style={{ borderColor: K.line }}>
          <div className="flex h-12 p-1" style={{ background: K.soft }}>
            {s.pkgs.map((q, i) => (
              <span key={q.name} data-t={`pub-${i}`} className="flex flex-1 items-center justify-center rounded-md text-[14px] font-medium transition-colors duration-200" style={{ background: i === tab ? K.bg : 'transparent', color: i === tab ? K.fg : K.muted }}>
                {q.name}
              </span>
            ))}
          </div>
          <div className="px-6 pt-6 text-[14px] leading-5" style={{ color: K.muted }}>
            <div className="flex items-center justify-between" style={{ color: K.fg }}>
              <span className="text-[20px] leading-7 font-semibold">{p.name}</span>
              <span className="text-[24px] leading-8 font-bold">${p.price}.00</span>
            </div>
            <div className="mt-3 h-10">{p.desc}</div>
            <div className="mt-4 flex gap-6">
              <span className="flex items-center gap-2">
                <Clock size={19} strokeWidth={1.75} />
                {p.days} Days delivery
              </span>
              <span className="flex items-center gap-2">
                <RefreshCw size={18} strokeWidth={1.75} />
                {p.rev} Revisions
              </span>
            </div>
            <div className="mt-6 mb-3 font-medium" style={{ color: K.fg }}>
              Features
            </div>
            {p.items.map((x) => (
              <div key={x} className="mb-[10px] flex items-center gap-[10px]">
                <CircleCheck size={20} strokeWidth={2} fill={K.pri} color={K.bg} />
                {x}
              </div>
            ))}
            <div data-t="purchase" className="mt-8 flex h-11 items-center justify-center rounded-lg text-[16px] font-medium" style={{ background: K.pri, color: K.onPri }}>
              Purchase Order
            </div>
            <div className="mt-3 flex h-11 items-center justify-center rounded-lg border text-[16px] font-medium" style={{ borderColor: K.line, color: K.fg }}>
              Compare Feature
            </div>
          </div>
        </At>
      </div>
    </div>
  );
}

/** The app's success toast: green tick, title and a bar that runs out. */
export function SuccessToast({ text }: { text: string }) {
  return (
    <div
      className="absolute z-40 flex items-center gap-3 overflow-hidden rounded border pl-3.5"
      style={{ right: 24, top: 24, width: 300, height: 48, borderColor: K.line, background: 'linear-gradient(to right, rgba(18,110,52,.08), transparent), #FBFAF9', boxShadow: '0 20px 25px -5px rgba(0,0,0,.1), 0 8px 10px -6px rgba(0,0,0,.1)', animation: 'svc-in .3s ease-out' }}
    >
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[7px] text-white" style={{ background: '#21C45D' }}>
        <Check size={14} strokeWidth={2.6} />
      </span>
      <span className="flex-1 text-[13.5px] font-semibold">{text}</span>
      <X size={14} strokeWidth={2.2} className="mr-3" style={{ color: K.muted }} />
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left" style={{ background: K.ok, animation: 'svc-bar 4s linear forwards' }} />
    </div>
  );
}

/* ── Hero ── */

type Page = 'catalog' | 'create' | 'new' | 'web' | 'public';
type State = { page: Page; grid: boolean; added: boolean; hot: string | null; dialog: Dialog; scroll: number; toast: boolean; press: string | null; tab: number };
const START: State = { page: 'catalog', grid: false, added: false, hot: null, dialog: null, scroll: 0, toast: false, press: null, tab: 0 };

export const saved = (s: Service): Form => ({ name: s.name, desc: s.desc, cover: true, pkgs: s.pkgs, focus: null, creating: false });

export function ServiceAppHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<State>(START);
  const [f, setF] = useState<Form>(FORM_START);
  const [d, setD] = useState<Draft>(DRAFT_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<State>) => setSt((v) => ({ ...v, ...o }));
  const form = (o: Partial<Form>) => setF((v) => ({ ...v, ...o }));
  const draft = (o: Partial<Draft>) => setD((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 600) => clickOn(s, ref.current, setCur, id, { travel });
      // The section menu scrolls a section to 153px from the top, as in the app.
      const section = async (id: string) => {
        await click(`nav-${id}`, 650);
        const col = ref.current?.querySelector<HTMLElement>('[data-form]');
        const sec = col?.querySelector<HTMLElement>(`[data-sec="${id}"]`);
        if (col && sec) set({ scroll: Math.max(0, col.offsetTop + sec.offsetTop - 153) });
        await s.wait(SCROLL_MS + 200);
      };

      // Catalog: grid and back to the list
      await s.wait(900);
      await click('grid', 700);
      set({ grid: true });
      await s.wait(1700);
      await click('list', 450);
      set({ grid: false });
      await s.wait(700);

      // Create Service → Start from Scratch
      await click('create', 500);
      set({ dialog: 'choose' });
      await s.wait(900);
      await click('scratch', 650);
      set({ hot: 'scratch' });
      await s.wait(200);
      set({ dialog: null, hot: null, page: 'create', scroll: 0 });
      await s.wait(900);

      // Basics
      await click('name', 500);
      form({ focus: 'name' });
      await s.type((v) => form({ name: v }), NEW.name, 45);
      await s.wait(300);
      await click('desc', 500);
      form({ focus: 'desc' });
      await s.type((v) => form({ desc: v }), NEW.desc, 18);
      form({ focus: null });
      await s.wait(300);
      await click('cover', 550);
      await s.wait(350);
      form({ cover: true });
      await s.wait(1000);

      // Packages
      await section('packages');
      await click('add-package', 550);
      set({ dialog: 'package' });
      await s.wait(600);
      const p = NEW.pkgs[0];
      const fill = async (id: string, apply: (v: string) => void, text: string, ms: number) => {
        await click(`pk-${id}`, 380);
        draft({ focus: id });
        await s.type(apply, text, ms);
        await s.wait(120);
      };
      await fill('name', (v) => draft({ name: v }), p.name, 60);
      await fill('desc', (v) => draft({ desc: v }), p.desc, 18);
      await fill('days', (v) => draft({ days: v }), String(p.days), 90);
      await fill('rev', (v) => draft({ rev: v }), String(p.rev), 90);
      await fill('price', (v) => draft({ price: v }), String(p.price), 110);
      await fill('item0', (v) => draft({ items: [v] }), p.items[0], 35);
      await click('pk-plus', 380);
      draft({ items: [p.items[0], ''], focus: 'item1' });
      await s.wait(250);
      await s.type((v) => draft({ items: [p.items[0], v] }), p.items[1], 35);
      draft({ focus: null });
      await s.wait(300);
      await click('pk-add', 550);
      set({ dialog: null });
      form({ pkgs: NEW.pkgs });
      await s.wait(1500);

      // Publish: the app opens the new service's page
      await section('basics');
      await click('publish', 600);
      form({ creating: true });
      await s.wait(1000);
      set({ page: 'new', scroll: 0, toast: true, added: true });
      await s.wait(2300);
      await click('back', 700);
      set({ page: 'catalog' });
      await s.wait(1700);
      set({ toast: false });

      // Details of a service with three packages
      await click('row-web', 600);
      set({ hot: 'web' });
      await s.wait(220);
      set({ page: 'web', hot: null, scroll: 0 });
      await s.wait(1300);
      await section('packages');
      await s.wait(1600);
      await section('delivery');
      await s.wait(1500);
      await section('basics');
      await s.wait(200);

      // Public page
      await click('public', 700);
      set({ press: 'public' });
      await s.wait(220);
      set({ page: 'public', press: null, tab: 0 });
      await s.wait(1500);
      await click('pub-1', 600);
      set({ tab: 1 });
      await s.wait(1300);
      await click('pub-2', 450);
      set({ tab: 2 });
      await s.wait(2200);
      setCur(CURSOR_HIDDEN);
      await s.wait(600);
    },
    {
      reset: () => {
        setSt(START);
        setF(FORM_START);
        setD(DRAFT_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setSt({ ...START, added: true });
        setCur(CURSOR_HIDDEN);
      },
      loopDelay: 800,
    },
  );

  const services = st.added ? [NEW, ...CATALOG] : CATALOG;
  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <style>{KEYFRAMES}</style>
        <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
          {st.page === 'catalog' && <CatalogPage services={services} grid={st.grid} hot={st.hot} />}
          {st.page === 'create' && <ServicePage key="create" f={f} art="brand" saved={false} demo={false} scroll={st.scroll} press={null} />}
          {st.page === 'new' && <ServicePage key="new" f={saved(NEW)} art="brand" saved demo={false} scroll={st.scroll} press={null} />}
          {(st.page === 'web' || st.page === 'public') && <ServicePage key="web" f={saved(WEB)} art="web" saved demo scroll={st.scroll} press={st.press} />}
          <Sidebar />
          <Topbar crumbs={st.page === 'create' ? ['Services', 'Create'] : ['Services']} />
          <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 12, top: 22, width: 24, height: 24, borderColor: K.line, color: K.muted }}>
            <ChevronLeft size={14} strokeWidth={1.75} />
          </span>
          {st.page === 'public' && <PublicPage s={WEB} tab={st.tab} />}
          {st.dialog && (
            <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }}>
              {st.dialog === 'choose' ? <Choose hot={st.hot === 'scratch'} /> : <AddPackage d={d} />}
            </div>
          )}
          {st.toast && <SuccessToast text="Service created successfully" />}
        </div>
        <Cursor state={cur} />
      </ScaleFrame>
    </div>
  );
}
