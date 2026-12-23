'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Calendar, CalendarClock, Check, ChevronDown, Copy, Ellipsis, ExternalLink, FileText, Filter, Flag, FolderClosed, GripVertical, Image as ImageIcon, Inbox, Info, KeyRound, List, ListFilter, LoaderCircle, MessageCircle, Plus, RefreshCw, Rows3, Search, SquareCheck, SquareKanban, Table2, Trash2, UsersRound } from 'lucide-react';
import { Caret, CURSOR_HIDDEN, Spinner, at, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import {
  Avatar,
  CARD,
  CLIENT_MENU,
  Label,
  Meter,
  P,
  PBtn,
  PagerRow,
  Pick,
  Pill,
  PublicInvoice,
  SettingsNav,
  SettingsPage,
  Stage,
  Stats,
  Toggle,
  pa,
  scrolled,
  usd0,
  type Pay,
  type Stat,
} from './PortalAppParts';

/*
 * Client Portal page: the hero (the workspace dashboard, then the Client Portal pages) and the
 * five screens of "See the Client Portal in action". Layout, sizes, colours and copy were read
 * off the live app (app.taskip.net); names, projects and numbers are sample data.
 */

const useCur = () => useState<CursorState>(CURSOR_HIDDEN);
const box = { boxShadow: '0 1px 2px rgba(0,0,0,.05)' };
const SeeAll = () => (
  <span className="text-[13px] font-medium" style={{ color: P }}>
    See All
  </span>
);
const Panel = ({ x, y, w, h, title, right, children, bg = '#fff' }: { x: number; y: number; w: number; h: number; title: string; right?: ReactNode; children: ReactNode; bg?: string }) => (
  <At x={x} y={y} w={w} h={h} className="flex flex-col rounded-lg p-4" style={{ background: bg, ...box }}>
    <div className="mb-4 flex h-7 shrink-0 items-center justify-between">
      <span className="text-[20px] font-semibold">{title}</span>
      {right}
    </div>
    {children}
  </At>
);

/* ── Hero: the dashboard, then the Client Portal pages ── */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
type Key = 'total' | 'paid' | 'due';
/* The live chart's own curves (805x489 plot), copied point for point. */
const FLAT = 'M76,459C97.727,459,119.455,459,141.182,459C162.909,459,184.636,459,206.364,459C228.091,459,249.818,459,271.545,459C293.273,459,315,459,336.727,459';
const JUNE = 'C358.455,459,380.182,457.367,401.909,457.367C423.636,457.367,445.364,459,467.091,459';
const TO_OCT = 'C488.818,459,510.545,459,532.273,459C554,459,575.727,459,597.455,459C619.182,459,640.909,459,662.636,459';
const SERIES: Record<Key, { l: string; c: string; bg: string; ink: string; d: string }> = {
  total: { l: 'Total Sales', c: '#16A34A', bg: '#EAFAF3', ink: '#059669', d: `${FLAT}${JUNE}${TO_OCT}C684.364,459,706.091,282.158,727.818,214.091C749.545,146.024,771.273,98.311,793,50.598` },
  paid: { l: 'Paid Amount', c: '#F59E0B', bg: '#FEF3E2', ink: '#B45309', d: `${FLAT}C358.455,459,445.364,459,467.091,459${TO_OCT}C684.364,459,706.091,459,727.818,459C749.545,459,771.273,254.909,793,50.818` },
  due: { l: 'Due Amount', c: '#EF4444', bg: '#FEECEC', ink: '#DC2626', d: `${FLAT}${JUNE}${TO_OCT}C684.364,459,706.091,214.091,727.818,214.091C749.545,214.091,771.273,336.435,793,458.78` },
};

function Sales({ off, drawn }: { off: Key[]; drawn: boolean }) {
  return (
    <At x={308} y={325} w={837} h={575} className="rounded-lg bg-white" style={box}>
      <span className="absolute text-[20px] leading-7 font-semibold" style={{ left: 16, top: 21 }}>
        Sales Analytics
      </span>
      <div className="absolute flex items-center gap-2" style={{ right: 16, top: 16 }}>
        {(Object.keys(SERIES) as Key[]).map((k) => {
          const s = SERIES[k];
          const no = off.includes(k);
          return (
            <span key={k} data-t={`leg-${k}`} className="flex h-[31px] items-center gap-2 rounded-lg px-3.5 text-[11px] font-semibold transition-colors" style={{ background: no ? 'transparent' : s.bg, color: no ? '#8A929C' : s.ink }}>
              <span className="h-[9px] w-[9px] rounded-full" style={{ background: s.c }} />
              {s.l}
            </span>
          );
        })}
        <span className="flex h-[38px] items-center gap-2 rounded-[9px] border bg-white px-4 text-[11px] font-semibold" style={{ borderColor: K.line }}>
          <Calendar size={15} strokeWidth={1.75} />
          This Year
          <ChevronDown size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
      </div>
      <svg className="absolute" style={{ left: 16, top: 70 }} width={805} height={489} fontSize={11} fill="#A2A9B2">
        <defs>
          {(Object.keys(SERIES) as Key[]).map((k) => (
            <linearGradient key={k} id={`cp-sales-${k}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={SERIES[k].c} stopOpacity=".18" />
              <stop offset="1" stopColor={SERIES[k].c} stopOpacity="0" />
            </linearGradient>
          ))}
          <clipPath id="cp-sales-clip">
            <rect x={70} y={0} width={730} height={470} style={{ transform: `scaleX(${drawn ? 1 : 0})`, transformOrigin: '70px 0', transition: drawn ? 'transform 1.5s ease' : undefined }} />
          </clipPath>
        </defs>
        {[0, 550, 1100, 1650, 2200, 2750].map((v, i) => (
          <g key={v}>
            <line x1={76} x2={793} y1={459 - i * 89.8} y2={459 - i * 89.8} stroke="#F1F4F6" />
            <text x={65} y={459 - i * 89.8} dy=".355em" textAnchor="end">
              {usd0(v)}
            </text>
          </g>
        ))}
        {MONTHS.map((m, i) => (
          <text key={m} x={76 + i * 65.182} y={473} dy=".71em" textAnchor="middle">
            {m}
          </text>
        ))}
        <g clipPath="url(#cp-sales-clip)">
          {(Object.keys(SERIES) as Key[])
            .filter((k) => !off.includes(k))
            .map((k) => (
              <g key={k}>
                <path d={`${SERIES[k].d}L793,459L76,459Z`} fill={`url(#cp-sales-${k})`} fillOpacity={0.6} />
                <path d={SERIES[k].d} fill="none" stroke={SERIES[k].c} strokeWidth={2.5} />
              </g>
            ))}
        </g>
      </svg>
    </At>
  );
}

const SHARE: [string, string, number, number][] = [
  ['Draft', '#64748B', 1, 25],
  ['Working', '#3B82F6', 3, 75],
  ['Review', '#EAB308', 0, 0],
  ['Completed', '#22C55E', 0, 0],
];
/* The ring starts with Working and closes with Draft; empty statuses are not drawn. */
const RING: [string, number, number][] = [
  ['#3B82F6', 0, 75],
  ['#64748B', 75, 25],
];

function ProjectStatus({ drawn }: { drawn: boolean }) {
  const len = 2 * Math.PI * 80;
  return (
    <At x={1169} y={325} w={407} h={575} className="rounded-lg bg-white" style={box}>
      <span className="absolute text-[20px] leading-7 font-semibold" style={{ left: 16, top: 18 }}>
        Project Status
      </span>
      <span className="absolute" style={{ right: 16, top: 16 }}>
        <Pick>This Year</Pick>
      </span>
      <svg className="absolute" style={{ left: 16, top: 76 }} width={210} height={210} viewBox="0 0 210 210">
        <circle cx={105} cy={105} r={62} fill="none" stroke="#D7DCE2" strokeWidth={1.75} strokeDasharray="0.6 7" strokeLinecap="round" />
        {RING.map(([c, from, pct]) => (
          <circle key={c} cx={105} cy={105} r={80} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${drawn ? Math.max(1, (len * pct) / 100 - 22) : 0} ${len}`} strokeDashoffset={(-len * from) / 100 - 11} transform="rotate(-90 105 105)" style={{ transition: 'stroke-dasharray 1s ease-out', opacity: drawn ? 1 : 0 }} />
        ))}
        <text x={105} y={93} textAnchor="middle" fontSize={11} fill="#7A7771">
          Total Projects
        </text>
        <text x={105} y={124} textAnchor="middle" fontSize={27} fontWeight={800} fill={K.fg}>
          4
        </text>
      </svg>
      {SHARE.map(([l, c, , pct], i) => (
        <div key={l} className="absolute flex items-center gap-2.5 text-[13px]" style={{ left: 16, right: 16, top: 310 + i * 32.6 }}>
          <span className="h-[9px] w-[9px] rounded-full" style={{ background: c }} />
          <span className="flex-1" style={{ color: K.muted }}>
            {l}
          </span>
          <span className="font-bold">{pct}%</span>
        </div>
      ))}
      <span className="absolute text-[11px] font-bold tracking-[.03em]" style={{ left: 16, top: 453, color: K.muted }}>
        TOP PROJECTS
      </span>
      {[SHARE[1], SHARE[3]].map(([l, c, n], i) => (
        <div key={l} className="absolute rounded-[11px] border px-3 py-3 text-[13px]" style={{ left: 16 + i * 196, top: 484, width: 179, height: 76, background: K.soft, borderColor: K.line, color: '#7A7771' }}>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: c }} />
            {l}
          </span>
          <span className="mt-1 block text-[16px] font-extrabold" style={{ color: K.fg }}>
            {n}
          </span>
        </div>
      ))}
    </At>
  );
}

const TEAM: [string, string, string, string, string][] = [
  ['Noah Kim', 'Developer', '92%', '14', '32h'],
  ['Olivia Reed', 'Designer', '88%', '11', '28h'],
  ['Sofia Lane', 'QA Engineer', '81%', '9', '21h'],
  ['Lucas Hart', 'Project Manager', '95%', '16', '30h'],
];
const MESSAGES: [string, string, string][] = [
  ['Emma Davis', '10 min ago', 'The homepage looks great! Can we swap the second photo before launch?'],
  ['Liam Carter', '1h ago', 'Invoice paid. When does phase two start?'],
];
const ORDERS: [string, string, string, string][] = [
  ['Website Redesign', 'Emma Davis', '28-12-2026', 'Completed'],
  ['Brand Identity Package', 'Liam Carter', '15-01-2027', 'Pending'],
  ['SEO Audit', 'Sofia Lane', '09-01-2027', 'Completed'],
  ['Social Media Setup', 'Lucas Hart', '22-01-2027', 'Pending'],
];
const RECENT: [string, string, number, string][] = [
  ['Website Redesign', 'Olivia Reed', 43, '28 Dec, 2026'],
  ['Mobile App Development', 'Noah Kim', 45, '18 Jan, 2027'],
  ['Social Media Campaign', 'Sofia Lane', 88, '08 Jan, 2027'],
];

function Msg({ m, hot }: { m: [string, string, string]; hot?: boolean }) {
  return (
    <div className="flex gap-2 rounded-lg border p-4" style={{ borderColor: K.line, background: hot ? pa(5) : undefined }}>
      <Avatar name={m[0]} />
      <div className="min-w-0 flex-1 text-[12px]">
        <div className="flex items-center gap-2 font-medium">
          {m[0]}
          <span className="text-[8px]" style={{ color: '#C7C3BD' }}>
            ●
          </span>
          <span className="text-[10px] font-normal" style={{ color: '#7A7771' }}>
            {m[1]}
          </span>
        </div>
        <div className="mt-2.5 leading-[18px]" style={{ color: '#7A7771' }}>
          {m[2]}
        </div>
        <div className="mt-2.5 flex items-center gap-2 border-t pt-2 font-medium" style={{ borderColor: K.line, color: '#7A7771' }}>
          <MessageCircle size={18} strokeWidth={1.75} />
          Reply
        </div>
      </div>
    </div>
  );
}

function LowerDash() {
  return (
    <>
      <Panel x={308} y={924} w={407} h={483} title="Tasks Overview" right={<SeeAll />}>
        <div className="flex h-[74px] flex-col items-center justify-center rounded-md" style={{ background: K.soft }}>
          <span className="text-[17px] font-bold">3</span>
          <span className="text-[13px]" style={{ color: K.muted }}>
            Total Tasks
          </span>
        </div>
        {(
          [
            ['To Do', 3, 100, K.muted],
            ['In Progress', 0, 0, K.info],
            ['Done', 0, 0, K.ok],
          ] as [string, number, number, string][]
        ).map(([l, n, p, c]) => (
          <div key={l} className="mt-4">
            <div className="mb-1.5 flex items-center gap-1.5 text-[12px]" style={{ color: '#7A7771' }}>
              <span className="h-3 w-3 rounded-full border-[1.5px]" style={{ borderColor: c }} />
              <span className="flex-1">{l}</span>
              <span className="font-medium" style={{ color: c }}>
                {n}
              </span>
              <span className="text-[10px]">{p}%</span>
            </div>
            <Meter v={p} color={c} />
          </div>
        ))}
      </Panel>
      <Panel x={738} y={924} w={407} h={483} title="Recent Discussions" right={<SeeAll />}>
        <div className="flex flex-col gap-4">
          {MESSAGES.map((m) => (
            <Msg key={m[0]} m={m} />
          ))}
        </div>
      </Panel>
      <Panel x={1169} y={924} w={407} h={483} title="Team Member Performance" right={<SeeAll />}>
        {TEAM.map(([n, r, e, c, h]) => (
          <div key={n} className="flex h-[79px] items-center border-b text-center last:border-0" style={{ borderColor: K.line }}>
            <Avatar name={n} size={46} />
            <span className="ml-3.5 w-[104px] text-left">
              <span className="block truncate text-[14px] font-bold">{n}</span>
              <span className="text-[11px]" style={{ color: '#7A7771' }}>
                {r}
              </span>
            </span>
            {[
              [e, 'Efficiency'],
              [c, 'Completed'],
              [h, 'Hours'],
            ].map(([v, l], k) => (
              <span key={l} className="flex-1">
                <span className="block text-[14px] font-extrabold" style={{ color: k ? K.fg : '#22C55E' }}>
                  {v}
                </span>
                <span className="text-[11px]" style={{ color: K.muted }}>
                  {l}
                </span>
              </span>
            ))}
          </div>
        ))}
      </Panel>
      <Panel x={308} y={1431} w={837} h={463} title="Recent Orders" right={<SeeAll />}>
        <div className="-mx-4 flex h-[34px] items-center border-y px-4 text-[10.5px] font-medium tracking-[.05em] uppercase" style={{ borderColor: K.line, color: K.muted }}>
          <span className="w-[270px]">Service Name</span>
          <span className="w-[230px]">Client</span>
          <span className="w-[170px]">Delivery Date</span>
          Status
        </div>
        {ORDERS.map(([s, c, d, st]) => (
          <div key={s} className="-mx-4 flex h-[45px] items-center border-b px-4 text-[14px]" style={{ borderColor: 'rgba(228,226,221,.6)' }}>
            <span className="flex w-[270px] items-center gap-3 font-medium">
              <span className="flex h-8 w-10 items-center justify-center rounded-md" style={{ background: K.soft, color: K.muted }}>
                <ImageIcon size={16} strokeWidth={1.75} />
              </span>
              {s}
            </span>
            <span className="flex w-[230px] items-center gap-2">
              <Avatar name={c} size={26} />
              {c}
            </span>
            <span className="w-[170px]">{d}</span>
            <Pill bg={st === 'Completed' ? K.okBg : K.soft} color={st === 'Completed' ? K.ok : K.muted}>
              {st}
            </Pill>
          </div>
        ))}
      </Panel>
      <Panel x={1169} y={1431} w={407} h={463} title="Recent Projects" right={<SeeAll />}>
        {RECENT.map(([n, who, pct, d]) => (
          <div key={n} className="mb-4 rounded-lg border p-[11px] text-[12px]" style={{ borderColor: K.line, height: 117 }}>
            <div className="flex items-center justify-between font-semibold">
              {n}
              <span className="rounded-full px-2.5 py-0.5 text-[10px] font-medium" style={{ background: 'rgba(60,131,246,.2)', color: K.info }}>
                In Progress
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5" style={{ color: '#7A7771' }}>
              <Avatar name={who} size={20} />
              {who}
            </div>
            <div className="mt-2 flex items-center gap-2 font-medium">
              {pct}%
              <Meter v={pct} color="#3C83F6" className="flex-1" />
            </div>
            <div className="mt-2 flex items-center gap-1.5" style={{ color: '#7A7771' }}>
              <Calendar size={14} strokeWidth={1.75} />
              {d}
            </div>
          </div>
        ))}
      </Panel>
    </>
  );
}

const vs = (a: string, p: string) => (
  <>
    {a} <b className="font-semibold text-[#312E2B]">vs last {p}</b>
  </>
);
const bold = (t: string) => <b className="font-semibold text-[#312E2B]">{t}</b>;
const teamStats = (month: boolean): Stat[] => [
  { l: 'Total Revenue', v: '$2500', sub: month ? 'This Month' : 'This Year', c: '#7C5CFF', note: vs('increased by 100%', month ? 'month' : 'year') },
  { l: 'Total Clients', v: '14', sub: 'All time', c: '#10B981', note: bold(month ? '+7 new this month' : '+14 new this year') },
  { l: 'Total Invoice Send', v: month ? '3' : '6', sub: month ? 'This Month' : 'This Year', c: '#0EA5A3', note: month ? vs('increased by 50%', 'month') : vs('increased by 100%', 'year') },
  { l: 'Total Project', v: '4', sub: '0 completed', c: '#3B82F6', note: bold(month ? '+1 new this month' : '+4 new this year') },
  { l: 'Total Deals', v: '12', sub: 'All time', c: '#E5484D', note: bold(month ? '+6 new this month' : '+12 new this year') },
];

const Th = ({ cols, y }: { cols: [string, number][]; y: number }) => (
  <>
    <At x={308} y={y} w={1268} h={34} className="border-b" style={{ borderColor: K.line }} />
    {cols.map(([l, x]) => (
      <At key={l} x={x} y={y + 9} className="text-[10.5px] leading-4 font-medium tracking-[.05em] whitespace-nowrap uppercase" style={{ color: K.muted }}>
        {l}
      </At>
    ))}
  </>
);

const SHARED: [string, string, string, string, number, string, string, string][] = [
  ['Website Redesign', 'Emma Davis', 'Olivia Reed', 'High', 43, '01 Dec 2026 – 28 Dec 2026', '100', '#F59F0A'],
  ['Mobile App Development', 'Liam Carter', 'Noah Kim', 'Medium', 45, '20 Nov 2026 – 18 Jan 2027', '90', '#3C83F6'],
  ['Social Media Campaign', 'Sofia Lane', 'Lucas Hart', 'Low', 88, '05 Dec 2026 – 08 Jan 2027', '94', '#21C45D'],
];

function SharedProjects({ hot }: { hot: boolean }) {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="flex items-center gap-2 text-[24px] leading-8 font-semibold">
        Projects
        <span className="rounded-full px-2 text-[12px] leading-5 font-medium" style={{ background: K.soft, color: K.muted }}>
          3
        </span>
      </At>
      <At x={308} y={139} className="flex gap-2">
        <span className="flex h-8 items-center gap-2 rounded-[7px] border px-2.5 text-[13px]" style={{ width: 236, borderColor: K.line, color: K.muted }}>
          <Search size={14} />
          Search projects
        </span>
        <PBtn>
          <Filter size={14} />
          Filter
        </PBtn>
        <PBtn>
          <ListFilter size={14} />
          Sort
        </PBtn>
        <PBtn>
          <Rows3 size={14} />
          Group
        </PBtn>
        <PBtn>
          <SquareKanban size={14} />
          Columns
        </PBtn>
      </At>
      <Th
        y={190}
        cols={[
          ['Project', 324],
          ['Client', 586],
          ['Manager', 742],
          ['Priority', 900],
          ['Progress', 1010],
          ['Timeline', 1150],
          ['Status', 1366],
          ['Health', 1476],
        ]}
      />
      {SHARED.map(([n, c, m, pr, pct, d, h, col], i) => {
        const y = 224 + i * 46;
        return (
          <div key={n} className="text-[13px] leading-[46px] whitespace-nowrap">
            <At x={308} y={y} w={1268} h={46} t={`sp-${i}`} className="border-b transition-colors" style={{ borderColor: K.line, background: hot && i === 0 ? 'rgba(238,236,232,.6)' : undefined }} />
            <At x={324} y={y} className="text-[14px] font-medium">
              {n}
            </At>
            <At x={586} y={y} h={46} className="flex items-center gap-2">
              <Avatar name={c} />
              {c}
            </At>
            <At x={742} y={y} h={46} className="flex items-center gap-2">
              <Avatar name={m} />
              {m}
            </At>
            <At x={900} y={y} h={46} className="flex items-center">
              <span className="flex h-6 items-center gap-1 rounded-md border px-2 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
                <Flag size={13} style={{ color: col }} />
                {pr}
              </span>
            </At>
            <At x={1010} y={y} h={46} w={110} className="flex items-center gap-2">
              <Meter v={pct} h={5} className="flex-1" />
              {pct}%
            </At>
            <At x={1150} y={y} className="text-[12px]" style={{ color: K.muted }}>
              {d}
            </At>
            <At x={1366} y={y} h={46} className="flex items-center">
              <Pill round bg="rgba(60,131,246,.2)" color={K.info}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#3C83F6' }} />
                Working
              </Pill>
            </At>
            <At x={1476} y={y} h={46} className="flex items-center">
              <Pill round bg="rgba(33,196,93,.15)" color="#21A651">
                On track {h}
              </Pill>
            </At>
          </div>
        );
      })}
      <PagerRow y={362} n={3} />
    </div>
  );
}

const ACCESS: [string, string, string][] = [
  ['Emma Davis', 'emma@davis.example', 'Davis Interiors'],
  ['Liam Carter', 'liam@carter.example', 'Carter & Co.'],
  ['Sofia Lane', 'sofia@lane.example', 'Lane Studio'],
];

function ClientAccess() {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} w={1268} h={37} className="flex border-b text-[14px] font-medium" style={{ borderColor: K.line }}>
        {(
          [
            ['Portal Access', KeyRound],
            ['Client Activity', RefreshCw],
            ['Wizard Log & Queries', FileText],
          ] as const
        ).map(([l, I], i) => (
          <span key={l} className="mr-5 flex h-[37px] items-center gap-2 border-b-2 px-0.5" style={{ borderColor: i ? 'transparent' : P, color: i ? K.fg : P }}>
            <I size={18} strokeWidth={1.75} />
            {l}
          </span>
        ))}
      </At>
      <At x={308} y={157} className="flex items-center gap-4">
        <span className="flex h-[52px] w-[52px] items-center justify-center rounded-lg" style={{ background: pa(10), color: P }}>
          <UsersRound size={24} strokeWidth={1.75} />
        </span>
        <span>
          <span className="block text-[17px] font-semibold">Client Portal Access</span>
          <span className="text-[14px]" style={{ color: K.muted }}>
            Manage and monitor client portal access
          </span>
        </span>
      </At>
      <At x={1452} y={165}>
        <PBtn primary h={36} w={124} style={{ fontSize: 14 }}>
          <Plus size={16} />
          Add Client
        </PBtn>
      </At>
      <At x={308} y={229} w={1268} h={1} style={{ background: K.line }} />
      <At x={308} y={253} w={384} h={40} className="flex items-center gap-2 rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={16} />
        Search by name or email...
      </At>
      <Th
        y={317}
        cols={[
          ['Name', 324],
          ['Email', 590],
          ['Company', 900],
          ['Portal Access', 1240],
          ['Action', 1510],
        ]}
      />
      {ACCESS.map(([n, e, c], i) => {
        const y = 351 + i * 45;
        return (
          <div key={n} className="text-[14px] leading-[45px] whitespace-nowrap">
            <At x={308} y={y} w={1268} h={45} className="border-b" style={{ borderColor: K.line }} />
            <At x={324} y={y} h={45} className="flex items-center gap-2.5 font-medium">
              <Avatar name={n} />
              {n}
            </At>
            <At x={590} y={y}>
              {e}
            </At>
            <At x={900} y={y}>
              {c}
            </At>
            <At x={1240} y={y + 11} t={i ? undefined : 'active'} className="h-6 rounded-full border px-2.5 text-[12px] leading-[22px] font-semibold" style={{ background: K.okBg, borderColor: 'rgba(33,196,93,.3)', color: K.ok }}>
              Active
            </At>
            <At x={1520} y={y + 10} className="flex h-6 w-6 items-center justify-center rounded border" style={{ borderColor: K.line, color: K.muted }}>
              <Ellipsis size={16} />
            </At>
          </div>
        );
      })}
      <PagerRow y={486} n={3} />
    </div>
  );
}

type HeroSt = { page: 'dash' | 'shared' | 'access'; drawn: boolean; off: Key[]; menu: boolean; hot: string; month: boolean; scroll: number; open: string[]; row: boolean };
const HERO: HeroSt = { page: 'dash', drawn: false, off: [], menu: false, hot: 'This Year', month: false, scroll: 0, open: ['Main menu'], row: false };

export function PortalHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<HeroSt>({ ...HERO, drawn: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<HeroSt>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const click = (id: string, travel = 750) => clickOn(k, ref.current, setCur, id, { travel });
      set({ drawn: true });
      await k.wait(1900);
      await click('leg-due');
      set({ off: ['due'] });
      await k.wait(700);
      await click('leg-due', 250);
      set({ off: [] });
      await k.wait(700);
      await click('period');
      set({ menu: true });
      await k.wait(450);
      setCur({ ...at(ref.current, 'opt-This Month'), down: false, shown: true });
      await k.wait(600);
      set({ hot: 'This Month' });
      await click('opt-This Month', 150);
      set({ menu: false, month: true, drawn: false });
      await k.wait(250);
      set({ drawn: true });
      await k.wait(1700);
      set({ scroll: 850 });
      await k.wait(3000);
      set({ scroll: 0 });
      await k.wait(900);
      await click('g-Main menu', 800);
      set({ open: [] });
      await k.wait(450);
      await click('g-Client portal', 450);
      set({ open: ['Client portal'] });
      await k.wait(600);
      await click('s-Shared Projects', 550);
      set({ page: 'shared' });
      await k.wait(900);
      setCur({ ...at(ref.current, 'sp-0', -300), down: false, shown: true });
      await k.wait(700);
      set({ row: true });
      await k.wait(1300);
      await click('s-Client Access');
      set({ page: 'access', row: false });
      await k.wait(700);
      setCur({ ...at(ref.current, 'active', 30, 16), down: false, shown: true });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(HERO);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...HERO, drawn: true }),
      loopDelay: 600,
    },
  );

  const page = s.page === 'dash' ? 'Dashboard' : s.page === 'shared' ? 'Shared Projects' : 'Client Access';
  return (
    <div ref={ref}>
      <Stage shell="team" active={page} open={s.open} crumbs={s.page === 'dash' ? [] : ['Client Portal', page]} cur={cur}>
        {s.page === 'dash' && (
          <div className="absolute inset-0" style={scrolled(s.scroll)}>
            <At x={308} y={95} className="text-[20px] leading-7 font-semibold">
              Overview
            </At>
            <At x={1460} y={93} w={116} className="flex justify-end">
              <Pick t="period">{s.month ? 'This Month' : 'This Year'}</Pick>
            </At>
            <Stats items={teamStats(s.month)} y={137} drawn={s.drawn} />
            <Sales off={s.off} drawn={s.drawn || s.month} />
            <ProjectStatus drawn={s.drawn || s.month} />
            <LowerDash />
            {s.menu && (
              <At x={1422} y={129} w={154} h={170} className="z-10 rounded-md border bg-white p-1 text-[14px]" style={{ borderColor: K.line, boxShadow: '0 4px 12px rgba(0,0,0,.1)', animation: 'svc-pop .15s ease-out' }}>
                {['Select Duration', 'Today', 'This Week', 'This Month', 'This Year'].map((o, i) => (
                  <div key={o} data-t={`opt-${o}`} className="flex h-8 items-center rounded pl-8" style={{ fontWeight: i ? 400 : 600, background: o === s.hot ? '#EEECE8' : undefined }}>
                    {o === 'This Year' && <Check size={16} className="absolute left-3" />}
                    {o}
                  </div>
                ))}
              </At>
            )}
          </div>
        )}
        {s.page === 'shared' && <SharedProjects hot={s.row} />}
        {s.page === 'access' && <ClientAccess />}
      </Stage>
    </div>
  );
}

/* ── 1. The client's dashboard ── */

const clientStats = (paid: boolean): Stat[] => [
  { l: 'Outstanding Balance', v: paid ? '$0' : '$2,450', sub: 'This Year', c: '#7C5CFF', note: vs('decreased by 9%', 'year'), down: true },
  { l: 'Total Project', v: '4', sub: '1 completed', c: '#10B981', note: bold('+3 new this year') },
  { l: 'Total File', v: '12', sub: 'All time', c: '#0EA5A3', note: bold('+12 new this year') },
  { l: 'Total Ticket', v: '22', sub: 'All time', c: '#3B82F6', note: bold('+9 new this year') },
  { l: 'Invoice', v: '5', sub: 'This Year', c: '#E5484D', note: vs('increased by 25%', 'year') },
];
const CURRENT: [string, string, string][] = [
  ['Website Redesign', '28 Dec, 2026', 'In Progress'],
  ['Mobile App Development', '18 Jan, 2027', 'In Progress'],
  ['Social Media Campaign', '08 Jan, 2027', 'Pending'],
  ['Brand Identity Package', '02 Dec, 2026', 'Complete'],
];
const TONE: Record<string, [string, string]> = { 'In Progress': ['rgba(60,131,246,.2)', K.info], Pending: [K.warnBg, K.warn], Complete: [pa(10), P] };
const TICKETS = { month: [[4, 50], [3, 38], [1, 12]], year: [[6, 27], [4, 18], [12, 55]] } as const;
const CLIENT_MSGS: [string, string, string][] = [
  ['Olivia Reed', '10 min ago', 'The new homepage draft is ready for you. Tell me what you think!'],
  ['Noah Kim', '1h ago', 'Contact form is live on the staging site, please try it once.'],
  ['Lucas Hart', '3h ago', 'We moved the launch checklist into the project files.'],
  ['Sofia Lane', 'Yesterday', 'Mobile layout passed testing on iOS and Android.'],
];
const QUOTES: [string, string, string, string, string][] = [
  ['QUO-1042', 'Website Redesign Proposal', '$4,500', '28 Dec, 2026', 'Approved'],
  ['QUO-1039', 'Monthly Care Plan', '$450', '15 Jan, 2027', 'Pending'],
];

/** The client's dashboard, also used as the end of the branding step. */
export function ClientDash({ scroll = 0, drawn, year, menu, hot }: { scroll?: number; drawn: boolean; year?: boolean; menu?: boolean; hot?: number }) {
  return (
    <div className="absolute inset-0" style={{ background: K.bg }}>
      <div className="absolute inset-0" style={scrolled(scroll)}>
        <At x={308} y={93}>
          <span className="block text-[20px] leading-7 font-semibold">Welcome back, Emma 👋</span>
          <span className="text-[14px] leading-5" style={{ color: '#7A7771' }}>
            Here&apos;s what&apos;s happening with your project
          </span>
        </At>
        <At x={1466} y={101}>
          <Pick>This Year</Pick>
        </At>
        <Stats items={clientStats(false)} y={153} drawn={drawn} bg={CARD} />
        <Panel x={308} y={342} w={622} h={520} title="Current Projects" right={<SeeAll />} bg={CARD}>
          <div className="mb-2 flex justify-between text-[14px]">
            Overall Completion
            <span className="font-semibold">56%</span>
          </div>
          <Meter v={drawn ? 56 : 0} h={8} />
          <span className="mt-2 mb-4 text-[12px]" style={{ color: '#7A7771' }}>
            1 of 4 Projects Completed
          </span>
          {CURRENT.map(([n, d, st], i) => (
            <div key={n} data-t={`cp-${i}`} className="mb-3 flex items-center justify-between rounded-lg border px-4 transition-shadow" style={{ height: 76, borderColor: K.line, boxShadow: hot === i ? '0 4px 10px rgba(0,0,0,.08)' : undefined }}>
              <span>
                <span className="block text-[14px] font-medium">{n}</span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[12px]" style={{ color: '#7A7771' }}>
                  <Calendar size={14} strokeWidth={1.75} />
                  Due: {d}
                </span>
              </span>
              <Pill round bg={TONE[st][0]} color={TONE[st][1]}>
                {st}
              </Pill>
            </div>
          ))}
        </Panel>
        <Panel x={954} y={342} w={622} h={520} title="Ticket Overview" right={<Pick t="tk">{year ? 'This Year' : 'This Month'}</Pick>} bg={CARD}>
          <div className="flex gap-2">
            {['Open', 'In Progress', 'Closed'].map((l, i) => (
              <div key={l} className="flex-1 rounded-lg border px-2 py-1" style={{ background: 'rgba(242,241,237,.5)', borderColor: K.line }}>
                <span className="block text-[14px]" style={{ color: K.muted }}>
                  {l}
                </span>
                <span className="text-[16px] font-bold">{TICKETS[year ? 'year' : 'month'][i][0]}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col justify-center gap-6">
            {['Open', 'In Progress', 'Closed'].map((l, i) => {
              const [n, p] = TICKETS[year ? 'year' : 'month'][i];
              return (
                <div key={l}>
                  <span className="mb-1.5 block text-[14px] font-semibold">{l}</span>
                  <Meter v={drawn ? p : 0} h={10} />
                  <span className="mt-1.5 flex justify-between text-[12px] font-medium" style={{ color: K.muted }}>
                    {n}
                    <b className="font-semibold" style={{ color: K.fg }}>
                      {p}%
                    </b>
                  </span>
                </div>
              );
            })}
          </div>
          {menu && (
            <div className="absolute z-10 rounded-md border bg-white p-1 text-[14px]" style={{ right: 16, top: 52, width: 140, borderColor: K.line, boxShadow: '0 4px 12px rgba(0,0,0,.1)', animation: 'svc-pop .15s ease-out' }}>
              {['This Week', 'This Month', 'This Year'].map((o) => (
                <div key={o} data-t={`tk-${o}`} className="flex h-8 items-center rounded pl-8">
                  {o === 'This Month' && <Check size={16} className="absolute left-3" />}
                  {o}
                </div>
              ))}
            </div>
          )}
        </Panel>
        <Panel x={308} y={886} w={837} h={360} title="Recent Discussions" right={<SeeAll />} bg={CARD}>
          <div className="grid grid-cols-2 gap-4">
            {CLIENT_MSGS.map((m) => (
              <Msg key={m[0]} m={m} />
            ))}
          </div>
        </Panel>
        <Panel x={1169} y={886} w={407} h={360} title="Quotes & Proposals" right={<SeeAll />} bg={CARD}>
          {QUOTES.map(([c, t, a, d, st]) => (
            <div key={c} className="mb-3 rounded-xl border p-3.5 text-[12px]" style={{ borderColor: K.line, color: '#7A7771' }}>
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border" style={{ background: pa(10), borderColor: K.line, color: P }}>
                  <FileText size={13} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center gap-2">
                    {c}
                    <Pill round bg={st === 'Approved' ? pa(10) : K.warnBg} color={st === 'Approved' ? P : K.warn}>
                      {st}
                    </Pill>
                  </span>
                  <span className="mt-1 block text-[14px] font-medium" style={{ color: K.fg }}>
                    {t}
                  </span>
                </span>
                <span className="text-[14px] font-medium" style={{ color: K.fg }}>
                  {a}
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t pt-2.5" style={{ borderColor: K.line }}>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} strokeWidth={1.75} />
                  Due: {d}
                </span>
                <PBtn h={26} style={{ fontSize: 12 }}>
                  View Details
                </PBtn>
              </div>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}

export function PortalDashboardScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const START = { drawn: false, scroll: 0, year: false, menu: false, hot: -1 };
  const [s, setS] = useState({ ...START, drawn: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<typeof START>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      set({ drawn: true });
      await k.wait(1500);
      await clickOn(k, ref.current, setCur, 'tk');
      set({ menu: true });
      await k.wait(400);
      await clickOn(k, ref.current, setCur, 'tk-This Year', { travel: 450 });
      set({ menu: false, year: true });
      await k.wait(1100);
      setCur({ ...at(ref.current, 'cp-0'), down: false, shown: true });
      await k.wait(700);
      set({ hot: 0 });
      await k.wait(700);
      set({ scroll: 314, hot: -1 });
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...START, drawn: true }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="client" active="Dashboard" cur={cur}>
        <ClientDash {...s} />
      </Stage>
    </div>
  );
}

/* ── 2. The project board a client follows ── */

type Task = { id: string; t: string; d: string; pri: string; who: string; col: number };
const COLS: [string, string, string][] = [
  ['Planned', K.muted, 'Planned'],
  ['To Do', K.muted, 'To Do'],
  ['In Progress', '#3C83F6', 'In Progress'],
  ['Completed', '#21C45D', 'Done'],
];
const TASKS: Task[] = [
  { id: 'WR-1', t: 'SEO and launch checklist', d: '26 Dec → 28 Dec', pri: 'Low', who: 'Lucas Hart', col: 0 },
  { id: 'WR-6', t: 'Design system in Figma', d: '05 Dec → 24 Dec', pri: 'Medium', who: 'Olivia Reed', col: 1 },
  { id: 'WR-4', t: 'Homepage wireframes', d: '04 Dec → 22 Dec', pri: 'High', who: 'Olivia Reed', col: 2 },
  { id: 'WR-5', t: 'Content outline and copy', d: '08 Dec → 23 Dec', pri: 'Medium', who: 'Lucas Hart', col: 2 },
  { id: 'WR-7', t: 'Build responsive navigation', d: '12 Dec → 26 Dec', pri: 'High', who: 'Noah Kim', col: 2 },
  { id: 'WR-3', t: 'Brand colors and typography', d: '01 Dec → 10 Dec', pri: 'Low', who: 'Olivia Reed', col: 3 },
  { id: 'WR-2', t: 'Kickoff meeting notes', d: '01 Dec → 03 Dec', pri: 'Low', who: 'Lucas Hart', col: 3 },
];
const FLAG: Record<string, string> = { Low: '#21C45D', Medium: '#3C83F6', High: '#F59F0A' };

function TaskCard({ t, live }: { t: Task; live?: boolean }) {
  const [, dot, st] = COLS[t.col];
  return (
    <div className="mb-2 rounded-lg px-3 pt-4 pb-3" style={{ background: K.bg, boxShadow: live ? `0 0 0 2px ${pa(45)}` : undefined, transition: 'box-shadow .4s', animation: live ? 'svc-in .35s ease-out' : undefined }}>
      <span className="inline-block rounded px-1 font-mono text-[11px] leading-[19px]" style={{ background: 'rgba(242,241,237,.6)', color: K.muted }}>
        {t.id}
      </span>
      <div className="mt-1 flex items-start gap-1.5 text-[15px] leading-[21px] font-medium" style={{ color: t.col === 3 ? K.muted : K.fg }}>
        <SquareCheck size={14} strokeWidth={1.75} className="mt-1 shrink-0" style={{ color: K.muted }} />
        {t.t}
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px]" style={{ color: K.muted }}>
        <CalendarClock size={14} strokeWidth={1.75} />
        {t.d}
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 text-[12px] font-medium" style={{ color: K.muted }}>
        <span className="flex h-6 items-center gap-1.5 rounded-full border px-2.5" style={{ borderColor: K.line }}>
          <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
          {st}
        </span>
        <span className="flex h-6 items-center gap-1 rounded-full border px-2.5" style={{ borderColor: K.line }}>
          <Flag size={14} style={{ color: FLAG[t.pri] }} />
          {t.pri}
        </span>
        <span className="flex-1" />
        <Avatar name={t.who} />
      </div>
    </div>
  );
}

const TABS: [string, typeof Calendar][] = [
  ['Tasks', SquareKanban],
  ['Calendar', Calendar],
  ['Gantt', ListFilter],
  ['Timesheet', CalendarClock],
  ['Inbox', MessageCircle],
  ['My requests', Inbox],
  ['Milestones', Flag],
  ['Overview', Info],
  ['Files', FolderClosed],
];

/** Project title, progress and tabs, as a client sees them. */
export function ProjectHead({ tab, pct }: { tab: string; pct: number }) {
  return (
    <>
      <At x={308} y={92} className="flex items-center gap-2.5 text-[21px] leading-[25px] font-semibold">
        Website Redesign
        <span className="rounded px-1.5 font-mono text-[12px] leading-[22px] font-normal" style={{ background: 'rgba(242,241,237,.6)', color: K.muted }}>
          WR
        </span>
        <Pill round bg="rgba(60,131,246,.2)" color={K.info}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#3C83F6' }} />
          Working
        </Pill>
        <Pill round bg="rgba(33,196,93,.15)" color="#21A651">
          On track 100
        </Pill>
        <span className="flex h-6 items-center gap-1 rounded-full border px-2.5 text-[12px] font-medium" style={{ borderColor: K.line, color: K.muted }}>
          <Flag size={14} style={{ color: FLAG.Medium }} />
          Medium
        </span>
      </At>
      <At x={308} y={122} className="flex items-center gap-1.5 text-[12.5px]" style={{ color: K.muted }}>
        <CalendarClock size={12} />
        01 Dec 2026 – 28 Dec 2026
      </At>
      <At x={1090} y={96} className="flex gap-7 text-[10.5px] font-medium tracking-[.06em] uppercase" style={{ color: K.muted }}>
        <span>
          Progress
          <span className="mt-2 flex items-center gap-2 text-[12px] tracking-normal" style={{ color: K.fg }}>
            <Meter v={pct} h={5} className="w-[104px]" />
            {pct}%
          </span>
        </span>
        <span className="border-l pl-5" style={{ borderColor: K.line }}>
          Project lead
          <span className="mt-1 flex items-center gap-2 text-[13px] font-normal tracking-normal normal-case">
            <Avatar name="Olivia Reed" size={22} />
            Olivia Reed
          </span>
        </span>
        <span className="border-l pl-5" style={{ borderColor: K.line }}>
          Members
          <span className="mt-1 flex -space-x-1.5">
            <Avatar name="Noah Kim" size={22} />
            <Avatar name="Lucas Hart" size={22} />
          </span>
        </span>
      </At>
      <At x={308} y={153} w={1268} h={37} className="flex border-b text-[13px]" style={{ borderColor: K.line }}>
        {TABS.map(([l, I]) => (
          <span key={l} data-t={`tab-${l}`} className="flex h-[37px] items-center gap-1.5 border-b-2 px-3" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? P : K.muted, fontWeight: l === tab ? 500 : 400 }}>
            <I size={15} strokeWidth={1.75} />
            {l}
          </span>
        ))}
      </At>
    </>
  );
}

export function Board({ moved, live, q = '', focus }: { moved: boolean; live?: boolean; q?: string; focus?: boolean }) {
  const all = TASKS.map((t) => (t.id === 'WR-4' && moved ? { ...t, col: 3 } : t));
  const list = all.filter((t) => t.t.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <At x={308} y={200} className="flex items-center gap-2 text-[13px]">
        <span className="flex h-8 items-center rounded-[7px] border px-0.5" style={{ background: 'rgba(242,241,237,.6)', borderColor: K.line, color: K.muted }}>
          <span className="flex h-7 items-center gap-1.5 rounded-[5px] px-2.5 font-medium" style={{ background: K.bg, color: K.fg }}>
            <SquareKanban size={15} />
            Kanban
          </span>
          <span className="flex items-center gap-1.5 px-2.5">
            <List size={15} />
            List
          </span>
          <span className="flex items-center gap-1.5 px-2.5">
            <Table2 size={15} />
            Table
          </span>
        </span>
        <span data-t="search" className="flex h-8 items-center gap-2 rounded-[7px] border px-2.5" style={{ width: 236, borderColor: focus ? P : K.line, color: q ? K.fg : K.muted }}>
          <Search size={14} style={{ color: K.muted }} />
          <span>
            {q || (focus ? '' : 'Search tasks…')}
            <Caret on={!!focus} />
          </span>
        </span>
        <PBtn style={{ background: K.bg }}>
          <Filter size={14} />
          Filter
        </PBtn>
        <PBtn style={{ background: K.bg, fontWeight: 400, color: K.muted }}>
          <Rows3 size={14} />
          Group: <b className="font-medium text-[#312E2B]">Stage</b>
        </PBtn>
      </At>
      <At x={1420} y={207} w={156} className="text-right text-[12.5px]" style={{ color: K.muted }}>
        {q ? `${list.length} of ${all.length}` : all.length} tasks
      </At>
      {COLS.map(([l, dot], c) => {
        const col = list.filter((t) => t.col === c);
        return (
          <At key={l} x={308 + c * 319} y={242} w={308} h={690} className="rounded-[10px] px-2" style={{ background: K.soft }}>
            <div className="flex h-[47px] items-center gap-2 px-1 text-[13.5px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot, opacity: 0.4 }} />
              {l}
              <span className="text-[12px] font-normal" style={{ color: K.muted }}>
                {col.length}
              </span>
            </div>
            {(c === 3 ? [...col].sort((a) => (a.id === 'WR-4' ? -1 : 0)) : col).map((t) => (
              <TaskCard key={t.id} t={t} live={live && t.id === 'WR-4'} />
            ))}
          </At>
        );
      })}
    </>
  );
}

export function PortalBoardScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const START = { q: '', focus: false, moved: false, live: false };
  const [s, setS] = useState({ ...START, moved: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<typeof START>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(700);
      await clickOn(k, ref.current, setCur, 'search');
      set({ focus: true });
      await k.type((q) => set({ q }), 'design', 90);
      await k.wait(1300);
      set({ q: '', focus: false });
      await k.wait(1200);
      set({ moved: true, live: true });
      await k.wait(1800);
      set({ live: false });
      await k.wait(2500);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...START, moved: true }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="client" active="Projects" open={['Main menu']} crumbs={['Projects', 'Website Redesign']} cur={cur}>
        <ProjectHead tab="Tasks" pct={s.moved ? 43 : 29} />
        <Board {...s} />
      </Stage>
    </div>
  );
}

/* ── 3. Paying an invoice ── */

export function PortalInvoiceScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [pay, setPay] = useState<Pay>('idle');
  const [gw, setGw] = useState<'stripe' | 'mollie'>('stripe');
  const [cur, setCur] = useCur();
  useScript(
    ref,
    async (k) => {
      await k.wait(900);
      await clickOn(k, ref.current, setCur, 'gw-mollie', { dx: -180 });
      setGw('mollie');
      await k.wait(700);
      await clickOn(k, ref.current, setCur, 'gw-stripe', { travel: 450, dx: -180 });
      setGw('stripe');
      await k.wait(700);
      await clickOn(k, ref.current, setCur, 'confirm');
      setPay('busy');
      await k.wait(1500);
      setPay('paid');
      await k.wait(3500);
    },
    {
      reset: () => {
        setPay('idle');
        setGw('stripe');
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setPay('idle'),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="bare" cur={cur}>
        <PublicInvoice pay={pay} gw={gw} />
      </Stage>
    </div>
  );
}

/* ── 4. Custom domain ── */

const DOMAIN = 'portal.youragency.com';
const OLD = 'https://app.taskip.net/brightline';
type DomSt = { v: string; focus: boolean; busy: boolean; step: 'none' | 'added' | 'check' | 'ok' | 'primary'; toast: string | null };
const DOM: DomSt = { v: '', focus: false, busy: false, step: 'none', toast: null };

function DomainPage({ s }: { s: DomSt }) {
  const has = s.step !== 'none';
  const ok = s.step === 'ok' || s.step === 'primary';
  const host = s.step === 'primary' ? DOMAIN : OLD;
  const act = (
    <span className="flex gap-2" style={{ color: K.muted }}>
      <Copy size={24} strokeWidth={1.75} />
      <ExternalLink size={24} strokeWidth={1.75} />
    </span>
  );
  return (
    <SettingsPage x={484} w={960} h={has ? (ok ? 545 : 700) : 595} title="Domain & Security" sub="You can setup your own subdomain from here to enjoy full white label." tabs={['Domain Settings', 'SSO', 'IP Allowlist']} tab="Domain Settings">
      <Label x={509} y={246} title="Current Domain" sub="The address your workspace is served from." />
      <At x={789} y={246} w={562} h={40} className="flex items-center rounded-md border px-3 text-[14px]" style={{ background: pa(10), borderColor: P, color: P }}>
        {host}
      </At>
      <At x={1363} y={254}>
        {act}
      </At>
      <At x={485} y={338} w={958} h={139} className="border-y" style={{ borderColor: K.line }} />
      <Label x={509} y={363} title="Add Custom Domain" sub="Connect your own domain to Taskip" />
      <At x={789} y={363} className="text-[14px] font-medium">
        Add Custom Domain
      </At>
      <At x={789} y={389} w={498} h={40} t="domain" className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: s.focus ? P : '#C7C3BD', color: s.v ? K.fg : K.muted }}>
        {s.v || (s.focus ? '' : 'crm.yourdomain.com')}
        <Caret on={s.focus} />
      </At>
      <At x={1303} y={389}>
        <PBtn t="add" primary h={40} w={116} style={{ fontSize: 14, opacity: s.busy ? 0.7 : 1 }}>
          {s.busy ? <Spinner size={15} /> : 'Add Domain'}
        </PBtn>
      </At>
      <At x={789} y={435} className="text-[12px]" style={{ color: K.muted }}>
        Connect your own domain to Taskip
      </At>
      <Label x={509} y={502} title="Domains" sub="Your primary domain and every domain you have added." />
      <At x={789} y={502} w={562} h={40} className="flex items-center gap-2 rounded-md border px-3 text-[14px]" style={{ background: K.soft, borderColor: K.line, color: P }}>
        {host}
        <span className="rounded bg-white px-2 font-medium">Primary</span>
      </At>
      <At x={1363} y={510}>
        {act}
      </At>
      {!has && (
        <At x={789} y={598} w={630} className="flex flex-col items-center gap-3 text-[14px] font-semibold">
          <span className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
            <ExternalLink size={26} strokeWidth={1.75} />
          </span>
          You haven&apos;t added any custom domains yet
        </At>
      )}
      {has && (
        <At x={789} y={558} w={630} className="rounded-md border" style={{ borderColor: K.line, animation: 'svc-in .3s ease-out' }}>
          <div className="border-b px-4 py-3 text-[14px] font-medium" style={{ borderColor: K.line }}>
            Custom Domains
          </div>
          <div className="px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="flex-1 font-mono text-[16px]">{DOMAIN}</span>
              <Copy size={16} className="mx-1.5" style={{ color: K.muted }} />
              <ExternalLink size={16} className="mx-1.5" style={{ color: K.muted }} />
              <span data-t="verify" className="rounded-md p-1.5" style={{ background: ok ? K.okBg : undefined, color: ok ? K.ok : K.muted }}>
                {ok ? <Check size={16} /> : <RefreshCw size={16} />}
              </span>
              {s.step === 'primary' ? (
                <span className="px-3 py-1 text-[14px]">Primary</span>
              ) : (
                <span data-t="primary" className="rounded-md px-3 py-1 text-[14px]" style={{ background: P, color: K.onPri, opacity: ok ? 1 : 0.4 }}>
                  Make Primary
                </span>
              )}
              <Trash2 size={16} className="mx-1.5" />
            </div>
            <div className="mt-1 flex items-center">
              <Pill bg={ok ? K.okBg : K.warnBg} color={ok ? K.ok : K.warn}>
                {ok ? 'Verified' : 'Not verified'}
              </Pill>
              {s.step === 'check' && (
                <span className="ml-2 flex items-center gap-1 text-[12px]" style={{ color: K.info }}>
                  <LoaderCircle size={14} className="motion-safe:animate-spin" />
                  Checking DNS...
                </span>
              )}
            </div>
            {!ok && (
              <div className="mt-3 rounded-md p-3 text-[12px]" style={{ background: pa(10) }}>
                <div className="font-medium">DNS Configuration Required</div>
                <div className="mt-1">Add this record to your DNS provider</div>
                <div className="mt-2 rounded border p-2" style={{ background: K.bg, borderColor: K.line }}>
                  <div className="flex border-b pb-1 font-medium" style={{ borderColor: K.line }}>
                    <span className="w-[130px] px-2">Type</span>
                    <span className="w-[180px] px-2">Name</span>
                    <span className="px-2">Value</span>
                  </div>
                  <div className="flex pt-1.5 font-mono">
                    <span className="w-[130px] px-2 font-sans">CNAME</span>
                    <span className="w-[180px] px-2">portal</span>
                    <span className="flex items-center gap-2 px-2">
                      cname.taskip.net
                      <Copy size={12} style={{ color: K.muted }} />
                    </span>
                  </div>
                </div>
                <div className="mt-2">DNS changes may take up to 48 hours to propagate</div>
              </div>
            )}
          </div>
        </At>
      )}
      {!has && (
        <At x={485} y={746} w={958} h={69} className="flex items-center gap-1.5 border-t px-6 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
          <Info size={14} />
          About Custom Domains
          <span className="font-medium" style={{ color: K.priInk }}>
            Show
          </span>
        </At>
      )}
    </SettingsPage>
  );
}

export function PortalDomainScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<DomSt>({ ...DOM, step: 'primary' });
  const [cur, setCur] = useCur();
  const set = (p: Partial<DomSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(500);
      await clickOn(k, ref.current, setCur, 'domain', { travel: 600, dx: -160 });
      set({ focus: true });
      await k.type((v) => set({ v }), DOMAIN, 55);
      await clickOn(k, ref.current, setCur, 'add', { travel: 550 });
      set({ focus: false, busy: true });
      await k.wait(700);
      set({ busy: false, v: '', step: 'added', toast: `${DOMAIN} - Domain added successfully` });
      await k.wait(1700);
      await clickOn(k, ref.current, setCur, 'verify', { travel: 600 });
      set({ step: 'check', toast: null });
      await k.wait(1400);
      set({ step: 'ok' });
      await k.wait(800);
      await clickOn(k, ref.current, setCur, 'primary', { travel: 500 });
      set({ step: 'primary' });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(DOM);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...DOM, step: 'primary' }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Settings', 'Workspace']} toast={s.toast} cur={cur}>
        <DomainPage s={s} />
        <SettingsNav active="Domain & Security" />
      </Stage>
    </div>
  );
}

/* ── 5. Which menu items clients see ── */

const MENU: [string, string[]][] = [
  ['Main Menu', ['Tasks', 'Emails', 'Discussions', 'Projects', 'WhatsApp']],
  ['CRM', ['Deals', 'Contacts', 'Companies', 'Meetings']],
];
const ON0 = ['Discussions', 'Projects', 'Meetings'];

export function PortalMenuScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string[]>([...ON0, 'Tasks']);
  const [client, setClient] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [cur, setCur] = useCur();
  useScript(
    ref,
    async (k) => {
      await k.wait(700);
      for (const m of ['Tasks', 'WhatsApp']) {
        await clickOn(k, ref.current, setCur, `sw-${m}`, { travel: 750 });
        setOn((o) => [...o, m]);
        await k.wait(350);
        setToast('Menu visibility updated');
        await k.wait(1000);
        setToast(null);
      }
      await k.wait(400);
      setCur(CURSOR_HIDDEN);
      setClient(true);
      await k.wait(4200);
    },
    {
      reset: () => {
        setOn(ON0);
        setClient(false);
        setToast(null);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setClient(false),
      loopDelay: 500,
    },
  );
  const main = ['Dashboard', ...MENU[0][1].filter((m) => on.includes(m))];
  const top = [302, 650];
  return (
    <div ref={ref}>
      {client ? (
        <Stage shell="client" active="Dashboard" open={['Main menu']} main={main.length > 1 ? main : CLIENT_MENU} cur={cur}>
          <ClientDash drawn />
        </Stage>
      ) : (
        <Stage shell="settings" crumbs={['Settings']} toast={toast} cur={cur}>
          <SettingsPage x={362} w={1200} h={760} title="Customization" sub="Control which menu items clients see in the portal, rename them, and drag to reorder." tabs={['Modules', 'Team Menu', 'Client Menu', 'Terminology', 'Custom Fields', 'Group Fields', 'Dashboard Customization']} tab="Client Menu">
            <Label x={387} y={246} title="Menu items" sub="Visible to client users only" />
            <At x={667} y={246} className="flex items-center gap-1.5 text-[14px]" style={{ color: K.muted }}>
              <Info size={14} />
              How this works
              <span className="font-medium" style={{ color: K.priInk }}>
                Show
              </span>
            </At>
            {MENU.map(([g, items], gi) => (
              <div key={g}>
                <At x={667} y={top[gi] - 20} className="text-[12px] font-medium uppercase" style={{ color: K.muted }}>
                  {g}
                </At>
                {items.map((m, i) => (
                  <At key={m} x={667} y={top[gi] + 6 + i * 62} w={870} h={54} className="flex items-center rounded-lg border bg-white px-3 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
                    <GripVertical size={16} />
                    <span className="ml-3 w-[124px]">{m}</span>
                    <span className="flex h-8 items-center rounded-md border px-3 text-[14px]" style={{ width: 220, borderColor: '#C7C3BD', color: K.fg }}>
                      {m}
                    </span>
                    <span className="flex-1" />
                    <Toggle on={on.includes(m)} t={`sw-${m}`} />
                  </At>
                ))}
              </div>
            ))}
          </SettingsPage>
          <SettingsNav active="Customization" />
        </Stage>
      )}
    </div>
  );
}
