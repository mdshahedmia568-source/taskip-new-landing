'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Activity,
  Check,
  ChevronDown,
  ChevronRight,
  Ellipsis,
  Flag,
  Folder,
  History,
  Info,
  LayoutGrid,
  ListChecks,
  Palmtree,
  Plus,
  Search,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  SquarePen,
  Trash2,
  UserX,
  X,
} from 'lucide-react';
import { CURSOR_HIDDEN, Caret, Cursor, ScaleFrame, Spinner, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, H, INPUT_SHADOW, K, W, type IconT } from './ServiceAppScreens';
import { Avatar, P, SettingsNav, Stage, pa, scrolled } from './PortalAppParts';
import { POP, cap } from './ProjectAppScreens';
import { useCur, type Click } from './ProjectStepScreens';
import { LG_START, LedgerPanel, Shell2, type LRow, type LgSt } from './TimeAppScreens';
import {
  AMBER,
  AddTeam,
  Bar,
  Bars,
  Box,
  DESIGN,
  Details,
  FORM,
  GREEN,
  Kpis,
  Pager,
  Panel,
  Panel2,
  PeopleHead,
  RED,
  TEAMS,
  TM_KEYFRAMES,
  TeamsPage,
  WEB,
  mail,
  usd,
  type Form,
  type Log,
  type Tab,
} from './TeamAppScreens';

/*
 * The five Teams steps, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport:
 * People & Access (Teams, Members, Permissions), a team's page, a member's page and the Billable
 * Ledger. Labels, columns, badges and toasts are the app's own; people and numbers are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
const DARK: CSSProperties = { borderColor: '#C7C3BD' };
const TEAM_CRUMBS = ['Settings', 'Team & Permissions', 'Teams'];
const PEOPLE_CRUMBS = ['Settings', 'Team & permissions'];

/* ── Step 1: teams by department ── */

type CreateSt = { teams: typeof TEAMS; panel: 'add' | 'edit' | null; f: Form; pop: string | null; dept?: string; toast: string | null };
const EDITED = { ...DESIGN, people: [...DESIGN.people, 'Mia Torres'] };
const CREATE_START: CreateSt = { teams: TEAMS, panel: null, f: FORM, pop: null, dept: undefined, toast: null };
const CREATE_END: CreateSt = { ...CREATE_START, teams: [EDITED, ...TEAMS] };

export function TeamCreateScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<CreateSt>(CREATE_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<CreateSt>) => setS((o) => ({ ...o, ...p }));
  const form = (p: Partial<Form>) => setS((o) => ({ ...o, f: { ...o.f, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // A team with its department, people and description.
      await k.wait(900);
      await click('add-team');
      set({ panel: 'add' });
      await k.wait(600);
      await click('name', { dx: -160 });
      form({ focus: 'name' });
      await k.type((name) => form({ name }), DESIGN.name, 45);
      await click('dept', { travel: 400, dx: -120 });
      form({ focus: null, pop: 'dept' });
      await k.wait(800);
      await click('d-Design', { travel: 550, dx: -180 });
      form({ pop: null, dept: DESIGN.dept });
      await k.wait(300);
      await click('members', { travel: 400, dx: -120 });
      form({ pop: 'members' });
      await k.wait(500);
      for (const [i, n] of DESIGN.people.entries()) {
        await click(`m-${n}`, { travel: 450, dx: -140 });
        form({ people: DESIGN.people.slice(0, i + 1) });
        await k.wait(400);
      }
      form({ pop: null });
      await k.wait(200);
      await click('desc', { travel: 450, dx: -140 });
      form({ focus: 'desc' });
      await k.type((desc) => form({ desc }), 'Brand, web and product design.', 30);
      await click('create', { travel: 500 });
      form({ focus: null, busy: true });
      await k.wait(800);
      set({ panel: null, teams: [DESIGN, ...TEAMS], toast: 'Team added successfully' });
      form({ busy: false });
      await k.wait(1900);
      // Change it later from the row's menu.
      set({ toast: null });
      await click(`more-${DESIGN.name}`);
      set({ pop: DESIGN.name });
      await k.wait(1000);
      await click('team-edit', { travel: 400 });
      set({ pop: null, panel: 'edit' });
      await k.wait(800);
      await click('members', { travel: 500, dx: 180 });
      form({ pop: 'members' });
      await k.wait(500);
      await click('m-Mia Torres', { travel: 500, dx: -140 });
      form({ people: EDITED.people });
      await k.wait(600);
      form({ pop: null });
      await k.wait(250);
      await click('create', { travel: 500 });
      form({ busy: true });
      await k.wait(800);
      set({ panel: null, f: FORM, teams: [EDITED, ...TEAMS], toast: 'Team updated successfully' });
      await k.wait(1900);
      // Only one department.
      set({ toast: null });
      await click('dept-filter');
      set({ pop: 'dept' });
      await k.wait(800);
      await click('fd-Design', { travel: 550, dx: -50 });
      set({ pop: null, dept: 'Design' });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(CREATE_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(CREATE_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={TEAM_CRUMBS} toast={s.toast} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        <TeamsPage teams={s.teams} grid={false} dept={s.dept} pop={s.pop} />
        <SettingsNav active="People & Access" />
        {s.panel && <AddTeam key={s.panel} f={s.f} edit={s.panel === 'edit'} />}
      </Stage>
    </div>
  );
}

/* ── Step 2: members and permissions ── */

type Badge = 'accepted' | 'pending' | 'inactive' | null;
type Row = { name: string; team: string; role: string; badge: Badge };
const row = (name: string, team: string, role: string, badge: Badge = null): Row => ({ name, team, role, badge });
const AVA = row('Ava Brooks', 'Web Development', 'Manager', 'pending');
export const ROWS: Row[] = [
  row('Sofia Lane', 'Design Studio', 'Member', 'accepted'),
  row('Olivia Reed', 'Design Studio', 'Manager', 'accepted'),
  row('Ethan Cole', 'Web Development', 'Member', 'accepted'),
  row('Lucas Hart', 'Web Development', 'Member', 'accepted'),
  row('Mia Torres', 'Web Development', 'Manager', 'accepted'),
  row('Noah Kim', 'Web Development', 'Administrator'),
];
const BADGE: Record<'accepted' | 'pending' | 'inactive', [string, CSSProperties]> = {
  accepted: ['Invitation accepted', { color: K.ok, borderColor: GREEN, background: 'rgba(33,196,93,.1)' }],
  inactive: ['Inactive', { color: K.muted, borderColor: K.line, background: K.soft }],
  pending: ['Invitation Pending', { color: K.warn, borderColor: AMBER, background: 'rgba(245,159,10,.1)' }],
};

const Pick = ({ x, w, children }: { x: number; w: number; children: ReactNode }) => (
  <At x={x} y={252} w={w} h={32} className="flex items-center justify-between rounded-[7px] border bg-white px-2.5 text-[13px]" style={line}>
    {children}
    <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
  </At>
);
const AddBtn = ({ x, w, t, children }: { x: number; w: number; t: string; children: ReactNode }) => (
  <At x={x} y={252} w={w} h={32} t={t} className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium" style={{ background: P, color: K.onPri }}>
    <Plus size={15} strokeWidth={2} />
    {children}
  </At>
);

/** `menu` is the member whose Actions menu is open, `hot` its lit option. */
export function MembersPage({ rows, menu, hot }: { rows: Row[]; menu?: string | null; hot?: string | null }) {
  const end = 334 + rows.length * 44;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <PeopleHead tab="Members" sub="The people in your workspace and their roles." />
      <At x={364} y={221} w={1200} h={end + 69 - 221} className="rounded-md border bg-white" style={line} />
      <At x={389} y={252} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border bg-white px-2.5 text-[13px]" style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search members
      </At>
      <Pick x={633} w={100}>
        All teams
      </Pick>
      <Pick x={741} w={93}>
        All roles
      </Pick>
      <Pick x={842} w={118}>
        Newest first
      </Pick>
      <AddBtn x={1414} w={125} t="add-member">
        Add Member
      </AddBtn>
      <At x={401} y={306}>
        <Box />
      </At>
      {(
        [
          ['Member Name', 445],
          ['Teams', 849],
          ['Email', 936],
          ['Team Role', 1303],
          ['Actions', 1476],
        ] as [string, number][]
      ).map(([l, x]) => (
        <At key={l} x={x} y={308} className={cap} style={muted}>
          {l}
        </At>
      ))}
      {rows.map((r, i) => (
        <At key={r.name} x={389} y={334 + i * 44} w={1150} h={44} className="border-t text-[13px] leading-5" style={{ ...line, animation: 'svc-fade .4s ease-out' }}>
          <At x={12} y={12}>
            <Box />
          </At>
          <At x={56} y={12} className="flex items-center gap-2 font-medium whitespace-nowrap">
            {r.name}
            {r.badge && (
              <span className="flex h-[18px] items-center rounded-full border px-2 text-[10px] leading-none font-semibold" style={BADGE[r.badge][1]}>
                {BADGE[r.badge][0]}
              </span>
            )}
          </At>
          <At x={460} y={10}>
            <Avatar name={r.team} />
          </At>
          <At x={547} y={12} style={muted}>
            {mail(r.name)}
          </At>
          <At x={914} y={12}>{r.role}</At>
          <At x={1110} y={8} w={28} h={28} t={`act-${r.name}`} className="flex items-center justify-center">
            <Ellipsis size={16} style={muted} />
          </At>
        </At>
      ))}
      {menu && (
        <At x={1367} y={374 + rows.findIndex((r) => r.name === menu) * 44} w={160} h={142} className="z-10 rounded-lg border p-1.5 text-[14px]" style={POP}>
          {(
            [
              [SquarePen, 'Edit'],
              [Palmtree, 'Set On Vacation'],
              [UserX, 'Deactivate'],
              [Trash2, 'Delete'],
            ] as [IconT, string][]
          ).map(([I, l]) => (
            <div key={l} data-t={`mem-${l}`} className="flex h-8 items-center gap-2 rounded px-2 whitespace-nowrap" style={{ background: l === hot ? '#EEECE8' : undefined, color: l === 'Delete' ? '#B42318' : undefined }}>
              <I size={16} strokeWidth={1.75} />
              {l}
            </div>
          ))}
        </At>
      )}
      <Pager y={end} n={rows.length} />
    </div>
  );
}

type Inv = { first: string; last: string; role: string; job: string; email: string; team: string | null; focus: 'first' | 'last' | 'job' | 'email' | null; pop: 'role' | 'team' | null; busy: boolean };
const INV: Inv = { first: '', last: '', role: 'Member', job: '', email: '', team: null, focus: null, pop: null, busy: false };

function AddMember({ f }: { f: Inv }) {
  const label = (x: number, y: number, l: string) => (
    <At x={x} y={y} className="text-[14px] leading-[17px] font-medium">
      {l}
    </At>
  );
  const field = (x: number, y: number, w: number, k: 'first' | 'last' | 'job' | 'email', ph: string) => (
    <At x={x} y={y} w={w} h={40} t={`i-${k}`} className="flex items-center rounded-md border bg-white px-3 text-[14px] whitespace-nowrap" style={{ borderColor: f.focus === k ? P : K.line, boxShadow: INPUT_SHADOW }}>
      {f[k] || (f.focus === k ? '' : <span style={muted}>{ph}</span>)}
      <Caret on={f.focus === k} />
    </At>
  );
  return (
    <Panel2 title="Add Team Member" sub="Invite a new member to your workspace." w={448}>
      {label(25, 100, 'First Name *')}
      {field(25, 128, 194, 'first', 'First name')}
      {label(231, 100, 'Last Name *')}
      {field(231, 128, 193, 'last', 'Last name')}
      {label(25, 184, 'Role *')}
      <At x={25} y={212} w={194} h={40} t="i-role" className="flex items-center justify-between rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: f.pop === 'role' ? P : K.line, boxShadow: INPUT_SHADOW }}>
        {f.role}
        <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
      </At>
      {label(231, 184, 'Position')}
      {field(231, 212, 193, 'job', 'Enter position')}
      {label(25, 268, 'Email *')}
      {field(25, 296, 399, 'email', 'Enter email')}
      {label(25, 352, 'Select Teams')}
      <At x={25} y={380} w={399} h={f.team ? 42 : 38} t="i-team" className="flex items-center justify-between rounded-md border bg-white pr-4 pl-4 text-[14px]" style={{ ...line, ...muted }}>
        {f.team ? (
          <span className="flex h-6 items-center gap-1 rounded border px-2.5 text-[12px] font-medium" style={{ ...line, color: K.fg, animation: 'svc-pop .18s ease-out' }}>
            {f.team}
            <X size={13} strokeWidth={2} />
          </span>
        ) : (
          'Select team'
        )}
        <ChevronDown size={16} strokeWidth={1.75} />
      </At>
      <At x={25} y={f.team ? 434 : 430} w={399} h={70} className="rounded-md border" style={line}>
        <At x={12} y={16} className="text-[14px] leading-[17px] font-medium whitespace-nowrap">
          Send invitation now
        </At>
        <At x={12} y={38} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
          You can send the invite later from the members list.
        </At>
        <At x={341} y={26} w={44} h={24} className="rounded-full" style={{ background: P }}>
          <span className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full" style={{ background: K.bg }} />
        </At>
      </At>
      <At x={25} y={f.team ? 529 : 525} w={80} h={40} className="flex items-center justify-center rounded-md border text-[14px] font-medium" style={line}>
        Cancel
      </At>
      <At x={363} y={f.team ? 528 : 524} w={61} h={42} t="i-add" className="flex items-center justify-center rounded-lg text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        {f.busy ? <Spinner size={14} /> : 'Add'}
      </At>
      {f.pop === 'role' && (
        <At x={25} y={256} w={196} h={106} className="z-10 rounded-md border p-1 text-[14px]" style={POP}>
          {['Member', 'Manager', 'Administrator'].map((r) => (
            <div key={r} data-t={`r-${r}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: r === f.role ? '#EEECE8' : undefined }}>
              <Check size={16} strokeWidth={1.75} style={{ opacity: r === f.role ? 1 : 0 }} />
              {r}
            </div>
          ))}
        </At>
      )}
      {f.pop === 'team' && (
        <At x={25} y={f.team ? 426 : 422} w={399} className="z-10 rounded-md border text-[14px]" style={POP}>
          <div className="flex h-[46px] items-center gap-2 px-3" style={muted}>
            <Search size={16} strokeWidth={1.75} />
            <Caret on />
            Search team...
          </div>
          <div className="px-1 pb-1">
            {[DESIGN, ...TEAMS].map((t, i) => (
              <div key={t.name} data-t={`t-${t.name}`} className="flex h-8 items-center justify-between rounded px-2" style={{ background: (f.team ? t.name === f.team : !i) ? '#EEECE8' : undefined }}>
                {t.name}
                {t.name === f.team && <Check size={16} strokeWidth={1.75} />}
              </div>
            ))}
          </div>
        </At>
      )}
    </Panel2>
  );
}

/** Module, then what Member and Manager may do; an administrator always has full access. */
const PERMS: [string, 'Custom' | 'Full' | null, 'Custom' | 'Full'][] = [
  ['Leads', 'Custom', 'Full'],
  ['Contacts', null, 'Full'],
  ['Crm_contacts', 'Custom', 'Full'],
  ['Crm_companies', 'Custom', 'Full'],
  ['Crm_tasks', 'Custom', 'Full'],
  ['Crm_smart_lists', 'Custom', 'Full'],
  ['Crm_bulk_actions', null, 'Full'],
  ['Crm_ai', 'Custom', 'Full'],
  ['Deals', null, 'Full'],
  ['Pipelines', null, 'Full'],
];
type Perm = { open: boolean; pop: boolean; view: string; busy: boolean };
const PERM: Perm = { open: false, pop: false, view: 'Own', busy: false };

function PermissionsPage({ p }: { p: Perm }) {
  const cell = (x: number, v: 'Custom' | 'Full' | null, faded?: boolean, t?: string) => (
    <div className="absolute inset-y-0 flex -translate-x-1/2 flex-col items-center justify-center gap-1.5" style={{ left: x, opacity: faded ? 0.5 : 1 }}>
      <span className="flex h-4 w-4 items-center justify-center rounded border" style={{ borderColor: v ? P : K.line, background: v ? P : undefined, color: '#fff' }}>
        {v && <Check size={13} strokeWidth={2.4} />}
      </span>
      {v && (
        <span data-t={t} className="flex h-[26px] items-center gap-1 rounded-[5px] border px-1.5 text-[11px]" style={{ ...line, ...muted }}>
          <SlidersHorizontal size={12} strokeWidth={1.75} />
          {v}
        </span>
      )}
    </div>
  );
  const head = (x: number, l: string, I: IconT) => (
    <span className={`absolute top-0 flex h-[34px] -translate-x-1/2 items-center gap-1.5 ${cap}`} style={{ left: x, ...muted }}>
      {l}
      <I size={14} strokeWidth={1.75} />
    </span>
  );
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <PeopleHead tab="Permissions" sub="Define what each member can access and manage." />
      <At x={364} y={221} w={1200} h={900} className="rounded-md border bg-white" style={line} />
      <AddBtn x={1438} w={101} t="add-role">
        Add Role
      </AddBtn>
      <At x={389} y={298} w={1150} h={34} className="border-b" style={line}>
        <span className={`absolute top-0 left-3 flex h-[34px] items-center ${cap}`} style={muted}>
          Functionality
        </span>
        {head(343, 'Member', History)}
        {head(619, 'Manager', History)}
        {head(960, 'Administrator', Info)}
      </At>
      <At x={389} y={332} w={1150} h={44} className="flex items-end border-b px-3 pb-2 text-[11.5px] font-medium tracking-[.06em] uppercase" style={{ ...line, ...muted }}>
        Sales
      </At>
      {PERMS.map(([l, a, b], i) => (
        <At key={l} x={389} y={376 + i * 61} w={1150} h={61} className="border-b" style={{ ...line, background: p.open && !i ? 'rgba(242,241,237,.6)' : undefined }}>
          <span className="absolute inset-y-0 flex items-center text-[13px] font-medium" style={{ left: 32 }}>
            {l}
          </span>
          {cell(343, a, false, `perm-${l}`)}
          {cell(619, b)}
          {cell(960, 'Full', true)}
        </At>
      ))}
      {p.open && (
        <At x={604} y={435} w={256} h={316} className="z-10 rounded-md border text-[14px] leading-5" style={POP}>
          <At x={12} y={12} className="font-medium">
            Leads · Member
          </At>
          {[
            ['Create', 'None'],
            ['View', p.view],
            ['Edit', 'Own'],
            ['Delete', 'None'],
          ].map(([l, v], i) => (
            <At key={l} x={12} y={44 + i * 40} w={230} h={32} className="flex items-center justify-between">
              {l}
              <span data-t={`p-${l}`} className="flex h-8 w-24 items-center justify-between rounded-md border bg-white px-3 text-[12px]" style={{ borderColor: p.pop && l === 'View' ? P : K.line }}>
                {v}
                <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
              </span>
            </At>
          ))}
          <At x={12} y={208} w={230} className="text-[11px] leading-[15px]" style={muted}>
            Own means only records assigned to the person. Edit and delete can never be wider than view.
          </At>
          <At x={105} y={266} w={73} h={36} className="flex items-center justify-center rounded-md border bg-white font-medium" style={line}>
            Cancel
          </At>
          <At x={185} y={266} w={57} h={36} t="p-save" className="flex items-center justify-center rounded-md font-medium" style={{ background: P, color: K.onPri }}>
            {p.busy ? <Spinner size={14} /> : 'Save'}
          </At>
          {p.pop && (
            <At x={146} y={120} w={128} h={106} className="z-10 rounded-md border p-1" style={POP}>
              {['None', 'Own', 'All'].map((o) => (
                <div key={o} data-t={`o-${o}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: o === p.view ? '#EEECE8' : undefined }}>
                  <Check size={16} strokeWidth={1.75} style={{ opacity: o === p.view ? 1 : 0 }} />
                  {o}
                </div>
              ))}
            </At>
          )}
        </At>
      )}
    </div>
  );
}

type MemSt = { tab: 'Members' | 'Permissions'; add: boolean; f: Inv; joined: boolean; p: Perm; toast: string | null };
const MEM_START: MemSt = { tab: 'Members', add: false, f: INV, joined: false, p: PERM, toast: null };
const MEM_END: MemSt = { ...MEM_START, joined: true };

export function TeamMembersScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<MemSt>(MEM_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<MemSt>) => setS((o) => ({ ...o, ...p }));
  const form = (p: Partial<Inv>) => setS((o) => ({ ...o, f: { ...o.f, ...p } }));
  const perm = (p: Partial<Perm>) => setS((o) => ({ ...o, p: { ...o.p, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // Invite someone by email, with a role and a team.
      await k.wait(1000);
      await click('add-member');
      set({ add: true });
      await k.wait(600);
      await click('i-first', { dx: -50 });
      form({ focus: 'first' });
      await k.type((first) => form({ first }), 'Ava', 60);
      await click('i-last', { travel: 350, dx: -50 });
      form({ focus: 'last' });
      await k.type((last) => form({ last }), 'Brooks', 50);
      await click('i-role', { travel: 400, dx: -30 });
      form({ focus: null, pop: 'role' });
      await k.wait(800);
      await click('r-Manager', { travel: 350, dx: -30 });
      form({ pop: null, role: 'Manager' });
      await k.wait(300);
      await click('i-job', { travel: 400, dx: -40 });
      form({ focus: 'job' });
      await k.type((job) => form({ job }), 'QA Lead', 45);
      await click('i-email', { travel: 400, dx: -110 });
      form({ focus: 'email' });
      await k.type((email) => form({ email }), mail(AVA.name), 32);
      await click('i-team', { travel: 400, dx: -80 });
      form({ focus: null, pop: 'team' });
      await k.wait(600);
      await click(`t-${AVA.team}`, { travel: 400, dx: -120 });
      form({ team: AVA.team });
      await k.wait(700);
      form({ pop: null });
      await k.wait(600);
      await click('i-add', { travel: 500 });
      form({ busy: true });
      await k.wait(800);
      set({ add: false, f: INV, joined: true, toast: 'Member added successfully' });
      await k.wait(2200);
      // What each role may do.
      set({ toast: null });
      await click('pt-Permissions');
      set({ tab: 'Permissions' });
      await k.wait(1700);
      await click('perm-Leads');
      perm({ open: true });
      await k.wait(1000);
      await click('p-View', { travel: 450 });
      perm({ pop: true });
      await k.wait(700);
      await click('o-All', { travel: 350, dx: -20 });
      perm({ pop: false, view: 'All' });
      await k.wait(900);
      await click('p-save', { travel: 450 });
      perm({ busy: true });
      await k.wait(700);
      perm({ busy: false, open: false });
      await k.wait(2200);
    },
    {
      reset: () => {
        setS(MEM_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(MEM_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={PEOPLE_CRUMBS} toast={s.toast} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        {s.tab === 'Members' ? <MembersPage rows={s.joined ? [AVA, ...ROWS] : ROWS} /> : <PermissionsPage p={s.p} />}
        <SettingsNav active="People & Access" />
        {s.add && <AddMember f={s.f} />}
      </Stage>
    </div>
  );
}

/* ── Step 3: activity ── */

type ActSt = { tab: Tab; log: Log; y: number };
const NO_LOG: Log = { on: false, who: null, pop: false };
const ACT_START: ActSt = { tab: 'Overview', log: NO_LOG, y: 0 };
const ACT_END: ActSt = { tab: 'Activity', log: { ...NO_LOG, on: true }, y: 0 };

export function TeamActivityScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ActSt>(ACT_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ActSt>) => setS((o) => ({ ...o, ...p }));
  const log = (p: Partial<Log>) => setS((o) => ({ ...o, log: { ...o.log, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1000);
      await click('tt-Activity');
      set({ tab: 'Activity' });
      await k.wait(1500);
      // The digest, day by day.
      set({ y: 170 });
      await k.wait(2200);
      // Then every action: when, who, what.
      await click('ds-Activity Log');
      log({ on: true });
      await k.wait(3000);
      await click('users');
      log({ pop: true });
      await k.wait(800);
      await click('u-Noah Kim', { travel: 450, dx: -40 });
      log({ pop: false, who: 'Noah Kim' });
      await k.wait(2400);
      await click('users', { travel: 500 });
      log({ pop: true });
      await k.wait(600);
      await click('u-All users', { travel: 350, dx: -40 });
      log({ pop: false, who: null });
      await k.wait(2200);
    },
    {
      reset: () => {
        setS(ACT_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(ACT_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={TEAM_CRUMBS} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        <Details tab={s.tab} team={WEB} y={s.y} log={s.log} />
        <SettingsNav active="People & Access" />
      </Stage>
    </div>
  );
}

/* ── A member's own page ── */

type MTab = 'Overview' | 'Tasks' | 'Projects' | 'Earnings' | 'Activity' | 'Access';
const MTABS: [MTab, IconT, number, number][] = [
  ['Overview', LayoutGrid, 0, 113],
  ['Tasks', ListChecks, 115, 90],
  ['Projects', Folder, 207, 132],
  ['Earnings', Bars, 341, 108],
  ['Activity', Activity, 451, 101],
  ['Access', Shield, 554, 100],
];
const LUCAS = WEB[1];
const PERIOD = '24 Nov 2026 – 23 Dec 2026';
type Pri = 'High' | 'Medium' | 'Low';
const PRI: Record<Pri, [string, string]> = { High: ['rgba(245,159,10,.15)', K.warn], Medium: ['rgba(60,131,246,.15)', K.info], Low: ['rgba(33,196,93,.15)', K.ok] };
const FLAG: Record<Pri, string> = { High: AMBER, Medium: '#3C83F6', Low: GREEN };
type Task = { t: string; project: string; pri: Pri; start: string; end: string; st: 'Draft' | 'Working' };
const LATE: Task[] = [
  { t: 'Pricing page layout', project: 'Website Redesign', pri: 'High', start: '14 Dec 2026', end: '21 Dec 2026', st: 'Working' },
  { t: 'Mobile navigation fixes', project: 'Website Redesign', pri: 'Medium', start: '16 Dec 2026', end: '22 Dec 2026', st: 'Working' },
];
const OTHER: Task[] = [
  { t: 'Booking calendar view', project: 'Booking App', pri: 'High', start: '21 Dec 2026', end: '29 Dec 2026', st: 'Working' },
  { t: 'Header and footer blocks', project: 'Website Redesign', pri: 'Medium', start: '22 Dec 2026', end: '30 Dec 2026', st: 'Working' },
  { t: 'Contact form states', project: 'Website Redesign', pri: 'Low', start: '28 Dec 2026', end: '04 Jan 2027', st: 'Draft' },
  { t: 'Booking confirmation screen', project: 'Booking App', pri: 'Medium', start: '30 Dec 2026', end: '08 Jan 2027', st: 'Draft' },
  { t: 'Accessibility pass', project: 'Website Redesign', pri: 'Medium', start: '04 Jan 2027', end: '11 Jan 2027', st: 'Draft' },
  { t: 'Image loading speed', project: 'Website Redesign', pri: 'Low', start: '06 Jan 2027', end: '13 Jan 2027', st: 'Draft' },
];
const WEEKS: [string, number][] = [
  ['W45', 28],
  ['W46', 31],
  ['W47', 34],
  ['W48', 30],
  ['W49', 33],
  ['W50', 38],
  ['W51', 35],
  ['W52', LUCAS.hours],
];
/** Project, hours, revenue, cost: what Lucas's invoiced time earned in the period. */
const EARNED: [string, number, number, number][] = [
  ['Website Redesign', 22, 1870, 880],
  ['Booking App', 12, 1020, 480],
];
const REV = EARNED.reduce((a, e) => a + e[2], 0);
const COST = EARNED.reduce((a, e) => a + e[3], 0);
const HOURS = EARNED.reduce((a, e) => a + e[1], 0);
const pct = (n: number) => `${Math.round(n * 100)}%`;

/* The same member's hours in the Billable Ledger; the first three are the ones ready to invoice. */
const lrow = (id: string, day: string, who: string, project: string, client: string, work: string, min: number, rate: number, st: LRow['st']): LRow => ({ id, day, who, project, client, work, min, rate, st });
const LEDGER: LRow[] = [
  lrow('b1', 'Dec 23, 2026', 'Lucas Hart', 'Website Redesign', 'Fabrikam GmbH', 'Pricing page layout', 240, 85, 'Not invoiced'),
  lrow('x1', 'Dec 22, 2026', 'Noah Kim', 'Online Store Launch', 'Northwind Co.', 'Checkout review', 90, 95, 'Not invoiced'),
  lrow('b2', 'Dec 22, 2026', 'Lucas Hart', 'Website Redesign', 'Fabrikam GmbH', 'Header and footer blocks', 210, 85, 'Not invoiced'),
  lrow('x2', 'Dec 21, 2026', 'Ethan Cole', 'Online Store Launch', 'Northwind Co.', 'Payment webhooks', 180, 85, 'Not invoiced'),
  lrow('b3', 'Dec 21, 2026', 'Lucas Hart', 'Website Redesign', 'Fabrikam GmbH', 'Mobile navigation fixes', 150, 85, 'Not invoiced'),
  lrow('x3', 'Dec 16, 2026', 'Lucas Hart', 'Booking App', 'Lumen Studio', 'Booking calendar view', 720, 85, 'Invoiced'),
  lrow('x4', 'Dec 11, 2026', 'Lucas Hart', 'Website Redesign', 'Fabrikam GmbH', 'Homepage build', 1320, 85, 'Invoiced'),
];
const worth = (st: LRow['st']) => LEDGER.filter((r) => r.who === LUCAS.name && r.st === st).reduce((a, r) => a + (r.min / 60) * r.rate, 0);

const Facts = ({ items }: { items: [string, ReactNode][] }) => (
  <>
    {items.map(([l, v]) => (
      <div key={l} className="mb-2.5 flex leading-5 last:mb-0">
        <span className="w-[108px] shrink-0 whitespace-nowrap" style={muted}>
          {l}
        </span>
        <span>{v}</span>
      </div>
    ))}
  </>
);
const Note = ({ children }: { children: ReactNode }) => (
  <span className="text-[12px]" style={muted}>
    {children}
  </span>
);
const Dot = ({ c }: { c: string }) => <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: c }} />;

function MemberOverview() {
  return (
    <div className="flex items-start gap-4">
      <div className="flex w-[794px] flex-col gap-4">
        <Kpis
          items={[
            { l: 'Open tasks', v: LUCAS.open, hint: '0 due today' },
            { l: 'Overdue', v: LATE.length, c: RED, hint: 'Needs attention', hc: RED },
            { l: 'On-time rate', v: '92%', hint: 'Last 30 days' },
            { l: 'Avg. completion', v: '3.1 days', hint: 'per task' },
            { l: 'Earned, 30 days', v: usd(REV), hint: `${usd(REV - COST)} profit · ${pct((REV - COST) / REV)}`, hc: GREEN },
          ]}
        />
        <Panel title="Weekly workload" right={<Note>Last 8 weeks</Note>}>
          <div className="grid grid-cols-8 gap-2.5 text-center text-[11px] leading-[14px]" style={muted}>
            {WEEKS.map(([w, h], i) => (
              <div key={w}>
                {h}
                <div className="relative mt-1 mb-1.5 h-[112px] border-t-2 border-dashed" style={{ borderColor: 'rgba(112,107,102,.4)' }}>
                  <span className="absolute bottom-0 left-1/2 -ml-[17px] w-[34px] origin-bottom rounded-t-[5px] rounded-b-[2px]" style={{ height: `${(h / 40) * 100}%`, background: pa(85), animation: `tm-y .8s cubic-bezier(.3,.9,.4,1) ${i * 50}ms backwards` }} />
                </div>
                {w}
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-[12px] leading-[18px]" style={muted}>
            <span className="flex items-center gap-1.5">
              <Dot c={pa(85)} /> Within capacity
            </span>
            <span className="flex items-center gap-1.5">
              <Dot c="rgba(239,68,68,.9)" /> Over capacity
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 border-t-2 border-dashed" style={{ borderColor: 'rgba(112,107,102,.4)' }} /> Weekly capacity
            </span>
          </div>
        </Panel>
        <Panel
          flush
          title="Needs attention"
          right={
            <span className="text-[12.5px] font-medium" style={{ color: P }}>
              View all tasks
            </span>
          }
        >
          {LATE.map((t, i) => (
            <div key={t.t} className={`flex h-[59px] items-center gap-3 px-4 ${i ? 'border-t' : ''}`} style={line}>
              <span className="flex-1 leading-[19px]">
                <span className="block font-medium">{t.t}</span>
                <span className="block text-[12px]" style={muted}>
                  {t.project}
                </span>
              </span>
              <span className="flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[12.5px] font-medium" style={{ ...line, ...muted }}>
                <Flag size={14} strokeWidth={1.75} style={{ color: FLAG[t.pri] }} />
                {t.pri}
              </span>
              <span className="flex h-6 items-center rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(239,68,68,.15)', color: RED }}>
                Overdue · {t.end}
              </span>
            </div>
          ))}
        </Panel>
      </div>
      <div className="flex w-[340px] flex-col gap-4">
        <Panel title="Profile">
          <Facts
            items={[
              ['Email', mail(LUCAS.name)],
              ['Position', LUCAS.job],
              ['Timezone', '—'],
              ['Working days', 'Mon, Tue, Wed, Thu, Fri'],
              ['Weekly capacity', '40h'],
            ]}
          />
        </Panel>
        <Panel title="Teams" right={<Note>1</Note>}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-semibold" style={{ background: K.soft }}>
              WE
            </span>
            <span className="leading-[19px]">
              <span className="block font-medium">Web Development</span>
              <span className="block text-[12px]" style={muted}>
                Web App Development
              </span>
            </span>
          </div>
        </Panel>
        <Panel title="Availability">
          <div className="mb-2.5 flex justify-between leading-5">
            <span style={muted}>Capacity used</span>
            <span className="font-bold">{pct(LUCAS.hours / 40)}</span>
          </div>
          <div className="flex">
            <Bar v={(LUCAS.hours / 40) * 100} c={AMBER} />
          </div>
          <div className="mt-3 text-[12px] leading-[18px]" style={muted}>
            No time off in the next 90 days.
          </div>
        </Panel>
      </div>
    </div>
  );
}

const Select = ({ w, children }: { w: number; children: ReactNode }) => (
  <span className="flex h-8 items-center justify-between rounded-md border bg-white px-3 text-[13px]" style={{ width: w, ...DARK }}>
    {children}
    <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
  </span>
);

function MemberTasks() {
  const X = [12, 262, 437, 639, 894, 1025];
  const group = (title: string, tasks: Task[]) => (
    <div className="mb-3.5">
      <div className="flex h-10 items-center gap-2 pl-2 text-[16px] font-semibold">
        {title}
        <span className="flex h-[18px] items-center rounded-full px-2.5 text-[12px] font-normal" style={{ background: K.soft, ...muted }}>
          {tasks.length}
        </span>
      </div>
      <div className="relative h-[34px] border-b" style={line}>
        {['Task Name', 'Project Name', 'Priority', 'Date', 'Status', 'Assignee'].map((l, i) => (
          <span key={l} className={`absolute inset-y-0 flex items-center ${cap}`} style={i === 5 ? { right: 12, ...muted } : { left: X[i], ...muted }}>
            {l}
          </span>
        ))}
      </div>
      {tasks.map((t) => (
        <div key={t.t} className="relative h-[53px] border-b" style={line}>
          {[
            <span key="t" className="text-[14px] font-medium">
              {t.t}
            </span>,
            <span key="p" className="text-[12px]">
              {t.project}
            </span>,
            <span key="r" className="flex h-[30px] items-center gap-1.5 rounded-md px-3 text-[12px] font-medium" style={{ background: PRI[t.pri][0], color: PRI[t.pri][1] }}>
              <Flag size={14} strokeWidth={1.75} />
              {t.pri}
              <ChevronDown size={12} strokeWidth={1.75} />
            </span>,
            <span key="d" className="text-[12px] leading-[21px]">
              <span className="block">
                <span style={muted}>Started At:</span> <span className="font-medium">{t.start}</span>
              </span>
              <span className="block">
                <span style={muted}>Ended At:</span> <span className="ml-0.5 font-medium">{t.end}</span>
              </span>
            </span>,
            <span key="s" className="flex h-[30px] items-center gap-2 rounded-md px-3 text-[12px] font-medium" style={t.st === 'Draft' ? { background: K.soft, ...muted } : { background: 'rgba(60,131,246,.2)', color: K.info }}>
              {t.st}
              <ChevronDown size={12} strokeWidth={1.75} />
            </span>,
          ].map((c, i) => (
            <span key={i} className="absolute inset-y-0 flex items-center whitespace-nowrap" style={{ left: X[i] }}>
              {c}
            </span>
          ))}
          <span className="absolute top-[7px] right-3">
            <Avatar name={LUCAS.name} />
          </span>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-8 w-[192px] items-center gap-2 rounded-md border bg-white px-2.5 text-[13px]" style={{ ...DARK, ...muted }}>
          <Search size={14} strokeWidth={1.75} />
          Search tasks
        </span>
        <Select w={120}>All projects</Select>
        <Select w={123}>All priorities</Select>
        <Select w={121}>All statuses</Select>
        <span className="ml-auto text-[13px]" style={muted}>
          Group by
        </span>
        <Select w={130}>Due date</Select>
      </div>
      {group('Overdue', LATE)}
      {group('Other', OTHER)}
    </>
  );
}

function MemberEarnings() {
  const months: [string, number, number][] = [
    ['Jul', 2380, 1120],
    ['Aug', 2720, 1280],
    ['Sep', 2550, 1200],
    ['Oct', 3060, 1440],
    ['Nov', 3400, 1600],
    ['Dec', REV, COST],
  ];
  const max = 3400;
  const cols: [string, number][] = [
    ['Project', 12],
    ['Billing', 210],
    ['Hours', 290],
    ['Revenue', 358],
    ['Cost', 446],
    ['Profit', 518],
    ['Margin', 592],
    ['Share', 730],
  ];
  return (
    <>
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-10 w-[131px] items-center justify-between rounded-md border bg-white px-4 text-[14px] font-medium" style={{ ...line, ...muted }}>
          Select Date
          <ChevronDown size={18} strokeWidth={1.75} className="-mr-2.5" />
        </span>
        <Select w={130}>All projects</Select>
        <Select w={134}>All categories</Select>
        <Select w={130}>All programs</Select>
        <Select w={130}>All statuses</Select>
      </div>
      <div className="flex items-start gap-4">
        <div className="flex w-[794px] flex-col gap-4">
          <Kpis
            items={[
              { l: 'Revenue billed', v: usd(REV), hint: PERIOD },
              { l: 'Cost', v: usd(COST), hint: `${HOURS}h worked` },
              { l: 'Profit', v: usd(REV - COST), c: GREEN, hint: `${pct((REV - COST) / REV)} margin`, hc: GREEN },
              { l: 'Effective rate', v: usd(REV / HOURS) },
              { l: 'Billable share', v: '100%', hint: `${HOURS}h billable` },
            ]}
          />
          <Panel title="Revenue and profit by month" right={<Note>Last 6 months</Note>}>
            <div className="grid grid-cols-6 items-end gap-3 pt-1 text-[11px] leading-[14px]" style={muted}>
              {months.map(([m, rev, cost], i) => {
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
              <span className="flex items-center gap-1.5">
                <Dot c={P} /> Profit
              </span>
              <span className="flex items-center gap-1.5">
                <Dot c="rgba(112,107,102,.3)" /> Cost
              </span>
              Full bar is revenue billed
            </div>
          </Panel>
          <Panel
            flush
            title="Earned by project"
            right={
              <span className="flex h-[22px] items-center gap-1.5 rounded-full px-2.5 text-[12px]" style={{ background: K.soft, ...muted }}>
                <ShieldCheck size={12} strokeWidth={1.75} />
                Visible with finance access
              </span>
            }
          >
            <div className="relative h-9 border-b" style={line}>
              {cols.map(([l, x]) => (
                <span key={l} className={`absolute top-2.5 ${cap}`} style={{ left: x, ...muted }}>
                  {l}
                </span>
              ))}
            </div>
            {EARNED.map(([t, h, rev, cost]) => {
              const m = (rev - cost) / rev;
              return (
                <div key={t} className="relative h-10 border-b" style={line}>
                  {[
                    <span key="t" className="font-medium">
                      {t}
                    </span>,
                    <span key="b" style={muted}>
                      Hourly
                    </span>,
                    `${h}h`,
                    usd(rev),
                    usd(cost),
                    <span key="p" className="font-semibold" style={{ color: GREEN }}>
                      {usd(rev - cost)}
                    </span>,
                    <span key="m" className="flex items-center gap-2">
                      <Bar v={m * 100} w={64} c={GREEN} />
                      {pct(m)}
                    </span>,
                    <span key="s" style={muted}>
                      {pct(rev / REV)}
                    </span>,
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
          <Panel title="Rates">
            <Facts
              items={[
                ['Bill rate', '$85 / hour'],
                ['Cost rate', '$40 / hour'],
              ]}
            />
          </Panel>
          <Panel title="Billing status" right={<Note>{PERIOD}</Note>}>
            {(
              [
                ['Invoiced', worth('Invoiced'), K.fg],
                ['Ready to invoice', worth('Not invoiced'), AMBER],
                ['Written off', 0, K.fg],
              ] as const
            ).map(([l, v, c]) => (
              <div key={l} className="flex h-[29.5px] items-center justify-between">
                <span style={muted}>{l}</span>
                <span className="font-semibold" style={{ color: c }}>
                  {usd(v)}
                </span>
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </>
  );
}

function MemberPage({ tab, y }: { tab: MTab; y: number }) {
  const quick = (l: string, w: number, v: ReactNode, i: number) => (
    <div className={`pt-2.5 pl-4 ${i ? 'border-l' : ''}`} style={{ ...line, width: w }}>
      <div className={cap} style={{ ...muted, fontWeight: 400 }}>
        {l}
      </div>
      <div className="mt-1 text-[15px] leading-5 font-semibold whitespace-nowrap">{v}</div>
    </div>
  );
  const btn = (l: string, I: IconT) => (
    <span className="flex h-7 items-center gap-2 rounded-md border bg-white px-3" style={DARK}>
      <I size={14} strokeWidth={1.75} />
      {l}
    </span>
  );
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={329} y={73} w={1271} h={56} className="flex items-center gap-1.5 border-b pl-5 text-[14px]" style={{ ...line, ...muted }}>
        {['Settings', 'People & Access', 'Members'].map((c) => (
          <span key={c} className="flex items-center gap-1.5">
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
          <div className="relative h-[114px]">
            <Avatar name={LUCAS.name} size={56} />
            <span className="absolute h-3 w-3 rounded-full border-2 border-white" style={{ left: 44, top: 44, background: GREEN }} />
            <At x={70} y={2} className="text-[20px] leading-7 font-semibold">
              {LUCAS.name}
            </At>
            <At x={70} y={33} className="text-[13px] leading-5" style={muted}>
              {LUCAS.job}&ensp;· Joined 05 Jan 2026
            </At>
            <At x={0} y={66} className="flex h-7 items-center gap-1.5 text-[12px] font-medium">
              <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5" style={{ background: pa(10), color: P }}>
                <Shield size={12} strokeWidth={2} />
                {LUCAS.role}
              </span>
              <span className="flex h-6 items-center gap-1.5 rounded-full px-2.5" style={{ background: 'rgba(33,196,93,.15)', color: GREEN }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN }} />
                Active
              </span>
              {btn('Edit member', SquarePen)}
            </At>
            <At x={707} y={0} w={443} h={68} className="flex rounded-[10px] border" style={line}>
              {quick('Workload', 98, pct(LUCAS.hours / 40), 0)}
              {quick('Hours this week', 140, `${LUCAS.hours}h / 40h`, 1)}
              {quick('Earned, 30d', 108, usd(REV), 2)}
              {quick('Teams', 95, <Avatar name="Web Development" />, 3)}
            </At>
          </div>
          <div className="relative mb-4 h-[42px] border-b" style={line}>
            {MTABS.map(([l, I, x, w]) => {
              const on = l === tab;
              return (
                <span key={l} data-t={`mt-${l}`} className="absolute top-0 flex h-[42px] items-center gap-2 border-b-2 pl-3.5 text-[13.5px] font-medium" style={{ left: x, width: w, borderColor: on ? P : 'transparent', color: on ? P : K.muted }}>
                  <I size={16} strokeWidth={1.75} />
                  {l}
                  {l === 'Projects' && (
                    <span className="flex h-[17px] items-center rounded-full px-1.5 text-[11px]" style={{ background: K.soft, ...muted }}>
                      2
                    </span>
                  )}
                </span>
              );
            })}
          </div>
          <div key={tab} className="text-[13px]" style={{ animation: 'svc-fade .3s ease-out' }}>
            {tab === 'Overview' && <MemberOverview />}
            {tab === 'Tasks' && <MemberTasks />}
            {tab === 'Earnings' && <MemberEarnings />}
          </div>
        </div>
      </At>
    </div>
  );
}

/* ── Step 4: a team in detail ── */

type DetSt = { page: 'teams' | 'team' | 'member'; tab: Tab; mtab: MTab; y: number };
const DET_START: DetSt = { page: 'teams', tab: 'Overview', mtab: 'Overview', y: 0 };
const DET_END: DetSt = { ...DET_START, page: 'team' };

export function TeamDetailScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<DetSt>(DET_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<DetSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      await click('team-Web Development', { dx: -470 });
      set({ page: 'team' });
      await k.wait(2000);
      set({ y: 150 });
      await k.wait(2200);
      set({ y: 0 });
      await k.wait(800);
      await click('tt-Members');
      set({ tab: 'Members' });
      await k.wait(1500);
      // One member's own page, then their tasks.
      await click(`mm-${LUCAS.name}`, { travel: 500 });
      set({ page: 'member' });
      await k.wait(2600);
      await click('mt-Tasks');
      set({ mtab: 'Tasks' });
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(DET_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(DET_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={s.page === 'member' ? PEOPLE_CRUMBS : TEAM_CRUMBS} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        {s.page === 'teams' && <TeamsPage teams={TEAMS} grid={false} />}
        {s.page === 'team' && <Details tab={s.tab} team={WEB} y={s.y} />}
        {s.page === 'member' && <MemberPage tab={s.mtab} y={0} />}
        <SettingsNav active="People & Access" />
      </Stage>
    </div>
  );
}

/* ── Step 5: a member's time on the client's invoice ── */

type BillSt = { page: 'member' | 'ledger'; tab: MTab; y: number; who: string | null; open: boolean; lg: LgSt };
const BILL_START: BillSt = { page: 'member', tab: 'Overview', y: 0, who: null, open: false, lg: LG_START };
const BILL_END: BillSt = { ...BILL_START, tab: 'Earnings' };

export function TeamBillingScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BillSt>(BILL_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<BillSt>) => setS((o) => ({ ...o, ...p }));
  const lg = (p: Partial<LgSt>) => setS((o) => ({ ...o, lg: { ...o.lg, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // What the member billed and cost, and what is ready to invoice.
      await k.wait(900);
      await click('mt-Earnings');
      set({ tab: 'Earnings' });
      await k.wait(2400);
      set({ y: 110 });
      await k.wait(2400);
      // Their hours in the ledger.
      setCur(CURSOR_HIDDEN);
      set({ page: 'ledger' });
      await k.wait(1500);
      await click('lmember');
      set({ open: true });
      await k.wait(900);
      await click(`lm-${LUCAS.name}`, { travel: 450, dx: -30 });
      set({ open: false, who: LUCAS.name });
      await k.wait(1400);
      for (const [i, id] of ['b1', 'b2', 'b3'].entries()) {
        await click(`lg-${id}`, { travel: i ? 350 : 650 });
        lg({ sel: ['b1', 'b2', 'b3'].slice(0, i + 1) });
        await k.wait(350);
      }
      await k.wait(800);
      await click('lg-gen', { travel: 700 });
      lg({ busy: true });
      await k.wait(1100);
      lg({ busy: false, drafted: true, sel: [] });
      await k.wait(2800);
    },
    {
      reset: () => {
        setS(BILL_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(BILL_END),
      loopDelay: 700,
    },
  );
  if (s.page === 'ledger')
    return (
      <div ref={ref}>
        <ScaleFrame w={W} h={H}>
          <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
            <style>{'@keyframes svc-fade{from{opacity:0}}'}</style>
            <Shell2 tab="Billable Ledger">
              <LedgerPanel st={s.lg} data={LEDGER} member={{ v: s.who, open: s.open, people: WEB.map((p) => p.name) }} />
            </Shell2>
          </div>
          <Cursor state={cur} />
        </ScaleFrame>
      </div>
    );
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={PEOPLE_CRUMBS} cur={cur}>
        <style>{TM_KEYFRAMES}</style>
        <MemberPage tab={s.tab} y={s.y} />
        <SettingsNav active="People & Access" />
      </Stage>
    </div>
  );
}
