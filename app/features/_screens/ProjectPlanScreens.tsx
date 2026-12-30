'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Calendar, ChevronDown, CircleCheck, CircleQuestionMark, Clock, Ellipsis, EllipsisVertical, Filter, Flag, GripVertical, Pencil, Plus, Search, Sparkles, SquareCheckBig, Trash2 } from 'lucide-react';
import { Caret, at } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { Avatar, P, Stage, pa } from './PortalAppParts';
import { Board, Days, Head, Overlay, POP, PrioFlag, TaskId, Tool, type Prio, type Task } from './ProjectAppScreens';
import { DOING, Page, SITE, STAGES } from './ProjectStepScreens';
import { useFilm } from './ProfitStepScreens';

/*
 * "How Project Management Works in Taskip", the Backlog and Milestones steps, drawn from the live
 * Taskip app (app.taskip.net) at a 1600px wide viewport: a project's Backlog tab with its Start
 * popover, and its Milestones tab with the New milestone sheet. Sizes, labels and toast texts are
 * the app's own. Projects, people, tasks and milestones are sample data.
 */

const line = { borderColor: K.line };
const muted = { color: K.muted };
const LIFT = '0 12px 28px rgba(0,0,0,.16)';
/** A row slides to its place, except while it is held. */
const slide = (y: number, held: boolean): CSSProperties => ({ transform: `translateY(${y}px)`, transition: 'transform .5s cubic-bezier(.45,.05,.25,1)', zIndex: held ? 5 : undefined, boxShadow: held ? LIFT : undefined });

/* ── Backlog ── */

type Item = { id: string; t: string; prio: Prio; age: string; who?: string };
const ITEMS: Item[] = [
  { id: 'WR-8', t: 'Blog page design', prio: 'Medium', age: '6d', who: 'Olivia Reed' },
  { id: 'WR-9', t: 'Newsletter signup', prio: 'Medium', age: '6d' },
  { id: 'WR-10', t: 'Cookie consent banner', prio: 'High', age: '5d', who: 'Noah Kim' },
  { id: 'WR-11', t: 'Compress the gallery images', prio: 'Medium', age: '4d', who: 'Lucas Hart' },
  { id: 'WR-12', t: 'Search results page', prio: 'Low', age: '3d' },
  { id: 'WR-13', t: 'Custom 404 page', prio: 'Low', age: '2d' },
];
const NEXT = ITEMS[2];
const NEW: Item = { id: 'WR-14', t: 'Accessibility check', prio: 'Low', age: 'today' };
const STARTED: Task = { id: NEXT.id, t: NEXT.t, col: 0, prio: NEXT.prio, who: NEXT.who, status: 'To Do' };
const ROW = 60;

type BackSt = { tab: 'Backlog' | 'Tasks'; items: Item[]; v: string; focus: boolean; held: string | null; pop: boolean; est: string; estFocus: boolean; toast: string | null };
const B0: BackSt = { tab: 'Backlog', items: ITEMS, v: '', focus: false, held: null, pop: false, est: '', estFocus: false, toast: null };

function BacklogRow({ it, i, held, start }: { it: Item; i: number; held: boolean; start: boolean }) {
  return (
    <div
      className="absolute flex h-[52px] items-center gap-2 rounded-[8px] border px-3"
      style={{ left: 316, top: 290, width: 1256, background: K.bg, borderColor: held || start ? P : K.line, ...slide(i * ROW, held) }}
    >
      <span className="h-4 w-4 rounded border" style={line} />
      <span data-t={`grip-${it.id}`} className="flex h-6 w-5 items-center justify-center" style={muted}>
        <GripVertical size={14} />
      </span>
      <span className="w-6 text-right text-[11.5px] tabular-nums" style={muted}>
        {i + 1}
      </span>
      <SquareCheckBig size={14} strokeWidth={1.75} style={muted} />
      <TaskId>{it.id}</TaskId>
      <span className="flex-1 text-[13px]">{it.t}</span>
      <span className="flex h-6 items-center gap-1.5 rounded-full border px-2 text-[11.5px]" style={{ ...line, ...muted }}>
        <PrioFlag p={it.prio} size={14} />
        {it.prio}
        <ChevronDown size={12} />
      </span>
      <span className="flex h-6 items-center gap-1.5 rounded-[7px] border px-2 text-[11.5px]" style={line}>
        <SquareCheckBig size={14} strokeWidth={1.75} style={muted} />
        Task
        <ChevronDown size={12} style={{ opacity: 0.5 }} />
      </span>
      <span className="flex w-10 items-center gap-1 px-1.5 text-[11.5px]" style={muted}>
        <Clock size={12} strokeWidth={1.75} />-
      </span>
      {it.who ? (
        <Avatar name={it.who} size={20} />
      ) : (
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-dashed" style={{ borderColor: K.muted, ...muted }}>
          <Plus size={10} />
        </span>
      )}
      <span className="min-w-6 text-right text-[11px]" style={muted}>
        {it.age}
      </span>
      <span data-t={`start-${it.id}`} className="flex h-6 items-center rounded-[5px] border px-2 text-[11.5px]" style={line}>
        Start
      </span>
      <span className="flex h-6 w-6 items-center justify-center" style={muted}>
        <EllipsisVertical size={14} />
      </span>
    </div>
  );
}

function StartPop({ s }: { s: BackSt }) {
  const field = (l: string, v: ReactNode, o: { t?: string; hint?: boolean; plain?: boolean } = {}) => (
    <div>
      <div className="text-[11.5px] leading-[17px] font-medium" style={muted}>
        {l}
      </div>
      <div data-t={o.t} className="mt-1.5 flex h-8 items-center justify-between rounded-md border bg-white px-3 text-[13px]" style={{ ...line, color: o.hint ? K.muted : K.fg, boxShadow: INPUT_SHADOW }}>
        <span>{v}</span>
        {!o.plain && <ChevronDown size={15} style={{ opacity: 0.5 }} />}
      </div>
    </div>
  );
  return (
    <At x={1312} y={334} w={280} className="z-20 rounded-md border p-3.5" style={POP}>
      <div className="flex flex-col gap-3">
        <div className="text-[13px] leading-5 font-semibold">Start</div>
        {field('Stage', STAGES[0][0])}
        {field('Assignees', 'Select members', { hint: true })}
        {field('Priority', 'Unchanged')}
        {field(
          'Estimate',
          <>
            {s.est || (s.estFocus ? '' : 'e.g. 2h 30m')}
            <Caret on={s.estFocus} />
          </>,
          { t: 'est', hint: !s.est, plain: true },
        )}
        <div data-t="go" className="flex h-8 items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
          Start
        </div>
      </div>
    </At>
  );
}

function Backlog({ s }: { s: BackSt }) {
  // Rows keep their place in the page while they change rank, so each one can slide.
  const rows = [...ITEMS, NEW].filter((it) => s.items.some((x) => x.id === it.id));
  return (
    <>
      <Tool x={316} y={197} w={236} h={32}>
        <Search size={14} strokeWidth={1.75} style={muted} />
        <span className="pl-0.5" style={muted}>
          Search backlog…
        </span>
      </Tool>
      <Tool x={560} y={197} w={73} h={32}>
        <Filter size={14} strokeWidth={1.75} />
        <span className="font-medium">Filter</span>
      </Tool>
      <At x={641} y={197} w={110} h={32} className="flex items-center justify-between rounded-md border bg-white px-3 text-[13px]" style={line}>
        Rank
        <ChevronDown size={15} style={{ opacity: 0.5 }} />
      </At>
      <At x={1280} y={203} w={115} className="text-right text-[12.5px] leading-[19px]" style={muted}>
        {s.items.length} items
      </At>
      <At x={1403} y={197} w={129} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border text-[13px] whitespace-nowrap" style={{ ...line, color: K.info }}>
        <Sparkles size={14} strokeWidth={1.75} />
        Suggest order
      </At>
      <At x={1540} y={197} w={32} h={32} className="flex items-center justify-center">
        <CircleQuestionMark size={16} strokeWidth={1.75} />
      </At>
      <At x={316} y={237} w={92} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border text-[12.5px]" style={line}>
        <SquareCheckBig size={14} strokeWidth={1.75} style={muted} />
        Task
        <ChevronDown size={12} style={{ opacity: 0.5 }} />
      </At>
      <At x={416} y={237} w={1008} h={32} t="quick" className="flex items-center rounded-md border bg-white px-3 text-[12.5px]" style={{ borderColor: s.focus ? P : K.line, boxShadow: INPUT_SHADOW, color: s.v ? K.fg : K.muted }}>
        {s.v || (s.focus ? '' : 'Quick add to backlog…')}
        <Caret on={s.focus} />
      </At>
      <At x={1432} y={237} w={81} h={32} className="flex items-center justify-center gap-1.5 text-[12.5px]" style={muted}>
        <PrioFlag p="Low" size={14} />
        Low
        <ChevronDown size={12} />
      </At>
      <At x={1521} y={237} w={51} h={32} t="add" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: s.v ? 1 : 0.5 }}>
        Add
      </At>
      <At x={288} y={277} w={1312} h={1} style={{ background: K.line }} />
      {rows.map((it) => (
        <BacklogRow key={it.id} it={it} i={s.items.findIndex((x) => x.id === it.id)} held={s.held === it.id} start={s.pop && it.id === NEXT.id} />
      ))}
      {/* Where a dragged row is dropped: the grip of the first one. */}
      <At x={353} y={304} w={20} h={24} t="top" />
      {s.pop && <StartPop s={s} />}
    </>
  );
}

export function ProjectBacklogScreen() {
  const { ref, s, cur } = useFilm<BackSt>(B0, B0, async ({ k, el, click, setCur }, set) => {
    await k.wait(1100);
    // A new idea goes to the bottom.
    await click('quick', { dx: -380 });
    set({ focus: true });
    await k.type((v) => set({ v }), NEW.t, 45);
    await k.wait(300);
    await click('add');
    set({ v: '', focus: false, items: [...ITEMS, NEW], toast: 'Added to the bottom of the backlog' });
    await k.wait(1700);
    // The most important item is dragged to the top.
    set({ toast: null });
    const from = at(el, `grip-${NEXT.id}`);
    const to = at(el, 'top');
    setCur({ ...from, down: false, shown: true });
    await k.wait(800);
    setCur({ ...from, down: true, shown: true });
    set({ held: NEXT.id });
    await k.wait(300);
    setCur({ ...to, down: true, shown: true });
    set({ items: [NEXT, ...ITEMS.filter((x) => x !== NEXT), NEW] });
    await k.wait(850);
    setCur({ ...to, down: false, shown: true });
    set({ held: null });
    await k.wait(1000);
    // Work on it starts.
    await click(`start-${NEXT.id}`, { travel: 800 });
    set({ pop: true });
    await k.wait(900);
    await click('est', { dx: -60 });
    set({ estFocus: true });
    await k.type((est) => set({ est }), '2h 30m', 90);
    await k.wait(500);
    set({ estFocus: false });
    await click('go');
    set({ pop: false, items: [...ITEMS.filter((x) => x !== NEXT), NEW], toast: `Started ${NEXT.id}` });
    await k.wait(1700);
    // It is on the board now.
    await click('tab-Tasks', { travel: 800 });
    set({ tab: 'Tasks', toast: null });
    await k.wait(2800);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <Page key={s.tab}>
          <Head p={{ ...SITE, backlog: s.items.length }} tab={s.tab} view={s.tab === 'Tasks' ? 'Kanban' : undefined} />
          {s.tab === 'Tasks' ? <Board tasks={[STARTED, ...DOING]} stages={STAGES} /> : <Backlog s={s} />}
        </Page>
      </Stage>
    </div>
  );
}

/* ── Milestones ── */

type State = 'Planned' | 'Active' | 'Completed';
const PILL: Record<State, CSSProperties> = {
  Planned: { background: K.soft, color: K.muted },
  Active: { background: pa(10), color: P },
  Completed: { background: 'rgba(33,196,93,.15)', color: '#21C45D' },
};
type Mile = { id: string; t: string; state: State; due: string; tasks: number; backlog?: number; pct: number };
const BRIEF: Mile = { id: 'brief', t: 'Brief and sitemap', state: 'Completed', due: 'No due date', tasks: 2, pct: 100 };
const DESIGN: Mile = { id: 'design', t: 'Homepage design', state: 'Active', due: 'Due tomorrow', tasks: 3, pct: 100 };
const LAUNCH: Mile = { id: 'launch', t: 'Website launch', state: 'Planned', due: 'in 19 days', tasks: 8, backlog: 3, pct: 25 };
const REVIEW: Mile = { id: 'review', t: 'Client review', state: 'Planned', due: 'in 7 days', tasks: 0, pct: 0 };
const ALL = [BRIEF, DESIGN, LAUNCH, REVIEW];
const DETAILS = 'Walk the client through every page.';
const STEP = 101;

type MileSt = { ids: string[]; done: boolean; sheet: boolean; t: string; d: string; typing: 't' | 'd' | null; cal: boolean; date: boolean; held: string | null; menu: boolean; toast: string | null };
const M0: MileSt = { ids: ['brief', 'design', 'launch'], done: false, sheet: false, t: '', d: '', typing: null, cal: false, date: false, held: null, menu: false, toast: null };
const SORTED = ['brief', 'design', 'review', 'launch'];

function MileRow({ m, i, held }: { m: Mile; i: number; held: boolean }) {
  return (
    <div className="absolute flex h-[93px] items-center gap-3 rounded-[10px] border px-3.5" style={{ left: 316, top: 253, width: 1256, background: K.bg, ...line, ...slide(i * STEP, held) }}>
      <span data-t={`grip-${m.id}`} style={muted}>
        <GripVertical size={16} />
      </span>
      <div className="flex-1">
        <div className="flex items-center gap-2 text-[13.5px] leading-5 font-medium">
          {m.t}
          <span className="rounded-full px-2 py-0.5 text-[11px] leading-[16.5px] font-medium" style={PILL[m.state]}>
            {m.state}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-3 text-[12px] leading-[18px]" style={muted}>
          <span>{m.due}</span>
          <span style={{ color: P }}>{m.tasks} tasks</span>
          {!!m.backlog && <span>{m.backlog} in backlog</span>}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: K.soft }}>
            <span className="block h-full rounded-full" style={{ width: `${m.pct}%`, background: P }} />
          </span>
          <span className="w-9 text-right text-[11px] leading-[16.5px]" style={muted}>
            {m.pct}%
          </span>
        </div>
      </div>
      <span data-t={`menu-${m.id}`} className="flex h-7 w-7 items-center justify-center" style={muted}>
        <Ellipsis size={16} />
      </span>
    </div>
  );
}

function Sheet({ s }: { s: MileSt }) {
  const label = (y: number, l: string) => (
    <At x={24} y={y} className="text-[14px] leading-[17px] font-medium">
      {l}
    </At>
  );
  const box = 'rounded-md border bg-white px-3 text-[14px]';
  return (
    <>
      <style>{'@keyframes pm-slide{from{transform:translateX(100%)}to{transform:none}}'}</style>
      <Overlay />
      <div className="absolute top-0 bottom-0 z-30 border-l" style={{ left: 1100, width: 500, background: K.bg, ...line, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)', animation: 'pm-slide .35s cubic-bezier(.3,.8,.4,1)' }}>
        <At x={24} y={24} className="text-[20px] leading-7 font-semibold">
          New milestone
        </At>
        <At x={24} y={60} className="text-[14px] leading-5" style={muted}>
          A dated checkpoint tasks can belong to.
        </At>
        {label(108, 'Title')}
        <At x={24} y={134} w={447} h={40} t="title" className={`flex items-center ${box}`} style={{ ...line, boxShadow: INPUT_SHADOW, color: s.t ? K.fg : K.muted }}>
          {s.t || (s.typing === 't' ? '' : 'Milestone title')}
          <Caret on={s.typing === 't'} />
        </At>
        {label(194, 'Description')}
        <At x={24} y={220} w={447} h={98} t="details" className={`py-2 leading-5 ${box}`} style={{ ...line, boxShadow: INPUT_SHADOW, color: s.d ? K.fg : K.muted }}>
          {s.d || (s.typing === 'd' ? '' : 'Optional details')}
          <Caret on={s.typing === 'd'} />
        </At>
        {label(338, 'Due date')}
        <At x={24} y={364} w={447} h={40} t="due" className={`flex items-center gap-4 pl-4 ${box}`} style={{ ...line, boxShadow: INPUT_SHADOW, color: s.date ? K.fg : K.muted }}>
          <Calendar size={16} strokeWidth={1.75} />
          {s.date ? '2026-12-30' : 'Select a date'}
        </At>
        <At x={24} y={420} w={447} h={70} className="flex items-center justify-between rounded-md border px-3" style={line}>
          <div>
            <div className="text-[14px] leading-[17px] font-medium">Visible to clients</div>
            <div className="mt-1 text-[12px] leading-[18px]" style={muted}>
              Clients see this milestone and its progress
            </div>
          </div>
          <span className="h-6 w-11 rounded-full p-0.5" style={{ background: P }}>
            <span className="ml-5 block h-5 w-5 rounded-full" style={{ background: K.bg }} />
          </span>
        </At>
        <At x={324} y={906} w={147} h={42} t="create" className="flex items-center justify-center rounded-md text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
          Create milestone
        </At>
        {s.cal && <Days x={123} y={408} pick={30} />}
      </div>
    </>
  );
}

export function ProjectMilestonesScreen() {
  const { ref, s, cur } = useFilm<MileSt>(M0, { ...M0, ids: SORTED }, async ({ k, el, click, setCur }, set) => {
    await k.wait(1200);
    await click('new');
    set({ sheet: true });
    await k.wait(800);
    await click('title', { dx: -120 });
    set({ typing: 't' });
    await k.type((t) => set({ t }), REVIEW.t, 60);
    await k.wait(250);
    await click('details', { dx: -120, travel: 450 });
    set({ typing: 'd' });
    await k.type((d) => set({ d }), DETAILS, 35);
    await k.wait(250);
    await click('due', { travel: 500 });
    set({ typing: null, cal: true });
    await k.wait(700);
    await click('day', { travel: 550 });
    set({ cal: false, date: true });
    await k.wait(600);
    await click('create', { travel: 800 });
    set({ sheet: false, ids: [...M0.ids, 'review'], toast: 'Milestone created' });
    await k.wait(1700);
    // The review comes before the launch.
    set({ toast: null });
    const from = at(el, 'grip-review');
    const to = at(el, 'grip-launch');
    setCur({ ...from, down: false, shown: true });
    await k.wait(850);
    setCur({ ...from, down: true, shown: true });
    set({ held: 'review' });
    await k.wait(300);
    setCur({ ...to, down: true, shown: true });
    set({ ids: SORTED });
    await k.wait(850);
    setCur({ ...to, down: false, shown: true });
    set({ held: null });
    await k.wait(900);
    // The design is finished.
    await click('menu-design', { travel: 850 });
    set({ menu: true });
    await k.wait(700);
    await click('finish', { travel: 500 });
    set({ menu: false, done: true, toast: 'Milestone completed' });
    await k.wait(2600);
  });
  const rows = ALL.filter((m) => s.ids.includes(m.id)).map((m) => (m.id === 'design' && s.done ? { ...m, state: 'Completed' as State } : m));
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <Page>
          <Head p={SITE} tab="Milestones" />
          <At x={316} y={208} className="flex items-center gap-1.5 text-[13px] leading-[19.5px] font-medium">
            <Flag size={16} strokeWidth={1.75} style={muted} />
            {s.ids.length} milestones
          </At>
          <At x={1417} y={197} w={155} h={42} t="new" className="flex items-center justify-center gap-2 rounded-md text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
            <Plus size={16} />
            New milestone
          </At>
          {rows.map((m) => (
            <MileRow key={m.id} m={m} i={s.ids.indexOf(m.id)} held={s.held === m.id} />
          ))}
          {s.menu && (
            <At x={1370} y={253 + STEP + 65} w={188} className="z-20 rounded-md border p-1 text-[14px]" style={POP}>
              {(
                [
                  [Pencil, 'Edit'],
                  [CircleCheck, 'Complete milestone'],
                  [Trash2, 'Delete'],
                ] as const
              ).map(([I, l]) => (
                <div key={l} data-t={l === 'Complete milestone' ? 'finish' : undefined} className="flex h-8 items-center gap-2 rounded px-2 whitespace-nowrap" style={{ color: l === 'Delete' ? '#B91C1C' : undefined }}>
                  <I size={16} strokeWidth={1.75} />
                  {l}
                </div>
              ))}
            </At>
          )}
        </Page>
        {s.sheet && <Sheet s={s} />}
      </Stage>
    </div>
  );
}
