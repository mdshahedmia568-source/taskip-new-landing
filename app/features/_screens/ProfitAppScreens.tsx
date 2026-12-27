'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, Calendar, Check, ChevronDown, ChevronsUpDown, Download, Filter, Pencil, Plus, Trash2 } from 'lucide-react';
import { CURSOR_HIDDEN, at, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { Avatar, P, Stage, scrolled } from './PortalAppParts';
import { Head, POP, type Proj } from './ProjectAppScreens';
import { useCur, type Click } from './ProjectStepScreens';

/*
 * Project Profitability hero, drawn from the live Taskip app (app.taskip.net, Projects > Profit)
 * at a 1600px wide viewport: the Profit page with its period, comparison, billing type and sorting,
 * then the Finance tab that a project in the table opens. Projects, people and figures are samples.
 */

export const muted: CSSProperties = { color: K.muted };
export const line: CSSProperties = { borderColor: K.line };
const UP = '#21C45D';
const PANEL: CSSProperties = { ...line, background: K.bg, boxShadow: '0 1px 3px rgba(0,0,0,.08), 0 1px 2px -1px rgba(0,0,0,.08)' };
export const usd = (n: number) => `USD ${n.toFixed(2)}`;
const LOSS = '#EF4444';
const red = (n: number): CSSProperties | undefined => (n < 0 ? { color: LOSS } : undefined);
const plus = (n: number) => `${n > 0 ? '+' : ''}${usd(n)}`;
const pct = (profit: number, rev: number) => (rev ? `${Math.round((profit / rev) * 1000) / 10}%` : '-');

/* ── Sample figures ── */

type Billing = 'Hourly' | 'Fixed price' | 'Retainer';
type Sum = { rev: number; cost: number; inv: number };
/** `up` is how much more profit the quarter made than the one before it. */
export type Item = { name: string; type: Billing; all: Sum; quarter: Sum; up: number; used?: number; planned?: number };
export const APP = 'Mobile App MVP';
export const ITEMS: Item[] = [
  { name: 'Website Redesign', type: 'Fixed price', all: { rev: 12000, cost: 6600, inv: 12000 }, quarter: { rev: 6000, cost: 3300, inv: 6000 }, up: 700 },
  { name: APP, type: 'Hourly', all: { rev: 18000, cost: 11700, inv: 16000 }, quarter: { rev: 9000, cost: 5850, inv: 8000 }, up: 850 },
  { name: 'SEO Retainer', type: 'Retainer', all: { rev: 12000, cost: 5400, inv: 12000 }, quarter: { rev: 3000, cost: 1320, inv: 3000 }, up: 0 },
  { name: 'Shopify Build', type: 'Fixed price', all: { rev: 10000, cost: 6700, inv: 10000 }, quarter: { rev: 5000, cost: 2900, inv: 5000 }, up: 450 },
  { name: 'Brand Identity', type: 'Fixed price', all: { rev: 8000, cost: 5600, inv: 8000 }, quarter: { rev: 4000, cost: 2800, inv: 4000 }, up: 300 },
  { name: 'Event Planning', type: 'Hourly', all: { rev: 5000, cost: 3000, inv: 4400 }, quarter: { rev: 3000, cost: 1830, inv: 2400 }, up: 200 },
];

type Period = 'All time' | 'This quarter';
type Sort = 'Revenue' | 'Cost' | 'Profit' | 'Margin';
export type View = { period: Period; compare: boolean; type: Billing | null; sort: Sort; menu: 'period' | 'type' | null; hot: string | null; over: string | null; y: number };

/* ── Filters ── */

export const box = 'flex h-10 shrink-0 items-center rounded-md border px-3 text-[14px] leading-5 whitespace-nowrap';
export const white: CSSProperties = { ...line, background: '#fff' };

export function Menu({ items, value, hot, t }: { items: string[]; value: string; hot: string | null; t: string }) {
  return (
    <span className="absolute z-20 block rounded-md border p-1" style={{ ...POP, left: 0, top: 44 }}>
      {items.map((l) => (
        <span key={l} data-t={`${t}-${l}`} className="relative flex h-8 items-center rounded pr-3.5 pl-8 text-[14px] leading-5 whitespace-nowrap" style={{ background: (hot ?? value) === l ? '#EEECE8' : undefined }}>
          {value === l && <Check size={16} strokeWidth={2} className="absolute" style={{ left: 7 }} />}
          {l}
        </span>
      ))}
    </span>
  );
}

export const DateBox = ({ v }: { v: string }) => (
  <span className={`${box} w-[150px] justify-between`} style={{ ...white, boxShadow: INPUT_SHADOW }}>
    {v}
    <Calendar size={14} strokeWidth={2.25} style={{ marginRight: 4 }} />
  </span>
);

function Filters({ v }: { v: View }) {
  const all = v.period === 'All time';
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <span className="relative">
        <span data-t="period" className={`${box} gap-3`} style={white}>
          <Filter size={16} strokeWidth={2} />
          {v.period}
          <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
        </span>
        {v.menu === 'period' && <Menu t="p" items={['All time', 'This month', 'Last 30 days', 'This quarter', 'This year']} value={v.period} hot={v.hot} />}
      </span>
      <DateBox v={all ? 'mm/dd/yyyy' : '10/01/2026'} />
      <DateBox v={all ? 'mm/dd/yyyy' : '12/26/2026'} />
      <span className="flex h-10 items-center gap-2 text-[14px] leading-none font-medium whitespace-nowrap" style={{ color: all ? K.muted : K.fg, opacity: all ? 0.7 : 1 }}>
        <span data-t="compare" className="flex h-4 w-4 items-center justify-center rounded border" style={{ ...line, background: v.compare ? P : undefined, color: K.onPri }}>
          {v.compare && <Check size={14} strokeWidth={2} />}
        </span>
        Compare with the previous period
      </span>
      <span className="relative">
        <span data-t="type" className={`${box} gap-3`} style={white}>
          {v.type ?? 'All billing types'}
          <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
        </span>
        {v.menu === 'type' && <Menu t="b" items={['All billing types', 'Hourly', 'Fixed price', 'Retainer', 'Non-billable', 'Internal']} value={v.type ?? 'All billing types'} hot={v.hot} />}
      </span>
      <span className={`${box} gap-3`} style={white}>
        All currencies
        <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
      </span>
      <span className={`${box} w-[200px] gap-2`} style={{ ...line, background: K.bg, paddingLeft: 16, paddingRight: 16 }}>
        <Avatar name="Noah Kim" size={20} />
        <span className="flex-1 text-[12px] font-medium">Noah Kim</span>
        <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
      </span>
      {(!all || v.type) && <span className="flex h-9 items-center px-3 text-[14px] leading-5 font-medium">Clear filters</span>}
    </div>
  );
}

/* ── Revenue and cost ── */

/** Five round ticks from zero. */
const ticks = (max: number) => {
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = Math.ceil(raw / pow / 0.5) * 0.5 * pow;
  return [0, 1, 2, 3, 4].map((i) => i * step);
};

function Chart({ data, over }: { data: { name: string; s: Sum }[]; over: string | null }) {
  const [x0, x1, y0, y1] = [65, 1229, 5, 207];
  const marks = ticks(Math.max(...data.map((d) => d.s.rev)));
  const py = (n: number) => (n / marks[4]) * (y1 - y0);
  const band = (x1 - x0) / data.length;
  const bw = (band * 0.8 - 4) / 2;
  const hit = data.findIndex((d) => d.name === over);
  const txt = { fontSize: 11, fill: K.fg };
  return (
    <div className="relative" style={{ margin: '16px 12px', height: 260 }}>
      <svg width={1234} height={260} className="block overflow-visible">
        {hit >= 0 && <rect x={x0 + band * hit} y={y0} width={band} height={y1 - y0} fill="#ccc" />}
        {marks.map((m) => (
          <g key={m}>
            <line x1={x0} x2={x1} y1={y1 - py(m)} y2={y1 - py(m)} stroke="#ccc" strokeDasharray="3 3" />
            <line x1={x0 - 6} x2={x0} y1={y1 - py(m)} y2={y1 - py(m)} stroke={K.muted} />
            <text x={x0 - 8} y={m === marks[4] ? 12 : y1 - py(m) + 4} textAnchor="end" {...txt}>
              {m}
            </text>
          </g>
        ))}
        {data.map(({ name, s }, i) => {
          const mid = x0 + band * (i + 0.5);
          return (
            <g key={name}>
              <line x1={mid} x2={mid} y1={y1} y2={y1 + 6} stroke={K.muted} />
              <text x={mid} y={y1 + 16} textAnchor="middle" {...txt}>
                {name}
              </text>
              {[s.rev, s.cost].map((n, j) => {
                const x = mid - bw - 2 + j * (bw + 4);
                const h = py(n);
                return <path key={`${j}-${n}-${data.length}`} d={`M${x} ${y1}v${3 - h}q0-3 3-3h${bw - 6}q3 0 3 3v${h - 3}z`} fill={j ? K.muted : P} style={{ transformOrigin: `0 ${y1}px`, animation: 'rp-y .9s cubic-bezier(.3,.9,.4,1)' }} />;
              })}
            </g>
          );
        })}
        <path d={`M${x0} ${y0}V${y1}H${x1}`} fill="none" stroke={K.muted} />
      </svg>
      {data.map((d, i) => (
        <At key={d.name} x={x0 + band * (i + 0.5) - 1} y={150} w={2} h={2} t={`bar-${d.name}`} />
      ))}
      <div className="absolute right-0 left-0 flex justify-center gap-2.5 text-[12px] leading-[18px]" style={{ top: 236 }}>
        {[
          ['Revenue', P],
          ['Cost', K.muted],
        ].map(([l, c]) => (
          <span key={l} className="flex items-center gap-1" style={{ color: c }}>
            <span style={{ width: 14, height: 10.5, background: c }} />
            {l}
          </span>
        ))}
      </div>
      {hit >= 0 && (
        <At x={x0 + band * (hit + 0.5) + 10} y={y0} className="z-10 rounded-lg border p-2.5 text-[16px] leading-6 whitespace-nowrap" style={{ ...line, background: '#FBFAF9', animation: 'svc-fade .2s ease-out' }}>
          <span className="block font-semibold">{over}</span>
          <span className="block py-1">Revenue : {data[hit].s.rev}</span>
          <span className="block py-1">Cost : {data[hit].s.cost}</span>
        </At>
      )}
    </div>
  );
}

/* ── The page ── */

export const Panel = ({ title, right, tall, children, className = 'mt-4' }: { title: string; right?: ReactNode; tall?: boolean; children: ReactNode; className?: string }) => (
  <div className={`rounded-[14px] border ${className}`} style={PANEL}>
    <div className="flex items-center justify-between border-b px-5 text-[14px] leading-5 font-semibold" style={{ ...line, height: tall ? 65 : 49 }}>
      {title}
      {right}
    </div>
    {children}
  </div>
);

const COLS: [string, number][] = [
  ['Project', 430],
  ['Billing type', 96],
  ['Revenue', 112],
  ['Cost', 112],
  ['Profit', 112],
  ['Margin', 64],
  ['Budget used', 96],
  ['vs planned', 112],
];

export function ProfitPage({ v, items = ITEMS }: { v: View; items?: Item[] }) {
  const sum = (i: Item) => (v.period === 'All time' ? i.all : i.quarter);
  const shown = items.filter((i) => !v.type || i.type === v.type);
  const total = (f: (i: Item) => number) => shown.reduce((a, i) => a + f(i), 0);
  const [rev, cost, inv, up] = [total((i) => sum(i).rev), total((i) => sum(i).cost), total((i) => sum(i).inv), total((i) => i.up)];
  const profit = (i: Item) => sum(i).rev - sum(i).cost;
  const by: Record<Sort, (i: Item) => number> = { Revenue: (i) => sum(i).rev, Cost: (i) => sum(i).cost, Profit: profit, Margin: (i) => profit(i) / sum(i).rev };
  const rows = [...shown].sort((a, b) => by[v.sort](b) - by[v.sort](a));
  const cards: [string, string, number?][] = [
    ['Revenue (USD)', usd(rev), up],
    ['Total cost', usd(cost)],
    ['Profit', usd(rev - cost), up],
    ['Margin', pct(rev - cost, rev)],
    ['Invoiced', usd(inv)],
    ['Projects', String(shown.length)],
  ];
  return (
    <div className="absolute inset-0" style={{ background: K.soft }}>
      <div className="absolute" style={{ left: 312, top: 97, width: 1260, ...scrolled(v.y) }}>
        <div className="flex h-[52px] items-start justify-between">
          <div>
            <div className="text-[20px] leading-7 font-semibold">Profit</div>
            <div className="mt-1 text-[14px] leading-5" style={muted}>
              What your projects earn, cost and leave behind.
            </div>
          </div>
          <span data-t="csv" className="flex h-10 items-center gap-4 rounded-md border px-4 text-[14px] font-medium" style={white}>
            <Download size={16} strokeWidth={2} />
            Export CSV
          </span>
        </div>
        <Filters v={v} />
        <div className="mt-4 grid grid-cols-6 gap-3">
          {cards.map(([l, n, d]) => (
            <div key={l} className="rounded-lg border p-3" style={{ ...line, background: K.bg }}>
              <div className="text-[11px] leading-[16.5px] tracking-[.02em] uppercase" style={muted}>
                {l}
              </div>
              <div className="mt-0.5 text-[20px] leading-7 font-semibold" style={l === 'Profit' || l === 'Margin' ? red(rev - cost) : undefined}>
                {n}
              </div>
              {v.compare && !!d && (
                <div className="mt-0.5 text-[12px] leading-[18px]" style={{ color: UP, animation: 'svc-fade .25s ease-out' }}>
                  {plus(d)} vs previous period
                </div>
              )}
            </div>
          ))}
        </div>
        <Panel title="Revenue and cost (USD)">
          <Chart data={shown.map((i) => ({ name: i.name, s: sum(i) }))} over={v.over} />
        </Panel>
        <Panel
          title="Projects"
          right={
            <span className="text-[12.5px] font-normal" style={muted}>
              {shown.length}
            </span>
          }
        >
          <div className="p-5">
            <div className="mb-2 flex gap-3 text-[12px] leading-[18px]" style={muted}>
              {COLS.map(([l, w], i) => (
                <span key={l} data-t={`sort-${l}`} className={`flex shrink-0 items-center gap-1 whitespace-nowrap ${i > 1 ? 'justify-end' : ''}`} style={{ width: w, color: l === v.sort ? K.fg : undefined }}>
                  {l}
                  {l === v.sort && <ArrowDown size={12} strokeWidth={2} />}
                </span>
              ))}
            </div>
            <div className="relative" style={{ height: rows.length * (v.compare ? 57 : 40.5) }}>
              {shown.map((i) => {
                const h = v.compare ? 57 : 40.5;
                const s = sum(i);
                const cells: ReactNode[] = [
                  <span key="n" data-t={`open-${i.name}`} style={{ color: P }}>
                    {i.name}
                  </span>,
                  i.type,
                  usd(s.rev),
                  usd(s.cost),
                  <span key="p" className="block font-medium">
                    <span style={red(profit(i))}>{usd(profit(i))}</span>
                    {v.compare && (
                      <span className="block text-[11px] leading-[16.5px] font-normal" style={{ color: UP }}>
                        {plus(i.up)}
                      </span>
                    )}
                  </span>,
                  pct(profit(i), s.rev),
                  i.used === undefined ? '-' : `${i.used}%`,
                  i.planned === undefined ? '-' : `-${usd(i.planned - s.rev)}`,
                ];
                return (
                  <div key={i.name} className="absolute right-0 left-0 flex items-center gap-3 border-t text-[13px] leading-[19.5px]" style={{ ...line, height: h, transform: `translateY(${rows.indexOf(i) * h}px)` }}>
                    {cells.map((c, j) => (
                      <span key={COLS[j][0]} className={`shrink-0 ${j > 1 ? 'text-right' : ''}`} style={{ width: COLS[j][1], color: j === 1 || j > 5 ? K.muted : undefined }}>
                        {c}
                      </span>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ── A project's Finance tab ── */

export const PROJECT: Proj = { name: APP, key: 'MAM', status: 'Working', prio: 'High', pct: 64, dates: '01 Sep 2026 – 29 Jan 2027', lead: 'Olivia Reed', members: ['Noah Kim', 'Lucas Hart'], backlog: 4 };

export type Expense = { date: string; cat: string; desc: string; vendor: string; amt: number };
/** `team` is name, hours, labor cost and the share of those hours that has a cost rate. */
export type Finance = {
  rev: number;
  labor: number;
  inv: number;
  paid: number;
  planned?: number;
  expenses?: Expense[];
  team: [name: string, hours: number, cost: number, costed: number][];
  costed: number;
  /** `over` is the allowed overrun in percent, `note` the line on what happens at the budget. */
  budget?: { hours: number; maxHours: number; max?: number; over?: number; note?: string };
  /** A budget request that waits for the client. */
  request?: { extra: string; why: string; money?: boolean };
  /** An approved request that waits for its invoice to be paid. */
  paying?: { extra: string; invoice: string; status: string };
  /** An approved request. */
  done?: { extra: string; by: string; note?: string; invoice?: string };
};
const APP_FINANCE: Finance = {
  rev: 18000,
  labor: 11700,
  inv: 16000,
  paid: 13000,
  team: [
    ['Noah Kim', 131, 6400, 98],
    ['Lucas Hart', 109, 5300, 98],
  ],
  costed: 98,
};

const Figures = ({ items, cols }: { items: [label: string, value: string, tone?: CSSProperties][]; cols: number }) => (
  <div className="grid gap-x-3 gap-y-4 px-5 py-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
    {items.map(([l, n, tone]) => (
      <div key={l}>
        <div className="text-[12.5px] leading-[18.75px]" style={muted}>
          {l}
        </div>
        <div className="mt-1.5 text-[16px] leading-6 font-semibold" style={tone}>
          {n}
        </div>
      </div>
    ))}
  </div>
);
const Btn = ({ children, t }: { children: ReactNode; t?: string }) => (
  <span data-t={t} className="flex h-9 items-center gap-4 rounded-md px-3 text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
    {children}
  </span>
);

function Budget({ d }: { d: Finance }) {
  const { hours, maxHours, max, over = 0, note = 'Time can no longer be tracked once the budget is reached.' } = d.budget!;
  const full = 1 + over / 100;
  const bars: [string, number, string][] = [
    ['Hours', hours / maxHours, `${hours}h of ${maxHours}h`],
    ...(max ? [['Amount', d.rev / max, `${usd(d.rev)} of ${usd(max)}`] as [string, number, string]] : []),
  ];
  return (
    <Panel
      title="Budget"
      className=""
      right={
        <span className="text-[12.5px] font-normal" style={muted}>
          of {maxHours}h planned
        </span>
      }
    >
      <div className="px-5 py-4 text-[12.5px] leading-[18.75px]" style={muted}>
        {bars.map(([l, v, of]) => (
          <div key={l} className="mb-[18px]">
            <div className="flex items-center justify-between">
              {l}
              <span className="text-[13.5px] leading-5 font-semibold" style={{ color: K.fg }}>
                {Math.round(v * 100)}%
              </span>
            </div>
            <div className="relative mt-2 h-[7px] overflow-hidden rounded-full" style={{ background: K.soft }}>
              <div className="h-full origin-left rounded-full" style={{ width: `${Math.min(v / full, 1) * 100}%`, background: v >= 1 ? LOSS : v >= 0.8 ? '#F59F0A' : P, animation: 'rp-x 1s cubic-bezier(.3,.9,.4,1)' }} />
              {over > 0 && <span className="absolute inset-y-0 w-px" style={{ left: `${100 / full}%`, background: 'rgba(49,46,43,.6)' }} />}
            </div>
            <div className="mt-[7px] text-[12px] leading-[18px]">{of}</div>
          </div>
        ))}
        {!!max && (
          <div className="flex h-[34px] items-end justify-between border-t" style={line}>
            Remaining
            <span className="text-[14px] leading-5 font-semibold" style={{ color: K.fg }}>
              {usd(Math.max(max - d.rev, 0))}
            </span>
          </div>
        )}
        <div className="mt-[18px] border-t pt-[13px] text-[12px] leading-[18px]" style={line}>
          {note}
        </div>
      </div>
    </Panel>
  );
}

export function FinanceTab({ y, p = PROJECT, d = APP_FINANCE, more }: { y: number; p?: Proj; d?: Finance; more?: boolean }) {
  const spent = (d.expenses ?? []).reduce((a, e) => a + e.amt, 0);
  const cost = d.labor + spent;
  const profit = d.rev - cost;
  const cols = d.budget ? 2 : 3;
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <At x={288} y={187} w={1312} h={769} className="overflow-hidden">
        <div className="absolute" style={{ left: 28, top: 24, width: 1252, ...scrolled(y) }}>
          <Panel title="Profit" className="">
            <Figures cols={4} items={[['Revenue', usd(d.rev)], ['Total cost', usd(cost)], ['Profit', usd(profit), red(profit)], ['Margin', pct(profit, d.rev), red(profit)]]} />
          </Panel>
          <div className={`mt-3.5 grid gap-3.5 ${d.budget ? 'grid-cols-3' : 'grid-cols-2'}`}>
            <Panel title="Billing" className="">
              <Figures cols={cols} items={[['Planned', d.planned ? usd(d.planned) : '-'], ['Invoiced', usd(d.inv)], ['Collected', usd(d.paid)]]} />
            </Panel>
            <Panel title="Cost" className="">
              <Figures cols={cols} items={[['Labor', usd(d.labor)], ['Expenses', usd(spent)], ['Total cost', usd(cost)]]} />
            </Panel>
            {d.budget && <Budget d={d} />}
          </div>
          <Panel title="Budget requests" tall right={<Btn t="ask">Request more budget</Btn>} className="mt-3.5">
            {d.request ? (
              <div className="flex h-20 items-center justify-between px-5 text-[13px] leading-[19.5px]" style={{ animation: 'svc-fade .4s ease-out' }}>
                <span>
                  Waiting for the client: <span className="font-medium">+{d.request.money ? usd(+d.request.extra) : `${d.request.extra}h`}</span> <span style={muted}>· {d.request.why}</span>
                </span>
                <span className="flex h-9 items-center rounded-md border px-3 text-[14px] font-medium" style={white}>
                  Cancel request
                </span>
              </div>
            ) : (
              <div className="p-5 text-[14px] leading-5" style={muted}>
                No request is waiting for the client.
              </div>
            )}
            {d.paying && (
              <div className="border-t px-5 py-[22px] text-[13px] leading-[19.5px]" style={{ ...line, animation: 'svc-fade .4s ease-out' }}>
                Waiting for payment: <span className="font-medium">+{d.paying.extra}h</span>{' '}
                <span className="underline underline-offset-2" style={{ color: P }}>
                  Invoice {d.paying.invoice}
                </span>{' '}
                <span style={muted}>· {d.paying.status}</span>
              </div>
            )}
            {d.done && (
              <div className="border-t px-5 py-[22px] text-[13px] leading-[19.5px]" style={{ ...line, ...muted, animation: 'svc-fade .4s ease-out' }}>
                <div className="flex gap-2">
                  <span className="font-medium" style={{ color: K.fg }}>
                    +{d.done.extra}h
                  </span>
                  <span>Approved</span>
                  <span>· {d.done.by}</span>
                </div>
                {d.done.note && <div className="mt-1">{d.done.note}</div>}
                {d.done.invoice && (
                  <div className="mt-1">
                    <span className="underline underline-offset-2" style={{ color: P }}>
                      Invoice {d.done.invoice}
                    </span>{' '}
                    · paid
                  </div>
                )}
              </div>
            )}
          </Panel>
          <Panel
            title="Expenses"
            tall
            className="mt-3.5"
            right={
              <Btn t="add-expense">
                <Plus size={16} strokeWidth={2} />
                Add expense
              </Btn>
            }
          >
            {d.expenses ? (
              <div className="px-5 py-3">
                {d.expenses.map((e, i) => (
                  <div key={e.desc} className={`flex h-[60.5px] items-center gap-3 text-[13px] leading-[19.5px] ${i ? 'border-t' : ''}`} style={{ ...line, ...muted, animation: 'svc-fade .4s ease-out' }}>
                    <span className="w-24 tabular-nums">{e.date}</span>
                    <span className="w-28">{e.cat}</span>
                    <span className="flex-1">
                      <span style={{ color: K.fg }}>{e.desc}</span> · {e.vendor}
                    </span>
                    <span className="w-28 text-right font-medium" style={{ color: K.fg }}>
                      {usd(e.amt)}
                    </span>
                    <span className="flex w-10 justify-center" style={{ color: K.fg }}>
                      <Pencil size={14} strokeWidth={2} />
                    </span>
                    <span className="flex w-10 justify-center" style={{ color: K.danger }}>
                      <Trash2 size={14} strokeWidth={2} />
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-6 text-[14px] leading-5" style={muted}>
                No expenses have been recorded on this project yet.
              </div>
            )}
          </Panel>
          <Panel title="Labor by member" className="mt-3.5">
            <div className="px-5 py-3">
              {d.team.map(([n, h, c, share], i) => (
                <div key={n} className={`flex h-[39.5px] items-center gap-3 text-[13px] leading-[19.5px] ${i ? 'border-t' : ''}`} style={line}>
                  <span className="flex-1">{n}</span>
                  <span style={muted}>{h}h</span>
                  <span className="w-28 text-right font-medium">{usd(c)}</span>
                  <span data-t={`costed-${n}`} className="w-20 text-right text-[12px]" style={{ color: '#F59F0A' }}>
                    {share}% costed
                  </span>
                </div>
              ))}
            </div>
          </Panel>
          <div data-t="note" className="mt-3.5 rounded-[14px] border px-5 py-3 text-[12.5px] leading-[18.75px]" style={{ ...line, ...muted, background: 'rgba(242,241,237,.4)' }}>
            Some tracked time has no cost rate, so labor cost is understated. ({d.costed}% costed)
          </div>
        </div>
      </At>
      <Head p={p} tab="Finance" more={more} />
    </div>
  );
}

/** Chart bars and budget meters grow in. */
export const GROW = '@keyframes rp-y{from{transform:scaleY(0)}to{transform:none}}@keyframes rp-x{from{transform:scaleX(0)}to{transform:none}}';

/* ── The film ── */

export const VIEW: View = { period: 'All time', compare: false, type: null, sort: 'Profit', menu: null, hot: null, over: null, y: 0 };
type St = View & { finance: boolean };
const START: St = { ...VIEW, finance: false };
const END: St = { ...START, period: 'This quarter', compare: true };

export function ProfitHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<St>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      const point = async (id: string, wait: number, dx = 0) => {
        setCur({ ...at(ref.current, id, dx), down: false, shown: true });
        await k.wait(wait);
      };
      const choose = async (id: string) => {
        await point(id, 550);
        set({ hot: id.slice(2) });
        await k.wait(250);
        await click(id, { travel: 50 });
      };
      await k.wait(1500);
      // A period.
      await click('period');
      set({ menu: 'period' });
      await k.wait(500);
      await choose('p-This quarter');
      set({ menu: null, hot: null, period: 'This quarter' });
      await k.wait(1500);
      // Against the quarter before it.
      await click('compare', { travel: 750 });
      set({ compare: true });
      await k.wait(1900);
      // Read the chart.
      for (const name of [APP, 'Shopify Build']) {
        await point(`bar-${name}`, 700, -30);
        set({ over: name });
        await k.wait(1400);
      }
      // Which project keeps the most of what it earns?
      set({ over: null, y: 269 });
      await k.wait(900);
      await click('sort-Margin', { travel: 800 });
      set({ sort: 'Margin' });
      await k.wait(1900);
      // Hourly work only.
      set({ y: 0 });
      await k.wait(800);
      await click('type', { travel: 750 });
      set({ menu: 'type' });
      await k.wait(500);
      await choose('b-Hourly');
      set({ menu: null, hot: null, type: 'Hourly' });
      await k.wait(1700);
      await click('csv', { travel: 800 });
      await k.wait(900);
      // Into one project.
      set({ y: 42 });
      await k.wait(800);
      await click(`open-${APP}`, { travel: 850 });
      set({ finance: true, y: 0 });
      await k.wait(2600);
      set({ y: 91 });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(END),
      loopDelay: 800,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.finance ? ['Projects', APP] : ['Projects']} cur={cur}>
        <style>{GROW}</style>
        {s.finance ? <FinanceTab y={s.y} /> : <ProfitPage v={s} />}
      </Stage>
    </div>
  );
}
