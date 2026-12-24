'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Activity,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  Code,
  Ellipsis,
  Expand,
  Filter,
  Folder,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  LayoutGrid,
  Link,
  List,
  ListOrdered,
  Paperclip,
  Pilcrow,
  Plus,
  Search,
  ShieldCheck,
  Smile,
  SquarePen,
  Trash2,
  Strikethrough,
  Underline,
  Users,
  X,
} from 'lucide-react';
import { CURSOR_HIDDEN, Caret, Spinner, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K, type IconT } from './ServiceAppScreens';
import { Avatar, P, SettingsNav, Stage, pa, scrolled } from './PortalAppParts';
import { POP, cap } from './ProjectAppScreens';
import { useCur, type Click } from './ProjectStepScreens';

/*
 * The Teams hero, drawn from the live Taskip app (app.taskip.net, Settings > Team & Permissions >
 * Teams) at a 1600px wide viewport: adding a team, the team list and grid, and a team's own page
 * with its Overview, Members, Projects, Insights and Activity tabs. Teams and people are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
export const GREEN = '#21C45D';
export const BLUE = '#3C83F6';
export const RED = '#EF4444';
export const AMBER = '#F59F0A';
const link = 'text-[12.5px] font-medium';

/* ── Sample workspace ── */

type Role = 'Administrator' | 'Manager' | 'Member';
export type Person = { name: string; job: string; role: Role; open: number; hours: number };
const person = (name: string, job: string, role: Role, open: number, hours: number): Person => ({ name, job, role, open, hours });
export const AVA = person('Ava Brooks', 'QA Engineer', 'Member', 3, 12);
export const PEOPLE = ['Ava Brooks', 'Ethan Cole', 'Lucas Hart', 'Mia Torres', 'Noah Kim', 'Olivia Reed', 'Sofia Lane'];
export const WEB = [
  person('Noah Kim', 'Team Lead', 'Administrator', 6, 32),
  person('Lucas Hart', 'Frontend Developer', 'Member', 8, 36),
  person('Mia Torres', 'Project Manager', 'Manager', 4, 26),
  person('Ethan Cole', 'Backend Developer', 'Member', 5, 28),
];
export const mail = (n: string) => `${n.split(' ')[0].toLowerCase()}@brightline.example`;

export type Team = { name: string; dept: string; people: string[]; date: string };
export const DESIGN: Team = { name: 'Design Studio', dept: 'Design', people: ['Olivia Reed', 'Sofia Lane'], date: '23 Dec, 2026' };
export const TEAMS: Team[] = [
  { name: 'Web Development', dept: 'Web App Development', people: WEB.map((p) => p.name), date: '05 Jan, 2026' },
  { name: 'Growth Marketing', dept: 'Sales and Marketing', people: ['Sofia Lane', 'Ava Brooks'], date: '12 Feb, 2026' },
  { name: 'Client Support', dept: 'Customer Support', people: ['Mia Torres', 'Ava Brooks', 'Ethan Cole'], date: '03 Mar, 2026' },
];
const DEPTS = [
  'Web App Development',
  'Mobile App Development',
  'Information Technology (IT)',
  'Research and Development (R&D)',
  'Operations',
  'Legal',
  'Finance and Accounting',
  'Human Resources',
  'Customer Support',
  'Sales and Marketing',
  'Design',
  'Product Management',
  'Engineering Department',
];
type Proj = { t: string; team: string[]; pct: number; done: string; due: string; rev: number; cost: number; budget: number; hours: number };
const PROJECTS: Proj[] = [
  { t: 'Website Redesign', team: ['Noah Kim', 'Lucas Hart'], pct: 43, done: '3 / 7', due: '15 Jan, 2027', rev: 5200, cost: 2300, budget: 62, hours: 58 },
  { t: 'Online Store Launch', team: ['Noah Kim', 'Ethan Cole', 'Mia Torres'], pct: 64, done: '18 / 28', due: '29 Jan, 2027', rev: 4600, cost: 2140, budget: 71, hours: 52 },
  { t: 'Booking App', team: ['Lucas Hart', 'Ethan Cole'], pct: 25, done: '6 / 24', due: '26 Feb, 2027', rev: 2200, cost: 1080, budget: 34, hours: 28 },
];
export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const total = (k: 'rev' | 'cost' | 'hours') => PROJECTS.reduce((a, p) => a + p[k], 0);
const PROFIT = total('rev') - total('cost');
const pct = (n: number) => `${Math.round(n * 100)}%`;
/** Month, revenue, cost: the last month is the period above. */
const MONTHS: [string, number, number][] = [
  ['Jul', 6800, 3900],
  ['Aug', 7900, 4300],
  ['Sep', 7400, 4100],
  ['Oct', 9600, 4900],
  ['Nov', 10800, 5200],
  ['Dec', total('rev'), total('cost')],
];

/* ── Small pieces ── */

/** The app's own Insights icon: three outlined bars. */
export const Bars = ({ size = 16, strokeWidth = 1.75 }: { size?: number | string; strokeWidth?: number | string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round">
    <path d="M3 13h6v7H3zM9 9h6v11H9zM15 4h6v16h-6z" />
  </svg>
);

export const Box = ({ t }: { t?: string }) => <span data-t={t} className="block h-4 w-4 rounded border" style={line} />;
export const Faces = ({ names, more, size = 24 }: { names: string[]; more?: number; size?: number }) => (
  <span className="flex">
    {names.map((n, i) => (
      <span key={n} className="rounded-full" style={{ marginLeft: i ? (size === 24 ? -6 : -8) : 0, border: size === 24 ? undefined : '2px solid #fff', background: '#fff' }}>
        <Avatar name={n} size={size} />
      </span>
    ))}
    {!!more && (
      <span className="flex items-center justify-center rounded-full text-[10px]" style={{ width: 24, height: 24, marginLeft: -8, border: '2px solid #fff', background: K.soft, ...muted }}>
        +{more}
      </span>
    )}
  </span>
);
/** Thin meter that grows to its value. */
export const Bar = ({ v, c = P, w }: { v: number; c?: string; w?: number }) => (
  <span className="block h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: K.soft, width: w, flex: w ? 'none' : undefined }}>
    <span className="block h-full origin-left rounded-full" style={{ width: `${v}%`, background: c, animation: 'tm-x .9s cubic-bezier(.3,.9,.4,1)' }} />
  </span>
);
const Health = ({ l = 'On track', c = GREEN }: { l?: string; c?: string }) => (
  <span className="inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium whitespace-nowrap" style={{ background: `color-mix(in srgb, ${c} 15%, transparent)`, color: c }}>
    <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
    {l}
  </span>
);
export const Panel = ({ title, right, children, flush }: { title: string; right?: ReactNode; children: ReactNode; flush?: boolean }) => (
  <div className="overflow-hidden rounded-[10px] border bg-white text-[13px]" style={line}>
    <div className="flex items-center justify-between px-4 pt-3.5 pb-2.5 leading-[19px]">
      <span className="text-[13.5px] font-semibold">{title}</span>
      {right}
    </div>
    <div className={flush ? undefined : 'px-4 pb-4'}>{children}</div>
  </div>
);
type Kpi = { l: string; v: ReactNode; hint?: string; c?: string; hc?: string };
export const Kpis = ({ items }: { items: Kpi[] }) => (
  <div className="flex rounded-[10px] border bg-white" style={{ ...line, height: 97 }}>
    {items.map((k, i) => (
      <div key={k.l} className={`min-w-0 flex-1 px-4 pt-3 ${i ? 'border-l' : ''}`} style={line}>
        <div className="truncate text-[11.5px] leading-[17px]" style={muted}>
          {k.l}
        </div>
        <div className="mt-0.5 text-[24px] leading-[32px] font-semibold tracking-[-.02em]" style={{ color: k.c }}>
          {k.v}
        </div>
        {k.hint && (
          <div className="mt-0.5 truncate text-[11.5px] leading-[17px]" style={{ color: k.hc ?? K.muted }}>
            {k.hint}
          </div>
        )}
      </div>
    ))}
  </div>
);

/* ── The team list ── */

export function Pager({ y, n }: { y: number; n: number }) {
  const box = 'absolute flex h-7 w-7 items-center justify-center rounded-md border';
  return (
    <At x={389} y={y} w={1150} h={48} className="border-t text-[12.5px]" style={{ ...line, ...muted }}>
      <span className="absolute" style={{ left: 16, top: 14 }}>
        1–{n} of {n}
      </span>
      <span className="absolute" style={{ left: 812, top: 14 }}>
        Rows per page
      </span>
      <span className="absolute flex h-7 items-center gap-2 rounded-md border bg-white pl-2 font-medium" style={{ ...line, left: 909, top: 10, width: 53, color: K.fg }}>
        10 <ChevronDown size={16} strokeWidth={1.75} />
      </span>
      {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
        <span key={i} className={box} style={{ left: 978 + i * 32, top: 10, borderColor: I ? K.line : 'transparent', background: I ? undefined : K.soft }}>
          {I ? (
            <I size={14} strokeWidth={1.75} />
          ) : (
            <span className="font-semibold" style={{ color: K.fg }}>
              1
            </span>
          )}
        </span>
      ))}
    </At>
  );
}

export function PeopleHead({ tab, sub }: { tab: 'Teams' | 'Members' | 'Permissions'; sub: string }) {
  return (
    <>
      <At x={364} y={93} className="text-[24px] leading-7 font-semibold">
        People & Access
      </At>
      <At x={364} y={125} className="text-[14px] leading-5" style={muted}>
        {sub}
      </At>
      <At x={364} y={160} w={1200} h={41} className="flex gap-1 border-b text-[14px]" style={line}>
        {['Teams', 'Members', 'Permissions'].map((t) => (
          <span key={t} data-t={`pt-${t}`} className="flex h-10 items-center border-b-2 px-3" style={{ borderColor: t === tab ? P : 'transparent', color: t === tab ? K.fg : K.muted, fontWeight: t === tab ? 600 : 400 }}>
            {t}
          </span>
        ))}
      </At>
    </>
  );
}

/** `dept` is the picked department, `pop` the open list: the department filter or a team's menu. */
export function TeamsPage({ teams: all, grid, dept, pop }: { teams: Team[]; grid: boolean; dept?: string; pop?: string | null }) {
  const teams = dept ? all.filter((t) => t.dept === dept) : all;
  const menuAt = teams.findIndex((t) => t.name === pop);
  const rows = Math.ceil(teams.length / 3);
  const end = grid ? 296 + rows * 159 : 336 + teams.length * 44;
  const seg = (l: string, I: IconT, on: boolean, w: number) => (
    <span data-t={`v-${l}`} className="flex h-7 items-center justify-center gap-1.5 rounded-[5px] text-[12.5px]" style={{ width: w, background: on ? '#fff' : undefined, color: on ? K.fg : K.muted, fontWeight: on ? 500 : 400, boxShadow: on ? INPUT_SHADOW : undefined }}>
      <I size={14} strokeWidth={1.75} />
      {l}
    </span>
  );
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <PeopleHead tab="Teams" sub="Groups of members and the department they belong to." />
      <At x={364} y={221} w={1200} h={end + 48 + 21 - 221} className="rounded-md border bg-white" style={line} />
      <At x={389} y={252} w={134} h={34} className="flex rounded-[7px] border p-0.5" style={{ ...line, background: K.soft }}>
        {seg('List', List, !grid, 61)}
        {seg('Grid', LayoutGrid, grid, 67)}
      </At>
      <At x={531} y={253} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2.5 text-[13px]" style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search teams...
      </At>
      <At x={775} y={253} h={32} t="dept-filter" className="flex items-center gap-1.5 rounded-[7px] border px-2.5 text-[13px] whitespace-nowrap" style={{ borderColor: pop === 'dept' ? P : K.line, width: dept ? undefined : 182 }}>
        <Filter size={14} strokeWidth={1.75} style={muted} />
        <span className="flex-1">{dept ?? 'Filter by department'}</span>
        <ChevronDown size={15} strokeWidth={1.75} />
      </At>
      <At x={1431} y={253} w={108} h={32} t="add-team" className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium" style={{ background: P, color: K.onPri }}>
        <Plus size={15} strokeWidth={2} />
        Add Team
      </At>
      {grid ? (
        <div style={{ animation: 'svc-fade .3s ease-out' }}>
          {teams.map((t, i) => (
            <At key={t.name} x={389 + (i % 3) * 388.5} y={296 + Math.floor(i / 3) * 159} w={373} h={143} t={`team-${t.name}`} className="rounded-[10px] border bg-white text-[13px]" style={line}>
              <At x={16} y={18} className="flex items-center gap-2 font-medium">
                <Avatar name={t.name} />
                {t.name}
              </At>
              <Ellipsis size={16} className="absolute" style={{ left: 334, top: 22, ...muted }} />
              <At x={16} y={56} className="leading-5 whitespace-nowrap">
                Department: <span className="ml-1" style={muted}>{t.dept}</span>
              </At>
              <At x={16} y={88} w={339} h={1} style={{ background: K.line }} />
              <At x={16} y={101} w={339} className="flex h-6 items-center justify-between text-[12.5px]" style={muted}>
                Created At: {t.date}
                <Faces names={t.people} />
              </At>
            </At>
          ))}
        </div>
      ) : (
        <>
          <At x={401} y={308}>
            <Box />
          </At>
          {(
            [
              ['Team Name', 445],
              ['Department', 639],
              ['Members', 991],
              ['Created At:', 1192],
              ['Actions', 1476],
            ] as [string, number][]
          ).map(([l, x]) => (
            <At key={l} x={x} y={309} className={cap} style={muted}>
              {l}
            </At>
          ))}
          {teams.map((t, i) => (
            <At key={t.name} x={389} y={336 + i * 44} w={1150} h={44} t={`team-${t.name}`} className="border-t text-[13px]" style={{ ...line, animation: 'svc-fade .4s ease-out' }}>
              <At x={12} y={12}>
                <Box />
              </At>
              <At x={56} y={12} className="leading-5 font-medium whitespace-nowrap">
                {t.name}
              </At>
              <At x={250} y={12} className="leading-5 whitespace-nowrap">
                {t.dept}
              </At>
              <At x={602} y={10}>
                <Faces names={t.people} />
              </At>
              <At x={803} y={12} className="leading-5" style={muted}>
                {t.date}
              </At>
              <span data-t={`more-${t.name}`} className="absolute" style={{ left: 1116, top: 14, ...muted }}>
                <Ellipsis size={16} />
              </span>
            </At>
          ))}
        </>
      )}
      <Pager y={end} n={teams.length} />
      {pop === 'dept' && (
        <At x={775} y={289} w={274} h={426} className="z-10 rounded-md border p-1" style={POP}>
          {DEPTS.map((d, i) => (
            <div key={d} data-t={`fd-${d}`} className="flex h-8 items-center rounded pl-8 text-[14px]" style={{ background: i ? undefined : '#EEECE8' }}>
              {d}
            </div>
          ))}
        </At>
      )}
      {menuAt >= 0 && (
        <At x={1398} y={376 + menuAt * 44} w={128} h={76} className="z-10 rounded-md border p-1 text-[14px]" style={POP}>
          <div data-t="team-edit" className="flex h-[33px] items-center gap-2 rounded px-2">
            <SquarePen size={16} strokeWidth={1.75} />
            Edit
          </div>
          <div data-t="team-delete" className="flex h-[33px] items-center gap-2 rounded px-2" style={{ color: K.danger }}>
            <Trash2 size={16} strokeWidth={1.75} />
            Delete
          </div>
        </At>
      )}
    </div>
  );
}

/* ── Side panels: Add Team, Add Team Member ── */

const TOOLS: (IconT | null)[][] = [
  [Pilcrow, Heading1, Heading2, Heading3, null, Bold, Italic, Underline, Strikethrough, null, List, ListOrdered, Code, null, AlignLeft, AlignCenter, AlignRight, null, Link, Smile],
  [Paperclip, null, Expand],
];

/** Member picker: chosen people as chips, and the list with the chosen ones under "Recent". */
function Members({ y, label, ph, picked, open }: { y: number; label: ReactNode; ph: string; picked: string[]; open: boolean }) {
  const recent = [...picked].reverse();
  const row = (n: string, on: boolean, hot: boolean) => (
    <div key={n} data-t={`m-${n}`} className="mx-1 flex h-11 items-center gap-2 rounded px-2 text-[14px] font-medium" style={{ background: hot ? '#EEECE8' : undefined }}>
      <Check size={16} strokeWidth={1.75} style={{ opacity: on ? 1 : 0 }} />
      <Avatar name={n} />
      {n}
    </div>
  );
  const rest = PEOPLE.filter((n) => !picked.includes(n));
  return (
    <>
      <At x={25} y={y} className="text-[14px] leading-5 font-medium">
        {label}
      </At>
      <At x={25} y={y + 28} w={551} h={45} t="members" className="flex items-center gap-1.5 rounded-md border px-2 text-[14px]" style={{ borderColor: open ? P : K.line, background: K.bg }}>
        {picked.length ? (
          picked.map((n) => (
            <span key={n} className="flex h-7 items-center gap-1.5 rounded border px-2 text-[12px]" style={{ ...line, background: K.soft, animation: 'svc-pop .18s ease-out' }}>
              <Avatar name={n} size={14} />
              {n}
              <X size={12} strokeWidth={2} />
            </span>
          ))
        ) : (
          <span className="pl-2" style={muted}>
            {ph}
          </span>
        )}
        <ChevronsUpDown size={16} strokeWidth={1.75} className="mr-1 ml-auto" style={muted} />
      </At>
      {open && (
        <At x={25} y={y + 77} w={551} h={420} className="z-10 overflow-hidden rounded-md border" style={POP}>
          <div className="mb-1 flex h-[49px] items-center gap-2 border-b px-6 text-[14px]" style={{ ...line, ...muted }}>
            <Search size={16} strokeWidth={1.75} />
            <span className="flex-1">
              <Caret on />
              {ph}
            </span>
            {picked.length > 0 && (
              <span className="text-[12px] font-medium" style={{ color: K.fg }}>
                Deselect all
              </span>
            )}
          </div>
          {recent.length > 0 && (
            <>
              <div className="flex h-7 items-center px-3 text-[12px] font-medium" style={muted}>
                Recent
              </div>
              {recent.map((n, i) => row(n, true, !i))}
              <div className="h-2" />
            </>
          )}
          {rest.map((n, i) => row(n, false, !recent.length && !i))}
        </At>
      )}
    </>
  );
}

export function Panel2({ title, sub, w = 600, children }: { title: string; sub: string; w?: number; children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 z-20" style={{ background: 'rgba(0,0,0,.5)', animation: 'svc-fade .25s ease-out' }} />
      <At x={1600 - w} y={0} w={w} h={956} className="z-30" style={{ background: K.bg, boxShadow: '-10px 0 30px rgba(0,0,0,.12)', animation: 'tm-slide .35s cubic-bezier(.3,.9,.4,1)' }}>
        <X size={16} strokeWidth={1.75} className="absolute" style={{ left: w - 32, top: 16 }} />
        <At x={25} y={24} className="text-[20px] leading-7 font-semibold">
          {title}
        </At>
        <At x={25} y={59} className="text-[14px] leading-5" style={muted}>
          {sub}
        </At>
        {children}
      </At>
    </>
  );
}
const Opt = ({ children }: { children: ReactNode }) => (
  <>
    {children} (optional)
  </>
);
const Foot = ({ y, l, w, busy, t }: { y: number; l: string; w: number; busy: boolean; t: string }) => (
  <>
    <At x={576 - w - 17 - 80} y={y} w={80} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={line}>
      Cancel
    </At>
    <At x={576 - w} y={y} w={w} h={42} t={t} className="flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri, opacity: busy ? 0.7 : 1 }}>
      {busy && <Spinner size={14} />}
      {l}
    </At>
  </>
);

export type Form = { name: string; dept: string; people: string[]; desc: string; focus: 'name' | 'desc' | null; pop: 'dept' | 'members' | null; busy: boolean };
export const FORM: Form = { name: '', dept: '', people: [], desc: '', focus: null, pop: null, busy: false };

export function AddTeam({ f, edit }: { f: Form; edit?: boolean }) {
  const field = 'flex items-center rounded-md border bg-white px-3 text-[14px]';
  return (
    <Panel2 title={edit ? 'Edit Team' : 'Add Team'} sub={edit ? 'Modify team details.' : 'Create a new team for your workspace.'}>
      <At x={25} y={106} className="text-[14px] leading-5 font-medium">
        Team Name
      </At>
      <At x={25} y={136} w={551} h={40} t="name" className={field} style={{ borderColor: f.focus === 'name' ? P : K.line, boxShadow: INPUT_SHADOW }}>
        {f.name || (f.focus === 'name' ? '' : <span style={muted}>Enter name</span>)}
        <Caret on={f.focus === 'name'} />
      </At>
      <At x={25} y={190} className="text-[14px] leading-5 font-medium">
        Department
      </At>
      <At x={25} y={220} w={551} h={40} t="dept" className={`${field} justify-between`} style={{ borderColor: f.pop === 'dept' ? P : K.line, boxShadow: INPUT_SHADOW }}>
        {f.dept || 'Select'}
        <ChevronDown size={16} strokeWidth={1.75} style={muted} />
      </At>
      <Members y={276} label={<Opt>Add Members</Opt>} ph="Select members" picked={f.people} open={f.pop === 'members'} />
      <At x={25} y={363} className="text-[14px] leading-5 font-medium">
        <Opt>Description</Opt>
      </At>
      <At x={25} y={393} w={551} h={220} t="desc" className="rounded-md border" style={{ borderColor: f.focus === 'desc' ? P : K.line, background: K.bg }}>
        <div className="h-[76px] border-b pt-1.5" style={{ ...line, background: K.soft }}>
          {TOOLS.map((r, i) => (
            <div key={i} className="flex h-[30px] items-center pl-2" style={muted}>
              {r.map((I, j) =>
                I ? (
                  <span key={j} className="flex w-[29.8px] justify-center">
                    <I size={16} strokeWidth={1.75} />
                  </span>
                ) : (
                  <span key={j} className="mx-[5px] h-5 w-px" style={{ background: K.line }} />
                ),
              )}
            </div>
          ))}
        </div>
        <div className="px-3 pt-3 text-[14px] leading-5">
          {f.desc || (f.focus === 'desc' ? '' : <span style={muted}>Enter team description...</span>)}
          <Caret on={f.focus === 'desc'} />
        </div>
        <span className="absolute text-[10px] leading-4" style={{ left: 13, bottom: 4, ...muted }}>
          Enter to send · Shift+Enter for new line
        </span>
        <span className="absolute h-1 w-12 rounded-full" style={{ left: 252, bottom: 2, background: K.line }} />
      </At>
      <Foot y={625} l={edit ? 'Update Team' : 'Create Team'} w={edit ? 122 : 119} busy={f.busy} t="create" />
      {f.pop === 'dept' && (
        <At x={25} y={264} w={553} h={426} className="z-10 rounded-md border p-1" style={POP}>
          {DEPTS.map((d, i) => (
            <div key={d} data-t={`d-${d}`} className="flex h-8 items-center rounded pl-8 text-[14px]" style={{ background: i ? undefined : '#EEECE8' }}>
              {d}
            </div>
          ))}
        </At>
      )}
    </Panel2>
  );
}

/* ── A team's own page ── */

export type Tab = 'Overview' | 'Members' | 'Projects' | 'Insights' | 'Activity';
const TABS: [Tab, IconT, number, number][] = [
  ['Overview', LayoutGrid, 0, 113],
  ['Members', Users, 115, 140],
  ['Projects', Folder, 257, 132],
  ['Insights', Bars, 391, 103],
  ['Activity', Activity, 496, 101],
];
const ROLE_C: Record<Role, string> = { Administrator: P, Member: BLUE, Manager: P };

function Overview({ team }: { team: Person[] }) {
  const load = (h: number) => (h > 40 ? RED : h > 34 ? AMBER : P);
  const roles = (['Administrator', 'Member', 'Manager'] as Role[]).map((r) => [r, team.filter((p) => p.role === r).length] as const);
  return (
    <div className="flex items-start gap-4">
      <div className="flex w-[794px] flex-col gap-4">
        <Kpis
          items={[
            { l: 'Members', v: team.length, hint: '0 on vacation' },
            { l: 'Active projects', v: PROJECTS.length, hint: 'All healthy', hc: GREEN },
            { l: 'Open tasks', v: team.reduce((a, p) => a + p.open, 0) },
            { l: 'Overdue', v: 2, c: RED, hint: 'Needs attention', hc: RED },
            { l: 'Profit, 30 days', v: usd(PROFIT), c: GREEN, hint: `${pct(PROFIT / total('rev'))} margin` },
          ]}
        />
        <Panel
          flush
          title="Member workload this week"
          right={
            <span className={link} style={{ color: P }}>
              View members
            </span>
          }
        >
          {team.map((p, i) => (
            <div key={p.name} className={`flex items-center gap-3 px-4 py-2.5 ${i ? 'border-t' : ''}`} style={{ ...line, animation: 'svc-fade .4s ease-out' }}>
              <span className="flex w-52 items-center gap-2.5">
                <Avatar name={p.name} size={28} />
                <span className="leading-[19px]">
                  <span className="block font-medium">{p.name}</span>
                  <span className="block text-[12px]" style={muted}>
                    {p.job}
                  </span>
                </span>
              </span>
              <Bar v={(p.hours / 40) * 100} c={load(p.hours)} />
              <span className="w-12 text-right text-[12px]" style={muted}>
                {p.open} open
              </span>
              <span className="w-20 text-right text-[12px]">{p.hours}h / 40h</span>
            </div>
          ))}
        </Panel>
        <Panel
          flush
          title="Projects the team is on"
          right={
            <span className={link} style={{ color: P }}>
              View all
            </span>
          }
        >
          {PROJECTS.map((p, i) => (
            <div key={p.t} className={`flex items-center gap-3 px-4 py-2.5 ${i ? 'border-t' : ''}`} style={line}>
              <span className="flex-1 leading-[19px]">
                <span className="block font-medium">{p.t}</span>
                <span className="block text-[12px]" style={muted}>
                  {p.team.length} from this team · due {p.due}
                </span>
              </span>
              <Faces names={p.team} size={20} />
              <Bar v={p.pct} w={96} />
              <span className="w-10 text-right text-[12px]" style={muted}>
                {p.pct}%
              </span>
              <Health />
            </div>
          ))}
        </Panel>
      </div>
      <div className="flex w-[340px] flex-col gap-4">
        <Panel title="About">
          <div className="-mt-0.5 leading-5" style={muted}>
            Websites and web apps, from first wireframe to launch.
          </div>
          {[
            ['Department', 'Web App Development'],
            ['Created', '05 Jan 2026'],
          ].map(([l, v]) => (
            <div key={l} className="mt-2.5 flex leading-5">
              <span className="w-[106px]" style={muted}>
                {l}
              </span>
              {v}
            </div>
          ))}
        </Panel>
        <Panel title="Roles in team">
          <div className="mt-1.5 mb-3.5 flex h-2.5 gap-0.5 overflow-hidden rounded-full">
            {roles.map(([r, n]) => (
              <span key={r} style={{ flex: n, background: ROLE_C[r], transition: 'flex .6s' }} />
            ))}
          </div>
          {roles.map(([r, n]) => (
            <div key={r} className="flex h-[27.5px] items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: ROLE_C[r] }} />
              <span className="flex-1">{r}</span>
              <span className="font-bold">{n}</span>
            </div>
          ))}
        </Panel>
        <Panel
          title="Time off"
          right={
            <span className="text-[12px]" style={muted}>
              Next 90 days
            </span>
          }
        >
          <div className="leading-5" style={muted}>
            No time off planned.
          </div>
        </Panel>
      </div>
    </div>
  );
}

function MemberTable({ team }: { team: Person[] }) {
  const row = (y: number, h: number, cells: ReactNode[], key: string, last?: boolean) => (
    <div key={key} className={`relative ${last ? '' : 'border-b'}`} style={{ ...line, height: h, animation: 'svc-fade .4s ease-out' }}>
      <span className="absolute" style={{ left: 12, top: y }}>
        <Box />
      </span>
      {cells.map((c, i) => (
        <span key={i} className="absolute inset-y-0 flex items-center whitespace-nowrap" style={{ left: [56, 395, 800, 892, i === 4 && h === 36 ? 1087 : 1114][i] }}>
          {c}
        </span>
      ))}
    </div>
  );
  return (
    <div className="text-[14px]">
      {row(
        8,
        36,
        ['Member Name', 'Email', 'Teams', 'Role', 'Actions'].map((l) => (
          <span key={l} className={cap} style={muted}>
            {l}
          </span>
        )),
        'head',
      )}
      {team.map((p, i) =>
        row(
          12,
          44,
          [
            <span key="n" data-t={`mm-${p.name}`} className="font-medium">
              {p.name}
            </span>,
            mail(p.name),
            <Avatar key="t" name="Web Development" />,
            p.role,
            <span key="a" className="flex h-6 w-6 items-center justify-center rounded-[5px] border" style={line}>
              <Ellipsis size={12} />
            </span>,
          ],
          p.name,
          i === team.length - 1,
        ),
      )}
    </div>
  );
}

function ProjectTable() {
  const cols: [string, number][] = [
    ['Project', 12],
    ['Progress', 322],
    ['Health', 538],
    ['People', 682],
    ['Tasks done', 792],
    ['From this team', 925],
    ['Due', 1050],
  ];
  return (
    <div className="rounded-[10px] border bg-white pt-2 text-[13px]" style={line}>
      <div className="relative h-[37px]">
        {cols.map(([l, x]) => (
          <span key={l} className={`absolute top-2.5 ${cap}`} style={{ left: x, ...muted }}>
            {l}
          </span>
        ))}
      </div>
      {PROJECTS.map((p) => (
        <div key={p.t} className="relative h-[45px] border-t" style={line}>
          {[
            <span key="t" className="font-medium">
              {p.t}
            </span>,
            <span key="p" className="flex items-center gap-2" style={muted}>
              <Bar v={p.pct} w={96} />
              {p.pct}%
            </span>,
            <Health key="h" />,
            <Faces key="f" names={p.team} size={20} />,
            p.done,
            p.team.length,
            p.due,
          ].map((c, i) => (
            <span key={i} className="absolute inset-y-0 flex items-center whitespace-nowrap" style={{ left: cols[i][1] }}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Insights() {
  const max = Math.max(...MONTHS.map((m) => m[1]));
  const pick = (l: string, w: number) => (
    <span key={l} className="flex h-8 items-center justify-between rounded-md border bg-white px-3 text-[13px]" style={{ width: w, borderColor: '#C7C3BD' }}>
      {l}
      <ChevronDown size={16} strokeWidth={1.75} style={muted} />
    </span>
  );
  const cols: [string, number][] = [
    ['Project', 12],
    ['Revenue', 196],
    ['Cost', 278],
    ['Profit', 352],
    ['Margin', 428],
    ['Budget used', 536],
    ['Hours', 646],
    ['Health', 700],
  ];
  return (
    <>
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-10 w-[130px] items-center justify-between rounded-md border bg-white px-4 text-[14px]" style={{ ...line, ...muted }}>
          Select Date
          <ChevronDown size={18} strokeWidth={1.75} className="-mr-2" />
        </span>
        {pick('All projects', 130)}
        {pick('All categories', 133)}
        {pick('All programs', 130)}
        {pick('All statuses', 130)}
      </div>
      <div className="flex items-start gap-4">
        <div className="flex w-[794px] flex-col gap-4">
          <Kpis
            items={[
              { l: 'Revenue', v: usd(total('rev')), hint: '24 Nov 2026 – 23 Dec 2026' },
              { l: 'Cost', v: usd(total('cost')), hint: `${total('hours')}h` },
              { l: 'Profit', v: usd(PROFIT), c: GREEN, hint: `${pct(PROFIT / total('rev'))} margin` },
              { l: 'Billable ratio', v: '86%' },
              { l: 'Avg. bill rate', v: usd(Math.round(total('rev') / total('hours'))) },
              { l: 'On-time delivery', v: '92%' },
            ]}
          />
          <Panel
            title="Revenue and profit by month"
            right={
              <span className="text-[12px]" style={muted}>
                Last 6 months
              </span>
            }
          >
            <div className="grid grid-cols-6 items-end gap-3 pt-1 text-[11px] leading-[14px]" style={muted}>
              {MONTHS.map(([m, rev, cost], i) => {
                const h = (rev / max) * 120;
                const c = (cost / rev) * h;
                return (
                  <div key={m} className="flex flex-col items-center gap-1.5">
                    {usd(rev)}
                    <div className="flex h-[120px] items-end">
                      <div className="flex w-11 origin-bottom flex-col overflow-hidden rounded-t-[5px] rounded-b-[2px]" style={{ height: h, animation: `tm-y .8s cubic-bezier(.3,.9,.4,1) ${i * 60}ms backwards` }}>
                        <div style={{ height: h - c, background: P }} />
                        <div className="mt-0.5 flex-1" style={{ background: 'rgba(112,107,102,.3)' }} />
                      </div>
                    </div>
                    {m}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex gap-4 text-[12px] leading-[18px]" style={muted}>
              {(
                [
                  ['Profit', P],
                  ['Cost', 'rgba(112,107,102,.3)'],
                ] as const
              ).map(([l, c]) => (
                <span key={l} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: c }} />
                  {l}
                </span>
              ))}
              Full bar is revenue billed
            </div>
          </Panel>
          <Panel
            flush
            title="Profitability by project"
            right={
              <span className="flex h-[22px] items-center gap-1.5 rounded-full px-2.5 text-[12px]" style={{ background: K.soft, ...muted }}>
                <ShieldCheck size={12} strokeWidth={1.75} />
                Visible with finance access
              </span>
            }
          >
            <div className="relative h-9">
              {cols.map(([l, x]) => (
                <span key={l} className={`absolute top-2.5 ${cap}`} style={{ left: x, ...muted }}>
                  {l}
                </span>
              ))}
            </div>
            {PROJECTS.map((p) => {
              const m = (p.rev - p.cost) / p.rev;
              return (
                <div key={p.t} className="relative h-[45px] border-t" style={line}>
                  {[
                    <span key="t" className="font-medium">
                      {p.t}
                    </span>,
                    usd(p.rev),
                    usd(p.cost),
                    <span key="p" className="font-semibold" style={{ color: GREEN }}>
                      {usd(p.rev - p.cost)}
                    </span>,
                    <span key="m" className="flex items-center gap-2">
                      <Bar v={m * 100} w={56} c={GREEN} />
                      {pct(m)}
                    </span>,
                    <span key="b" className="flex items-center gap-2">
                      <Bar v={p.budget} w={56} />
                      {p.budget}%
                    </span>,
                    `${p.hours}h`,
                    <Health key="h" />,
                  ].map((c, i) => (
                    <span key={i} className="absolute inset-y-0 flex items-center whitespace-nowrap" style={{ left: cols[i][1] }}>
                      {c}
                    </span>
                  ))}
                </div>
              );
            })}
          </Panel>
        </div>
        <div className="flex w-[340px] flex-col gap-4">
          <Panel
            title="Delivery"
            right={
              <span className="text-[12px]" style={muted}>
                24 Nov 2026 – 23 Dec 2026
              </span>
            }
          >
            {[
              ['Tasks completed', '27'],
              ['On-time delivery', '92%'],
              ['Avg. cycle time', '3.4 days'],
              ['Overdue share of open tasks', '7.7%'],
            ].map(([l, v]) => (
              <div key={l} className="flex h-[29.5px] items-center" style={muted}>
                <span className="flex-1">{l}</span>
                <span className="font-semibold" style={{ color: K.fg }}>
                  {v}
                </span>
              </div>
            ))}
          </Panel>
          <Panel title="Project health">
            <div className="mt-1.5 mb-3 h-2.5 overflow-hidden rounded-full">
              <div className="h-full origin-left" style={{ background: GREEN, animation: 'tm-x .9s ease-out' }} />
            </div>
            {(
              [
                ['On track', GREEN, 3],
                ['At risk', AMBER, 0],
                ['Off track', RED, 0],
              ] as const
            ).map(([l, c, n]) => (
              <div key={l} className="flex h-8 items-center justify-between font-bold">
                <Health l={l} c={c} />
                {n}
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </>
  );
}

const DAYS: [string, string | null, [number, string][]][] = [
  ['Wed, Dec 23, 2026', 'Noah Kim', [[3, 'Tasks'], [1, 'team']]],
  ['Tue, Dec 22, 2026', 'Lucas Hart', [[6, 'Tasks'], [1, 'Logins']]],
  ['Tue, Dec 22, 2026', 'Mia Torres', [[2, 'Invoices'], [4, 'Tasks']]],
  ['Mon, Dec 21, 2026', 'Ethan Cole', [[5, 'Tasks'], [1, 'Logins']]],
  ['Mon, Dec 21, 2026', 'Noah Kim', [[1, 'Invoices'], [2, 'Tasks']]],
];

export type Log = { on: boolean; who: string | null; pop: boolean };
type Mod = 'project' | 'auth' | 'team' | 'invoice';
const MOD: Record<Mod, [string, string]> = {
  project: ['rgba(60,131,246,.2)', K.info],
  auth: [K.soft, K.muted],
  team: [K.soft, K.muted],
  invoice: [K.warnBg, K.warn],
};
const LOG: [string, string, string, Mod, string, string][] = [
  ['Dec 23, 2026, 11:42 AM', 'Noah Kim', 'Invited team member', 'team', '3251290291921', '203.0.113.18'],
  ['Dec 23, 2026, 11:15 AM', 'Noah Kim', 'Created task', 'project', '3251290245512', '203.0.113.18'],
  ['Dec 22, 2026, 04:36 PM', 'Lucas Hart', 'Created task', 'project', '3251290245508', '203.0.113.42'],
  ['Dec 22, 2026, 02:09 PM', 'Mia Torres', 'Created invoice', 'invoice', '3251290245241', '203.0.113.27'],
  ['Dec 22, 2026, 10:21 AM', 'Mia Torres', 'Created task', 'project', '3251290245503', '203.0.113.27'],
  ['Dec 21, 2026, 05:58 PM', 'Ethan Cole', 'Logged out', 'auth', '3251290291919', '203.0.113.35'],
  ['Dec 21, 2026, 03:12 PM', 'Noah Kim', 'Created invoice', 'invoice', '3251290245235', '203.0.113.18'],
  ['Dec 21, 2026, 09:40 AM', 'Ethan Cole', 'Created task', 'project', '3251290245496', '203.0.113.35'],
];
const LOG_X = [16, 232, 529, 746, 858, 1017];

function LogTable({ who }: { who: string | null }) {
  const rows = LOG.filter((r) => !who || r[1] === who);
  return (
    <div className="overflow-hidden rounded-lg border text-[12px]" style={{ borderColor: '#C7C3BD', ...muted }}>
      <div className="relative h-[42px] font-medium" style={{ background: K.soft }}>
        {['When', 'Who', 'Action', 'Module', 'Subject ID', 'IP'].map((l, i) => (
          <span key={l} className="absolute inset-y-0 flex items-center" style={{ left: LOG_X[i] }}>
            {l}
          </span>
        ))}
      </div>
      {rows.map(([when, name, act, mod, id, ip], i) => (
        <div key={when} className={`relative h-[47px] ${i ? 'border-t' : ''}`} style={{ borderColor: '#C7C3BD', animation: `svc-in .35s ease-out ${i * 50}ms backwards` }}>
          {[
            when,
            mail(name),
            <span key="a" className="text-[14px]" style={{ color: K.fg }}>
              {act}
            </span>,
            <span key="m" className="flex h-[22px] items-center rounded-full px-2 font-medium" style={{ background: MOD[mod][0], color: MOD[mod][1] }}>
              {mod}
            </span>,
            id,
            ip,
          ].map((c, j) => (
            <span key={j} className="absolute inset-y-0 flex items-center whitespace-nowrap" style={{ left: LOG_X[j] }}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Daily({ log = { on: false, who: null, pop: false } }: { log?: Log }) {
  const count = LOG.filter((r) => !log.who || r[1] === log.who).length;
  const seg = (l: string, on: boolean, w: number) => (
    <span data-t={`ds-${l}`} className="flex items-center justify-center" style={{ width: w, background: on ? K.soft : undefined, borderBottom: `2px solid ${on ? P : 'transparent'}`, color: on ? K.fg : K.muted, fontWeight: on ? 500 : 400 }}>
      {l}
    </span>
  );
  const pick = (l: string, t?: string) => (
    <span data-t={t} className="flex h-8 w-36 items-center justify-between rounded-md border bg-white px-3" style={{ borderColor: '#C7C3BD' }}>
      {l}
      <ChevronDown size={16} strokeWidth={1.75} style={muted} />
    </span>
  );
  return (
    <div className="pt-[17px] text-[14px]">
      <div className="flex h-10 w-[230px] overflow-hidden rounded-md border" style={line}>
        {seg('Daily Summary', !log.on, 126)}
        <span className="w-px" style={{ background: K.line }} />
        {seg('Activity Log', log.on, 102)}
      </div>
      <div className="relative mt-[27px] mb-4 flex h-10 items-center gap-3">
        <span className="flex-1 font-medium">{log.on ? `Activity Log (${count})` : 'Daily Summary'}</span>
        {log.pop && (
          <At x={592} y={40} w={200} className="z-10 rounded-md border p-1" style={POP}>
            {['All users', ...WEB.map((p) => p.name)].map((n) => {
              const on = n === (log.who ?? 'All users');
              return (
                <div key={n} data-t={`u-${n}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: on ? '#EEECE8' : undefined }}>
                  <Check size={16} strokeWidth={1.75} style={{ opacity: on ? 1 : 0 }} />
                  {n}
                </div>
              );
            })}
          </At>
        )}
        {pick(log.who ?? 'All users', 'users')}
        {pick('All modules')}
        <span className="flex h-10 w-[243px] items-center justify-between rounded-md border bg-white pr-2 pl-4 font-medium" style={line}>
          Dec 17, 2026 - Dec 23, 2026
          <ChevronDown size={18} strokeWidth={1.75} style={muted} />
        </span>
      </div>
      {log.on && <LogTable key={log.who} who={log.who} />}
      {!log.on && DAYS.map(([d, who, tags], i) => (
        <div key={i} className="mb-3 h-[90px] rounded-lg border bg-white px-4 pt-5" style={{ borderColor: '#C7C3BD', animation: `svc-in .35s ease-out ${i * 70}ms backwards` }}>
          <div className="flex items-center gap-2 leading-5">
            <span className="font-medium">{d}</span>
            <span className="flex-1 text-[12px]" style={muted}>
              — {who}
            </span>
            <span className="text-[12px]" style={muted}>
              {tags.reduce((a, t) => a + t[0], 0)} actions
            </span>
          </div>
          <div className="mt-2 flex gap-2">
            {tags.map(([n, l]) => (
              <span key={l} className="flex h-6 items-center rounded-full border px-2.5 text-[12px]" style={{ borderColor: '#C7C3BD', background: K.soft, ...muted }}>
                {n} {l}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Details({ tab, team, y, log }: { tab: Tab; team: Person[]; y: number; log?: Log }) {
  const util = pct(team.reduce((a, p) => a + p.hours, 0) / (team.length * 40));
  const n: Partial<Record<Tab, number>> = { Members: team.length, Projects: PROJECTS.length };
  const names = team.map((p) => p.name);
  const quick = (l: string, w: number, v: ReactNode, i: number) => (
    <div className={`pt-2.5 pl-4 ${i ? 'border-l' : ''}`} style={{ ...line, width: w }}>
      <div className={cap} style={{ ...muted, fontWeight: 400 }}>
        {l}
      </div>
      {v}
    </div>
  );
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={329} y={73} w={1271} h={56} className="flex items-center gap-1.5 border-b pl-5 text-[14px]" style={{ ...line, ...muted }}>
        {['Settings', 'People & Access', 'Teams'].map((c) => (
          <span key={c} data-t={`bc-${c}`} className="flex items-center gap-1.5">
            {c}
            <ChevronRight size={14} strokeWidth={1.75} />
          </span>
        ))}
        <span className="font-medium" style={{ color: K.fg }}>
          Details
        </span>
      </At>
      <At x={329} y={129} w={1271} h={827} className="overflow-hidden">
        <div className="absolute rounded-md border bg-white" style={{ ...line, left: 33, top: 20, width: 1200, minHeight: 400, padding: '20px 24px 50px', ...scrolled(y) }}>
          <div className="relative h-[156px]">
            <span className="absolute flex h-14 w-14 items-center justify-center rounded-2xl text-[20px] font-semibold" style={{ background: pa(10), color: P }}>
              WE
            </span>
            <At x={70} y={0} className="text-[20px] leading-7 font-semibold">
              Web Development
            </At>
            <At x={70} y={33} className="text-[13px] leading-5" style={muted}>
              Web App Development&ensp;· Created 05 Jan 2026
            </At>
            <At x={0} y={66} className="flex gap-1.5 text-[12px] font-medium">
              <span className="flex h-6 items-center rounded-full px-2.5" style={{ background: pa(10), color: P }}>
                {team.length} members
              </span>
              <span className="flex h-6 items-center rounded-full px-2.5" style={{ background: 'rgba(33,196,93,.15)', color: GREEN }}>
                {team.length} active
              </span>
            </At>
            <At x={0} y={102} className="flex gap-2 text-[14px] font-medium">
              <span data-t="add-member" className="flex h-[34px] w-[133px] items-center justify-center gap-1.5 rounded-md" style={{ background: P, color: K.onPri }}>
                <Plus size={16} strokeWidth={2} />
                Add Member
              </span>
              <span className="flex h-[34px] w-[111px] items-center justify-center gap-1.5 rounded-md border" style={{ borderColor: '#C7C3BD' }}>
                <SquarePen size={16} strokeWidth={1.75} />
                Edit team
              </span>
            </At>
            <At x={820} y={0} w={330} h={68} className="flex rounded-[10px] border" style={line}>
              {quick('Utilization', 104, <div className="mt-1 text-[15px] leading-5 font-semibold">{util}</div>, 0)}
              {quick(
                'Profit, 30d',
                104,
                <div className="mt-1 text-[15px] leading-5 font-semibold" style={{ color: GREEN }}>
                  {usd(PROFIT)}
                </div>,
                1,
              )}
              {quick(
                'Members',
                120,
                <div className="mt-1.5">
                  <Faces names={names.slice(0, 4)} size={20} more={team.length - 4} />
                </div>,
                2,
              )}
            </At>
          </div>
          <div className="relative mb-4 h-[42px] border-b" style={line}>
            {TABS.map(([l, I, x, w]) => {
              const on = l === tab;
              return (
                <span key={l} data-t={`tt-${l}`} className="absolute top-0 flex h-[42px] items-center gap-2 border-b-2 pl-3.5 text-[13.5px] font-medium" style={{ left: x, width: w, borderColor: on ? P : 'transparent', color: on ? P : K.muted }}>
                  <I size={16} strokeWidth={1.75} />
                  {l}
                  {n[l] && (
                    <span className="flex h-[17px] items-center rounded-full px-1.5 text-[11px]" style={{ background: K.soft, ...muted }}>
                      {n[l]}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
          <div key={tab} style={{ animation: 'svc-fade .3s ease-out' }}>
            {tab === 'Overview' && <Overview team={team} />}
            {tab === 'Members' && <MemberTable team={team} />}
            {tab === 'Projects' && <ProjectTable />}
            {tab === 'Insights' && <Insights />}
            {tab === 'Activity' && <Daily log={log} />}
          </div>
        </div>
      </At>
    </div>
  );
}

export const TM_KEYFRAMES = '@keyframes tm-x{from{transform:scaleX(0)}to{transform:none}}@keyframes tm-y{from{transform:scaleY(0)}to{transform:none}}@keyframes tm-slide{from{transform:translateX(100%)}to{transform:none}}';

/* ── The film ── */

type St = { page: 'teams' | 'team'; panel: 'team' | 'member' | null; f: Form; made: boolean; grid: boolean; tab: Tab; y: number; joined: boolean; toast: string | null };
const START: St = { page: 'teams', panel: null, f: FORM, made: false, grid: false, tab: 'Overview', y: 0, joined: false, toast: null };
const END: St = { ...START, page: 'team', made: true, joined: true };

export function TeamHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<St>(END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<St>) => setS((o) => ({ ...o, ...p }));
  const form = (p: Partial<Form>) => setS((o) => ({ ...o, f: { ...o.f, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // A new team.
      await k.wait(1000);
      await click('add-team');
      set({ panel: 'team' });
      await k.wait(700);
      await click('name', { dx: -160 });
      form({ focus: 'name' });
      await k.type((name) => form({ name }), DESIGN.name, 50);
      await click('dept', { travel: 400, dx: -120 });
      form({ focus: null, pop: 'dept' });
      await k.wait(600);
      await click('d-Design', { travel: 500, dx: -180 });
      form({ pop: null, dept: DESIGN.dept });
      await k.wait(300);
      await click('members', { travel: 400, dx: -120 });
      form({ pop: 'members' });
      await k.wait(600);
      await click(`m-${DESIGN.people[0]}`, { travel: 500, dx: -140 });
      form({ people: [DESIGN.people[0]] });
      await k.wait(450);
      await click(`m-${DESIGN.people[1]}`, { travel: 450, dx: -140 });
      form({ people: DESIGN.people });
      await k.wait(700);
      form({ pop: null });
      await k.wait(200);
      await click('desc', { travel: 450, dx: -140 });
      form({ focus: 'desc' });
      await k.type((desc) => form({ desc }), 'Brand, web and product design.', 32);
      await click('create', { travel: 500 });
      form({ focus: null, busy: true });
      await k.wait(900);
      set({ panel: null, f: FORM, made: true, toast: 'Team added successfully' });
      await k.wait(1800);
      // The same teams as cards.
      await click('v-Grid');
      set({ grid: true, toast: null });
      await k.wait(1500);
      // One team in detail.
      await click('team-Web Development', { dx: -90, dy: -40 });
      set({ page: 'team' });
      await k.wait(2200);
      // One more member.
      await click('add-member');
      set({ panel: 'member' });
      await k.wait(600);
      await click('members', { travel: 500, dx: -120 });
      form({ pop: 'members' });
      await k.wait(500);
      await click(`m-${AVA.name}`, { travel: 450, dx: -140 });
      form({ people: [AVA.name] });
      await k.wait(600);
      form({ pop: null });
      await k.wait(250);
      await click('join', { travel: 450 });
      form({ busy: true });
      await k.wait(800);
      set({ panel: null, f: FORM, joined: true, toast: 'Member(s) added to team successfully' });
      await k.wait(2000);
      // Around the team's page.
      await click('tt-Members');
      set({ tab: 'Members', toast: null });
      await k.wait(1900);
      await click('tt-Projects', { travel: 450 });
      set({ tab: 'Projects' });
      await k.wait(1800);
      await click('tt-Insights', { travel: 450 });
      set({ tab: 'Insights' });
      await k.wait(1900);
      set({ y: 270 });
      await k.wait(1900);
      set({ y: 0 });
      await k.wait(800);
      await click('tt-Activity', { travel: 450 });
      set({ tab: 'Activity' });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Settings', 'Team & Permissions', 'Teams']} toast={s.toast} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        {s.page === 'teams' ? <TeamsPage teams={s.made ? [DESIGN, ...TEAMS] : TEAMS} grid={s.grid} /> : <Details tab={s.tab} team={s.joined ? [...WEB, AVA] : WEB} y={s.y} />}
        <SettingsNav active="People & Access" />
        {s.panel === 'team' && <AddTeam f={s.f} />}
        {s.panel === 'member' && (
          <Panel2 title="Add Team Member" sub="Add a new member to this team.">
            <Members
              y={108}
              label={
                <>
                  Select Members <span style={{ color: K.danger }}>*</span>
                </>
              }
              ph="Select members to add"
              picked={s.f.people}
              open={s.f.pop === 'members'}
            />
            <Foot y={197} l="Add Members" w={128} busy={s.f.busy} t="join" />
          </Panel2>
        )}
      </Stage>
    </div>
  );
}
