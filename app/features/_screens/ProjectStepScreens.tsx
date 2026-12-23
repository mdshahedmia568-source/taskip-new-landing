'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Ellipsis,
  Eye,
  EyeOff,
  GripVertical,
  Info,
  Maximize,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  SquareCheckBig,
  SquarePen,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CURSOR_HIDDEN, at, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, Cover, K, type IconT } from './ServiceAppScreens';
import { Avatar, P, Stage, pa } from './PortalAppParts';
import { Discussions, TeamOverview, type Chat } from './PortalStepScreens';
import { Board, DOT, Head, ListView, PITCH, POP, PrioFlag, Projects, ROWS, TaskFilters, TaskId, Tool, cap, type Drag, type ListTools, type Prio, type Proj, type Stages, type Status, type Task } from './ProjectAppScreens';
import { DLG, Mention, TaskDialog, type Comment, type Dlg, type Event, type TaskInfo } from './ProjectTaskDialog';

/*
 * "How Project Management Works in Taskip", steps 1 to 5, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: the Projects list and its toolbar menus, the task
 * window, the project inbox, the four task views and the Files tab. Projects, people, tasks and
 * files are sample data.
 */

export type Click = (id: string, o?: Parameters<typeof clickOn>[4]) => Promise<void>;
export const useCur = () => useState<CursorState>(CURSOR_HIDDEN);

export const SITE: Proj = { name: 'Website Redesign', key: 'WR', status: 'Working', prio: 'Medium', pct: 43, dates: '01 Dec 2026 – —', lead: 'Olivia Reed', members: ['Noah Kim', 'Lucas Hart'], backlog: 6 };
export const STAGES: Stages = [
  ['Planning', 'rgba(112,107,102,.3)', P],
  ['Design', 'rgba(60,131,246,.3)', '#3C83F6'],
  ['Review', 'rgba(245,159,10,.3)', '#F59F0A'],
  ['Completed', 'rgba(33,196,93,.3)', '#21C45D'],
  ['Support', 'rgba(112,107,102,.3)', K.muted],
];
const BRIEF: Task = { id: 'WR-1', t: 'Project brief and sitemap', col: 3, date: '01 Dec → 04 Dec', prio: 'Medium', who: 'Noah Kim', status: 'Done' };
const MOOD: Task = { id: 'WR-2', t: 'Brand moodboard', col: 3, date: '05 Dec → 11 Dec', prio: 'Low', who: 'Olivia Reed', status: 'Done' };
const MOBILE: Task = { id: 'WR-3', t: 'Mobile layouts', col: 1, date: '21 Dec → 28 Dec', prio: 'Medium', who: 'Noah Kim', status: 'In Progress' };
export const HOME: Task = { id: 'WR-4', t: 'Homepage design', col: 1, date: '14 Dec → 24 Dec', prio: 'High', who: 'Olivia Reed', status: 'In Progress' };
export const SERVICES: Task = { id: 'WR-5', t: 'Services page design', col: 1, date: '18 Dec → 26 Dec', prio: 'Medium', who: 'Olivia Reed', status: 'In Progress' };
const COPY: Task = { id: 'WR-6', t: 'Write the homepage copy', col: 0, date: '20 Dec → 27 Dec', prio: 'Medium', who: 'Sofia Lane', status: 'To Do' };
const FORM: Task = { id: 'WR-7', t: 'Contact form setup', col: 0, date: '26 Dec → 28 Dec', prio: 'Low', who: 'Lucas Hart', status: 'To Do' };
/** While the homepage is still being designed. */
export const DOING = [COPY, FORM, HOME, SERVICES, MOBILE, BRIEF, MOOD];
/** Once the homepage is approved: 3 of 7 tasks done. */
const DONE = [COPY, FORM, SERVICES, MOBILE, { ...HOME, col: 3, status: 'Done' }, BRIEF, MOOD];

export const Page = ({ children }: { children: ReactNode }) => (
  <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
    {children}
  </div>
);

/* ── 1. Every project from one list ── */

function Filters({ on }: { on: boolean }) {
  const lbl = (y: number, l: string) => (
    <At x={15} y={y - 192} className="text-[12px] leading-[18px] font-semibold" style={{ color: 'rgba(49,46,43,.8)' }}>
      {l}
    </At>
  );
  const chip = (x: number, y: number, w: number, node: ReactNode, l: string, active?: boolean) => (
    <At key={l} x={x - 565} y={y - 192} w={w} h={28} t={`f-${l}`} className="flex items-center justify-center gap-1.5 rounded-md border text-[12.5px] font-medium whitespace-nowrap" style={{ borderColor: active ? pa(40) : K.line, background: active ? pa(10) : K.bg, color: active ? P : K.fg }}>
      {node}
      {l}
    </At>
  );
  const dot = (c: string) => <span className="h-[7px] w-[7px] rounded-full" style={{ background: c }} />;
  return (
    <At x={565} y={192} w={340} h={517} className="z-20 overflow-hidden rounded-md border" style={POP}>
      <div className="flex h-11 items-center justify-between border-b px-[14px] text-[13.5px] font-semibold" style={{ borderColor: K.line }}>
        Filters
        {on && (
          <span className="text-[12.5px] font-medium" style={{ color: P }}>
            Clear all
          </span>
        )}
      </div>
      {lbl(251, 'Status')}
      {(
        [
          ['Draft', 580, 277, 64],
          ['Working', 650, 277, 85],
          ['Review', 741, 277, 78],
          ['Completed', 580, 311, 100],
        ] as [Status, number, number, number][]
      ).map(([l, x, y, w]) => chip(x, y, w, dot(DOT[l]), l, on && l === 'Working'))}
      {lbl(355, 'Priority')}
      {(
        [
          ['Urgent', 580, 381, 83],
          ['High', 668, 381, 70],
          ['Medium', 744, 381, 90],
          ['Low', 580, 415, 67],
        ] as [Prio, number, number, number][]
      ).map(([l, x, y, w]) => chip(x, y, w, <PrioFlag p={l} size={14} />, l))}
      {lbl(459, 'Health')}
      {chip(580, 485, 86, dot('#21C45D'), 'On track')}
      {chip(671, 485, 73, dot('#F59F0A'), 'At risk')}
      {chip(750, 485, 87, dot('#EF4444'), 'Off track')}
      {lbl(529, 'Tags')}
      <At x={15} y={363} w={98} h={32} className="flex items-center justify-between rounded-md border pr-2.5 pl-4 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
        Tags
        <ChevronDown size={13} />
      </At>
      {lbl(603, 'Program')}
      {chip(580, 629, 93, null, 'No program')}
      <div className="absolute right-0 bottom-0 left-0 flex h-[51px] items-center justify-end border-t bg-white pr-[10px]" style={{ borderColor: K.line }}>
        <span data-t="f-done" className="flex h-[30px] w-[59px] items-center justify-center rounded-md text-[12.5px] font-medium" style={{ background: P, color: K.onPri }}>
          Done
        </span>
      </div>
    </At>
  );
}

function GroupMenu({ x, value }: { x: number; value: string }) {
  return (
    <At x={x} y={192} w={240} h={298} className="z-20 rounded-md border px-1.5" style={POP}>
      <div className="flex h-[34px] items-center text-[12px] font-semibold">Group by</div>
      {['No grouping', 'Category', 'Program', 'Progress', 'Priority', 'Status', 'Client', 'Company'].map((l) => (
        <div key={l} data-t={`g-by-${l}`} className="flex h-8 items-center gap-2.5 px-2 text-[13px]">
          <span className="flex h-[15px] w-[15px] items-center justify-center rounded-full border" style={{ borderColor: l === value ? P : K.line }}>
            {l === value && <span className="h-[7px] w-[7px] rounded-full" style={{ background: P }} />}
          </span>
          {l}
        </div>
      ))}
    </At>
  );
}

function ColumnsMenu({ x, program }: { x: number; program: boolean }) {
  return (
    <At x={x} y={192} w={240} h={378} className="z-20 overflow-hidden rounded-md border" style={POP}>
      <div className="flex h-[42px] items-center justify-between px-4 text-[12px] font-semibold tracking-[.03em] uppercase" style={{ color: K.muted }}>
        Show/Hide Columns
        <span className="flex items-center gap-1 font-normal tracking-normal normal-case">
          <RotateCcw size={14} strokeWidth={1.75} />
          Reset
        </span>
      </div>
      {['Name', 'Client', 'Program', 'Category', 'Manager', 'Priority', 'Progress', 'Timeline', 'Status', 'Health', 'Team'].map((l) => {
        const on = l !== 'Category' && (l !== 'Program' || program);
        return (
          <div key={l} data-t={`c-${l}`} className="flex h-[30px] items-center gap-2 px-4 text-[14px]" style={{ opacity: l === 'Name' ? 0.6 : 1 }}>
            <span className="w-4">{l !== 'Name' && <GripVertical size={15} strokeWidth={1.75} style={{ color: K.muted }} />}</span>
            <span className="ml-[-2px] flex h-4 w-4 items-center justify-center rounded border" style={{ borderColor: on ? P : K.line, background: on ? P : undefined, color: K.onPri }}>
              {on && <Check size={13} strokeWidth={2.4} />}
            </span>
            {l}
          </div>
        );
      })}
    </At>
  );
}

const TOOLS: ListTools = { q: '', focus: false, filter: null, byStatus: false, noProgram: false, open: null };

export function ProjectNavScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState<ListTools>({ ...TOOLS, byStatus: true });
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ListTools>) => setV((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // Search.
      await k.wait(1000);
      await click('search', { dx: -30 });
      set({ focus: true });
      await k.type((q) => set({ q }), 'brand', 110);
      await k.wait(1700);
      set({ q: '', focus: false });
      await k.wait(500);
      // Filter.
      await click('filter', { travel: 450 });
      set({ open: 'filter' });
      await k.wait(800);
      await click('f-Working', { travel: 500 });
      set({ filter: 'Status: Working' });
      await k.wait(900);
      await click('f-done');
      set({ open: null });
      await k.wait(1400);
      await click('clear');
      set({ filter: null });
      await k.wait(700);
      // Group.
      await click('group', { travel: 500 });
      set({ open: 'group' });
      await k.wait(700);
      await click('g-by-Status', { travel: 500, dx: -60 });
      set({ byStatus: true });
      await k.wait(500);
      set({ open: null });
      await k.wait(1500);
      // Columns.
      await click('columns', { travel: 500 });
      set({ open: 'columns' });
      await k.wait(700);
      await click('c-Program', { travel: 500, dx: -80 });
      set({ noProgram: true });
      await k.wait(900);
      set({ open: null });
      await k.wait(1100);
      // Straight into a project.
      await click('p-Website Redesign');
      setOpen(true);
      await k.wait(2600);
    },
    {
      reset: () => {
        setV(TOOLS);
        setOpen(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setV({ ...TOOLS, byStatus: true }),
      loopDelay: 500,
    },
  );
  const rows = ROWS.filter((r) => r.name.toLowerCase().includes(v.q.length > 2 ? v.q : '') && (!v.filter || r.status === 'Working'));
  const gx = v.filter ? 750 : 726;
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={open ? ['Projects', SITE.name] : ['Projects']} cur={cur}>
        {open ? (
          <Page>
            <Head p={SITE} view="Kanban" />
            <Board tasks={DONE} stages={STAGES} />
          </Page>
        ) : (
          <Projects rows={rows} menu={false} tools={v}>
            {v.open === 'filter' && <Filters on={!!v.filter} />}
            {v.open === 'group' && <GroupMenu x={gx} value={v.byStatus ? 'Status' : 'Category'} />}
            {v.open === 'columns' && <ColumnsMenu x={gx + (v.byStatus ? 137 : 155)} program={!v.noProgram} />}
          </Projects>
        )}
      </Stage>
    </div>
  );
}

/* ── 2. Tasks: priority, subtasks, blockers, timer, board ── */

export const TASK: TaskInfo = {
  id: 'WR-5',
  title: 'Services page design',
  stage: 'Design',
  by: 'Noah Kim',
  from: '18 Dec 2026',
  to: '26 Dec 2026',
  left: '3d left',
  assignee: 'Olivia Reed',
  manager: 'Noah Kim',
  others: [
    ['WR-4', 'Homepage design'],
    ['WR-6', 'Write the homepage copy'],
    ['WR-3', 'Mobile layouts'],
  ],
  team: ['Olivia Reed', 'Lucas Hart', 'Sofia Lane'],
  events: [],
};

type TasksSt = { dlg: boolean; d: Dlg; drag: Drag | null; moved: boolean; toast: string | null };
const TASKS0: TasksSt = { dlg: false, d: DLG, drag: null, moved: false, toast: null };

export function ProjectTasksScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TasksSt>({ ...TASKS0, moved: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<TasksSt>) => setS((o) => ({ ...o, ...p }));
  const dlg = (p: Partial<Dlg>) => setS((o) => ({ ...o, d: { ...o.d, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1000);
      await click(SERVICES.id, { dy: -20 });
      set({ dlg: true });
      await k.wait(1000);
      // Priority.
      await click('prio');
      dlg({ prioMenu: true });
      await k.wait(600);
      await click('prio-High', { travel: 400, dx: -30 });
      dlg({ prioMenu: false, prio: 'High' });
      await k.wait(700);
      // Subtasks.
      await click('d-Subtasks');
      dlg({ tab: 'Subtasks' });
      await k.wait(600);
      await click('sub-add', { travel: 500 });
      dlg({ draft: '' });
      for (const t of ['Pick the service photos', 'Design the pricing cards']) {
        await k.wait(300);
        await k.type((draft) => dlg({ draft }), t, 34);
        await k.wait(150);
        await click('sub-save', { travel: 450 });
        setS((o) => ({ ...o, toast: 'Subtask created successfully', d: { ...o.d, draft: '', subs: [...o.d.subs, { t, done: false }] } }));
      }
      await k.wait(300);
      await click('sub-cancel', { travel: 350 });
      dlg({ draft: null });
      await click('sub-0', { travel: 600 });
      setS((o) => ({ ...o, toast: null, d: { ...o.d, subs: o.d.subs.map((x, i) => (i ? x : { ...x, done: true })) } }));
      await k.wait(1000);
      // What blocks it.
      await click('d-Dependencies');
      dlg({ tab: 'Dependencies' });
      await k.wait(600);
      await click('dep-add', { travel: 550 });
      dlg({ dep: 'form' });
      await k.wait(450);
      await click('dep-on', { travel: 400 });
      dlg({ dep: 'pick' });
      await k.wait(700);
      await click('dep-pick', { travel: 400, dx: -40 });
      dlg({ dep: 'picked' });
      await k.wait(400);
      await click('dep-save', { travel: 450 });
      dlg({ dep: 'added' });
      set({ toast: 'Dependency added' });
      await k.wait(1300);
      // Time.
      await click('timer');
      set({ toast: null });
      for (let sec = 0; sec < 4; sec++) {
        dlg({ sec });
        await k.wait(1000);
      }
      await click('close');
      set({ dlg: false });
      await k.wait(700);
      // The board: homepage design is ready for review.
      const a = at(ref.current, HOME.id, -40, -30);
      setCur({ ...a, down: false, shown: true });
      await k.wait(750);
      setCur({ ...a, down: true, shown: true });
      set({ drag: { id: HOME.id, by: 1, go: false } });
      await k.wait(250);
      setCur({ x: a.x + PITCH, y: a.y, down: true, shown: true });
      set({ drag: { id: HOME.id, by: 1, go: true } });
      await k.wait(780);
      setCur({ x: a.x + PITCH, y: a.y, down: false, shown: true });
      set({ drag: null, moved: true });
      await k.wait(2200);
    },
    {
      reset: () => {
        setS(TASKS0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...TASKS0, moved: true }),
      loopDelay: 500,
    },
  );
  const tasks = DOING.map((t) => (t.id === SERVICES.id ? { ...t, prio: s.moved ? ('High' as const) : (s.d.prio as Prio) } : t.id === HOME.id && s.moved ? { ...t, col: 2, status: 'Review' } : t));
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <Page>
          <Head p={{ ...SITE, pct: 29 }} view="Kanban" />
          <Board tasks={tasks} stages={STAGES} drag={s.drag} />
        </Page>
        {s.dlg && <TaskDialog d={s.d} task={TASK} />}
      </Stage>
    </div>
  );
}

/* ── 3. The project inbox, and comments on the task itself ── */

const ASK = 'Homepage draft is ready. Can you all take a look before we send it to Emma?';
const EARLIER: Chat[] = [
  { who: 'Olivia Reed', at: '09:12 AM', text: 'Good morning! The wireframes are approved, so I have started the visual design.' },
  { who: 'Lucas Hart', at: '09:20 AM', text: 'Perfect. I will prepare the mobile layouts next.' },
];
const POSTED: Chat = { who: 'Noah Kim', at: '11:16 AM', text: ASK, file: 'homepage-draft-v2.pdf' };
const REPLY: Chat = { who: 'Olivia Reed', at: '11:18 AM', text: 'Looks great! I left one note on the task.' };

const NOTE: Comment = { who: 'Olivia Reed', at: '11:19 AM', body: 'The header photo feels a bit dark. Can we try the lighter one?' };
const WHO = 'Olivia Reed';
const REST = ' the lighter photo is in, please check the new file.';
const HOME_TASK: TaskInfo = {
  ...TASK,
  id: 'WR-4',
  title: 'Homepage design',
  from: '14 Dec 2026',
  to: '24 Dec 2026',
  left: '1d left',
  events: [
    { kind: 'edit', text: "Task 'Homepage design' priority changed from 'Medium' to 'High'.", who: 'Noah Kim', when: '2 hours ago', group: 'Task Operations' },
    { kind: 'user', text: "User 'Olivia Reed' was assigned to task 'Homepage design'.", who: 'Noah Kim', when: '3 hours ago', group: 'Task Assignees' },
    { kind: 'new', text: "Task 'Homepage design' was created.", who: 'Noah Kim', when: '3 hours ago', group: 'Task Operations' },
  ] satisfies Event[],
};

type TalkSt = { page: 'inbox' | 'task'; msg: string; focus: boolean; posted: boolean; typing: boolean; reply: boolean; d: Dlg; toast: string | null; view: boolean };
const NOTED: Dlg = { ...DLG, prio: 'High', comments: [NOTE] };
const TALK0: TalkSt = { page: 'inbox', msg: '', focus: false, posted: false, typing: false, reply: false, d: NOTED, toast: null, view: false };

export function ProjectInboxScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TalkSt>({ ...TALK0, posted: true, reply: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<TalkSt>) => setS((o) => ({ ...o, ...p }));
  const dlg = (p: Partial<Dlg>) => setS((o) => ({ ...o, d: { ...o.d, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // A message with a file, in the project's own inbox.
      await k.wait(1200);
      await click('composer', { dx: -300 });
      set({ focus: true });
      await k.type((msg) => set({ msg }), ASK, 24);
      await k.wait(300);
      await click('send', { travel: 550 });
      set({ msg: '', focus: false, posted: true });
      await k.wait(900);
      set({ typing: true });
      await k.wait(1300);
      set({ typing: false, reply: true });
      await k.wait(2000);
      // The note on the task.
      setCur(CURSOR_HIDDEN);
      set({ page: 'task' });
      await k.wait(1500);
      await click('d-Attachments');
      dlg({ tab: 'Attachments' });
      await k.wait(600);
      await click('drop', { travel: 500, dx: 65, dy: 6 });
      await k.wait(700);
      dlg({ file: 'done' });
      set({ toast: 'File uploaded successfully' });
      await k.wait(1100);
      await click('comment', { dx: -100 });
      dlg({ focus: true });
      await k.wait(250);
      dlg({ text: 'Hi @', mention: true });
      await k.wait(900);
      set({ toast: null });
      await click('mention', { travel: 450, dx: -40 });
      const lead = (
        <>
          Hi <Mention>{WHO}</Mention>
        </>
      );
      const body = (t: string) => (
        <>
          {lead}
          {t}
        </>
      );
      dlg({ mention: false, text: lead });
      await k.wait(250);
      await k.type((t) => dlg({ text: body(t) }), REST, 28);
      await k.wait(250);
      await click('comment-send', { travel: 500 });
      setS((o) => ({ ...o, d: { ...o.d, text: null, focus: false, comments: [NOTE, { who: 'Noah Kim', at: '11:32 AM', body: body(REST) }] } }));
      await k.wait(1500);
      // Preview the file, then the task's history.
      await click('thumb', { travel: 600 });
      set({ view: true });
      await k.wait(2300);
      await click('v-close');
      set({ view: false });
      await k.wait(500);
      await click('d-History');
      dlg({ tab: 'History' });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(TALK0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...TALK0, posted: true, reply: true }),
      loopDelay: 500,
    },
  );
  const inbox = s.page === 'inbox';
  return (
    <div ref={ref}>
      <Stage shell={inbox ? 'settings' : 'team'} open={['Main menu']} active={inbox ? undefined : 'Projects'} crumbs={inbox ? ['Discussions'] : ['Projects', SITE.name]} toast={s.toast} cur={cur}>
        {inbox ? (
          <Discussions
            inbox
            people={['Noah Kim', 'Olivia Reed', 'Lucas Hart']}
            note="3 members · 3 online"
            v={{ focus: s.focus, msg: s.msg, typing: s.typing ? WHO : null, lines: [...EARLIER, ...(s.posted ? [POSTED] : []), ...(s.reply ? [REPLY] : [])], liked: s.reply ? 2 : undefined }}
          />
        ) : (
          <>
            <Page>
              <Head p={{ ...SITE, pct: 29 }} view="Kanban" />
              <Board tasks={DOING} stages={STAGES} />
            </Page>
            <TaskDialog d={s.d} task={HOME_TASK} />
          </>
        )}
        {s.view && <Viewer name="homepage-v3.png" n={1} of={1} />}
      </Stage>
    </div>
  );
}

/* ── 4. Kanban, List, Gantt, Calendar, Overview ── */

const span = (t: Task) => (t.date ?? '').split(' → ').map((d) => parseInt(d, 10)) as [number, number];
const BAR: Record<string, [string, string]> = { 'To Do': [K.soft, K.muted], 'In Progress': ['rgba(60,131,246,.2)', K.info], Review: [K.warnBg, K.warn], Done: [K.okBg, K.ok] };
const TODAY = 23;
const DAY = 34;
const NAMES = 580;
const dayX = (d: number) => NAMES + (d - 1) * DAY;
const weekend = (d: number) => d % 7 === 5 || d % 7 === 6;
/** [the task that must finish first, the task waiting for it] */
const LINKS: [string, string][] = [
  ['WR-1', 'WR-2'],
  ['WR-2', 'WR-4'],
  ['WR-4', 'WR-7'],
];

function Seg({ x, w, items }: { x: number; w: number; items: string[] }) {
  return (
    <At x={x} y={197} w={w} h={32} className="flex items-center rounded-[7px] border p-0.5 text-[12.5px]" style={{ background: 'rgba(242,241,237,.6)', borderColor: K.line, color: K.muted }}>
      {items.map((l, i) => (
        <span key={l} className="flex h-7 flex-1 items-center justify-center rounded-[5px]" style={i ? undefined : { background: K.bg, color: K.fg, fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,.06)' }}>
          {l}
        </span>
      ))}
    </At>
  );
}
const AddTask = ({ x }: { x: number }) => (
  <At x={x} y={197} w={97} h={32} className="flex items-center gap-1.5 rounded-[7px] pl-2.5 text-[13px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
    <Plus size={14} strokeWidth={2} />
    Add task
  </At>
);

function Gantt({ tasks }: { tasks: Task[] }) {
  const small = 'text-[12.5px] leading-[19px] whitespace-nowrap';
  const groups = STAGES.map(([l, , dot], c) => ({ l, dot, list: tasks.filter((t) => t.col === c) }));
  const tops = groups.map((_, i) => 318 + groups.slice(0, i).reduce((a, g) => a + 34 + g.list.length * 30, 0));
  const y: Record<string, number> = {};
  groups.forEach((g, i) => g.list.forEach((t, j) => (y[t.id] = tops[i] + 34 + j * 30)));
  const end = 318 + groups.length * 34 + tasks.length * 30;
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const line = { borderColor: K.line };
  return (
    <Page>
      <TaskFilters x={316} />
      <AddTask x={1061} />
      <Tool x={1166} y={197} w={60} h={32}>
        Today
      </Tool>
      <At x={1233} y={197} w={89} h={32} className="flex items-center justify-center rounded-[7px] border text-[13px] font-medium" style={{ borderColor: K.line, background: K.soft }}>
        Show links
      </At>
      <Seg x={1330} w={164} items={['Day', 'Week', 'Month']} />
      <At x={1513} y={203} className={small} style={{ color: K.muted }}>
        Select all
      </At>
      <At x={316} y={237} className={small} style={{ color: K.muted }}>
        {tasks.length} tasks
      </At>
      <At x={288} y={265} w={1312} h={end - 265} className="overflow-hidden border-t" style={line}>
        <div className="absolute" style={{ left: -288, top: -266, width: 1700, height: end }}>
          {days.map((d) => (
            <At key={d} x={dayX(d)} y={290} w={DAY} h={end - 290} className="border-r text-center" style={{ ...line, background: weekend(d) ? K.soft : undefined }}>
              <div className="pt-[3px] text-[11px] leading-[14px]" style={{ color: d === TODAY ? P : K.muted, fontWeight: d === TODAY ? 600 : 400 }}>
                {d}
              </div>
              <div className="text-[9px] leading-[11px]" style={{ color: K.muted }}>
                {'TWTFSSM'[(d - 1) % 7]}
              </div>
            </At>
          ))}
          <At x={NAMES + 9} y={266} className="text-[11.5px] leading-6 font-semibold">
            Dec 2026
          </At>
          <At x={NAMES} y={290} w={1100} h={1} style={{ background: 'transparent' }} />
          <At x={288} y={266} w={292} h={52} className={`border-r pt-[29px] pl-4 ${cap}`} style={{ ...line, background: K.bg, color: K.muted }}>
            Project Tasks
          </At>
          <At x={288} y={317} w={1412} h={1} style={{ background: K.line }} />
          {groups.map((g, i) => {
            const s = g.list.map(span);
            const from = Math.min(...s.map((v) => v[0]));
            const to = Math.max(...s.map((v) => v[1]));
            return (
              <div key={g.l}>
                <At x={288} y={tops[i]} w={1412} h={34} className="border-b" style={line} />
                <At x={288} y={tops[i]} w={292} h={34} className="flex items-center gap-2 border-r pr-3 pl-[18px] text-[13px] font-semibold" style={{ ...line, background: K.soft }}>
                  <ChevronDown size={12} style={{ color: K.muted }} />
                  <span className="h-[7px] w-[7px] rounded-sm" style={{ background: g.dot }} />
                  <span className="w-[83px]">{g.l}</span>
                  <span className="text-[11.5px] font-normal" style={{ color: K.muted }}>
                    {g.list.length}
                  </span>
                </At>
                {g.list.length > 0 && <At x={dayX(from)} y={tops[i] + 15} w={(to - from + 1) * DAY} h={4} className="origin-left rounded-sm" style={{ background: g.dot, animation: 'pm-grow .6s ease-out' }} />}
                {g.list.map((t) => {
                  const [a, b] = span(t);
                  const [bg, c] = BAR[t.status!];
                  return (
                    <div key={t.id}>
                      <At x={288} y={y[t.id]} w={1412} h={30} className="border-b" style={line} />
                      <At x={288} y={y[t.id]} w={292} h={30} className="flex items-center gap-[7px] border-r pr-[46px] pl-[47px] text-[13px]" style={{ ...line, background: K.bg }}>
                        <PrioFlag p={t.prio!} size={12} />
                        <TaskId>{t.id}</TaskId>
                        <span className={`min-w-0 flex-1 truncate ${t.status === 'Done' ? 'line-through' : ''}`} style={{ color: t.status === 'Done' ? K.muted : K.fg }}>
                          {t.t}
                        </span>
                        <Avatar name={t.who!} size={20} />
                      </At>
                      <At x={dayX(a)} y={y[t.id] + 6} w={(b - a + 1) * DAY} h={18} className="flex origin-left items-center gap-1 overflow-hidden rounded-[5px] px-[7px] text-[11.5px] font-medium whitespace-nowrap" style={{ background: bg, color: c, animation: 'pm-grow .6s ease-out' }}>
                        <SquareCheckBig size={10} strokeWidth={2} className="shrink-0" />
                        <span className="truncate">{t.t}</span>
                      </At>
                    </div>
                  );
                })}
              </div>
            );
          })}
          <svg className="absolute" style={{ left: NAMES, top: 0, color: K.muted, animation: 'svc-fade .8s ease-out' }} width={1100} height={end}>
            {LINKS.map(([f, t]) => {
              const A = tasks.find((x) => x.id === f)!;
              const B = tasks.find((x) => x.id === t)!;
              const n = span(A)[1] * DAY;
              const l = (span(B)[0] - 1) * DAY;
              const o = l >= n + 8 ? n + 8 : Math.min(n, l) - 8;
              return <path key={f} d={`M ${n} ${y[f] + 15} H ${o} V ${y[t] + 15} H ${l}`} fill="none" stroke="currentColor" strokeWidth={1.5} />;
            })}
          </svg>
          <At x={dayX(TODAY)} y={266} w={2} h={52} style={{ background: P }} />
          <At x={dayX(TODAY)} y={318} w={2} h={end - 318} style={{ background: pa(50) }} />
        </div>
      </At>
    </Page>
  );
}

function Month({ tasks, x }: { tasks: Task[]; x: number }) {
  const w = (1571 - x) / 7;
  const h = 126.4;
  const cells = [29, 30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2];
  const line = { borderColor: K.line };
  return (
    <Page>
      <TaskFilters x={x} />
      <AddTask x={1080} />
      <At x={1192} y={205}>
        <ChevronLeft size={16} strokeWidth={1.75} style={{ color: K.muted }} />
      </At>
      <At x={1215} y={203} w={132} className="text-center text-[13.5px] leading-5 font-semibold">
        December 2026
      </At>
      <At x={1354} y={205}>
        <ChevronRight size={16} strokeWidth={1.75} style={{ color: K.muted }} />
      </At>
      <Tool x={1385} y={197} w={60} h={32}>
        Today
      </Tool>
      <Seg x={1452} w={119} items={['Month', 'Week']} />
      <At x={x + 8} y={241} className="flex gap-4 text-[12.5px] leading-[19px]" style={{ color: K.muted }}>
        <span>Select all</span>
        {tasks.length} tasks
      </At>
      <At x={x - 28} y={275} w={1600 - x + 28} h={1} style={{ background: K.line }} />
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => (
        <At key={d} x={x + i * w + 7} y={281} className={cap} style={{ color: K.muted }}>
          {d}
        </At>
      ))}
      <At x={x} y={303} w={1571 - x} h={h * 5} className="border-t border-l" style={line} />
      {cells.map((d, i) => {
        const out = i < 2 || i > 32;
        const today = !out && d === TODAY;
        const due = out ? [] : tasks.filter((t) => span(t)[1] === d);
        return (
          <At key={i} x={x + (i % 7) * w} y={304 + Math.floor(i / 7) * h} w={w} h={h} className="border-r border-b" style={{ ...line, background: out ? 'rgba(242,241,237,.5)' : today ? pa(5) : undefined }}>
            <span className="absolute flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11.5px]" style={{ left: 5, top: 4, background: today ? P : undefined, color: today ? K.onPri : out ? K.muted : K.fg, fontWeight: today ? 600 : out ? 400 : 500 }}>
              {d}
            </span>
            {due.map((t, j) => (
              <span key={t.id} className="absolute flex h-[18px] items-center gap-1.5 overflow-hidden rounded-[5px] border-l-2 pr-1 pl-[7px] text-[11.5px] font-medium whitespace-nowrap" style={{ left: 3, right: 3, top: 29 + j * 21, background: BAR[t.status!][0], color: BAR[t.status!][1], borderColor: BAR[t.status!][1], animation: 'svc-in .35s ease-out' }}>
                <span className="shrink-0">
                  <PrioFlag p={t.prio!} size={10} />
                </span>
                <span className="font-mono text-[10px] font-normal" style={{ color: K.muted }}>
                  {t.id}
                </span>
                <SquareCheckBig size={10} strokeWidth={2} className="shrink-0" />
                <span className="flex-1 truncate">{t.t}</span>
                <Ellipsis size={13} strokeWidth={1.75} className="shrink-0" />
              </span>
            ))}
          </At>
        );
      })}
    </Page>
  );
}

type ViewSt = { view: 'Kanban' | 'List' | 'Gantt' | 'Calendar' | 'Overview'; rail: boolean; more: boolean; drawn: boolean; y: number };
const VIEW0: ViewSt = { view: 'Kanban', rail: false, more: false, drawn: false, y: 0 };

export function ProjectViewsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ViewSt>({ ...VIEW0, view: 'Gantt' });
  const [cur, setCur] = useCur();
  const set = (p: Partial<ViewSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1700);
      await click('v-List');
      set({ view: 'List' });
      await k.wait(2200);
      await click('tab-Gantt');
      set({ view: 'Gantt' });
      await k.wait(2900);
      await click('tab-Calendar');
      set({ view: 'Calendar' });
      await k.wait(2400);
      // Collapse the menu, then the project's own dashboard.
      setCur({ x: 288, y: 34, down: false, shown: true });
      await k.wait(700);
      setCur({ x: 288, y: 34, down: true, shown: true });
      await k.wait(160);
      setCur({ x: 288, y: 34, down: false, shown: true });
      set({ rail: true });
      await k.wait(1000);
      await click('more');
      set({ more: true });
      await k.wait(500);
      await click('tab-Overview', { travel: 400 });
      set({ view: 'Overview' });
      await k.wait(100);
      set({ drawn: true });
      await k.wait(2300);
      set({ y: 150 });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(VIEW0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...VIEW0, view: 'Gantt' }),
      loopDelay: 500,
    },
  );
  const board = s.view === 'Kanban' || s.view === 'List';
  const x = s.rail ? 100 : 316;
  return (
    <div ref={ref}>
      <Stage shell={s.rail ? 'settings' : 'team'} open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} cur={cur}>
        <style>{'@keyframes pm-grow{from{transform:scaleX(0)}to{transform:none}}'}</style>
        <Page>
          <Head p={SITE} tab={board ? 'Tasks' : s.view} view={s.view === 'Kanban' || s.view === 'List' ? s.view : undefined} more={s.more} x={x} />
          {s.view === 'Kanban' && <Board tasks={DONE} stages={STAGES} />}
          {s.view === 'List' && <ListView tasks={DONE} stages={STAGES} />}
          {s.view === 'Gantt' && <Gantt tasks={DONE} />}
          {s.view === 'Calendar' && <Month tasks={DONE} x={x} />}
          {s.view === 'Overview' && <TeamOverview drawn={s.drawn} y={s.y} />}
        </Page>
      </Stage>
    </div>
  );
}

/* ── 5. Files ── */

type FileRow = { t: string; kb: string; date: string; who: string; open: boolean };
const NEW_FILE: FileRow = { t: 'homepage-final.png', kb: '1842.36', date: '23 Dec 2026', who: 'Noah Kim', open: true };
const FILES: FileRow[] = [
  { t: 'homepage-draft-v2.pdf', kb: '2457.60', date: '22 Dec 2026', who: 'Olivia Reed', open: true },
  { t: 'homepage-copy.docx', kb: '64.18', date: '20 Dec 2026', who: 'Sofia Lane', open: false },
  { t: 'brand-moodboard.png', kb: '3120.44', date: '11 Dec 2026', who: 'Olivia Reed', open: true },
  { t: 'project-brief.pdf', kb: '418.75', date: '04 Dec 2026', who: 'Noah Kim', open: true },
];
const FX = { name: 360, size: 612, date: 744, who: 890, vis: 1118 };

function FilesTab({ rows, menu, busy }: { rows: FileRow[]; menu: boolean; busy: boolean }) {
  const head = (x: number, l: string) => (
    <At x={x + 16} y={331} className={cap} style={{ color: K.muted }}>
      {l}
    </At>
  );
  return (
    <Page>
      <At x={316} y={203} className="text-[16px] leading-6 font-semibold">
        Files
      </At>
      <At x={316} y={235} className="text-[14px] leading-5" style={{ color: K.muted }}>
        Access and manage project documents easily.
      </At>
      <At x={1401} y={209} w={170} h={40} className="flex overflow-hidden rounded-[10px] text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: busy ? 0.6 : 1 }}>
        <span data-t="upload" className="flex w-[128px] items-center gap-2 pl-4 whitespace-nowrap">
          <Upload size={16} strokeWidth={1.75} />
          Upload File
        </span>
        <span className="flex flex-1 items-center justify-center border-l" style={{ borderColor: 'rgba(255,255,255,.6)' }}>
          <ChevronDown size={16} strokeWidth={1.75} />
        </span>
      </At>
      <At x={316} y={283} className="text-[20px] leading-[30px] font-semibold">
        All Files
      </At>
      <At x={1292} y={279} w={280} h={38} className="flex items-center gap-2 rounded-lg border px-2.5 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={18} strokeWidth={1.75} />
        Search files...
      </At>
      <At x={316} y={357} w={1256} h={1} style={{ background: K.line }} />
      <At x={328} y={331} w={16} h={16} className="rounded border" style={{ borderColor: K.line }} />
      {head(FX.name - 16, 'Name')}
      {head(FX.size - 16, 'Size')}
      {head(FX.date - 16, 'Date')}
      {head(FX.who - 16, 'Uploaded By')}
      {head(FX.vis - 16, 'Visibility')}
      <At x={1460} y={331} w={100} className={`text-right ${cap}`} style={{ color: K.muted }}>
        Actions
      </At>
      {rows.map((r, i) => {
        const y = 358 + i * 49;
        const cell = (x: number, node: ReactNode, t?: string) => (
          <At x={x} y={y} h={49} t={t} className="flex items-center gap-2 text-[14px] whitespace-nowrap">
            {node}
          </At>
        );
        return (
          <div key={r.t} style={{ animation: 'svc-fade .35s ease-out' }}>
            <At x={316} y={y + 48} w={1256} h={1} style={{ background: K.line }} />
            <At x={328} y={y + 16} w={16} h={16} className="rounded border" style={{ borderColor: K.line }} />
            {cell(FX.name, <span className="first-letter:uppercase">{r.t}</span>, `file-${r.t}`)}
            {cell(FX.size, `${r.kb} KB`)}
            {cell(FX.date, r.date)}
            {cell(
              FX.who,
              <>
                <Avatar name={r.who} size={24} />
                {r.who}
              </>,
            )}
            {cell(
              FX.vis,
              <span className="flex items-center gap-1.5 text-[12px]" style={{ color: r.open ? undefined : K.warn }}>
                {r.open ? <Eye size={16} strokeWidth={1.75} /> : <EyeOff size={16} strokeWidth={1.75} />}
                {r.open ? 'Visible' : 'Internal'}
              </span>,
            )}
            <At x={1536} y={y + 12} w={24} h={24} t={i ? undefined : 'row-menu'} className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
              <Ellipsis size={12} />
            </At>
          </div>
        );
      })}
      <At x={316} y={358 + rows.length * 49 + 28} h={28} className="flex items-center text-[12.5px]" style={{ color: K.muted }}>
        1–{rows.length} of {rows.length}
      </At>
      {menu && (
        <At x={1336} y={396} w={216} className="z-10 rounded-md border p-2 text-[14px]" style={{ ...POP, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)' }}>
          {(
            [
              [SquarePen, 'Rename'],
              [Download, 'Download'],
              [EyeOff, 'Make internal'],
              [Trash2, 'Delete'],
            ] as [IconT, string][]
          ).map(([I, l]) => (
            <div key={l} data-t={`m-${l}`} className="flex h-8 items-center gap-2 px-2" style={{ color: l === 'Delete' ? K.danger : undefined }}>
              <I size={16} strokeWidth={1.75} />
              {l}
            </div>
          ))}
        </At>
      )}
    </Page>
  );
}

/** The app's file preview window. */
function Viewer({ name, n, of }: { name: string; n: number; of: number }) {
  const b = (I: IconT, t?: string) => (
    <span data-t={t} className="flex h-7 w-7 items-center justify-center">
      <I size={16} strokeWidth={1.75} />
    </span>
  );
  const bar = <span className="mx-1 h-5 w-px" style={{ background: K.line }} />;
  const small = 'text-[12px] tabular-nums';
  return (
    <>
      <div className="absolute inset-0 z-40" style={{ background: 'rgba(0,0,0,.6)', backdropFilter: 'blur(4px)', animation: 'svc-fade .2s ease-out' }} />
      <div className="absolute z-40 flex flex-col overflow-hidden rounded-xl" style={{ left: 224, top: 48, width: 1152, height: 860, background: K.bg, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)', animation: 'svc-pop .2s ease-out' }}>
        <div className="flex h-12 shrink-0 items-center justify-between border-b px-3" style={{ borderColor: K.line }}>
          <span className="flex items-center gap-2">
            {of > 1 && (
              <>
                {b(ChevronLeft)}
                <span className={small} style={{ color: K.muted }}>
                  {n} / {of}
                </span>
                {b(ChevronRight, 'v-next')}
              </>
            )}
            <span className="ml-1 text-[14px] font-medium">{name}</span>
          </span>
          <span className="flex items-center gap-1">
            {b(ZoomOut)}
            <span className={`w-10 text-center ${small}`} style={{ color: K.muted }}>
              90%
            </span>
            {b(ZoomIn)}
            {b(RotateCw)}
            {bar}
            {b(Info)}
            {b(Download, 'v-download')}
            {b(Maximize)}
            {bar}
            {b(X, 'v-close')}
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <span className="relative block overflow-hidden" style={{ width: 1037, height: 583 }}>
            <Cover art="web" />
          </span>
        </div>
      </div>
    </>
  );
}

type FilesSt = { files: boolean; more: boolean; busy: boolean; added: boolean; view: boolean; menu: boolean; toast: string | null };
const FILES0: FilesSt = { files: false, more: false, busy: false, added: false, view: false, menu: false, toast: null };
const FILES_END: FilesSt = { ...FILES0, files: true, more: true, added: true };

export function ProjectFilesScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<FilesSt>(FILES_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<FilesSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1000);
      await click('more');
      set({ more: true });
      await k.wait(600);
      await click('tab-Files', { travel: 450 });
      set({ files: true });
      await k.wait(1700);
      await click('upload');
      set({ busy: true });
      await k.wait(1000);
      set({ busy: false, added: true, toast: 'File uploaded successfully' });
      await k.wait(1800);
      await click(`file-${NEW_FILE.t}`);
      set({ view: true, toast: null });
      await k.wait(2700);
      await click('v-close');
      set({ view: false });
      await k.wait(600);
      await click('row-menu');
      set({ menu: true });
      await k.wait(800);
      await click('m-Download', { travel: 450, dx: -40 });
      set({ menu: false });
      await k.wait(1700);
    },
    {
      reset: () => {
        setS(FILES0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(FILES_END),
      loopDelay: 500,
    },
  );
  const rows = s.added ? [NEW_FILE, ...FILES] : FILES;
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <Page>
          <Head p={SITE} tab={s.files ? 'Files' : 'Tasks'} view={s.files ? undefined : 'Kanban'} more={s.more} />
          {s.files ? <FilesTab rows={rows} menu={s.menu} busy={s.busy} /> : <Board tasks={DONE} stages={STAGES} />}
        </Page>
        {s.view && <Viewer name={NEW_FILE.t} n={1} of={rows.length} />}
      </Stage>
    </div>
  );
}
