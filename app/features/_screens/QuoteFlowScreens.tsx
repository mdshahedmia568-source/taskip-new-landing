'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Eye,
  FileDown,
  FileText,
  Filter,
  Link2,
  Mail,
  PenLine,
  Plus,
  ReceiptText,
  Search,
  Send,
  Upload,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, T, Toast, WorkspaceMark, rise } from '../../(homepage)/_mockups/app/ui';

/*
 * The four quotation screens of the quotation page, one per step of "How Quotations Works":
 * managing every quote in one list, building a quote, branding it, and converting an accepted
 * quote to an invoice. Each is a page of the live app worked by a cursor.
 */

const W = 1440;
const H = 804;
const INDIGO = '#515CEC';

/* ── Shared bits ── */

type Cur = 'USD' | 'EUR';
const SYM: Record<Cur, string> = { USD: '$', EUR: '€' };
const money = (n: number, c: Cur = 'USD') => SYM[c] + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function useCur() {
  return useState<CursorState>(CURSOR_HIDDEN);
}

function Expand({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function Swatch({ c, on, t }: { c: string; on: boolean; t?: string }) {
  return (
    <span data-t={t} className="flex size-[28px] items-center justify-center rounded-full transition-shadow duration-300" style={{ background: c, boxShadow: on ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : undefined }}>
      {on && <Check className="size-[13px] text-white" strokeWidth={3} />}
    </span>
  );
}

const STATUS: Record<string, { bg: string; fg: string }> = {
  Draft: { bg: T.soft, fg: T.text },
  Sent: { bg: '#E3ECFD', fg: '#1D4ED8' },
  Viewed: { bg: '#EDE7FE', fg: '#6D28D9' },
  Accepted: { bg: '#DCF5E5', fg: '#15803D' },
  Declined: { bg: '#FDE8E8', fg: '#DC2626' },
};

function StatusChip({ s }: { s: string }) {
  return (
    <span className="inline-flex items-center gap-[5px] rounded-[6px] px-[8px] py-[3px] text-[12px] font-medium transition-[background,color] duration-500" style={{ background: STATUS[s].bg, color: STATUS[s].fg }}>
      <span className="size-[6px] rounded-full" style={{ background: STATUS[s].fg }} />
      {s}
    </span>
  );
}

/** Page toolbar: title and status on the left, actions on the right. */
function Bar({ title, status, children }: { title: string; status?: string; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-[12px] border-b pb-[14px]" style={{ borderColor: T.line }}>
      <span className="text-[20px] font-semibold">{title}</span>
      {status && <StatusChip s={status} />}
      <span className="ml-auto flex items-center gap-[8px]">{children}</span>
    </div>
  );
}

/* ── Quote document ── */

type QRow = { name: string; qty: number; rate: number; on?: boolean; typedName?: string; typedRate?: string; caret?: 'name' | 'rate' };
const BASE_ROWS: QRow[] = [
  { name: 'Website redesign: design & build', qty: 1, rate: 7200 },
  { name: 'CMS training session', qty: 2, rate: 600 },
  { name: 'Brand guidelines refresh', qty: 1, rate: 1800 },
];

const DOC_W = 600;
const DOC_H = 760;

/**
 * A quotation (or, once converted, an invoice) drawn 600 x 760. `variant` is the template:
 * 0 colour band, 1 minimal rule, 2 side panel.
 */
function QuoteDoc({
  rows,
  discount = 0,
  tax = 0,
  cur = 'USD',
  color = INDIGO,
  logo = true,
  sig = false,
  variant = 0,
  kind = 'Quotation',
  no = 'QT-0019',
  stamp,
}: {
  rows: QRow[];
  discount?: number;
  tax?: number;
  cur?: Cur;
  color?: string;
  logo?: boolean;
  sig?: boolean;
  variant?: number;
  kind?: 'Quotation' | 'Invoice';
  no?: string;
  stamp?: boolean;
}) {
  const shown = rows.filter((r) => r.on !== false);
  const rateOf = (r: QRow) => (r.typedRate !== undefined ? Number(r.typedRate.replace(/[^0-9.]/g, '')) || 0 : r.rate);
  const subtotal = shown.reduce((a, r) => a + rateOf(r) * r.qty, 0);
  const disc = (subtotal * discount) / 100;
  const taxAmt = ((subtotal - disc) * tax) / 100;
  const total = subtotal - disc + taxAmt;
  const logoBox = (
    <span className="flex size-[50px] items-center justify-center rounded-[8px] transition-all duration-500" style={logo ? { background: '#fff', boxShadow: '0 0 0 1px rgba(0,0,0,.06)' } : { border: '1.5px dashed #CFCBC4' }}>
      {logo ? <WorkspaceMark size={36} /> : <span className="text-[10px]" style={{ color: T.faint }}>LOGO</span>}
    </span>
  );
  const light = variant === 0;

  return (
    <div className="relative overflow-hidden" style={{ width: DOC_W, height: DOC_H, background: '#FBFAF8', boxShadow: '0 1px 3px rgba(0,0,0,.08), 0 8px 24px rgba(30,27,22,.06)' }}>
      {variant === 2 && <span className="absolute inset-y-0 left-0 w-[12px] transition-colors duration-500" style={{ background: color }} />}
      <div className={`flex items-start justify-between px-[32px] pt-[28px] pb-[20px] transition-colors duration-500 ${light ? 'text-white' : ''}`} style={{ background: light ? color : undefined, borderBottom: variant === 1 ? `2px solid ${color}` : undefined, marginInline: variant === 1 ? 32 : 0, paddingInline: variant === 1 ? 0 : 32 }}>
        <div className="flex items-center gap-[12px]">
          {logoBox}
          <div className="leading-[1.35]">
            <p className="text-[15px] font-semibold">Brightline Studio</p>
            <p className="text-[12px]" style={{ color: light ? 'rgba(255,255,255,.75)' : T.muted }}>
              hello@brightline.studio
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[24px] font-bold tracking-[.06em] transition-colors duration-500" style={{ color: light ? '#fff' : color }}>
            {kind.toUpperCase()}
          </p>
          <p className="text-[12.5px]" style={{ color: light ? 'rgba(255,255,255,.8)' : T.muted }}>
            {no}
          </p>
        </div>
      </div>

      <div className="px-[32px] pt-[18px]">
        <div className="grid grid-cols-3 gap-[16px] text-[12.5px] leading-[1.5]">
          <div>
            <p style={{ color: T.muted }}>Prepared for</p>
            <p className="font-semibold">Acme Corp</p>
            <p style={{ color: T.muted }}>Maya Collins</p>
          </div>
          <div>
            <p style={{ color: T.muted }}>Issue date</p>
            <p className="font-medium">Jan 05, 2027</p>
          </div>
          <div>
            <p style={{ color: T.muted }}>{kind === 'Invoice' ? 'Due date' : 'Valid until'}</p>
            <p className="font-medium">{kind === 'Invoice' ? 'Jan 19, 2027' : 'Jan 12, 2027'}</p>
          </div>
        </div>

        <div className="mt-[18px] overflow-hidden rounded-[4px] border" style={{ borderColor: T.line }}>
          <div className="grid grid-cols-[1fr_50px_100px_110px] px-[12px] py-[9px] text-[12px] font-semibold transition-colors duration-500" style={{ background: color + '14', color }}>
            <span>Item</span>
            <span>Qty</span>
            <span>Rate</span>
            <span className="text-right">Amount</span>
          </div>
          {rows.map((r, i) => {
            const on = r.on !== false;
            const rate = rateOf(r);
            return (
              <div key={i} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <div className="grid grid-cols-[1fr_50px_100px_110px] items-center border-t px-[12px] py-[10px] text-[13px]" style={{ borderColor: T.line, ...rise(on, 6) }}>
                    <span className="truncate">
                      {r.typedName ?? r.name}
                      {r.caret === 'name' && <Caret />}
                    </span>
                    <span>{r.qty}</span>
                    <span className="tabular-nums">
                      {SYM[cur]}
                      {rate.toLocaleString('en-US')}
                      {r.caret === 'rate' && <Caret />}
                    </span>
                    <span className="text-right font-medium tabular-nums">{money(rate * r.qty, cur)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-[12px] ml-auto w-[270px] text-[13px]">
          <p className="flex justify-between px-[12px] py-[5px]">
            <span style={{ color: T.text }}>Subtotal</span>
            <b className="font-semibold tabular-nums">{money(subtotal, cur)}</b>
          </p>
          <Expand on={discount > 0}>
            <p className="flex justify-between px-[12px] py-[5px]" style={{ color: T.green }}>
              <span>Discount ({discount}%)</span>
              <b className="font-semibold tabular-nums">−{money(disc, cur)}</b>
            </p>
          </Expand>
          <Expand on={tax > 0}>
            <p className="flex justify-between px-[12px] py-[5px]">
              <span style={{ color: T.text }}>VAT ({tax}%)</span>
              <b className="font-semibold tabular-nums">{money(taxAmt, cur)}</b>
            </p>
          </Expand>
          <p className="mt-[4px] flex justify-between rounded-[4px] px-[12px] py-[9px] text-white transition-colors duration-500" style={{ background: color }}>
            <span className="font-medium">Total</span>
            <b className="text-[15px] font-bold tabular-nums">{money(total, cur)}</b>
          </p>
        </div>

        <div className="mt-[22px] w-[220px]">
          <svg width="200" height="54" viewBox="0 0 200 54" aria-hidden>
            <path
              d="M6 40 C 20 10, 30 10, 34 34 S 52 50, 60 22 S 78 4, 84 30 S 100 48, 112 26 C 120 14, 128 18, 130 32 S 150 40, 160 24 S 180 18, 194 30"
              fill="none"
              stroke="#1E2A5A"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ strokeDasharray: 420, strokeDashoffset: sig ? 0 : 420, transition: sig ? 'stroke-dashoffset 1.4s ease' : 'none' }}
            />
          </svg>
          <p className="border-t pt-[5px] text-[11.5px]" style={{ borderColor: T.line, color: T.muted }}>
            Emma Wilson · Brightline Studio
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-between px-[32px] py-[13px] text-[11.5px]" style={{ color: T.muted, borderTop: `1px solid ${T.line}` }}>
        <span>Thank you for considering Brightline Studio</span>
        <span>brightline.studio</span>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute flex items-center justify-center rounded-[10px] border-[5px] px-[14px] text-[36px] font-black tracking-[.04em]"
        style={{
          left: 260,
          top: 520,
          color: 'rgba(34,154,84,.82)',
          borderColor: 'rgba(34,154,84,.82)',
          transform: stamp ? 'rotate(-12deg) scale(1)' : 'rotate(-12deg) scale(2.2)',
          opacity: stamp ? 1 : 0,
          transition: 'transform .35s cubic-bezier(.5,1.6,.6,1), opacity .2s ease',
          mixBlendMode: 'multiply',
        }}
      >
        ACCEPTED
      </div>
    </div>
  );
}

function Fit({ s, children, style }: { s: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="relative shrink-0" style={{ width: DOC_W * s, height: DOC_H * s, ...style }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: DOC_W, height: DOC_H, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

function Panel({ title, children, className, style }: { title: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-[10px] border bg-white p-[16px] text-[13px] ${className ?? ''}`} style={{ borderColor: T.line, ...style }}>
      <p className="border-b pb-[11px] text-[14px] font-semibold" style={{ borderColor: T.line }}>
        {title}
      </p>
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mt-[14px] mb-[7px] font-medium">{children}</p>;
}

function Box({ children, t, focus, style }: { children: ReactNode; t?: string; focus?: boolean; style?: CSSProperties }) {
  return (
    <div
      data-t={t}
      className="flex h-[38px] items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px] transition-[border-color,box-shadow] duration-200"
      style={{ background: T.bg, borderColor: focus ? T.blueHi : T.line, boxShadow: focus ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined, ...style }}
    >
      {children}
    </div>
  );
}

function DropMenu({ open, items, hover, value, style }: { open: boolean; items: { t: string; label: string }[]; hover?: string; value?: string; style?: CSSProperties }) {
  return (
    <div className="absolute z-30 rounded-[10px] border bg-white p-[6px]" style={{ borderColor: T.line, boxShadow: '0 12px 32px rgba(30,27,22,.16)', ...rise(open, -6, 220), pointerEvents: 'none', ...style }}>
      {items.map((o) => (
        <div key={o.t} data-t={o.t} className="flex h-[32px] items-center rounded-[6px] px-[10px] text-[13px]" style={{ background: hover === o.t ? T.soft : undefined }}>
          {o.label}
          {o.label === value && <Check className="ml-auto size-[14px]" style={{ color: T.blue }} strokeWidth={2.2} />}
        </div>
      ))}
    </div>
  );
}

/* ── 1. Manage all quotations ── */

type Q = { no: string; client: string; subject: string; date: string; amt: string; st: string; seen?: string; follow?: boolean };
const QUOTES: Q[] = [
  { no: 'QT-0019', client: 'Acme Corp', subject: 'Website redesign, phase 2', date: 'Jan 05, 2027', amt: '$9,914.40', st: 'Draft' },
  { no: 'QT-0018', client: 'Orbit Systems', subject: 'SaaS onboarding flows', date: 'Dec 29, 2026', amt: '$9,800.00', st: 'Sent', seen: 'Not opened · 7 days', follow: true },
  { no: 'QT-0017', client: 'Peak Advisory', subject: 'Brand identity', date: 'Dec 22, 2026', amt: '$6,000.00', st: 'Accepted', seen: 'Viewed 3 times' },
  { no: 'QT-0016', client: 'Nova Retail', subject: 'E-commerce migration', date: 'Dec 20, 2026', amt: '$4,500.00', st: 'Sent', seen: 'Not opened yet' },
  { no: 'QT-0015', client: 'Fieldstone', subject: 'SEO retainer', date: 'Dec 18, 2026', amt: '$3,200.00', st: 'Declined', seen: 'Viewed once' },
  { no: 'QT-0014', client: 'Meadowlane', subject: 'Content strategy', date: 'Dec 10, 2026', amt: '$5,600.00', st: 'Accepted', seen: 'Viewed 2 times' },
  { no: 'QT-0013', client: 'Orbit Systems', subject: 'Design system audit', date: 'Dec 02, 2026', amt: '$2,400.00', st: 'Sent', seen: 'Viewed once' },
];
const TABS = ['All', 'Draft', 'Sent', 'Accepted', 'Declined'];
const CLIENTS = [
  { t: 'cl-all', label: 'All clients' },
  { t: 'cl-orbit', label: 'Orbit Systems' },
  { t: 'cl-acme', label: 'Acme Corp' },
  { t: 'cl-nova', label: 'Nova Retail' },
];

type MgState = { tab: string; client: string; menu: boolean; hover?: string; viewed: boolean; reminded: boolean; toast?: string };
const MG_START: MgState = { tab: 'All', client: 'All clients', menu: false, viewed: false, reminded: false };
const MG_DONE: MgState = { ...MG_START, tab: 'Sent', client: 'Orbit Systems', viewed: true, reminded: true };

/** Every quote in one list: filter to Sent, see a quote being opened live, filter by client and nudge the one that needs a follow-up. */
export function QuoteManageScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<MgState>(MG_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<MgState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(700);
      await clickOn(k, root, setCur, 'tab-Sent');
      set({ tab: 'Sent' });
      await k.wait(1100);
      set({ viewed: true, toast: 'Nova Retail just opened QT-0016' });
      await k.wait(1800);
      set({ toast: undefined });
      await clickOn(k, root, setCur, 'client-f');
      set({ menu: true });
      await k.wait(500);
      await clickOn(k, root, setCur, 'cl-orbit', { travel: 450 });
      set({ hover: 'cl-orbit' });
      await k.wait(160);
      set({ menu: false, hover: undefined, client: 'Orbit Systems' });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'remind');
      set({ reminded: true, toast: 'Follow-up sent to Orbit Systems for QT-0018' });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(MG_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(MG_DONE),
      loopDelay: 400,
    },
  );

  const rows = QUOTES.map((q) => (q.no === 'QT-0016' && s.viewed ? { ...q, st: 'Viewed', seen: 'Viewed just now' } : q));
  const inTab = (q: Q) => s.tab === 'All' || q.st === s.tab || (s.tab === 'Sent' && q.st === 'Viewed');
  const inClient = (q: Q) => s.client === 'All clients' || q.client === s.client;
  const count = (t: string) => QUOTES.filter((q) => t === 'All' || q.st === t).length;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Quotations']}>
          <div className="px-[28px] pt-[20px]">
            <div className="flex items-center">
              <span className="text-[22px] font-semibold">Quotations</span>
              <span className="ml-auto flex items-center gap-[8px]">
                <Btn kind="primary">
                  <Plus className="size-[14px]" strokeWidth={2} /> Create quotation
                </Btn>
              </span>
            </div>
            <div className="mt-[16px] grid grid-cols-4 gap-[10px]">
              {[
                ['Quoted this month', '$41,414'],
                ['Awaiting reply', '3 quotes'],
                ['Accepted', '$11,600'],
                ['Win rate', '64%'],
              ].map(([l, v]) => (
                <div key={l} className="rounded-[8px] border bg-white px-[14px] py-[11px]" style={{ borderColor: T.line }}>
                  <p className="text-[11px] tracking-[.04em] uppercase" style={{ color: T.muted }}>
                    {l}
                  </p>
                  <p className="mt-[4px] text-[18px] font-semibold">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-[16px] flex items-end gap-[22px] border-b" style={{ borderColor: T.line }}>
              {TABS.map((t) => {
                const on = s.tab === t;
                return (
                  <span key={t} data-t={`tab-${t}`} className="relative flex items-center gap-[6px] pb-[10px] text-[14px] font-medium transition-colors duration-300" style={{ color: on ? T.blue : T.muted }}>
                    {t}
                    <span className="rounded-full px-[6px] text-[11.5px]" style={{ background: on ? T.blueSoft : T.soft }}>
                      {count(t)}
                    </span>
                    <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full transition-opacity duration-300" style={{ background: T.blue, opacity: on ? 1 : 0 }} />
                  </span>
                );
              })}
            </div>
            <div className="relative mt-[14px] flex items-center gap-[8px]">
              <div className="flex h-[34px] w-[230px] items-center gap-[8px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                <Search className="size-[14px]" strokeWidth={1.8} /> Search quotations
              </div>
              <span className="flex h-[34px] items-center gap-[6px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line }}>
                <Filter className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} /> Date: <b className="font-medium">Last 60 days</b>
              </span>
              <span data-t="client-f" className="flex h-[34px] items-center gap-[6px] rounded-[6px] border px-[10px] text-[13px] transition-colors duration-300" style={{ borderColor: s.client !== 'All clients' ? T.blueHi : T.line, background: s.client !== 'All clients' ? T.blueSoft : '#fff' }}>
                Client: <b className="font-medium">{s.client}</b>
                <ChevronDown className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
              </span>
              <DropMenu open={s.menu} items={CLIENTS} hover={s.hover} value={s.client} style={{ left: 420, top: 40, width: 200 }} />
            </div>
            <div className="mt-[12px] overflow-hidden rounded-[8px] border bg-white" style={{ borderColor: T.line }}>
              <div className="grid grid-cols-[90px_140px_1fr_110px_100px_100px_240px] px-[16px] py-[10px] text-[11px] font-medium tracking-[.05em] uppercase" style={{ background: '#FCFBFA', color: T.muted }}>
                {['No', 'Client', 'Subject', 'Date', 'Amount', 'Status', 'Client activity'].map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
              {rows.map((q) => {
                const on = inTab(q) && inClient(q);
                return (
                  <div key={q.no} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-[90px_140px_1fr_110px_100px_100px_240px] items-center border-t px-[16px] py-[11px] text-[13px]" style={{ borderColor: T.line, opacity: on ? 1 : 0, transition: 'opacity .35s ease' }}>
                        <span className="font-medium">{q.no}</span>
                        <span>{q.client}</span>
                        <span className="truncate pr-[10px]" style={{ color: T.text }}>
                          {q.subject}
                        </span>
                        <span style={{ color: T.text }}>{q.date}</span>
                        <span className="tabular-nums">{q.amt}</span>
                        <span>
                          <StatusChip s={q.st} />
                        </span>
                        <span className="flex items-center gap-[8px] text-[12.5px]" style={{ color: q.st === 'Viewed' ? '#6D28D9' : T.muted }}>
                          {q.seen && <Eye className="size-[14px] shrink-0" strokeWidth={1.9} />}
                          <span className="truncate">{q.seen ?? '—'}</span>
                          {q.follow && (
                            <span
                              data-t="remind"
                              className="ml-auto flex shrink-0 items-center gap-[4px] rounded-[6px] px-[7px] py-[3px] text-[11.5px] font-medium transition-colors duration-300"
                              style={s.reminded ? { background: T.greenSoft, color: '#15803D' } : { background: T.amberSoft, color: '#B45309' }}
                            >
                              {s.reminded ? <Check className="size-[11px]" strokeWidth={2.6} /> : <Bell className="size-[11px]" strokeWidth={2.2} />}
                              {s.reminded ? 'Sent' : 'Follow up'}
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AppShell>

        <Toast on={!!s.toast} style={{ right: 28, bottom: 28 }}>
          {s.toast?.startsWith('Follow') ? <Send className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} /> : <Eye className="size-[16px]" style={{ color: '#6D28D9' }} strokeWidth={2} />}
          {s.toast ?? ' '}
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 2. Build a quote ── */

type BdState = { rows: QRow[]; addPressed: boolean; discFocus: boolean; disc: string; taxMenu: boolean; tax: number; hover?: string; curMenu: boolean; cur: Cur; dup: boolean; toast: boolean };
const BD_START: BdState = {
  rows: BASE_ROWS.map((r, i) => ({ ...r, on: i < 2 })),
  addPressed: false,
  discFocus: false,
  disc: '',
  taxMenu: false,
  tax: 0,
  curMenu: false,
  cur: 'USD',
  dup: false,
  toast: false,
};
const BD_DONE: BdState = { ...BD_START, rows: BASE_ROWS.map((r) => ({ ...r, on: true })), disc: '10', tax: 8, cur: 'EUR' };

/** The quote editor: a line is added, a discount and VAT are applied and the totals follow, then the currency changes and the quote is duplicated. */
export function QuoteBuildScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BdState>(BD_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<BdState>) => setS((o) => ({ ...o, ...p }));
  const row = (p: Partial<QRow>) => setS((o) => ({ ...o, rows: o.rows.map((r, k) => (k === 2 ? { ...r, ...p } : r)) }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'add-line');
      set({ addPressed: true });
      await k.wait(150);
      set({ addPressed: false });
      row({ on: true, typedName: '', typedRate: '0', caret: 'name' });
      await k.wait(450);
      await k.type((v) => row({ typedName: v }), BASE_ROWS[2].name, 32);
      row({ caret: 'rate', typedRate: '' });
      await k.wait(200);
      await k.type((v) => row({ typedRate: v }), '1800', 130);
      row({ caret: undefined, typedName: undefined, typedRate: undefined });
      await k.wait(600);
      await clickOn(k, root, setCur, 'disc');
      set({ discFocus: true });
      await k.wait(200);
      await k.type((v) => set({ disc: v }), '10', 160);
      set({ discFocus: false });
      await k.wait(700);
      await clickOn(k, root, setCur, 'tax');
      set({ taxMenu: true });
      await k.wait(450);
      await clickOn(k, root, setCur, 'tax-8', { travel: 420 });
      set({ hover: 'tax-8' });
      await k.wait(150);
      set({ taxMenu: false, hover: undefined, tax: 8 });
      await k.wait(800);
      await clickOn(k, root, setCur, 'qcur');
      set({ curMenu: true });
      await k.wait(450);
      await clickOn(k, root, setCur, 'qcur-EUR', { travel: 420 });
      set({ hover: 'qcur-EUR' });
      await k.wait(150);
      set({ curMenu: false, hover: undefined, cur: 'EUR' });
      await k.wait(900);
      await clickOn(k, root, setCur, 'dup');
      set({ dup: true });
      await k.wait(600);
      set({ dup: false, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(BD_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(BD_DONE),
      loopDelay: 400,
    },
  );

  const discount = Number(s.disc) || 0;
  const curLabel = s.cur === 'USD' ? 'US dollar (USD) $' : 'Euro (EUR) €';

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Quotations', 'QT-0019', 'Edit']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title="Edit quotation" status="Draft">
              <Btn t="dup" pressed={s.dup}>
                {s.dup ? <Spinner size={13} /> : <Copy className="size-[14px]" strokeWidth={1.8} />} Duplicate
              </Btn>
              <Btn kind="primary">Save Changes</Btn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[32px]">
              <div className="relative">
                <Fit s={0.83}>
                  <QuoteDoc rows={s.rows} discount={discount} tax={s.tax} cur={s.cur} />
                </Fit>
                <span
                  data-t="add-line"
                  className="absolute left-[27px] flex items-center gap-[5px] rounded-[6px] border bg-white px-[10px] py-[5px] text-[12.5px] font-medium transition-transform duration-150"
                  style={{ top: 345, borderColor: T.line, color: T.blue, transform: s.addPressed ? 'scale(.95)' : undefined, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}
                >
                  <Plus className="size-[13px]" strokeWidth={2} /> Add line item
                </span>
              </div>
              <div className="w-[380px] shrink-0">
                <Panel title="Pricing">
                  <Label>Currency</Label>
                  <div className="relative">
                    <Box t="qcur" focus={s.curMenu}>
                      {curLabel}
                      <ChevronDown className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    </Box>
                    <DropMenu
                      open={s.curMenu}
                      items={[
                        { t: 'qcur-USD', label: 'US dollar (USD) $' },
                        { t: 'qcur-EUR', label: 'Euro (EUR) €' },
                        { t: 'qcur-GBP', label: 'British pound (GBP) £' },
                      ]}
                      hover={s.hover}
                      value={curLabel}
                      style={{ left: 0, right: 0, top: 44 }}
                    />
                  </div>
                  <Label>Discount</Label>
                  <div className="flex gap-[8px]">
                    <Box t="disc" focus={s.discFocus} style={{ flex: 1 }}>
                      <span style={{ color: s.disc ? T.ink : T.faint }}>{s.disc || '0'}</span>
                      <Caret on={s.discFocus} />
                      <span className="ml-auto" style={{ color: T.muted }}>
                        %
                      </span>
                    </Box>
                    <div className="flex rounded-[7px] p-[3px]" style={{ background: T.soft }}>
                      {['%', 'Fixed'].map((k, i) => (
                        <span key={k} className="flex h-[32px] items-center rounded-[5px] px-[12px] text-[12.5px] font-medium" style={i === 0 ? { background: '#fff', color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.1)' } : { color: T.muted }}>
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Label>Tax</Label>
                  <div className="relative">
                    <Box t="tax" focus={s.taxMenu}>
                      <span style={{ color: s.tax ? T.ink : T.faint }}>{s.tax ? `VAT ${s.tax}%` : 'No tax'}</span>
                      <ChevronDown className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    </Box>
                    <DropMenu
                      open={s.taxMenu}
                      items={[
                        { t: 'tax-0', label: 'No tax' },
                        { t: 'tax-5', label: 'GST 5%' },
                        { t: 'tax-8', label: 'VAT 8%' },
                        { t: 'tax-20', label: 'VAT 20%' },
                      ]}
                      hover={s.hover}
                      value={s.tax ? `VAT ${s.tax}%` : 'No tax'}
                      style={{ left: 0, right: 0, top: 44 }}
                    />
                  </div>
                  <p className="mt-[16px] flex items-center gap-[8px] rounded-[8px] px-[12px] py-[9px] text-[12.5px]" style={{ background: T.blueSoft, color: T.blueText }}>
                    <CheckCircle2 className="size-[14px] shrink-0" strokeWidth={2} />
                    Totals, discount and tax are calculated for you
                  </p>
                </Panel>
              </div>
            </div>
          </div>
        </AppShell>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <Copy className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />
          Duplicated as QT-0020 for a similar project
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 3. Your brand ── */

const BRAND = [
  { t: 'bc-indigo', c: INDIGO },
  { t: 'bc-teal', c: '#0D9488' },
  { t: 'bc-rose', c: '#E11D48' },
  { t: 'bc-amber', c: '#D97706' },
  { t: 'bc-ink', c: '#312E2B' },
];

type BrState = { logo: boolean; uploading: boolean; color: string; variant: number; tpl: number; sig: boolean; preview: boolean };
const BR_START: BrState = { logo: false, uploading: false, color: '#312E2B', variant: 1, tpl: 1, sig: false, preview: false };
const BR_DONE: BrState = { ...BR_START, logo: true, color: '#0D9488', variant: 0, tpl: 3, sig: true };

function Thumb({ v, color, on, t }: { v: number; color: string; on: boolean; t: string }) {
  const kind = v % 3;
  return (
    <div data-t={t} className="h-[74px] overflow-hidden rounded-[6px] bg-white p-[6px] transition-shadow duration-300" style={{ boxShadow: on ? `0 0 0 2px ${T.blueHi}` : `0 0 0 1px ${T.line}` }}>
      <div className="relative h-full">
        {kind === 0 && <div className="h-[16px] rounded-[2px]" style={{ background: color }} />}
        {kind === 1 && <div className="h-[16px] border-b-2" style={{ borderColor: color }} />}
        {kind === 2 && <div className="absolute inset-y-0 left-0 w-[4px]" style={{ background: color }} />}
        <div className={`mt-[6px] flex flex-col gap-[4px] ${kind === 2 ? 'pl-[8px]' : ''}`}>
          {[80, 60, 90, 50].map((w, i) => (
            <span key={i} className="h-[4px] rounded-full" style={{ width: `${w}%`, background: i === 3 ? color + '55' : T.soft }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Branding: the logo is uploaded, a theme colour and template are picked, a signature is drawn, and the preview shows the client's view. */
export function QuoteBrandScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BrState>(BR_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<BrState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'upload');
      set({ uploading: true });
      await k.wait(700);
      set({ uploading: false, logo: true });
      await k.wait(800);
      await clickOn(k, root, setCur, 'bc-teal');
      set({ color: '#0D9488' });
      await k.wait(800);
      await clickOn(k, root, setCur, 'tpl-3');
      set({ tpl: 3, variant: 0 });
      await k.wait(900);
      await clickOn(k, root, setCur, 'sign');
      set({ sig: true });
      await k.wait(1700);
      await clickOn(k, root, setCur, 'preview');
      set({ preview: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(BR_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(BR_DONE),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Quotations', 'Settings', 'Branding']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title="Quotation branding">
              <Btn t="preview" kind={s.preview ? 'soft' : 'outline'}>
                <Eye className="size-[14px]" strokeWidth={1.8} /> Preview as client
              </Btn>
              <Btn kind="primary">Save branding</Btn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[32px]">
              <div className="w-[420px] shrink-0">
                <Panel title="Your brand">
                  <Label>Logo</Label>
                  <div className="flex items-center gap-[12px] rounded-[8px] border border-dashed px-[12px] py-[10px]" style={{ borderColor: '#CFCBC4' }}>
                    <span className="flex size-[42px] items-center justify-center rounded-[8px]" style={{ background: s.logo ? '#fff' : T.soft, boxShadow: s.logo ? `0 0 0 1px ${T.line}` : undefined }}>
                      {s.logo ? <WorkspaceMark size={30} /> : <Upload className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />}
                    </span>
                    <span className="flex-1 leading-[1.35]">
                      <span className="block font-medium">{s.logo ? 'brightline-logo.svg' : 'Upload your logo'}</span>
                      <span className="block text-[12px]" style={{ color: T.muted }}>
                        {s.logo ? 'Added to every quote' : 'SVG or PNG, up to 2 MB'}
                      </span>
                    </span>
                    <Btn t="upload" h={32} pressed={s.uploading}>
                      {s.uploading ? <Spinner size={13} /> : s.logo ? 'Replace' : 'Upload'}
                    </Btn>
                  </div>
                  <Label>Theme color</Label>
                  <div className="flex gap-[12px] pl-[2px]">
                    {BRAND.map((b) => (
                      <Swatch key={b.t} t={b.t} c={b.c} on={s.color === b.c} />
                    ))}
                  </div>
                  <Label>
                    Template <span className="font-normal" style={{ color: T.muted }}>· 9 designs</span>
                  </Label>
                  <div className="grid grid-cols-5 gap-[8px]">
                    {Array.from({ length: 9 }, (_, i) => (
                      <Thumb key={i} v={i} color={s.color} on={s.tpl === i} t={`tpl-${i}`} />
                    ))}
                  </div>
                  <Label>Signature</Label>
                  <div className="flex items-center gap-[10px] rounded-[8px] border px-[12px] py-[9px]" style={{ borderColor: T.line }}>
                    <PenLine className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    <span className="flex-1">{s.sig ? 'Signed by Emma Wilson' : 'No signature yet'}</span>
                    <Btn t="sign" h={32} kind={s.sig ? 'soft' : 'outline'}>
                      {s.sig ? <Check className="size-[13px]" strokeWidth={2.2} /> : <PenLine className="size-[13px]" strokeWidth={1.8} />}
                      {s.sig ? 'Added' : 'Draw signature'}
                    </Btn>
                  </div>
                </Panel>
              </div>
              <div className="relative">
                <Fit s={0.83}>
                  <QuoteDoc rows={BASE_ROWS} discount={10} tax={8} color={s.color} logo={s.logo} sig={s.sig} variant={s.variant} />
                </Fit>
                <div className="absolute top-[-8px] right-[-10px] flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12px] font-medium" style={{ boxShadow: '0 4px 14px rgba(30,27,22,.14)', color: T.blue, ...rise(s.preview, -6) }}>
                  <Eye className="size-[13px]" strokeWidth={2} /> Exactly what Maya will see
                </div>
              </div>
            </div>
          </div>
        </AppShell>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 4. Convert to invoice ── */

const MOVES = ['Client: Acme Corp · Maya Collins', '3 line items & rates', '10% discount and VAT 8%', 'Total $9,914.40'];

type CvState = { accepted: boolean; pressed: boolean; converting: boolean; moved: number; invoice: boolean; share?: string; toast: boolean };
const CV_START: CvState = { accepted: false, pressed: false, converting: false, moved: 0, invoice: false, toast: false };
const CV_DONE: CvState = { ...CV_START, accepted: true, moved: MOVES.length, invoice: true, share: 'email' };

/** The client accepts; one click turns the quote into an invoice with everything carried over, ready to share. */
export function QuoteConvertScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<CvState>(CV_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<CvState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(1100);
      set({ accepted: true });
      await k.wait(1300);
      await clickOn(k, root, setCur, 'to-invoice');
      set({ pressed: true });
      await k.wait(150);
      set({ pressed: false, converting: true });
      for (let i = 1; i <= MOVES.length; i++) {
        await k.wait(380);
        set({ moved: i });
      }
      await k.wait(500);
      set({ converting: false, invoice: true });
      await k.wait(1100);
      await clickOn(k, root, setCur, 'share-email');
      set({ share: 'email', toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(CV_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(CV_DONE),
      loopDelay: 400,
    },
  );

  const working = s.converting || (s.moved > 0 && !s.invoice);

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={s.invoice ? ['Invoices', 'INV-1049'] : ['Quotations', 'QT-0019']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title={s.invoice ? 'Invoice INV-1049' : 'Quotation QT-0019'} status={s.invoice ? 'Draft' : s.accepted ? 'Accepted' : 'Sent'}>
              <Btn>
                <FileDown className="size-[14px]" strokeWidth={1.8} /> PDF
              </Btn>
              <Btn t="to-invoice" kind={s.invoice ? 'soft' : 'primary'} pressed={s.pressed} style={{ opacity: s.accepted ? 1 : 0.5, transition: 'opacity .3s' }}>
                {s.invoice ? <Check className="size-[14px]" strokeWidth={2.2} /> : <ReceiptText className="size-[14px]" strokeWidth={1.9} />}
                {s.invoice ? 'Converted' : 'Convert to invoice'}
              </Btn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[32px]">
              <Fit s={0.83} style={{ transition: 'opacity .25s', opacity: working && s.moved === MOVES.length ? 0.6 : 1 }}>
                <QuoteDoc rows={BASE_ROWS} discount={10} tax={8} sig stamp={s.accepted && !s.invoice} kind={s.invoice ? 'Invoice' : 'Quotation'} no={s.invoice ? 'INV-1049' : 'QT-0019'} />
              </Fit>
              <div className="flex w-[400px] shrink-0 flex-col gap-[14px]">
                <Panel title="Activity">
                  <div className="mt-[12px] flex flex-col gap-[10px]">
                    {[
                      { on: s.invoice, I: ReceiptText, c: T.blueHi, t: 'Converted to invoice INV-1049', d: 'Nothing re-entered · just now' },
                      { on: s.accepted, I: CheckCircle2, c: T.green, t: 'Accepted by Maya Collins', d: 'Signed online · just now' },
                      { on: true, I: Eye, c: T.muted, t: 'Viewed by Maya Collins', d: 'Today, 10:02 AM' },
                      { on: true, I: Send, c: T.muted, t: 'Sent to maya@acme.co', d: 'Jan 05, 9:40 AM' },
                    ].map((f) => (
                      <Expand key={f.t} on={f.on}>
                        <div className="flex gap-[10px]" style={rise(f.on, 6)}>
                          <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: f.c === T.muted ? T.soft : f.c, color: f.c === T.muted ? T.muted : '#fff' }}>
                            <f.I className="size-[12px]" strokeWidth={2.2} />
                          </span>
                          <div className="text-[12.5px] leading-[1.35]">
                            <p className="font-medium">{f.t}</p>
                            <p className="text-[11.5px]" style={{ color: T.muted }}>
                              {f.d}
                            </p>
                          </div>
                        </div>
                      </Expand>
                    ))}
                  </div>
                </Panel>
                <Expand on={s.moved > 0}>
                  <Panel title={s.invoice ? 'Invoice ready' : 'Creating invoice…'}>
                    <div className="mt-[10px] flex flex-col gap-[6px]">
                      {MOVES.map((m, i) => {
                        const done = s.moved > i;
                        return (
                          <div key={m} className="flex items-center gap-[10px] rounded-[8px] px-[12px] py-[8px] text-[12.5px] transition-colors duration-300" style={{ background: done ? T.greenSoft : T.bg }}>
                            <ArrowRight className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.9} />
                            {m}
                            <span className="ml-auto flex size-[18px] items-center justify-center rounded-full" style={{ background: done ? T.green : 'transparent', border: done ? undefined : `1.5px solid ${T.line}` }}>
                              {done && <Check className="size-[11px] text-white" strokeWidth={3} />}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <Expand on={s.invoice}>
                      <p className="mt-[14px] mb-[8px] text-[12.5px] font-medium" style={{ color: T.muted }}>
                        SHARE
                      </p>
                      <div className="flex gap-[8px]">
                        {[
                          { k: 'email', I: Mail, l: 'Email' },
                          { k: 'pdf', I: FileText, l: 'PDF' },
                          { k: 'link', I: Link2, l: 'Public link' },
                        ].map(({ k, I, l }) => (
                          <span
                            key={k}
                            data-t={`share-${k}`}
                            className="flex h-[36px] flex-1 items-center justify-center gap-[6px] rounded-[6px] border text-[13px] font-medium transition-colors duration-300"
                            style={s.share === k ? { background: T.blue, color: '#fff', borderColor: 'transparent' } : { borderColor: T.line, background: '#fff' }}
                          >
                            <I className="size-[14px]" strokeWidth={1.9} /> {l}
                          </span>
                        ))}
                      </div>
                    </Expand>
                  </Panel>
                </Expand>
              </div>
            </div>
          </div>
        </AppShell>

        <div className="absolute right-[28px] bottom-[28px] flex items-center gap-[8px] rounded-[10px] bg-white px-[14px] py-[10px] text-[13px]" style={{ boxShadow: '0 10px 30px rgba(30,27,22,.16)', ...rise(s.accepted && !s.invoice, -8) }}>
          <Avatar l="M" size={24} bg="#E0EBFF" fg="#1D4ED8" />
          <span>
            <b className="font-semibold">Maya Collins</b> accepted the quote
          </span>
        </div>
        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <Send className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />
          Invoice INV-1049 emailed to Maya Collins
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
