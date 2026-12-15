'use client';

import { ArrowUp, ArrowUpRight, CalendarDays, ChevronDown, Clock, Mail, MessagesSquare } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Avatar, T, card } from './ui';

/* Dashboard page of the redesigned app: overview cards, sales chart, project status and the activity row. */

const STATS = [
  { title: 'Total Revenue', value: '$48,920', sub: 'This Year', foot: ['24%', ' vs last year'], color: '#8B5CF6', bars: [5, 7, 6, 8, 7, 9, 8, 10, 9, 11, 10, 12] },
  { title: 'Total Contacts', value: '1,284', sub: 'All time', foot: ['+312 new this year', ''], color: '#10B981', bars: [6, 8, 7, 9, 8, 9, 7, 10, 9, 10, 8, 11] },
  { title: 'Total Invoice Send', value: '386', sub: 'This Year', foot: ['18%', ' vs last year'], color: '#0D9488', bars: [5, 6, 8, 7, 9, 8, 10, 9, 11, 10, 12, 11] },
  { title: 'Total Project', value: '74', sub: '52 completed', foot: ['+21 new this year', ''], color: '#3B82F6', bars: [6, 7, 6, 8, 9, 8, 9, 7, 10, 9, 10, 9] },
  { title: 'Total Deals', value: '129', sub: 'All time', foot: ['+46 new this year', ''], color: '#EF4444', bars: [7, 6, 8, 7, 9, 8, 7, 9, 8, 10, 9, 10] },
];

function MiniBars({ bars, color, drawn, delay = 0 }: { bars: number[]; color: string; drawn: boolean; delay?: number }) {
  return (
    <div className="flex h-[38px] items-end gap-[2.5px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className="w-[3.5px] origin-bottom rounded-t-[1px]"
          style={{
            height: b * 3.2,
            background: color,
            opacity: 0.55 + (i / bars.length) * 0.45,
            transform: drawn ? 'scaleY(1)' : 'scaleY(.08)',
            transition: `transform .6s cubic-bezier(.3,1.3,.5,1) ${delay + i * 35}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function StatCard({ i, drawn, compact }: { i: number; drawn: boolean; compact?: boolean }) {
  const s = STATS[i];
  return (
    <div className="flex min-w-0 flex-1 flex-col px-[16px] pt-[14px] pb-[12px]" style={card}>
      <div className="flex items-center justify-between">
        <span className="truncate text-[14px] font-medium" style={{ color: T.text }}>
          {s.title}
        </span>
        <ArrowUpRight className="size-[14px] shrink-0" style={{ color: T.text }} strokeWidth={1.8} />
      </div>
      <div className="mt-[6px] flex items-end justify-between gap-[8px]">
        <div className="min-w-0">
          <p className="text-[28px] leading-[32px] font-extrabold tracking-[-0.01em]">{s.value}</p>
          <p className="text-[13px]" style={{ color: T.muted }}>
            {s.sub}
          </p>
        </div>
        {!compact && <MiniBars bars={s.bars} color={s.color} drawn={drawn} delay={i * 80} />}
      </div>
      <div className="mt-[10px] flex items-center gap-[5px] border-t pt-[9px] text-[12px] whitespace-nowrap" style={{ borderColor: T.line, color: T.muted }}>
        <ArrowUp className="size-[12px] shrink-0" style={{ color: T.green }} strokeWidth={2} />
        <span className="truncate">
          <span className="font-semibold" style={{ color: s.foot[1] ? T.green : T.ink }}>{s.foot[0]}</span>
          <span style={{ color: T.muted }}>
            {s.foot[1]}
          </span>
        </span>
      </div>
    </div>
  );
}

/* Smooth monthly series for the sales chart (viewBox 600 x 200, y grows downward). */
const SERIES = [
  { c: '#16A34A', fill: 'rgba(22,163,74,.10)', d: 'M0 172 C 40 168, 60 150, 100 146 S 160 128, 200 120 S 260 118, 300 98 S 360 80, 400 84 S 460 56, 500 48 S 560 30, 600 18' },
  { c: '#EF4444', fill: 'rgba(239,68,68,.045)', d: 'M0 186 C 40 184, 60 176, 100 172 S 160 166, 200 160 S 260 158, 300 146 S 360 140, 400 136 S 460 120, 500 116 S 560 104, 600 96' },
  { c: '#F59E0B', fill: 'rgba(245,158,11,.05)', d: 'M0 194 C 40 192, 60 188, 100 186 S 160 180, 200 178 S 260 176, 300 170 S 360 162, 400 164 S 460 150, 500 146 S 560 138, 600 130' },
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Pill({ label, bg, fg, dot }: { label: string; bg: string; fg: string; dot: string }) {
  return (
    <span className="flex h-[28px] items-center gap-[6px] rounded-[7px] px-[10px] text-[11.5px] font-medium" style={{ background: bg, color: fg }}>
      <span className="size-[7px] rounded-full" style={{ background: dot }} />
      {label}
    </span>
  );
}

export function SalesCard({ drawn, style }: { drawn: boolean; style?: CSSProperties }) {
  return (
    <div className="flex min-w-0 flex-col p-[16px]" style={{ ...card, ...style }}>
      <div className="flex items-center gap-[8px]">
        <span className="mr-auto text-[18px] font-semibold">Sales Analytics</span>
        <Pill label="Total Sales" bg="#E8F7EF" fg="#15803D" dot="#16A34A" />
        <Pill label="Paid Amount" bg="#FFF2DE" fg="#B45309" dot="#F59E0B" />
        <Pill label="Due Amount" bg="#FDE9E9" fg="#B91C1C" dot="#EF4444" />
        <span className="flex h-[32px] items-center gap-[6px] rounded-[8px] border px-[10px] text-[12px] font-medium" style={{ borderColor: T.line }}>
          <CalendarDays className="size-[13px]" strokeWidth={1.8} /> This Year <ChevronDown className="size-[13px]" strokeWidth={1.8} />
        </span>
      </div>
      <div className="relative mt-[14px] flex min-h-0 flex-1">
        <div className="flex flex-col justify-between pr-[10px] pb-[22px] text-right text-[10.5px]" style={{ color: T.muted }}>
          {['$25k', '$20k', '$15k', '$10k', '$5k', '$0'].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="absolute inset-x-0 h-px" style={{ top: `${i * 20}%`, background: '#EFEDE8' }} />
            ))}
            <svg viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              {SERIES.map((s, i) => (
                <path
                  key={'f' + i}
                  d={`${s.d} L600 200 L0 200 Z`}
                  fill={s.fill}
                  style={{ opacity: drawn ? 1 : 0, transition: `opacity .8s ease ${900 + i * 150}ms` }}
                />
              ))}
              {SERIES.map((s, i) => (
                <path
                  key={i}
                  d={s.d}
                  fill="none"
                  stroke={s.c}
                  strokeWidth={2}
                  pathLength={1}
                  style={{ strokeDasharray: 1, strokeDashoffset: drawn ? 0 : 1, transition: `stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1) ${i * 150}ms` }}
                />
              ))}
            </svg>
          </div>
          <div className="flex justify-between pt-[8px] text-[10.5px]" style={{ color: T.muted }}>
            {MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const STATUS = [
  { l: 'Draft', v: 22, c: '#64748B' },
  { l: 'Working', v: 41, c: '#3B82F6' },
  { l: 'Review', v: 12, c: '#F59E0B' },
  { l: 'Completed', v: 25, c: '#22C55E' },
];

export function StatusCard({ drawn, style }: { drawn: boolean; style?: CSSProperties }) {
  const r = 54;
  const len = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex min-w-0 flex-col p-[16px]" style={{ ...card, ...style }}>
      <div className="flex items-center justify-between">
        <span className="text-[18px] font-semibold">Project Status</span>
        <span className="flex h-[32px] items-center gap-[6px] rounded-[8px] border px-[10px] text-[12px] font-medium" style={{ borderColor: T.line }}>
          This Year <ChevronDown className="size-[13px]" strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-[14px] flex items-center gap-[18px]">
        <div className="relative size-[132px] shrink-0">
          <svg viewBox="0 0 132 132" className="size-full -rotate-90">
            <circle cx="66" cy="66" r={r - 14} fill="none" stroke="#E7E5E0" strokeWidth="1" strokeDasharray="2 3" />
            {STATUS.map((s, i) => {
              const seg = (s.v / 100) * len - 3;
              const off = -acc;
              acc += (s.v / 100) * len;
              return (
                <circle
                  key={s.l}
                  cx="66"
                  cy="66"
                  r={r}
                  fill="none"
                  stroke={s.c}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray={`${drawn ? seg : 0} ${len}`}
                  strokeDashoffset={off}
                  style={{ transition: `stroke-dasharray .7s ease ${300 + i * 160}ms` }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10.5px]" style={{ color: T.muted }}>
              Total Projects
            </span>
            <span className="text-[22px] font-bold">74</span>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[11px]">
          {STATUS.map((s) => (
            <div key={s.l} className="flex items-center gap-[8px] text-[12.5px]">
              <span className="size-[8px] rounded-full" style={{ background: s.c }} />
              <span style={{ color: T.text }}>{s.l}</span>
              <span className="ml-auto font-semibold">{s.v}%</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-[16px] text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
        TOP PROJECTS
      </p>
      <div className="mt-[8px] flex gap-[10px]">
        {[
          { l: 'Working', v: 31, c: '#3B82F6' },
          { l: 'Completed', v: 18, c: '#22C55E' },
        ].map((b) => (
          <div key={b.l} className="flex-1 rounded-[8px] border px-[10px] py-[8px]" style={{ background: T.soft, borderColor: T.line }}>
            <p className="flex items-center gap-[6px] text-[12px]" style={{ color: T.text }}>
              <span className="size-[6px] rounded-full" style={{ background: b.c }} />
              {b.l}
            </p>
            <p className="text-[15px] font-semibold">{b.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const EMAILS = [
  { from: 'maya@northwind.studio', subj: 'Re: Homepage copy, final round', body: 'Looks great, just two small notes on the hero…', t: '12 min ago' },
  { from: 'liam@brightpath.io', subj: 'Signed agreement attached', body: 'Hi team, please find the signed SOW attached…', t: '1 hour ago' },
  { from: 'olivia@meadowlane.co', subj: 'Invoice INV-1042 paid', body: 'Payment sent via Stripe this morning. Thanks!', t: '3 hours ago' },
];
const TALKS = [
  { n: 'Maya Collins', c: 'Website redesign', m: 'Uploaded the new hero mockups for review', t: '5m', l: 'M', bg: '#FDE7F1', fg: '#BE185D' },
  { n: 'Daniel Kim', c: 'Mobile app MVP', m: 'Sprint 4 is done. Demo link is in the files tab', t: '42m', l: 'D', bg: '#E0EBFF', fg: '#1D4ED8' },
  { n: 'Sofia Reyes', c: 'Brand refresh', m: 'Can we move the review call to Thursday?', t: '2h', l: 'S', bg: '#FFF1DC', fg: '#B45309' },
];
const TEAM = [
  { n: 'Rafi Ahmed', r: 'Designer', v: 92, l: 'R', bg: '#E6F6EC', fg: '#15803D' },
  { n: 'Emma Clarke', r: 'Developer', v: 86, l: 'E', bg: '#EDE7FE', fg: '#6D28D9' },
  { n: 'Noah Patel', r: 'Project lead', v: 78, l: 'N', bg: '#E0EBFF', fg: '#1D4ED8' },
];

export function ActivityRow({ drawn }: { drawn: boolean }) {
  return (
    <div className="flex gap-[16px]">
      <div className="flex min-w-0 flex-1 flex-col p-[16px]" style={card}>
        <div className="mb-[10px] flex items-center justify-between">
          <span className="text-[17px] font-semibold">Recent Emails</span>
          <span className="text-[12.5px] font-medium" style={{ color: T.blue }}>
            See All
          </span>
        </div>
        {EMAILS.map((e) => (
          <div key={e.subj} className="mb-[8px] flex gap-[8px] rounded-[8px] border px-[10px] py-[8px]" style={{ borderColor: T.line }}>
            <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
              <Mail className="size-[11px]" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center justify-between text-[11.5px]" style={{ color: T.muted }}>
                <span className="truncate">{e.from}</span>
                <span className="flex shrink-0 items-center gap-[3px]">
                  <Clock className="size-[10px]" strokeWidth={1.8} />
                  {e.t}
                </span>
              </p>
              <p className="truncate text-[12.5px] font-medium">{e.subj}</p>
              <p className="truncate text-[11.5px]" style={{ color: T.muted }}>
                {e.body}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-[16px]" style={card}>
        <div className="mb-[10px] flex items-center justify-between">
          <span className="text-[17px] font-semibold">Recent Discussions</span>
          <span className="text-[12.5px] font-medium" style={{ color: T.blue }}>
            See All
          </span>
        </div>
        {TALKS.map((d) => (
          <div key={d.n} className="flex gap-[10px] border-b py-[9px] last:border-0" style={{ borderColor: T.line }}>
            <Avatar l={d.l} size={28} bg={d.bg} fg={d.fg} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-[6px] text-[12.5px] font-medium">
                {d.n}
                <span className="flex items-center gap-[3px] text-[11px] font-normal" style={{ color: T.muted }}>
                  <MessagesSquare className="size-[10px]" strokeWidth={1.8} /># {d.c}
                </span>
                <span className="ml-auto text-[11px] font-normal" style={{ color: T.faint }}>
                  {d.t}
                </span>
              </p>
              <p className="truncate text-[12px]" style={{ color: T.text }}>
                {d.m}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-[16px]" style={card}>
        <div className="mb-[10px] flex items-center justify-between">
          <span className="text-[17px] font-semibold">Team Member Performance</span>
          <span className="text-[12.5px] font-medium" style={{ color: T.blue }}>
            See All
          </span>
        </div>
        {TEAM.map((m, i) => (
          <div key={m.n} className="flex items-center gap-[10px] py-[9px]">
            <Avatar l={m.l} size={28} bg={m.bg} fg={m.fg} />
            <div className="min-w-0 flex-1">
              <p className="flex justify-between text-[12.5px] font-medium">
                {m.n}
                <span>{m.v}%</span>
              </p>
              <p className="text-[11px]" style={{ color: T.muted }}>
                {m.r}
              </p>
              <div className="mt-[4px] h-[5px] rounded-full" style={{ background: T.soft }}>
                <div className="h-full rounded-full" style={{ width: drawn ? `${m.v}%` : '0%', background: T.blueHi, transition: `width .9s ease ${500 + i * 120}ms` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Dashboard content area (inside AppShell). `drawn` animates the charts in. */
export default function DashboardContent({ drawn, cards = 5, compact }: { drawn: boolean; cards?: number; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-[16px] px-[24px] pt-[20px]">
      <div className="flex items-center justify-between">
        <span className="text-[20px] font-semibold">Overview</span>
        <span className="flex h-[34px] items-center gap-[8px] rounded-[8px] border bg-white px-[12px] text-[13px] font-medium" style={{ borderColor: T.line }}>
          This Year <ChevronDown className="size-[14px]" strokeWidth={1.8} />
        </span>
      </div>
      <div className="flex gap-[12px]">
        {STATS.slice(0, cards).map((_, i) => (
          <StatCard key={i} i={i} drawn={drawn} compact={compact} />
        ))}
      </div>
      <div className="flex gap-[16px]" style={{ height: 330 }}>
        <SalesCard drawn={drawn} style={{ flex: 1.9 }} />
        <StatusCard drawn={drawn} style={{ flex: 1 }} />
      </div>
      <ActivityRow drawn={drawn} />
    </div>
  );
}
