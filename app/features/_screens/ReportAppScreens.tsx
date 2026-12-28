'use client';

import { useId, type CSSProperties, type ReactNode } from 'react';
import { Bookmark, Calendar, ChevronDown, ChevronRight, ChevronsUpDown, Download, PanelLeftClose, Search, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { CARD, P, Stage, pa, scrolled } from './PortalAppParts';
import { Rail } from './EmailAppScreens';
import { GROW, line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { POP } from './ProjectAppScreens';
import { ADMIN } from './WorkflowAppScreens';

/*
 * Reporting hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * Reports page with its report list, date range menu and search, and the Revenue Summary, Project
 * Health, Service Revenue Breakdown and Team Workload Distribution reports. The charts keep the
 * live page's own colours, scales and spacing. Clients, people and figures are samples.
 */

const INDIGO = '#6366F1';
const GREEN = '#22C55E';
const AMBER = '#F59E0B';
const RED = '#EF4444';
const SLATE = '#94A3B8';
const SERIES = [INDIGO, GREEN, AMBER, RED, '#8B5CF6', '#06B6D4'];
/** Width of the report body with the main menu collapsed, and of one of its two columns. */
const FULL = 1232;
const HALF = 604;
const RIGHT = 648;
const DRAW = 'cubic-bezier(.3,.1,.25,1)';
const CHART = `${GROW}@keyframes rp-pie{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}@keyframes rp-pulse{50%{opacity:.5}}`;

/* ── The list of reports ── */

type Slug = 'revenue' | 'health' | 'services' | 'workload';
const NAMES: Record<Slug, string> = { revenue: 'Revenue Summary', health: 'Project Health', services: 'Service Revenue Breakdown', workload: 'Team Workload Distribution' };
const FINANCE = ['Revenue Summary', 'Invoice Summary', 'Recurring Revenue (MRR/ARR)', 'Payment Gateway Performance', 'Tax Report', 'Discount & Coupon Impact', 'Quotation / Estimate Funnel', 'Outstanding Invoices', 'Cash Flow'];
const SHUT = ['Invoice', 'Projects', 'Leads', 'Deals', 'Clients', 'Service Catalog', 'Support', 'Meetings', 'Emails Inbox', 'WhatsApp', 'Forms', 'Documents', 'Automation', 'Team'];
/** What each search finds, by group. */
const FOUND: Record<string, [string, string[]][]> = {
  health: [['Projects', ['Project Health', 'Project Overview']]],
  service: [
    ['Clients', ['Customer Lifetime Value']],
    ['Service Catalog', ['Service Order Summary', 'Service Revenue Breakdown', 'Recurring Service Revenue']],
  ],
  workload: [
    ['Projects', ['Resource Utilization']],
    ['Team', ['Team Workload Distribution']],
  ],
};

function Groups({ q, active, hot }: { q: string; active: Slug; hot: string | null }) {
  const hit = q ? (Object.entries(FOUND).find(([k]) => q.length > 2 && k.startsWith(q))?.[1] ?? null) : null;
  const open: [string, string[]][] = hit ?? [['Finance', FINANCE]];
  return (
    <div className="absolute top-[97px] left-0 w-[255px]">
      {open.map(([g, items]) => (
        <div key={g}>
          <div className="flex h-[30px] items-center justify-between px-4 text-[12px] font-semibold tracking-[.05em] uppercase" style={muted}>
            {g}
            {!hit && <ChevronDown size={12} strokeWidth={2} />}
          </div>
          <div className="space-y-0.5 px-2 pb-1">
            {items.map((n) => {
              const on = n === NAMES[active];
              return (
                <div key={n} data-t={`r-${n}`} className="flex h-[31.5px] items-center rounded-md px-2 text-[13px] whitespace-nowrap" style={{ background: on ? pa(10) : hot === n ? K.soft : undefined, color: on ? P : undefined, fontWeight: on ? 500 : 400 }}>
                  {n}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {!hit &&
        SHUT.map((g) => (
          <div key={g} className="flex h-[30px] items-center justify-between px-4 text-[12px] font-semibold tracking-[.05em] uppercase" style={muted}>
            {g}
            <ChevronRight size={12} strokeWidth={2} />
          </div>
        ))}
    </div>
  );
}

const Side = ({ q, typing, active, hot }: { q: string; typing: boolean; active: Slug; hot: string | null }) => (
  <At x={72} y={73} w={256} h={883} className="overflow-hidden border-r" style={{ ...line, background: K.bg }}>
    <Groups q={q} active={active} hot={hot} />
    <At x={0} y={0} w={255} h={89} className="border-b" style={{ ...line, background: K.bg }}>
      <At x={16} y={14} className="text-[14px] leading-5 font-semibold">
        Reports
      </At>
      <At x={219} y={16} style={muted}>
        <PanelLeftClose size={16} strokeWidth={2} />
      </At>
      <At x={12} y={44} w={231} h={32} t="search" className="flex items-center gap-2 rounded-md border bg-white px-[9px] text-[14px]" style={{ borderColor: typing ? P : K.line, boxShadow: INPUT_SHADOW }}>
        <Search size={14} strokeWidth={2} style={muted} />
        <span className="flex-1 whitespace-nowrap" style={q || typing ? undefined : muted}>
          {q || (typing ? '' : 'Search reports...')}
          {typing && <Caret />}
        </span>
        {q && (
          <span data-t="clear" style={muted}>
            <X size={14} strokeWidth={2} />
          </span>
        )}
      </At>
    </At>
  </At>
);

/* ── The bar above a report ── */

type Period = 'This Month' | 'This Year';
const DATES: Record<Period, string> = { 'This Month': '2026-12-01 → 2026-12-31', 'This Year': '2026-01-01 → 2026-12-31' };
const RANGES = ['Always', 'Today', 'This Week', 'This Month', 'This Year'];
const tool = 'flex h-8 items-center gap-1.5 rounded-md border bg-white px-3 text-[14px] font-medium whitespace-nowrap';

const DateField = () => (
  <div className="mx-1 mb-1.5 flex h-8 items-center gap-6 rounded-md border bg-white px-3 text-[14px]" style={{ ...line, boxShadow: INPUT_SHADOW }}>
    mm/dd/yyyy
    <Calendar size={13} strokeWidth={2} />
  </div>
);

const Head = ({ shown, dates, period, menu, hot }: { shown: Slug; dates: Period; period: Period; menu: boolean; hot: string | null }) => (
  <At x={328} y={73} w={1272} h={65} className="z-[4] border-b" style={{ ...line, background: K.bg }}>
    <At x={20} y={12} className="text-[14px] leading-5 font-semibold whitespace-nowrap">
      {NAMES[shown]}
    </At>
    <At x={20} y={34} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
      {DATES[dates]}
    </At>
    <div className="absolute top-4 right-5 flex gap-2">
      <span data-t="period" className={`relative ${tool}`} style={line}>
        <Calendar size={16} strokeWidth={2} />
        {period}
        <ChevronDown size={16} strokeWidth={2} />
        {menu && (
          <div className="absolute top-9 right-0 h-[357px] w-64 rounded-md border p-2 font-normal" style={POP}>
            <div className="space-y-0.5">
              {RANGES.map((r) => (
                <div key={r} data-t={`p-${r}`} className="flex h-9 items-center rounded-md px-3" style={r === period ? { background: K.soft, color: P, fontWeight: 500 } : { background: hot === r ? K.soft : undefined }}>
                  {r}
                </div>
              ))}
            </div>
            <div className="mt-2 border-t pt-2" style={line}>
              <div className="mb-2 px-3 text-[12px] leading-[18px] font-medium" style={muted}>
                Custom Range
              </div>
              <DateField />
              <DateField />
              <div className="mx-1 flex h-8 items-center justify-center rounded-md font-medium opacity-50" style={{ background: P, color: K.onPri }}>
                Apply
              </div>
            </div>
          </div>
        )}
      </span>
      <span className={tool} style={line}>
        <Bookmark size={16} strokeWidth={2} />
        Save
      </span>
      <span className={tool} style={line}>
        <Download size={16} strokeWidth={2} />
        Export CSV
      </span>
    </div>
  </At>
);

/* ── Charts ── */

const Svg = ({ w, h, children }: { w: number; h: number; children: ReactNode }) => (
  <svg width={w} height={h} className="absolute top-0 left-0" style={{ fontSize: 11 }}>
    {children}
  </svg>
);
const Grid = (p: { x1: number; y1: number; x2: number; y2: number }) => <line {...p} stroke={K.line} strokeDasharray="3 3" />;
const Axis = (p: { x1: number; y1: number; x2: number; y2: number }) => <line {...p} stroke={K.muted} />;
const Text = ({ x, y, end, side, children }: { x: number; y: number; end?: boolean; side?: boolean; children: ReactNode }) => (
  <text x={x} y={y} dy={side ? '.355em' : '.71em'} textAnchor={end ? 'end' : 'middle'} fill={K.muted}>
    {children}
  </text>
);

/** A curve through the points that never overshoots them, as on the live chart. */
function smooth(pts: [number, number][]) {
  const n = pts.length;
  const slope = pts.slice(1).map(([x, y], i) => (y - pts[i][1]) / (x - pts[i][0]));
  const mid = pts.map((_, i) => {
    if (i === 0 || i === n - 1) return 0;
    const [a, b] = [slope[i - 1], slope[i]];
    return (Math.sign(a) + Math.sign(b)) * Math.min(Math.abs(a), Math.abs(b), Math.abs((a + b) / 2) / 2) || 0;
  });
  mid[0] = (3 * slope[0] - mid[1]) / 2;
  mid[n - 1] = (3 * slope[n - 2] - mid[n - 2]) / 2;
  return pts
    .slice(1)
    .map(([x, y], i) => {
      const [px, py] = pts[i];
      const d = (x - px) / 3;
      return `C${px + d},${py + d * mid[i]},${x - d},${y - d * mid[i + 1]},${x},${y}`;
    })
    .join('');
}

const TIP = 8;
function Trend({ data, ticks, tip }: { data: [string, number][]; ticks: number[]; tip: boolean }) {
  const id = useId().replace(/\W/g, '');
  const top = ticks[ticks.length - 1];
  const step = (FULL - 70) / (data.length - 1);
  const pts = data.map(([, v], i): [number, number] => [65 + i * step, 165 - (v / top) * 160]);
  const d = `M${pts[0]}${smooth(pts)}`;
  const at = pts[Math.min(TIP, pts.length - 1)];
  const [day, amount] = data[Math.min(TIP, data.length - 1)];
  return (
    <>
      <Svg w={FULL} h={200}>
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={INDIGO} stopOpacity={0.15} />
            <stop offset="95%" stopColor={INDIGO} stopOpacity={0} />
          </linearGradient>
          <clipPath id={`c${id}`}>
            <rect x={63} y={0} width={FULL - 63} height={170} style={{ transformOrigin: '63px 0', animation: `rp-x 1.3s ${DRAW}` }} />
          </clipPath>
        </defs>
        {ticks.map((v) => {
          const y = 165 - (v / top) * 160;
          return (
            <g key={v}>
              <Grid x1={65} y1={y} x2={FULL - 5} y2={y} />
              <Axis x1={59} y1={y} x2={65} y2={y} />
              <Text x={57} y={Math.max(y, 8)} end side>
                ${v}
              </Text>
            </g>
          );
        })}
        {pts.map(([x], i) => (
          <g key={x}>
            <Grid x1={x} y1={5} x2={x} y2={165} />
            <Axis x1={x} y1={165} x2={x} y2={171} />
            <Text x={i === pts.length - 1 ? FULL : x} y={173} end={i === pts.length - 1}>
              {data[i][0]}
            </Text>
          </g>
        ))}
        <Axis x1={65} y1={5} x2={65} y2={165} />
        <Axis x1={65} y1={165} x2={FULL - 5} y2={165} />
        <g clipPath={`url(#c${id})`}>
          <path d={`${d}L${FULL - 5},165L65,165Z`} fill={`url(#g${id})`} />
          <path d={d} fill="none" stroke={INDIGO} strokeWidth={2} />
        </g>
        {tip && (
          <>
            <line x1={at[0]} y1={5} x2={at[0]} y2={165} stroke="#ccc" />
            <circle cx={at[0]} cy={at[1]} r={4} fill={INDIGO} stroke="#fff" strokeWidth={2} />
          </>
        )}
      </Svg>
      <At x={at[0] - 4} y={at[1] + 20} w={8} h={8} t="spot" />
      {tip && (
        <At x={at[0] + 10} y={5} h={78} className="z-10 rounded-lg border p-2.5 text-[16px] leading-6 whitespace-nowrap" style={{ ...line, background: CARD, animation: 'svc-fade .2s ease-out' }}>
          <div className="font-semibold">{day}</div>
          <div className="mt-1">Revenue : ${amount.toLocaleString('en-US')}</div>
        </At>
      )}
    </>
  );
}

type Slice = { l: string; n: number; c: string };
function Pie({ data, r }: { data: Slice[]; r: number }) {
  const id = useId().replace(/\W/g, '');
  const [cx, cy] = [HALF / 2, 100];
  const all = data.reduce((a, d) => a + d.n, 0);
  const on = (deg: number, rad: number): [number, number] => [cx + rad * Math.cos((deg * Math.PI) / 180), cy - rad * Math.sin((deg * Math.PI) / 180)];
  const len = Math.PI * r;
  const parts = data.map((d, i) => {
    const from = (data.slice(0, i).reduce((a, x) => a + x.n, 0) / all) * 360;
    return { ...d, from, to: from + (d.n / all) * 360 };
  });
  return (
    <Svg w={HALF} h={200}>
      <mask id={`m${id}`}>
        <circle cx={cx} cy={cy} r={r / 2} fill="none" stroke="#fff" strokeWidth={r + 2} strokeDasharray={len} transform={`translate(0 ${2 * cy}) scale(1 -1)`} style={{ '--len': len, animation: `rp-pie .9s ${DRAW}` } as CSSProperties} />
      </mask>
      <g mask={`url(#m${id})`}>
        {parts.map((p) => (
          <path key={p.l} d={`M${on(p.from, r)}A${r},${r},0,${p.to - p.from > 180 ? 1 : 0},0,${on(p.to, r)}L${cx},${cy}Z`} fill={p.c} stroke="#fff" />
        ))}
      </g>
      <g style={{ fontSize: 16, animation: 'svc-fade .3s ease-out .8s backwards' }}>
        {parts.map((p) => {
          const [x, y] = on((p.from + p.to) / 2, r + 20);
          return (
            <text key={p.l} x={x} y={y} textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="middle" fill={p.c}>
              {p.l} ({p.n})
            </text>
          );
        })}
      </g>
    </Svg>
  );
}

/** Upright bars, one per payment gateway. */
function Columns({ data, ticks }: { data: [string, number][]; ticks: number[] }) {
  const top = ticks[ticks.length - 1];
  const band = (HALF - 70) / data.length;
  return (
    <Svg w={HALF} h={200}>
      {ticks.map((v) => {
        const y = 165 - (v / top) * 160;
        return (
          <g key={v}>
            <Grid x1={65} y1={y} x2={HALF - 5} y2={y} />
            <Axis x1={59} y1={y} x2={65} y2={y} />
            <Text x={57} y={Math.max(y, 8)} end side>
              {v}
            </Text>
          </g>
        );
      })}
      {data.map(([l, v], i) => {
        const x = 65 + i * band;
        const h = (v / top) * 160;
        const w = band * 0.8;
        return (
          <g key={l}>
            <Grid x1={x + band / 2} y1={5} x2={x + band / 2} y2={165} />
            <Axis x1={x + band / 2} y1={165} x2={x + band / 2} y2={171} />
            <path
              d={`M${x + band * 0.1},165v${3 - h}q0,-3,3,-3h${w - 6}q3,0,3,3v${h - 3}Z`}
              fill={INDIGO}
              style={{ transformOrigin: '0 165px', animation: `rp-y .8s ${DRAW} ${i * 70}ms backwards` }}
            />
            <Text x={x + band / 2} y={173}>
              {l}
            </Text>
          </g>
        );
      })}
      <Grid x1={HALF - 5} y1={5} x2={HALF - 5} y2={165} />
      <Axis x1={65} y1={5} x2={65} y2={165} />
      <Axis x1={65} y1={165} x2={HALF - 5} y2={165} />
    </Svg>
  );
}

/** Bars lying down. One value per row takes the row's own colour; several are stacked in `colors` order. */
function Bars({ w, h, left, rows, ticks, colors, max = 26, foot = 0, flat, pre = '', post = '' }: { w: number; h: number; left: number; rows: [string, ...number[]][]; ticks: number[]; colors?: string[]; max?: number; foot?: number; flat?: boolean; pre?: string; post?: string }) {
  const base = h - 35 - foot;
  const top = ticks[ticks.length - 1];
  const x = (v: number) => left + (v / top) * (w - 5 - left);
  const band = (base - 5) / rows.length;
  const size = Math.min(max, Math.floor(band * 0.8));
  const gap = size === max ? (band - size) / 2 : band * 0.1;
  return (
    <Svg w={w} h={h}>
      {ticks.map((v, i) => {
        const last = i === ticks.length - 1;
        return (
          <g key={v}>
            <Grid x1={x(v)} y1={5} x2={x(v)} y2={base} />
            <Axis x1={x(v)} y1={base} x2={x(v)} y2={base + 6} />
            <Text x={last ? w : x(v)} y={base + 8} end={last}>
              {pre}
              {v}
              {post}
            </Text>
          </g>
        );
      })}
      {rows.map(([l, ...vals], i) => {
        const y = 5 + i * band + gap;
        const mid = 5 + (i + 0.5) * band;
        let from = 0;
        return (
          <g key={l}>
            <g style={{ transformOrigin: `${left}px 0`, animation: `rp-x .9s ${DRAW} ${i * 60}ms backwards` }}>
              {vals.map((v, j) => {
                const a = x(from);
                from += v;
                const b = x(from);
                const round = j === vals.length - 1 && !flat ? 4 : 0;
                if (!v) return null;
                return <path key={j} d={`M${a},${y}H${b - round}q${round},0,${round},${round}v${size - 2 * round}q0,${round},${-round},${round}H${a}Z`} fill={colors ? colors[j] : SERIES[i]} />;
              })}
            </g>
            <Axis x1={left - 6} y1={mid} x2={left} y2={mid} />
            <Text x={left - 8} y={mid} end side>
              {l}
            </Text>
          </g>
        );
      })}
      <Axis x1={left} y1={5} x2={left} y2={base} />
      <Axis x1={left} y1={base} x2={w - 5} y2={base} />
    </Svg>
  );
}

/* ── Pieces of a report ── */

const Title = ({ x = 20, y, children }: { x?: number; y: number; children: ReactNode }) => (
  <At x={x} y={y} className="text-[14px] leading-5 font-semibold whitespace-nowrap">
    {children}
  </At>
);

const Tiles = ({ y, items }: { y: number; items: [string, string | number][] }) => (
  <At x={20} y={y} w={FULL} className="grid grid-cols-4 gap-3">
    {items.map(([l, v]) => (
      <div key={l} className="h-[74.5px] rounded-lg border px-4 py-3" style={{ ...line, background: CARD }}>
        <div className="mb-1 text-[11px] leading-[16.5px] tracking-[.025em] uppercase" style={muted}>
          {l}
        </div>
        <div className="text-[20px] leading-7 font-semibold">{v}</div>
      </div>
    ))}
  </At>
);

function Table({ y, cols, rows, right }: { y: number; cols: [string, string][]; rows: string[][]; right?: boolean }) {
  const grid: CSSProperties = { ...line, gridTemplateColumns: cols.map((c) => c[1]).join(' ') };
  return (
    <At x={20} y={y} w={FULL} className="overflow-hidden rounded-lg border" style={{ ...line, background: CARD }}>
      <div className="grid h-[36.5px] items-center border-b px-3 text-[11px] font-medium tracking-[.025em] uppercase" style={{ ...grid, ...muted, background: K.soft }}>
        {cols.map(([l], i) => (
          <span key={l} className={right && i ? 'text-right' : ''}>
            {l}
          </span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r[0]} className="grid h-[37px] items-center border-b px-3 text-[14px] last:h-[36px] last:border-b-0" style={grid}>
          {r.map((c, i) => (
            <span key={i} className={right ? (i ? 'text-right font-medium' : '') : i ? '' : 'font-medium'}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </At>
  );
}

/* ── The four reports ── */

type Money = { sums: [string, string][]; trend: [string, number][]; ticks: number[]; status: Slice[]; paid: [string, number][]; count: number[]; clients: string[][]; aging: [string, number, string][] };
const slices = (paid: number, pending: number, overdue: number, draft: number): Slice[] => [
  { l: 'Paid', n: paid, c: GREEN },
  { l: 'Pending', n: pending, c: AMBER },
  { l: 'Overdue', n: overdue, c: RED },
  { l: 'Draft', n: draft, c: SLATE },
];
const MONEY: Record<Period, Money> = {
  'This Month': {
    sums: [
      ['Total Revenue', '$22100'],
      ['Invoice Revenue', '$8200'],
      ['Service Revenue', '$13900'],
      ['Outstanding', '$5400'],
    ],
    trend: [
      ['12-02', 1800],
      ['12-05', 2400],
      ['12-08', 1600],
      ['12-11', 3200],
      ['12-15', 2800],
      ['12-18', 3600],
      ['12-22', 2900],
      ['12-26', 3800],
    ],
    ticks: [0, 1000, 2000, 3000, 4000],
    status: slices(10, 3, 1, 1),
    paid: [
      ['stripe', 6],
      ['paypal', 3],
      ['bank', 1],
    ],
    count: [0, 2, 4, 6, 8],
    clients: [
      ['Northlane', '$6,400.00'],
      ['Lumen Labs', '$4,800.00'],
      ['Harbor & Pine', '$3,900.00'],
      ['Oakfield Dental', '$3,200.00'],
      ['Brightside Cafe', '$2,100.00'],
    ],
    aging: [
      ['0–30', 1, '$950.00'],
      ['30–60', 0, '$0.00'],
      ['60–90', 0, '$0.00'],
      ['90plus', 0, '$0.00'],
    ],
  },
  'This Year': {
    sums: [
      ['Total Revenue', '$166400'],
      ['Invoice Revenue', '$59700'],
      ['Service Revenue', '$106700'],
      ['Outstanding', '$12450'],
    ],
    trend: [
      ['01-15', 8200],
      ['02-15', 9600],
      ['03-15', 9100],
      ['04-15', 11800],
      ['05-15', 12700],
      ['06-15', 11900],
      ['07-15', 14200],
      ['08-15', 15500],
      ['09-15', 14900],
      ['10-15', 17600],
      ['11-15', 18800],
      ['12-15', 22100],
    ],
    ticks: [0, 6000, 12000, 18000, 24000],
    status: slices(64, 9, 4, 3),
    paid: [
      ['stripe', 38],
      ['paypal', 17],
      ['bank', 9],
    ],
    count: [0, 10, 20, 30, 40],
    clients: [
      ['Northlane', '$42,000.00'],
      ['Harbor & Pine', '$35,500.00'],
      ['Lumen Labs', '$29,000.00'],
      ['Oakfield Dental', '$22,500.00'],
      ['Brightside Cafe', '$16,000.00'],
    ],
    aging: [
      ['0–30', 2, '$4,200.00'],
      ['30–60', 1, '$1,800.00'],
      ['60–90', 1, '$950.00'],
      ['90plus', 0, '$0.00'],
    ],
  },
};

function Revenue({ d, tip }: { d: Money; tip: boolean }) {
  return (
    <>
      <Tiles y={20} items={d.sums} />
      <Title y={118.5}>Revenue Trend</Title>
      <At x={20} y={150.5}>
        <Trend data={d.trend} ticks={d.ticks} tip={tip} />
      </At>
      <Title y={374.5}>Invoice by Status</Title>
      <At x={20} y={406.5}>
        <Pie data={d.status} r={70} />
      </At>
      <Title x={RIGHT} y={374.5}>
        Payment Gateways
      </Title>
      <At x={RIGHT} y={406.5}>
        <Columns data={d.paid} ticks={d.count} />
      </At>
      <Title y={630.5}>Top Clients</Title>
      <Table
        y={662.5}
        right
        cols={[
          ['Client', '1fr'],
          ['Total Paid', '1fr'],
        ]}
        rows={d.clients}
      />
      <Title y={909.5}>Overdue Aging</Title>
      <At x={20} y={941.5} w={FULL} className="grid grid-cols-4 gap-3">
        {d.aging.map(([l, n, v]) => (
          <div key={l} className="h-[88.5px] rounded-lg border p-3" style={{ ...line, background: CARD }}>
            <div className="mb-1 text-[11px] leading-[16.5px]" style={muted}>
              {l} days
            </div>
            <div className="text-[16px] leading-6 font-semibold">{n} Invoices</div>
            <div className="text-[12px] leading-[18px]" style={muted}>
              {v}
            </div>
          </div>
        ))}
      </At>
    </>
  );
}

const Filter = ({ x, l, v, up }: { x: number; l: string; v: string; up?: boolean }) => {
  const Arrow = up ? ChevronsUpDown : ChevronDown;
  return (
    <At x={x} y={20} className="flex h-10 items-center gap-2 text-[12px] font-medium whitespace-nowrap" style={muted}>
      {l}
      <span className="flex h-10 w-[200px] items-center justify-between rounded-md border bg-white px-3 text-[14px] font-normal" style={{ ...line, color: up ? K.muted : K.fg, paddingLeft: up ? 16 : 12 }}>
        {v}
        <Arrow size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
      </span>
    </At>
  );
};

const Rate = ({ l, v, c }: { l: string; v: number; c: string }) => (
  <div>
    <div className="mb-1 flex justify-between text-[14px] leading-5">
      {l}
      <span className="font-semibold" style={{ color: c }}>
        {v}%
      </span>
    </div>
    <div className="h-2 overflow-hidden rounded-full" style={{ background: K.line }}>
      <div className="h-full origin-left rounded-full" style={{ width: `${v}%`, background: c, animation: `rp-x .9s ${DRAW}` }} />
    </div>
  </div>
);

const Health = () => (
  <>
    <Filter x={20} l="Filter by Program" v="All Programs" up />
    <Filter x={338} l="Filter by Category" v="All Categories" />
    <Tiles
      y={76}
      items={[
        ['Total Projects', 24],
        ['Completed', 9],
        ['Overdue', 2],
        ['Completion Rate', '38%'],
      ]}
    />
    <Title y={174.5}>Status Breakdown</Title>
    <At x={20} y={206.5}>
      <Pie
        r={75}
        data={[
          { l: 'Completed', n: 9, c: GREEN },
          { l: 'In Progress', n: 12, c: INDIGO },
          { l: 'On Hold', n: 3, c: AMBER },
        ]}
      />
    </At>
    <Title x={RIGHT} y={174.5}>
      On-Time Delivery Rate
    </Title>
    <At x={RIGHT} y={214.5} w={HALF} className="flex flex-col gap-3">
      <Rate l="On-Time Delivery" v={91} c={GREEN} />
      <Rate l="Completion Rate" v={38} c={INDIGO} />
    </At>
    <Title y={430.5}>By Status</Title>
    <At x={20} y={462.5}>
      <Bars
        w={FULL}
        h={160}
        left={125}
        ticks={[0, 3, 6, 9, 12]}
        rows={[
          ['Working', 10],
          ['Completed', 9],
          ['On Hold', 3],
          ['Review', 2],
        ]}
      />
    </At>
    <Title y={646.5}>By Program</Title>
    <At x={20} y={670.5} w={FULL} h={298} className="rounded-lg border" style={{ ...line, background: CARD }}>
      <At x={16} y={16}>
        <Bars
          w={FULL - 34}
          h={160}
          foot={18}
          flat
          left={135}
          ticks={[0, 4, 8, 12, 16]}
          colors={['#21C45D', K.pri, K.muted]}
          rows={[
            ['Client work', 6, 7, 2],
            ['Retainers', 3, 5, 1],
          ]}
        />
      </At>
    </At>
  </>
);

const SOLD: [string, number, number][] = [
  ['Website Design', 21, 1600],
  ['Mobile App MVP', 6, 4800],
  ['Brand Identity', 17, 1200],
  ['SEO Retainer', 24, 600],
  ['Landing Page', 19, 500],
];
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

const Services = () => (
  <>
    <Title y={20}>Revenue by Service</Title>
    <At x={20} y={52}>
      <Bars w={HALF} h={180} left={145} ticks={[0, 9, 18, 27, 36]} pre="$" post="k" rows={SOLD.map(([l, n, p]) => [l, (n * p) / 1000])} />
    </At>
    <Title x={RIGHT} y={20}>
      Orders
    </Title>
    <At x={RIGHT} y={52}>
      <Bars w={HALF} h={180} left={145} ticks={[0, 6, 12, 18, 24]} rows={SOLD.map(([l, n]) => [l, n])} />
    </At>
    <Title y={256}>Orders by Payment Gateway</Title>
    <At x={20} y={288}>
      <Bars
        w={HALF}
        h={160}
        left={145}
        ticks={[0, 15, 30, 45, 60]}
        rows={[
          ['Stripe', 52],
          ['PayPal', 23],
          ['Bank transfer', 12],
        ]}
      />
    </At>
    <Title x={RIGHT} y={256}>
      Revenue by Payment Gateway
    </Title>
    <At x={RIGHT} y={288}>
      <Bars
        w={HALF}
        h={160}
        left={105}
        ticks={[0, 20, 40, 60, 80]}
        pre="$"
        post="k"
        rows={[
          ['Stripe', 64.2],
          ['PayPal', 29.1],
          ['Bank transfer', 13.4],
        ]}
      />
    </At>
    <Title y={472}>Service Details</Title>
    <Table
      y={504}
      cols={[
        ['Service', '371fr'],
        ['Orders', '192fr'],
        ['Revenue', '221fr'],
        ['Avg Price', '218fr'],
      ]}
      rows={SOLD.map(([l, n, p]) => [l, `${n}`, usd(n * p), usd(p)])}
    />
  </>
);

/** Tasks, tickets and leads each teammate holds. */
const LOAD: [string, number, number, number][] = [
  ['Lucas Hart', 14, 3, 2],
  ['Olivia Reed', 11, 1, 4],
  ['Ethan Cole', 9, 5, 1],
  ['Mia Torres', 7, 6, 1],
  ['Sofia Lane', 5, 2, 3],
  ['Noah Kim', 4, 1, 2],
];
const Workload = () => (
  <>
    <Title y={20}>Workload Distribution per Member</Title>
    <At x={20} y={52}>
      <Bars w={FULL} h={300} foot={18} left={125} ticks={[0, 5, 10, 15, 20]} max={99} colors={[INDIGO, AMBER, GREEN]} rows={LOAD} />
      <At x={0} y={278} w={FULL} className="flex justify-center gap-2.5 text-[12px] leading-[15px]">
        {[
          ['Tasks', INDIGO],
          ['Tickets', AMBER],
          ['Leads', GREEN],
        ].map(([l, c]) => (
          <span key={l} className="flex items-center gap-1" style={{ color: c }}>
            <i className="h-[10.5px] w-3.5" style={{ background: c }} />
            {l}
          </span>
        ))}
      </At>
    </At>
    <Title y={376}>Total Workload per Member</Title>
    <At x={20} y={408}>
      <Bars w={FULL} h={216} left={135} ticks={[0, 5, 10, 15, 20]} rows={LOAD.map(([l, a, b, c]) => [l, a + b + c])} />
    </At>
  </>
);

/** Grey blocks shown while a report runs. */
const Loading = () => (
  <div className="absolute top-5 left-5 space-y-4" style={{ width: FULL, animation: 'rp-pulse 1.2s ease-in-out infinite' }}>
    <div className="grid grid-cols-4 gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-20 rounded-lg" style={{ background: K.line }} />
      ))}
    </div>
    <div className="h-52 rounded-lg" style={{ background: K.line }} />
    <div className="h-40 rounded-lg" style={{ background: K.line }} />
  </div>
);

/* ── The film ── */

type S = {
  /** The report picked in the list, and the one on the page. */
  active: Slug;
  shown: Slug;
  period: Period;
  dates: Period;
  busy: boolean;
  menu: boolean;
  hot: string | null;
  q: string;
  typing: boolean;
  tip: boolean;
  y: number;
};
const END: S = { active: 'revenue', shown: 'revenue', period: 'This Year', dates: 'This Year', busy: false, menu: false, hot: null, q: '', typing: false, tip: false, y: 0 };
const START: S = { ...END, period: 'This Month', dates: 'This Month' };

export function ReportsHeroScreen() {
  const { ref, s, cur } = useFilm<S>(START, END, async (t, set) => {
    const { k, click, point } = t;
    const find = async (q: string, slug: Slug) => {
      await click('search', { travel: 650 });
      set({ typing: true, q: '' });
      await k.type((v) => set({ q: v }), q, 75);
      await k.wait(350);
      const name = NAMES[slug];
      await choose(t, `r-${name}`, () => set({ hot: name }));
      set({ active: slug, hot: null, typing: false, busy: true });
      await k.wait(550);
      set({ shown: slug, busy: false });
    };

    await k.wait(1900);
    await click('period', { travel: 700 });
    set({ menu: true });
    await k.wait(450);
    await choose(t, 'p-This Year', () => set({ hot: 'This Year' }));
    set({ menu: false, hot: null, period: 'This Year', busy: true });
    await k.wait(550);
    set({ dates: 'This Year', busy: false });
    await k.wait(1500);
    await point('spot', 700);
    set({ tip: true });
    await k.wait(1500);
    set({ tip: false, y: 232 });
    await k.wait(2200);
    set({ y: 0 });
    await k.wait(700);

    await find('health', 'health');
    await k.wait(2700);
    await find('service', 'services');
    await k.wait(2700);
    await find('workload', 'workload');
    await k.wait(2700);

    await click('clear', { travel: 600 });
    set({ q: '' });
    await k.wait(400);
    await choose(t, `r-${NAMES.revenue}`, () => set({ hot: NAMES.revenue }));
    set({ active: 'revenue', hot: null, busy: true });
    await k.wait(550);
    set({ shown: 'revenue', busy: false });
    await k.wait(2600);
  });
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Reports']} cur={cur}>
        <style>{CHART}</style>
        <At x={328} y={138} w={1272} h={818} className="overflow-hidden">
          {s.busy ? (
            <Loading />
          ) : (
            <div key={`${s.shown}-${s.dates}`} className="absolute inset-0" style={scrolled(s.y)}>
              {s.shown === 'revenue' && <Revenue d={MONEY[s.dates]} tip={s.tip} />}
              {s.shown === 'health' && <Health />}
              {s.shown === 'services' && <Services />}
              {s.shown === 'workload' && <Workload />}
            </div>
          )}
        </At>
        <Head shown={s.shown} dates={s.dates} period={s.period} menu={s.menu} hot={s.hot} />
        <Side q={s.q} typing={s.typing} active={s.active} hot={s.hot} />
        <Rail on={ADMIN} />
      </Stage>
    </div>
  );
}
