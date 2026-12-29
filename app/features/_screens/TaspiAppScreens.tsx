'use client';

import type { CSSProperties, ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, Calendar, ChevronDown, ChevronRight, Circle, Ellipsis, Search, Settings, Settings2 } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { At, Box, INPUT_SHADOW, K } from './ServiceAppScreens';
import { Avatar, EASE, P, pa, Stage } from './PortalAppParts';
import { CAL, Ico, PLUS } from './DocAppScreens';
import { BRAIN, CLOSE, DOWN, Rail } from './EmailAppScreens';
import { MOTION, SEND } from './ChatAppScreens';
import { line, muted } from './ProfitAppScreens';
import { useFilm } from './ProfitStepScreens';

/*
 * Taspi hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * dashboard, the Taspi panel with its steps, confirm cards and results, and the Invoices page
 * with the new invoice on it. People, projects, invoices and amounts are samples.
 */

export const BLUE = '#3C83F6';
const FOLDERS = 4;
const INVOICES = 7;
const NO = 'Inv-Dec-2026-1019';
export const shadow = { boxShadow: INPUT_SHADOW };

export const SPARK = ['M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z'];
export const PERSON = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2'];
const TOOL = ['M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5'];
export const CHECK = ['M5 12l5 5l10 -10'];
export const BOLT = ['M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11'];
const ENDLESS = ['M9.828 9.172a4 4 0 1 0 0 5.656a10 10 0 0 0 2.172 -2.828a10 10 0 0 1 2.172 -2.828a4 4 0 1 1 0 5.656a10 10 0 0 1 -2.172 -2.828a10 10 0 0 0 -2.172 -2.828'];
const REFRESH = ['M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4', 'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'];
export const HISTORY = ['M12 8l0 4l2 2', 'M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5'];
const UP = ['M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3'];
const NOPE = ['M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3'];
export const OPEN = ['M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6', 'M11 13l9 -9', 'M15 4h5v5'];
const RING = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'];
const FLAG = ['M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z', 'M5 21v-7'];
const FOLDER = ['M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2'];
const BILL = ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 7l1 0', 'M9 13l6 0', 'M13 17l2 0'];
export const TASK = ['M9 11l3 3l8 -8', 'M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9'];
const TREND = ['M3 17l6 -6l4 4l8 -8', 'M14 7l7 0l0 7'];
const HEADSET = ['M4 14v-3a8 8 0 1 1 16 0v3', 'M18 19c0 1.657 -2.686 3 -6 3', 'M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z', 'M15 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z'];
export const FILTER = ['M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z'];
const TAG = ['M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z'];
const COLUMNS = ['M4 6l5.5 0', 'M4 10l5.5 0', 'M4 14l5.5 0', 'M4 18l5.5 0', 'M14.5 6l5.5 0', 'M14.5 10l5.5 0', 'M14.5 14l5.5 0', 'M14.5 18l5.5 0'];
const IMPORT = ['M14 3v4a1 1 0 0 0 1 1h4', 'M5 13v-8a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-5.5m-9.5 -2h7m-3 -3l3 3l-3 3'];
const GRIP = [5, 12, 19].flatMap((y) => [`M9 ${y}m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`, `M15 ${y}m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`]);
const BELL = ['M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6', 'M9 17v1a3 3 0 0 0 6 0v-1', 'M21 6.727a11.05 11.05 0 0 0 -2.794 -3.727', 'M3 6.727a11.05 11.05 0 0 1 2.792 -3.727'];

/* ── The dashboard ── */

const Year = ({ x, y }: { x: number; y: number }) => (
  <At x={x} y={y} w={108} h={32} className="flex items-center justify-between rounded-lg border bg-white px-2.5 text-[13px] font-medium" style={line}>
    This Year
    <ChevronDown size={16} strokeWidth={2} />
  </At>
);

const TALL = [23, 27, 23, 31, 29, 29, 36, 31, 37, 39, 35, 44, 40, 43];
const LOW = [23, 26, 21, 28, 25, 24, 30, 24, 29, 30, 26, 34, 29, 30];

function Cards({ sent }: { sent: boolean }) {
  const up = (n: string) => <b className="font-semibold" style={{ color: K.fg }}>{n} new this year</b>;
  const more = (n: number) => (
    <>
      increased by {n}% <b className="font-semibold" style={{ color: K.fg }}>vs last year</b>
    </>
  );
  const items: [string, string, string, string, ReactNode][] = [
    ['Total Revenue', '$64400', 'This Year', '#7C5CDB', more(32)],
    ['Total Clients', '23', 'All time', '#1FB57A', up('+9')],
    ['Total Invoice Send', sent ? '19' : '18', 'This Year', '#1A9E96', more(24)],
    ['Total Project', '10', '3 completed', '#3B82F6', up('+6')],
    ['Total Deals', '15', 'All time', '#E5484D', up('+11')],
  ];
  return (
    <>
      {items.map(([l, v, sub, c, note], i) => (
        <At key={l} x={92 + i * 300} y={137} w={284} h={165} className="rounded-lg bg-white" style={shadow}>
          <At x={18} y={16} className="text-[15px] leading-[19px] font-medium whitespace-nowrap" style={muted}>
            {l}
          </At>
          <At x={250} y={16} style={muted}>
            <ArrowUpRight size={16} strokeWidth={2} />
          </At>
          <At x={18} y={47} className="text-[34px] leading-[34px] font-extrabold">
            <span key={v} className="block" style={{ animation: 'svc-fade .5s ease-out' }}>
              {v}
            </span>
          </At>
          <At x={18} y={87} className="text-[15px] leading-[15px]" style={muted}>
            {sub}
          </At>
          <At x={191} y={58} h={44} className="flex items-end gap-[2px]">
            {(i % 2 || i === 4 ? LOW : TALL).map((h, n) => (
              <span key={n} className="w-[3.5px] rounded-[2px]" style={{ height: h, background: c }} />
            ))}
          </At>
          <At x={18} y={118} w={248} h={31} className="flex items-end gap-1.5 border-t text-[13px] leading-[18px] whitespace-nowrap" style={{ ...line, ...muted }}>
            <ArrowUp size={14} strokeWidth={2} className="mb-0.5" style={{ color: '#21C45D' }} />
            <span>{note}</span>
          </At>
        </At>
      ))}
    </>
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PAID = [3200, 4100, 3800, 5200, 4700, 6100, 5600, 6900, 6400, 7800, 6400, 4200];
const DUE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 800, 1800];
const px = (i: number) => 76 + i * 78.27;
const py = (v: number) => 324 - v * 0.0314;
const curve = (v: number[]) => v.map((n, i) => (i ? `C${px(i - 0.5).toFixed(1)},${py(v[i - 1]).toFixed(1)},${px(i - 0.5).toFixed(1)},${py(n).toFixed(1)},${px(i)},${py(n).toFixed(1)}` : `M76,${py(n).toFixed(1)}`)).join('');

function Sales({ sent }: { sent: boolean }) {
  const due = DUE.map((n, i) => n + (sent && i === 11 ? 2400 : 0));
  const series: [string, string, string, string, number, number, number[]][] = [
    ['Total Sales', '#16A34A', '#EAFAF3', '#059669', 486, 103, PAID.map((n, i) => n + due[i])],
    ['Paid Amount', '#F59E0B', '#FEF3E2', '#B45309', 597, 113, PAID],
    ['Due Amount', '#EF4444', '#FEECEC', '#DC2626', 718, 111, due],
  ];
  const move = (d: string) => ({ d: `path("${d}")`, transition: 'd .9s ease' }) as CSSProperties;
  return (
    <At x={92} y={326} w={981} h={440} className="rounded-lg bg-white" style={shadow}>
      <At x={16} y={21} className="text-[20px] leading-7 font-semibold">
        Sales Analytics
      </At>
      {series.map(([l, c, bg, ink, x, w]) => (
        <At key={l} x={x} y={20} w={w} h={30.5} className="flex items-center gap-2 rounded-lg px-3.5 text-[11px] font-semibold whitespace-nowrap" style={{ background: bg, color: ink }}>
          <span className="h-[9px] w-[9px] rounded-full" style={{ background: c }} />
          {l}
        </At>
      ))}
      <At x={837} y={16} w={129} h={38} className="flex items-center gap-2 rounded-[9px] border px-[15px] text-[11px] font-semibold" style={line}>
        <Calendar size={15} strokeWidth={2} />
        This Year
        <ChevronDown size={16} strokeWidth={2} className="ml-auto" />
      </At>
      <svg className="absolute" style={{ left: 16, top: 70 }} width={949} height={354} fontSize={11} fill="#A2A9B2">
        <defs>
          {series.map(([l, c], i) => (
            <linearGradient key={l} id={`tsp-sales-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={c} stopOpacity=".13" />
              <stop offset="1" stopColor={c} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {[0, 2000, 4000, 6000, 8000, 10000].map((v) => (
          <g key={v}>
            <line x1={76} x2={937} y1={py(v)} y2={py(v)} stroke="#F1F4F6" />
            <text x={65} y={py(v)} dy=".355em" textAnchor="end">
              ${v.toLocaleString('en-US')}
            </text>
          </g>
        ))}
        {MONTHS.map((m, i) => (
          <text key={m} x={px(i)} y={338} dy=".71em" textAnchor="middle">
            {m}
          </text>
        ))}
        {series.map(([l, c, , , , , v], i) => {
          const d = curve(v);
          return (
            <g key={l}>
              <path d={`${d}L937,324L76,324Z`} fill={`url(#tsp-sales-${i})`} style={move(`${d}L937,324L76,324Z`)} />
              <path d={d} fill="none" stroke={c} strokeWidth={2.5} style={move(d)} />
            </g>
          );
        })}
      </svg>
    </At>
  );
}

const SHARE: [string, string, number][] = [
  ['Draft', '#64748B', 10],
  ['Working', '#3B82F6', 50],
  ['Review', '#EAB308', 10],
  ['Completed', '#22C55E', 30],
];

function Status() {
  const len = 2 * Math.PI * 79;
  return (
    <At x={1097} y={326} w={479} h={440} className="rounded-lg bg-white" style={shadow}>
      <At x={16} y={18} className="text-[20px] leading-7 font-semibold">
        Project Status
      </At>
      <Year x={355} y={16} />
      <svg className="absolute" style={{ left: 16, top: 76 }} width={210} height={210}>
        <circle cx={105} cy={105} r={62} fill="none" stroke="#D7DCE2" strokeWidth={1.75} strokeDasharray="0.6 7" strokeLinecap="round" />
        {SHARE.map(([l, c, pct], i) => {
          const from = SHARE.slice(0, i).reduce((a, x) => a + x[2], 0);
          return <circle key={l} cx={105} cy={105} r={79} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${(len * pct) / 100 - 22} ${len}`} strokeDashoffset={(-len * from) / 100 - 11} transform="rotate(-90 105 105)" />;
        })}
        <text x={105} y={93} textAnchor="middle" fontSize={11} fill="#7A7771">
          Total Projects
        </text>
        <text x={105} y={125} textAnchor="middle" fontSize={27} fontWeight={800} fill={K.fg}>
          10
        </text>
      </svg>
      {SHARE.map(([l, c, pct], i) => (
        <At key={l} x={250} y={122 + i * 32.5} w={213} className="flex items-center gap-2.5 text-[13px] leading-[19.5px]">
          <span className="h-[9px] w-[9px] rounded-full" style={{ background: c }} />
          <span className="flex-1" style={muted}>
            {l}
          </span>
          <b>{pct}%</b>
        </At>
      ))}
      <At x={16} y={312} className="text-[11px] leading-[16.5px] font-bold" style={muted}>
        TOP PROJECTS
      </At>
      {[
        ['Working', '#3B82F6', 5],
        ['Completed', '#22C55E', 3],
      ].map(([l, c, n], i) => (
        <At key={l} x={16 + i * 232.5} y={342} w={214} h={76} className="rounded-[11px] border px-3 py-3 text-[13px] leading-[19.5px]" style={{ ...line, background: K.soft, color: '#7A7771' }}>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: c as string }} />
            {l}
          </span>
          <b className="mt-1.5 block text-[16px] leading-6 font-extrabold" style={{ color: K.fg }}>
            {n}
          </b>
        </At>
      ))}
    </At>
  );
}

const Lower = ({ x, title, children }: { x: number; title: string; children: ReactNode }) => (
  <At x={x} y={790} w={479} h={468} className="rounded-lg bg-white" style={shadow}>
    <At x={16} y={16} className="text-[20px] leading-7 font-semibold whitespace-nowrap">
      {title}
    </At>
    <At x={420} y={20} className="text-[13px] leading-[19.5px] font-medium whitespace-nowrap" style={{ color: P }}>
      See All
    </At>
    {children}
  </At>
);

const TEAM: [string, string, string, string, string][] = [
  ['Lucas Hart', 'Project Manager', '95%', '16', '30h'],
  ['Olivia Reed', 'Designer', '88%', '11', '28h'],
];

export function Dash({ sent }: { sent: boolean }) {
  return (
    <>
      <At x={92} y={95} className="text-[20px] leading-7 font-semibold">
        Overview
      </At>
      <Year x={1468} y={93} />
      <Cards sent={sent} />
      <Sales sent={sent} />
      <Status />
      <Lower x={92} title="Tasks Overview">
        <At x={16} y={60} w={217} h={68} className="flex flex-col items-center justify-center rounded-lg" style={{ background: K.soft }}>
          <b className="text-[16px] leading-6">12</b>
          <span className="text-[12px] leading-[18px]" style={{ color: '#7A7771' }}>
            Total Tasks
          </span>
        </At>
        <At x={245} y={60} w={217} h={68} className="flex flex-col items-center justify-center rounded-lg" style={{ background: 'rgba(239,68,68,.1)', color: K.danger }}>
          <b className="text-[16px] leading-6">2</b>
          <span className="text-[12px] leading-[18px] opacity-70">Overdue</span>
        </At>
        <At x={16} y={144} w={447} className="flex items-center gap-1.5 text-[12px] leading-[18px]" style={{ color: '#7A7771' }}>
          <Circle size={14} strokeWidth={2} />
          <span className="flex-1">To Do</span>
          <span className="font-medium">6</span>
          <span className="text-[10px]">50%</span>
        </At>
      </Lower>
      <Lower x={595} title="Recent Discussions">
        <At x={16} y={60} w={447} h={150} className="flex gap-2 rounded-lg border p-4 text-[12px]" style={line}>
          <Avatar name="Emma Davis" />
          <span>
            <span className="flex items-center gap-2 font-medium">
              Emma Davis
              <span className="text-[10px] font-normal" style={{ color: '#7A7771' }}>
                10 min ago
              </span>
            </span>
            <span className="mt-2.5 block leading-[18px]" style={{ color: '#7A7771' }}>
              The homepage is approved. We are ready for phase 2!
            </span>
          </span>
        </At>
      </Lower>
      <Lower x={1097} title="Team Member Performance">
        {TEAM.map(([n, role, ...v], i) => (
          <At key={n} x={16} y={58 + i * 79} w={447} h={79} className="border-b" style={line}>
            <At x={4} y={16}>
              <Avatar name={n} size={46} />
            </At>
            <At x={66} y={20} className="whitespace-nowrap">
              <b className="block text-[14px] leading-5">{n}</b>
              <span className="mt-0.5 block text-[11px] leading-[16.5px]" style={{ color: '#7A7771' }}>
                {role}
              </span>
            </At>
            {v.map((x, k) => (
              <At key={k} x={[171, 283, 379][k]} y={20} w={[96, 80, 64][k]} className="text-center">
                <b className="block text-[14px] leading-5 font-extrabold" style={{ color: k ? K.fg : '#22C55E' }}>
                  {x}
                </b>
                <span className="mt-0.5 block text-[11px] leading-[16.5px]" style={muted}>
                  {['Efficiency', 'Completed', 'Hours'][k]}
                </span>
              </At>
            ))}
          </At>
        ))}
      </Lower>
      <At x={1572} y={446} w={28} h={64} className="flex flex-col items-center justify-center gap-1.5 rounded-l-xl border bg-white" style={{ ...line, ...muted, boxShadow: '0 4px 12px rgba(0,0,0,.1)' }}>
        <Settings2 size={14} strokeWidth={2} />
        <ChevronRight size={12} strokeWidth={2} />
      </At>
    </>
  );
}

/* ── The Invoices page ── */

type Kind = 'Draft' | 'Sent' | 'Paid' | 'Overdue';
const BADGE: Record<Kind, [string, string]> = {
  Draft: [K.soft, K.muted],
  Sent: ['rgba(60,131,246,.2)', K.info],
  Paid: [K.okBg, K.ok],
  Overdue: ['rgba(239,68,68,.2)', K.danger],
};
const ROWS: [string, string, string, string, string, Kind][] = [
  [NO, 'Website Redesign, phase 1', 'Emma Davis', '12 Jan 2027', '$2400.00', 'Sent'],
  ['Inv-Dec-2026-1018', 'Care plan, January', 'Hannah Cole', '05 Jan 2027', '$1800.00', 'Sent'],
  ['Inv-Dec-2026-1017', 'Brand Identity', 'Grace Lin', '21 Dec 2026', '$3200.00', 'Paid'],
  ['Inv-Dec-2026-1016', 'SEO Audit', 'Owen Price', '14 Dec 2026', '$1000.00', 'Paid'],
  ['Inv-Nov-2026-1015', 'Social Media Setup', 'Theo Marsh', '30 Nov 2026', '$800.00', 'Overdue'],
  ['Inv-Nov-2026-1014', 'Landing Page', 'Hannah Cole', '16 Nov 2026', '$2600.00', 'Paid'],
  ['Inv-Nov-2026-1013', 'Online Store, phase 2', 'Owen Price', '09 Nov 2026', '$3800.00', 'Paid'],
  ['Inv-Oct-2026-1012', 'Product Photos', 'Grace Lin', '26 Oct 2026', '$1900.00', 'Paid'],
  ['Inv-Oct-2026-1011', 'Online Store, phase 1', 'Owen Price', '12 Oct 2026', '$5900.00', 'Paid'],
];

const Head = ({ x, w, children, grip = true, right }: { x: number; w: number; children: string; grip?: boolean; right?: boolean }) => (
  <At x={x} y={0} w={w} h={36} className={`flex items-center gap-1.5 px-3 text-[10.5px] font-medium tracking-[.05em] whitespace-nowrap uppercase ${right ? 'justify-end' : ''}`} style={muted}>
    {grip && <Ico d={GRIP} size={12} style={{ opacity: 0.35 }} />}
    {children}
  </At>
);

const Tool = ({ x, w, d, down, plain, children }: { x: number; w: number; d?: string[]; down?: boolean; plain?: boolean; children: string }) => (
  <At x={x} y={439} w={w} h={32} className="flex items-center gap-2 rounded-[7px] border px-2.5 text-[13px] whitespace-nowrap" style={{ ...line, background: plain ? K.bg : '#fff', ...(plain ? {} : shadow) }}>
    {d && <Ico d={d} size={plain ? 14 : 16} style={muted} />}
    <span style={d ? undefined : muted}>{children}</span>
    {down && <Ico d={DOWN} size={14} style={{ ...muted, marginLeft: 'auto' }} />}
  </At>
);

const Note = ({ x, y, w, c, title, sub, children }: { x: number; y: number; w: number; c: string; title: string; sub: string; children?: ReactNode }) => (
  <At x={x} y={y} w={w} h={56} className="rounded-lg border border-l-4 py-2 pl-3" style={{ borderColor: `${K.line} ${K.line} ${K.line} ${c}`, background: K.bg }}>
    <span className="block text-[14px] leading-5 font-medium">{title}</span>
    <span className="block text-[12px] leading-[18px]" style={muted}>
      {sub}
    </span>
    {children}
  </At>
);

/** `draft`: the new invoice has not been sent yet. */
export function Invoices({ draft }: { draft?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={92} y={93} className="text-[24px] leading-8 font-semibold">
        Invoices
      </At>
      <At x={92} y={137} w={1484} h={238} className="rounded-[10px] border" style={{ ...line, background: pa(5) }}>
        <At x={20} y={12} className="flex items-center gap-2 text-[14px] leading-5 font-semibold">
          <Ico d={SPARK} style={{ color: P }} />
          Quick summary
          <Ico d={['M6 15l6 -6l6 6']} size={14} />
        </At>
        <At x={1450} y={16} style={muted}>
          <Ico d={CLOSE} />
        </At>
        <At x={20} y={44} className="text-[12px] leading-[18px] font-semibold uppercase" style={muted}>
          Overdue invoices
        </At>
        <Note x={20} y={70} w={1442} c="#EF4444" title="Social Media Setup" sub="$800 · due 30 Nov 2026">
          <At x={1372} y={19} className="flex gap-4" style={{ color: P }}>
            <Ico d={BELL} size={15} />
            <Ico d={SEND} size={15} />
          </At>
        </Note>
        <At x={20} y={142} className="text-[12px] leading-[18px] font-semibold uppercase" style={muted}>
          Recently paid
        </At>
        <Note x={20} y={168} w={475} c="#21C45D" title="Brand Identity" sub="$3200" />
        <Note x={503} y={168} w={475} c="#21C45D" title="SEO Audit" sub="$1000" />
      </At>
      <At x={92} y={391} w={1484} h={38} className="flex gap-4 border-b text-[13px]" style={line}>
        <span className="flex h-[38px] items-center border-b-2 font-medium" style={{ borderColor: P }}>
          All Invoices
        </span>
        <span className="flex h-[38px] items-center" style={muted}>
          Recurring
        </span>
      </At>
      <At x={92} y={439} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={2} />
        Search invoices
      </At>
      <Tool x={691} w={93} d={FILTER} down plain>
        Filter
      </Tool>
      <Tool x={792} w={85} d={TAG} down plain>
        Tag
      </Tool>
      <Tool x={884.5} w={123} down>
        Sort By Date
      </Tool>
      <Tool x={1015.5} w={80.5} d={COLUMNS}>
        Fields
      </Tool>
      <At x={1104} y={439} w={140} h={32} className="flex items-center gap-2 rounded-[7px] border bg-white px-2.5 text-[13px] whitespace-nowrap" style={{ ...line, ...shadow }}>
        <Settings size={16} strokeWidth={2} style={muted} />
        Invoice settings
      </At>
      <Tool x={1252} w={181.5} d={IMPORT}>
        Import billable hours
      </Tool>
      <At x={1442} y={439} w={134} h={32} className="flex items-center gap-1.5 rounded-[7px] px-3 text-[13px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
        <Ico d={PLUS} size={15} />
        Create invoice
      </At>
      <At x={92} y={485} w={1484} h={36} className="border-b" style={{ borderColor: 'rgba(228,226,221,.6)' }}>
        <Box x={12} y={8} />
        <Head x={44} w={409} grip={false}>
          Invoice No
        </Head>
        <Head x={453} w={288}>
          Contact Name
        </Head>
        <Head x={742} w={197}>
          Due Date
        </Head>
        <Head x={939} w={165}>
          Amount
        </Head>
        <Head x={1104} w={240}>
          Status
        </Head>
        <Head x={1344} w={140} grip={false} right>
          Actions
        </Head>
      </At>
      {ROWS.map(([no, what, who, due, amount, was], i) => {
        const kind = draft && !i ? 'Draft' : was;
        return (
        <At key={no} x={92} y={521 + i * 53} w={1484} h={53} className="border-b" style={{ borderColor: 'rgba(228,226,221,.6)' }}>
          <Box x={12} y={17} />
          <At x={56} y={6} className="flex items-center gap-3 text-[13px] leading-5 font-medium whitespace-nowrap" t={i ? undefined : 'new-row'}>
            {no}
            <Ico d={OPEN} style={{ color: P }} />
            {kind === 'Overdue' && (
              <span className="-ml-1 flex h-[22px] w-[22px] items-center justify-center rounded-md" style={{ background: 'rgba(239,68,68,.1)', color: K.danger }}>
                <Ico d={CAL} size={12} />
              </span>
            )}
          </At>
          <At x={56} y={28} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
            {what}
          </At>
          <At x={465} y={14} className="flex items-center gap-2 text-[14px] whitespace-nowrap">
            <Avatar name={who} />
            {who}
          </At>
          <At x={754} y={16} className="text-[13px] leading-5 whitespace-nowrap" style={muted}>
            {due}
          </At>
          <At x={951} y={16} className="text-[13px] leading-5">
            {amount}
          </At>
          <At x={1116} y={15} h={22} t={i ? undefined : 'new-status'} className="flex items-center gap-1 rounded-md px-2 text-[12px] font-medium" style={{ background: BADGE[kind][0], color: BADGE[kind][1] }}>
            {kind}
            <Ico d={DOWN} size={12} />
          </At>
          <At x={1450} y={18} style={muted}>
            <Ellipsis size={16} strokeWidth={2} />
          </At>
        </At>
        );
      })}
    </div>
  );
}

/* ── The Taspi panel ── */

const ASK_1 = 'Create an invoice for Emma Davis for $2,400';
const ASK_2 = 'Send it to Emma, then add a task for Lucas to start phase 2 by Jan 8';

/**
 * Steps: 1 sent · 2 reading · 3 the draft, to confirm · 4 creating · 5 created · 6 second request ·
 * 7 the email, to confirm · 8 sending · 9 sent, the task to confirm · 10 adding · 11 all done.
 */
type S = { page: 'dash' | 'invoices'; open: boolean; typed: string; focus: boolean; step: number; sent: boolean };
const START: S = { page: 'dash', open: false, typed: '', focus: false, step: 0, sent: false };
const END: S = { ...START, open: true, step: 5 };

export type Hint = [label: string, icon: string[], bg: string, ink: string];
const SUGGEST: Hint[] = [
  ['Update ticket status', HEADSET, '#FFEDD5', '#EA580C'],
  ['Create an invoice', BILL, '#EDE9FE', '#7C3AED'],
  ['Create a task', TASK, '#DBEAFE', '#2563EB'],
  ['Create a lead', TREND, '#D1FAE5', '#059669'],
];

export const pop: CSSProperties = { animation: 'svc-in .3s ease-out' };
const round = 'flex h-7 w-7 shrink-0 items-center justify-center rounded-full';

export const Said = ({ children }: { children: string }) => (
  <div className="flex justify-end gap-2.5" style={pop}>
    <p className="max-w-[329px] rounded-2xl rounded-tr px-3.5 py-2.5 text-[14px] leading-[22.75px]" style={{ background: BLUE, color: '#fff' }}>
      {children}
    </p>
    <span className={`${round} mt-0.5`} style={{ background: K.soft, color: K.muted }}>
      <Ico d={PERSON} size={14} />
    </span>
  </div>
);

export const Dots = ({ size, c, gap }: { size: number; c: string; gap: number }) => (
  <span className="flex items-center" style={{ gap }}>
    {[0, 1, 2].map((i) => (
      <span key={i} className="rounded-full motion-safe:animate-bounce" style={{ width: size, height: size, background: c, animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

/** Taspi's side of a turn: the bubble, then the results of what it ran. */
export const Reply = ({ children, results }: { children: ReactNode; results?: ReactNode }) => (
  <div className="flex items-start gap-2.5" style={pop}>
    <span className={`${round} mt-0.5`} style={{ background: K.infoBg, color: K.info }}>
      <Ico d={SPARK} size={14} />
    </span>
    <div className="flex max-w-[329px] flex-col gap-3">
      <div className="rounded-2xl rounded-tl px-3.5 py-2.5 text-[14px] leading-[22.75px]" style={{ background: K.soft }}>
        {children}
      </div>
      {results}
    </div>
  </div>
);

export const Rate = () => (
  <div className="flex h-[22px] items-center gap-3 pl-[5px]" style={muted}>
    <Ico d={UP} size={14} />
    <Ico d={NOPE} size={14} />
  </div>
);

export const Taken = ({ n }: { n: number }) => (
  <span className="mb-2 flex items-center gap-1 text-[11px] leading-[17.9px]" style={muted}>
    <Ico d={DOWN} size={12} />
    {n} step{n > 1 && 's'} taken
  </span>
);

/** The steps while Taspi works: done ones are crossed out. */
export const Working = ({ now, word }: { now: string; word: string }) => (
  <span className="flex flex-col gap-1.5 py-0.5 text-[11px] leading-[17.9px]" style={{ color: K.info }}>
    <span className="flex items-center gap-1.5 line-through" style={{ ...muted, textDecorationColor: 'rgba(112,107,102,.5)' }}>
      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full" style={{ background: BLUE, color: '#fff' }}>
        <Ico d={CHECK} size={8} sw={3} />
      </span>
      Thinking
    </span>
    <span className="flex items-center gap-1.5 font-medium whitespace-nowrap">
      <Ico d={TOOL} size={14} />
      {now}
      <span className="mx-0.5 text-[10px] font-normal italic opacity-60">{word}</span>
      <Dots size={4} gap={2} c="rgba(60,131,246,.7)" />
    </span>
  </span>
);

export function Confirm({ verb, id, nth, busy, children }: { verb: string; id: string; nth?: number; busy: boolean; children: string }) {
  return (
    <div className="overflow-hidden rounded-xl border" style={{ ...pop, ...shadow, borderColor: 'rgba(60,131,246,.2)', background: `linear-gradient(to bottom, rgba(60,131,246,.1), ${K.bg})` }}>
      <div className="flex h-10 items-center gap-2 border-b px-3 text-[12px] font-semibold" style={{ borderColor: 'rgba(60,131,246,.1)', background: 'rgba(60,131,246,.08)', color: K.info }}>
        <Ico d={SPARK} size={14} />
        Ready to {verb}
        {nth && (
          <span className="ml-auto rounded-full px-1.5 py-0.5 text-[10px] leading-[15px] font-medium" style={{ background: 'rgba(60,131,246,.1)', color: K.fg }}>
            #{nth} this request
          </span>
        )}
      </div>
      <p className="px-3 py-3 text-[12px] leading-[19.5px]" style={muted}>
        {children}
      </p>
      <div className="flex gap-2 px-3 pb-3 text-[12px]">
        {busy ? (
          <span className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border font-medium" style={{ borderColor: 'rgba(60,131,246,.2)', background: K.infoBg, color: K.info }}>
            <Spinner size={14} />
            Processing…
          </span>
        ) : (
          <>
            <span className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border font-medium" style={{ ...line, ...muted, background: K.bg }}>
              <Ico d={CLOSE} size={14} />
              Cancel
            </span>
            <span data-t={id} className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg font-semibold" style={{ background: BLUE, color: '#fff', ...shadow }}>
              <Ico d={CHECK} size={14} />
              Confirm
            </span>
          </>
        )}
      </div>
    </div>
  );
}

const green: CSSProperties = { ...pop, background: 'rgba(33,196,93,.2)', borderColor: 'rgba(33,196,93,.2)', color: K.ok };

const Created = () => (
  <div className="flex items-start gap-2 rounded-xl border px-4 py-3" style={green}>
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: '#21C45D', color: '#fff' }}>
      <Ico d={CHECK} size={12} />
    </span>
    <span>
      <span className="block text-[12px] leading-[18px] font-semibold">Invoice Created</span>
      <span className="mt-0.5 block text-[11px] leading-5">{NO} · USD 2400.00</span>
      <span className="mt-1.5 flex items-center gap-1 text-[11px] leading-5 font-medium">
        View Invoice <Ico d={OPEN} size={12} />
      </span>
    </span>
  </div>
);

const Sent = () => (
  <div className="flex h-11 items-center gap-2 rounded-xl border px-4 text-[12px] whitespace-nowrap" style={green}>
    <Ico d={CHECK} />
    Invoice {NO} sent to the client.
  </div>
);

const Fact = ({ d, children }: { d: string[]; children: ReactNode }) => (
  <span className="flex items-center gap-1.5">
    <Ico d={d} size={14} />
    {children}
  </span>
);

const TaskCard = () => (
  <div className="overflow-hidden rounded-xl border" style={{ ...pop, ...line, ...shadow, background: K.bg }}>
    <div className="flex h-[62px] items-center gap-2.5 px-4" style={{ background: K.muted, color: '#fff' }}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: 'rgba(255,255,255,.2)' }}>
        <Ico d={RING} size={24} />
      </span>
      <span className="flex-1">
        <span className="block text-[10px] leading-[15px] font-medium opacity-70">Task</span>
        <span className="block text-[14px] leading-[19.25px] font-semibold">Start phase 2</span>
      </span>
      <span className="mb-4 rounded-full px-2 py-0.5 text-[10px] leading-[15px] font-semibold" style={{ background: 'rgba(255,255,255,.9)', color: K.fg }}>
        Draft
      </span>
    </div>
    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 px-4 py-3 text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
      <span className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: '#0F172A' }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: BLUE }} />
        <Ico d={FLAG} size={12} />
        Medium
      </span>
      <Fact d={CAL}>Due Jan 8, 2027</Fact>
      <Fact d={FOLDER}>Website Redesign</Fact>
      <span className="flex items-center gap-1.5">
        <span className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-semibold" style={{ background: 'rgba(60,131,246,.2)', color: '#0F172A' }}>
          L
        </span>
        Lucas Hart
      </span>
    </div>
    <div className="h-4" style={{ background: K.soft }} />
  </div>
);

function Talk({ n }: { n: number }) {
  return (
    <>
      <Said>{ASK_1}</Said>
      {n === 1 && (
        <Reply key="wait">
          <span className="flex h-[22.75px] items-center">
            <Dots size={6} gap={4} c={K.muted} />
          </span>
        </Reply>
      )}
      {n === 2 && (
        <Reply key="work">
          <Working now="Fetching contacts" word="Pondering" />
        </Reply>
      )}
      {n > 2 && (
        <Reply
          key="draft"
          results={
            <>
              {n > 4 && <Created />}
              <Rate />
            </>
          }
        >
          <Taken n={2} />
          Here&apos;s the draft for Emma Davis at Northlane:
          <ul className="mt-1 list-disc pl-4">
            <li>
              <b className="font-semibold">Item:</b> Website Redesign, phase 1
            </li>
            <li>
              <b className="font-semibold">Total:</b> USD 2,400.00
            </li>
            <li>
              <b className="font-semibold">Due:</b> Jan 12, 2027
            </li>
          </ul>
          {n > 4 && <span className="mt-2 block">Done! It is saved as a draft. Want me to send it?</span>}
        </Reply>
      )}
      {(n === 3 || n === 4) && (
        <Confirm verb="create invoice" id="ok-1" busy={n === 4}>
          Create an invoice for Emma Davis (Northlane) for USD 2,400.00, due Jan 12, 2027.
        </Confirm>
      )}
      {n > 5 && <Said>{ASK_2}</Said>}
      {n === 6 && (
        <Reply key="work-2">
          <Working now="Loading invoice" word="Connecting the dots" />
        </Reply>
      )}
      {n > 6 && (
        <Reply
          key="then"
          results={
            <>
              {n > 8 && <Sent />}
              {n > 10 && <TaskCard />}
              <Rate />
            </>
          }
        >
          <Taken n={2} />
          Sure. First, the email to Emma.
          {n > 8 && <span className="mt-2 block">Next, the task for Lucas.</span>}
          {n > 10 && <span className="mt-2 block">All done! Emma has the invoice and Lucas has the task.</span>}
        </Reply>
      )}
      {(n === 7 || n === 8) && (
        <Confirm verb="send invoice" id="ok-2" busy={n === 8}>
          {`Send ${NO} to Emma Davis at emma@northlane.com.`}
        </Confirm>
      )}
      {(n === 9 || n === 10) && (
        <Confirm verb="create task" id="ok-3" nth={2} busy={n === 10}>
          Create the task “Start phase 2” in Website Redesign for Lucas Hart, due Jan 8, 2027.
        </Confirm>
      )}
    </>
  );
}

const STATUS: Record<number, string> = { 1: 'Thinking…', 2: 'Fetching contacts...', 4: 'Creating invoice...', 6: 'Loading invoice...', 8: 'Running send invoice...', 10: 'Creating task...' };

/**
 * The panel over the page. `talk` is the conversation, or null for the greeting; `busy` is what
 * Taspi is doing now, and `asks` means a confirm card is waiting. An open record has its own
 * greeting (`hello`) and `hints`, without the line under it.
 */
export function Panel({ talk, busy, asks, credits, typed, focus, hello, hints = SUGGEST }: { talk: ReactNode; busy?: string; asks: boolean; credits: number; typed: string; focus: boolean; hello?: string; hints?: Hint[] }) {
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.2)', animation: 'svc-fade .25s ease-out' }} />
      <At x={1180} y={0} w={420} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)', animation: `ch-sheet .4s ${EASE}` }}>
        <At x={0} y={0} w={419} h={69.5} className="border-b" style={line}>
          <At x={16} y={18} w={32} h={32} className="flex items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
            <Ico d={BRAIN} />
          </At>
          <At x={60} y={16} className="text-[14px] leading-5 font-semibold">
            Taspi
          </At>
          <At x={60} y={36} className="flex items-center gap-1.5 text-[11px] leading-[16.5px] whitespace-nowrap" style={muted}>
            {busy ? (
              busy
            ) : (
              <>
                AI Agent <span className="opacity-60">·</span>
                <span className="flex items-center gap-0.5" style={{ color: 'rgba(23,93,207,.7)' }}>
                  <Ico d={BOLT} size={12} />
                  <b style={{ color: K.fg }}>{credits}/</b>
                  <Ico d={ENDLESS} size={14} />
                </span>
              </>
            )}
          </At>
          {talk && (
            <At x={307} y={26} style={muted}>
              <Ico d={REFRESH} />
            </At>
          )}
          <At x={343} y={26} style={muted}>
            <Ico d={HISTORY} />
          </At>
          <At x={379} y={26} t="close" style={muted}>
            <Ico d={CLOSE} />
          </At>
        </At>
        {talk ? (
          // Opens at the top, and keeps the newest message in view once the talk is longer than the panel.
          <At x={0} y={70} w={419} h={737} className="flex flex-col-reverse overflow-hidden">
            <div className="flex min-h-full shrink-0 flex-col gap-4 p-4">
              {talk}
            </div>
          </At>
        ) : (
          <>
            <At x={41} y={70} w={339} h={737} className="flex flex-col items-center justify-center">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
                <Ico d={BRAIN} size={28} />
                <span className="absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2" style={{ background: '#21C45D', borderColor: K.bg }} />
              </span>
              <span className="mt-4 text-center text-[14px] leading-[19.25px] font-semibold">{hello ?? 'Good morning, Noah! What can I take off your plate today?'}</span>
              {!hello && (
                <span className="mt-1.5 text-center text-[11.5px] leading-[18.7px]" style={muted}>
                  I can handle invoices, tasks, leads, tickets, reports &amp; more — just ask.
                </span>
              )}
              <span className="mt-5 grid w-full grid-cols-2 gap-2">
                {hints.map(([l, d, bg, ink]) => (
                  <span key={l} data-t={`hint-${l}`} className="flex h-[50px] items-center gap-2.5 rounded-xl border px-3 text-[11px] leading-[13.75px] font-medium" style={{ ...line, ...muted, ...shadow }}>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: bg, color: ink }}>
                      <Ico d={d} size={14} />
                    </span>
                    {l}
                  </span>
                ))}
              </span>
            </At>
          </>
        )}
        <At x={0} y={807} w={419} h={149} className="border-t" style={line}>
          <At x={193} y={7} w={32} h={4} className="rounded-full" style={{ background: K.soft }} />
          <At x={16} y={17} w={387} h={120} t="ask" className="rounded-xl border" style={{ ...line, background: K.soft }}>
            <div className="absolute text-[14px] leading-[22.75px]" style={{ left: 12, right: 12, top: 8 }}>
              {typed}
              {focus && !busy && !asks && <Caret />}
              {!typed && <span style={muted}>{asks ? 'Please confirm or cancel the action above…' : 'Ask anything…'}</span>}
            </div>
            <At x={12} y={86} className="flex items-center gap-1.5 text-[10px] leading-[15px]" style={muted}>
              {busy ? (
                <>
                  <Spinner size={11} />
                  {busy}
                </>
              ) : (
                'Shift+Enter for newline'
              )}
            </At>
            <At x={341} y={78} w={32} h={32} t="send" className="flex items-center justify-center rounded-lg" style={{ background: BLUE, color: '#fff', opacity: typed ? 1 : 0.4 }}>
              <Ico d={SEND} size={14} />
            </At>
          </At>
        </At>
      </At>
    </>
  );
}

export function TaspiHeroScreen() {
  const { ref, s, cur } = useFilm<S>(START, END, async ({ k, click, point }, set) => {
    await k.wait(1300);
    await click('taspi', { travel: 850 });
    set({ open: true });
    await k.wait(1100);

    await click('ask', { travel: 600, dx: -80, dy: -30 });
    set({ focus: true });
    await k.type((typed) => set({ typed }), ASK_1, 38);
    await k.wait(250);
    await click('send', { travel: 500 });
    set({ typed: '', step: 1 });
    await k.wait(800);
    set({ step: 2 });
    await k.wait(1500);
    set({ step: 3 });
    await k.wait(1700);
    await click('ok-1', { travel: 700 });
    set({ step: 4 });
    await k.wait(1300);
    set({ step: 5 });
    await k.wait(1900);

    await click('ask', { travel: 600, dx: -80, dy: -30 });
    await k.type((typed) => set({ typed }), ASK_2, 30);
    await k.wait(250);
    await click('send', { travel: 500 });
    set({ typed: '', step: 6 });
    await k.wait(1500);
    set({ step: 7 });
    await k.wait(1200);
    await click('ok-2', { travel: 700 });
    set({ step: 8 });
    await k.wait(1200);
    set({ step: 9 });
    await k.wait(1300);
    await click('ok-3', { travel: 500 });
    set({ step: 10 });
    await k.wait(1200);
    set({ step: 11 });
    await k.wait(2300);

    // The work is in the app: the dashboard counts it and the Invoices page lists it.
    await click('close', { travel: 800 });
    set({ open: false, focus: false });
    await k.wait(400);
    set({ sent: true });
    await k.wait(1900);
    await click(`rail-${INVOICES}`, { travel: 900 });
    set({ page: 'invoices' });
    await k.wait(800);
    await point('new-status', 3000);
  });
  const invoices = s.page === 'invoices';
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={invoices ? ['Invoices'] : []} cur={cur}>
        {invoices ? <Invoices /> : <Dash sent={s.sent} />}
        <Rail on={invoices ? INVOICES : FOLDERS} />
        <At x={1363} y={18} w={36} h={36} t="taspi" />
        {s.open && <Panel talk={s.step ? <Talk n={s.step} /> : null} busy={STATUS[s.step]} asks={[3, 7, 9].includes(s.step)} credits={s.step > 10 ? 14 : s.step > 4 ? 13 : 12} typed={s.typed} focus={s.focus} />}
      </Stage>
    </div>
  );
}
