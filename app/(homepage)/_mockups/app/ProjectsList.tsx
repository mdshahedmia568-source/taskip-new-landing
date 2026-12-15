'use client';

import { ArrowUpDown, BarChart3, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Columns3, Filter, Flag, Layers, Plus, Receipt, Search, TrendingUp } from 'lucide-react';
import { Avatar, Btn, T, rise } from './ui';

/* Projects page (the project list) of the redesigned app. */

export type PStatus = 'Draft' | 'Working' | 'Review' | 'Completed';
export const P_STATUS: { s: PStatus; c: string }[] = [
  { s: 'Draft', c: '#64748B' },
  { s: 'Working', c: '#3B82F6' },
  { s: 'Review', c: '#F59E0B' },
  { s: 'Completed', c: '#22C55E' },
];
const dot = (s: PStatus) => P_STATUS.find((x) => x.s === s)!.c;

type Face = { l: string; bg: string; fg: string };
const F: Record<string, Face> = {
  M: { l: 'M', bg: '#FDE7F1', fg: '#BE185D' },
  K: { l: 'K', bg: '#EAF1FE', fg: '#1D4ED8' },
  O: { l: 'O', bg: '#FFE9E4', fg: '#C2410C' },
  T: { l: 'T', bg: '#FDE7F1', fg: '#BE185D' },
  I: { l: 'I', bg: '#EAF1FE', fg: '#1D4ED8' },
  L: { l: 'L', bg: '#FDE8E8', fg: '#B91C1C' },
  B: { l: 'B', bg: '#E6F6EC', fg: '#15803D' },
  N: { l: 'N', bg: '#F1ECFE', fg: '#6D28D9' },
  R: { l: 'R', bg: '#DBF7E8', fg: '#15803D' },
  E: { l: 'E', bg: '#EDE7FE', fg: '#6D28D9' },
  P: { l: 'N', bg: '#E0EBFF', fg: '#1D4ED8' },
};

export type ProjectRow = { id: string; name: string; client: string; contact: Face; pri: 'Low' | 'Medium' | 'High'; progress: number; status: PStatus; health: 'On track' | 'At risk'; team: Face[] };
export const PROJECTS: ProjectRow[] = [
  { id: 'web', name: 'Website redesign', client: 'Northwind Studio', contact: F.M, pri: 'High', progress: 92, status: 'Review', health: 'On track', team: [F.R, F.E] },
  { id: 'app', name: 'Mobile app MVP', client: 'Orbit Systems', contact: F.K, pri: 'High', progress: 64, status: 'Working', health: 'On track', team: [F.P, F.E] },
  { id: 'shop', name: 'E-commerce build', client: 'Meadowlane Wellness', contact: F.O, pri: 'Medium', progress: 48, status: 'Working', health: 'At risk', team: [F.E, F.R] },
  { id: 'land', name: 'Landing page sprint', client: 'Brightpath', contact: F.B, pri: 'Medium', progress: 86, status: 'Review', health: 'On track', team: [F.R] },
  { id: 'brand', name: 'Brand refresh', client: 'Juniper Works', contact: F.T, pri: 'Medium', progress: 100, status: 'Completed', health: 'On track', team: [F.R, F.P] },
  { id: 'seo', name: 'SEO retainer · December', client: 'Fieldstone', contact: F.I, pri: 'Low', progress: 35, status: 'Working', health: 'On track', team: [F.P] },
  { id: 'care', name: 'Annual support plan', client: 'Peak Advisory', contact: F.L, pri: 'Low', progress: 12, status: 'Draft', health: 'On track', team: [F.E] },
  { id: 'deck', name: 'Pitch deck design', client: 'Goodwell', contact: F.N, pri: 'Low', progress: 0, status: 'Draft', health: 'On track', team: [F.R] },
];

const PRI = { Low: '#22C55E', Medium: '#F59E0B', High: '#EF4444' };
const COLS = '26px minmax(0,1fr) 64px 92px 132px 118px 92px 62px';

/** Per-row overrides driven by a script. */
export type RowState = { progress?: number; status?: PStatus; flash?: boolean };

export default function ProjectsList({ rows = {}, menuFor, hover }: { rows?: Record<string, RowState>; menuFor?: string; hover?: number }) {
  const list = PROJECTS.map((p) => ({ ...p, ...rows[p.id] }));
  return (
    <div className="px-[20px] pt-[18px]">
      <div className="flex items-center gap-[8px]">
        <span className="text-[20px] font-semibold">Projects</span>
        <span className="rounded-[5px] px-[6px] py-[1px] text-[11.5px] font-medium" style={{ background: T.soft, color: T.muted }}>
          {list.length}
        </span>
        <span className="ml-auto flex gap-[8px]">
          <Btn h={34} style={{ fontSize: 12.5, paddingInline: 10 }}>
            <BarChart3 className="size-[13px]" strokeWidth={1.8} /> Insights
          </Btn>
          <Btn h={34} style={{ fontSize: 12.5, paddingInline: 10 }}>
            <TrendingUp className="size-[13px]" strokeWidth={1.8} /> Profit
          </Btn>
          <Btn h={34} style={{ fontSize: 12.5, paddingInline: 10 }}>
            <Receipt className="size-[13px]" strokeWidth={1.8} /> Expenses
          </Btn>
          <Btn kind="primary" h={34} style={{ fontSize: 12.5, paddingInline: 12 }}>
            <Plus className="size-[14px]" strokeWidth={2} /> Create Project
          </Btn>
        </span>
      </div>

      <div className="mt-[16px] overflow-visible rounded-[8px] bg-white" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
        <div className="flex items-center gap-[8px] px-[12px] py-[10px]">
          <span className="flex h-[32px] w-[190px] items-center gap-[7px] rounded-[6px] border px-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
            <Search className="size-[13px]" strokeWidth={1.8} /> Search projects
          </span>
          {[
            { l: 'Filter', I: Filter },
            { l: 'Sort', I: ArrowUpDown },
            { l: 'Group', I: Layers },
            { l: 'Columns', I: Columns3 },
          ].map(({ l, I }) => (
            <Btn key={l} h={32} style={{ fontSize: 12.5, paddingInline: 10 }}>
              <I className="size-[12px]" strokeWidth={1.8} /> {l}
            </Btn>
          ))}
        </div>
        <div className="grid items-center border-y px-[12px] py-[9px] text-[10.5px] font-medium tracking-[.05em]" style={{ gridTemplateColumns: COLS, borderColor: T.line, color: T.muted }}>
          <span className="size-[13px] rounded-[3px] border" style={{ borderColor: '#CFCBC4' }} />
          <span>PROJECT</span>
          <span>CONTACT</span>
          <span>PRIORITY</span>
          <span>PROGRESS</span>
          <span>STATUS</span>
          <span>HEALTH</span>
          <span>TEAM</span>
        </div>
        {list.map((p) => {
          const complete = p.status === 'Completed';
          return (
            <div
              key={p.id}
              className="relative grid items-center border-b px-[12px] text-[13px] transition-[background] duration-700"
              style={{ gridTemplateColumns: COLS, height: 46, borderColor: '#EFEDE8', background: p.flash ? '#ECF9F1' : undefined }}
            >
              <span className="size-[13px] rounded-[3px] border" style={{ borderColor: '#CFCBC4' }} />
              <span className="min-w-0 pr-[10px] leading-tight">
                <span className="block truncate font-medium">{p.name}</span>
                <span className="block truncate text-[11.5px]" style={{ color: T.muted }}>
                  {p.client}
                </span>
              </span>
              <span>
                <Avatar l={p.contact.l} size={22} bg={p.contact.bg} fg={p.contact.fg} />
              </span>
              <span>
                <span className="inline-flex h-[24px] items-center gap-[4px] rounded-full border px-[7px] text-[11.5px]" style={{ borderColor: T.line }}>
                  <Flag className="size-[11px]" style={{ color: PRI[p.pri] }} strokeWidth={2} /> {p.pri}
                  <ChevronDown className="size-[10px]" style={{ color: T.muted }} strokeWidth={2} />
                </span>
              </span>
              <span className="flex items-center gap-[8px] pr-[14px]">
                <span className="h-[5px] flex-1 overflow-hidden rounded-full" style={{ background: '#E9E7E2' }}>
                  <span className="block h-full rounded-full transition-[width,background] duration-700" style={{ width: `${p.progress}%`, background: complete ? T.green : T.blueHi }} />
                </span>
                <span className="w-[32px] text-right text-[12px] tabular-nums">{p.progress}%</span>
              </span>
              <span className="relative">
                <span
                  data-t={`pstatus-${p.id}`}
                  className="inline-flex h-[26px] items-center gap-[5px] rounded-full border px-[9px] text-[12px] transition-[background,border-color,color] duration-500"
                  style={complete ? { background: T.greenSoft, borderColor: '#BBE5C8', color: '#15803D' } : { borderColor: T.line }}
                >
                  <span className="size-[6px] rounded-full" style={{ background: dot(p.status) }} />
                  {p.status}
                  <ChevronDown className="size-[11px]" style={{ color: T.muted }} strokeWidth={2} />
                </span>
                {menuFor === p.id && (
                  <div className="absolute top-[32px] left-0 z-30 w-[150px] rounded-[8px] border bg-white p-[4px]" style={{ borderColor: T.line, boxShadow: '0 10px 24px rgba(30,27,22,.16)', ...rise(true, 6) }}>
                    {P_STATUS.map((o, k) => (
                      <p key={o.s} data-t={`popt-${k}`} className="flex h-[28px] items-center gap-[7px] rounded-[5px] px-[8px] text-[12.5px]" style={{ background: hover === k ? T.soft : undefined }}>
                        <span className="size-[6px] rounded-full" style={{ background: o.c }} />
                        {o.s}
                        {o.s === p.status && <Check className="ml-auto size-[12px]" style={{ color: T.blue }} strokeWidth={2.2} />}
                      </p>
                    ))}
                  </div>
                )}
              </span>
              <span className="leading-tight">
                <span className="block text-[11.5px] font-medium" style={{ color: complete ? '#15803D' : p.health === 'At risk' ? '#B45309' : T.ink }}>
                  {complete ? 'Closed' : p.health}
                </span>
                <span className="mt-[3px] flex gap-[2px]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="h-[4px] w-[11px] rounded-[1px]" style={{ background: complete || p.health === 'On track' ? T.green : i < 3 ? '#F59E0B' : '#E4E2DD' }} />
                  ))}
                </span>
              </span>
              <span className="flex">
                {p.team.map((t, i) => (
                  <Avatar key={i} l={t.l} size={22} bg={t.bg} fg={t.fg} style={{ marginLeft: i ? -6 : 0, boxShadow: '0 0 0 2px #fff' }} />
                ))}
              </span>
            </div>
          );
        })}
        <div className="flex items-center px-[12px] py-[10px] text-[12px]" style={{ color: T.muted }}>
          1–{list.length} of {list.length}
          <span className="ml-auto flex items-center gap-[6px]">
            Rows per page
            <span className="rounded-[5px] border px-[6px] py-[1px]" style={{ borderColor: T.line }}>
              15
            </span>
            {[ChevronsLeft, ChevronLeft].map((I, i) => (
              <span key={i} className="flex size-[22px] items-center justify-center rounded-[5px] border" style={{ borderColor: T.line }}>
                <I className="size-[11px]" strokeWidth={1.8} />
              </span>
            ))}
            <span className="flex size-[22px] items-center justify-center rounded-[5px] border font-medium" style={{ borderColor: T.line, color: T.ink }}>
              1
            </span>
            {[ChevronRight, ChevronsRight].map((I, i) => (
              <span key={i} className="flex size-[22px] items-center justify-center rounded-[5px] border" style={{ borderColor: T.line }}>
                <I className="size-[11px]" strokeWidth={1.8} />
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
