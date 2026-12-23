'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  DollarSign,
  Download,
  FileText,
  Filter,
  LockKeyhole,
  PanelLeftClose,
  Pin,
  ReceiptText,
  Rows3,
  Search,
  UserPen,
  X,
} from 'lucide-react';
import { CURSOR_HIDDEN, Caret, Spinner, at, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K, type IconT } from './ServiceAppScreens';
import { Avatar, CARD, P, Stage, pa, scrolled } from './PortalAppParts';
import { Board, Head, Overlay, PITCH, POP, cap, type Drag, type Prio, type Task } from './ProjectAppScreens';
import { DLG, EV, TaskDialog, initials, type Dlg, type Event, type TaskInfo, type Track } from './ProjectTaskDialog';
import { DOING, HOME, Page, SERVICES, SITE, STAGES, TASK, useCur, type Click } from './ProjectStepScreens';

/*
 * "How Project Management Works in Taskip", steps 6 to 8, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: a task's timer and the project's Timesheet, the
 * Billable Ledger, the Activity tab, and the Reports page. People, hours and figures are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
const tick = (on: boolean, t?: string) => (
  <span data-t={t} className="flex h-4 w-4 shrink-0 items-center justify-center rounded border" style={{ borderColor: on ? P : K.line, background: on ? P : undefined, color: K.onPri }}>
    {on && <Check size={13} strokeWidth={2.4} />}
  </span>
);

/* ── 6. Time: from the task's timer to an invoice ── */

const RATE = 80;
type Entry = { id: string; day: string; work: string; from: string; to: string; how: string; min: number; who: string };
const ENTRIES: Entry[] = [
  { id: 'e1', day: 'Wed 23 Dec', work: 'Services page design', from: '10:15', to: '11:00', how: 'Timer', min: 45, who: 'Noah Kim' },
  { id: 'e2', day: 'Wed 23 Dec', work: 'Services page design', from: '08:30', to: '10:00', how: 'Manual', min: 90, who: 'Noah Kim' },
  { id: 'e3', day: 'Tue 22 Dec', work: 'Homepage design', from: '13:00', to: '15:30', how: 'Timer', min: 150, who: 'Olivia Reed' },
  { id: 'e4', day: 'Tue 22 Dec', work: 'Mobile layouts', from: '15:00', to: '16:00', how: 'Timer', min: 60, who: 'Noah Kim' },
  { id: 'e5', day: 'Mon 21 Dec', work: 'Write the homepage copy', from: '10:00', to: '11:15', how: 'Timer', min: 75, who: 'Sofia Lane' },
];
const hm = (m: number) => [m >= 60 && `${Math.floor(m / 60)}h`, m % 60 > 0 && `${m % 60}m`].filter(Boolean).join(' ');
const usd = (m: number) => `USD ${((m / 60) * RATE).toFixed(2)}`;
const sum = (e: Entry[]) => e.reduce((a, x) => a + x.min, 0);
const GDOT = [P, '#3C83F6', '#F59F0A'];

function Timesheet({ by, menu }: { by: 'Day' | 'Member'; menu: boolean }) {
  const all = sum(ENTRIES);
  const key = (e: Entry) => (by === 'Day' ? e.day : e.who);
  const groups = [...new Set(ENTRIES.map(key))].map((g) => ({ g, list: ENTRIES.filter((e) => key(e) === g) }));
  const stat = (x: number, l: string, v: string, c?: string, sub?: string) => (
    <At x={x} y={201} className="whitespace-nowrap">
      <div className={cap} style={muted}>
        {l}
      </div>
      <div className="mt-0.5 flex items-baseline gap-2 text-[19px] leading-[26px] font-semibold" style={{ color: c }}>
        {v}
        {sub && (
          <span className="text-[12px] font-normal" style={muted}>
            {sub}
          </span>
        )}
      </div>
    </At>
  );
  const btn = 'flex items-center gap-1.5 rounded-[7px] border px-2.5 text-[13px] whitespace-nowrap';
  let y = 339;
  return (
    <Page>
      {stat(316, 'Tracked', hm(all))}
      {stat(418, 'Billable', hm(all), K.ok, '100%')}
      {stat(535, 'Non-billable', '0m', K.muted)}
      {stat(667, 'Amount', usd(all))}
      {[393, 510, 642].map((x) => (
        <At key={x} x={x} y={201} w={1} h={42} style={{ background: K.line }} />
      ))}
      <At x={1490} y={206} w={82} h={32} className={btn} style={line}>
        <Download size={14} strokeWidth={1.75} />
        Export
      </At>
      <At x={288} y={256} w={1312} h={1} style={{ background: K.line }} />
      <At x={316} y={268} w={236} h={32} className={btn} style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search time entries…
      </At>
      <At x={560} y={268} w={73} h={32} className={`${btn} font-medium`} style={line}>
        <Filter size={14} strokeWidth={1.75} />
        Filter
      </At>
      <At x={641} y={268} h={32} t="t-group" className={btn} style={line}>
        <Rows3 size={14} strokeWidth={1.75} style={muted} />
        <span style={muted}>Group:</span>
        <span className="font-medium">{by}</span>
      </At>
      <At x={1330} y={275} w={69} className="text-right text-[12.5px] leading-[19px] whitespace-nowrap" style={muted}>
        {ENTRIES.length} entries
      </At>
      <At x={1407} y={269} w={165} h={30} t="t-invoice" className="flex items-center justify-center gap-1.5 rounded-md border text-[12.5px] font-medium whitespace-nowrap" style={line}>
        <ReceiptText size={14} strokeWidth={1.75} />
        Invoice unbilled time
      </At>
      {(
        [
          ['Work', 356],
          ['Time', 846],
          ['Duration', 974],
          ['Member', 1062],
          ['Billable', 1176],
          ['Status', 1290],
          ['Amount', 1412],
        ] as [string, number][]
      ).map(([l, x]) => (
        <At key={l} x={x} y={315} className={cap} style={muted}>
          {l}
        </At>
      ))}
      <At x={316} y={339} w={1256} h={1} style={{ background: K.line }} />
      <div key={by} style={{ animation: 'svc-fade .3s ease-out' }}>
        {groups.map(({ g, list }, gi) => {
          const top = y;
          y += 50 + list.length * 52;
          return (
            <div key={g}>
              <At x={326} y={top + 16} w={1246} h={34} className="flex items-center text-[13.5px] font-semibold">
                <ChevronDown size={13} style={muted} />
                <span className="mr-2 ml-[5px] h-[7px] w-[7px] rounded-full" style={{ background: GDOT[gi % 3] }} />
                {g}
                <span className="ml-2 flex-1 text-[12px] font-normal" style={muted}>
                  {list.length}
                </span>
                <span className="mr-2.5 text-[12px] font-normal" style={muted}>
                  all billable
                </span>
                <span className="text-[13px]">{hm(sum(list))}</span>
              </At>
              <At x={316} y={top + 50} w={1256} h={1} style={{ background: K.line }} />
              {list.map((e, i) => {
                const ry = top + 50 + i * 52;
                const two = (x: number, a: ReactNode, b: string, bold?: boolean) => (
                  <At x={x} y={ry + 7} className={`text-[13px] leading-5 whitespace-nowrap ${bold ? 'font-medium' : ''}`}>
                    {a}
                    <span className="block text-[11px] leading-[17px] font-normal" style={muted}>
                      {b}
                    </span>
                  </At>
                );
                return (
                  <div key={e.id}>
                    <At x={316} y={ry + 51} w={1256} h={1} style={{ background: K.line }} />
                    <At x={356} y={ry + 15} className="flex items-center gap-2 text-[15px] leading-[21px] font-medium whitespace-nowrap">
                      {e.work}
                      <LockKeyhole size={12} strokeWidth={1.75} style={muted} />
                    </At>
                    {two(846, `${e.from} – ${e.to}`, e.how)}
                    <At x={974} y={ry + 16} className="text-[13.5px] leading-5 font-semibold">
                      {hm(e.min)}
                    </At>
                    <At x={1062} y={ry + 14}>
                      <Avatar name={e.who} size={24} />
                    </At>
                    <At x={1176} y={ry + 17} className="text-[12.5px] leading-[19px] font-medium" style={{ color: K.ok }}>
                      Billable
                    </At>
                    <At x={1290} y={ry + 14} w={112} h={24} className="flex items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: K.ok }}>
                      <span className="h-[5px] w-[5px] rounded-full" style={{ background: '#21C45D' }} />
                      Approved
                    </At>
                    {two(1412, usd(e.min), `${RATE}/hr`, true)}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {menu && (
        <At x={641} y={304} w={220} className="z-20 rounded-md border p-1.5" style={POP}>
          <div className={`px-2 pt-1.5 pb-1.5 ${cap}`} style={muted}>
            Group by
          </div>
          {['Day', 'Member', 'Task', 'Status'].map((l) => (
            <div key={l} data-t={`tg-${l}`} className="flex h-[30px] items-center justify-between rounded px-2 text-[13px]">
              {l}
              {l === by && <Check size={14} style={{ color: P }} />}
            </div>
          ))}
        </At>
      )}
    </Page>
  );
}

function Ledger({ sel, busy, done }: { sel: number; busy: boolean; done: boolean }) {
  const all = usd(sum(ENTRIES));
  const cards = [
    ['Not invoiced', done ? '0.00' : all],
    ['In draft invoice', done ? all : '0.00'],
    ['Invoiced', '0.00'],
    ["Won't bill", '0.00'],
  ];
  const top = sel ? 550 : 475;
  const pick = (x: number, w: number, l: string, I: IconT, white?: boolean, dark?: boolean) => (
    <At key={x} x={x} y={404} w={w} h={40} className="flex items-center justify-between rounded-md border px-4 text-[14px]" style={{ ...line, background: white ? '#fff' : undefined, color: dark ? K.fg : K.muted }}>
      {l}
      <I size={15} strokeWidth={1.75} style={muted} />
    </At>
  );
  const date = (x: number) => (
    <At x={x} y={404} w={150} h={40} className="flex items-center gap-2.5 rounded-md border px-3.5 text-[14px] whitespace-nowrap" style={{ ...line, ...muted }}>
      <CalendarDays size={16} strokeWidth={1.75} />
      Select a date
    </At>
  );
  const act = (I: IconT, l: string) => (
    <span className="flex h-9 items-center gap-3 rounded-md border bg-white px-3.5 text-[14px] font-medium whitespace-nowrap" style={line}>
      <I size={15} strokeWidth={1.75} />
      {l}
    </span>
  );
  return (
    <Page>
      <div className="absolute inset-0" style={{ background: K.soft }} />
      <At x={312} y={97} className="text-[20px] leading-7 font-semibold">
        Project Time Tracking and Billings
      </At>
      <At x={312} y={127} className="text-[14px] leading-5" style={muted}>
        Track hours, review and approve submitted time, and manage the billable ledger across every project.
      </At>
      <At x={312} y={162} w={1264} h={36} className="border-b" style={line} />
      {(
        [
          ['My Time', 312, 82],
          ['Team Timesheet', 394, 135],
          ['Approvals', 529, 92],
          ['Billable Ledger', 621, 123],
          ['Workload', 744, 88],
        ] as [string, number, number][]
      ).map(([l, x, w]) => (
        <At key={l} x={x} y={162} w={w} h={37} className="flex items-center justify-center border-b-2 text-[14px] font-medium" style={{ borderColor: l === 'Billable Ledger' ? P : 'transparent', color: l === 'Billable Ledger' ? P : undefined }}>
          {l}
        </At>
      ))}
      <At x={312} y={215} w={1264} h={(sel ? 550 : 475) - 215 + 36 + ENTRIES.length * 45 + 40} className="rounded-lg border" style={{ ...line, background: K.bg, transition: 'height .25s' }} />
      <At x={332} y={236} className="flex items-center gap-2 text-[14px] leading-5 font-semibold">
        <ReceiptText size={16} strokeWidth={1.75} />
        Billable Ledger
      </At>
      <At x={332} y={258} className="text-[12px] leading-[18px]" style={muted}>
        Billable hours across every project you have access to.
      </At>
      <At x={1272} y={237} w={175} h={36} className="flex rounded-md border p-0.5 text-[14px]" style={{ ...line, background: K.soft }}>
        <span className="flex w-[82px] items-center justify-center" style={muted}>
          By client
        </span>
        <span className="flex flex-1 items-center justify-center rounded font-medium" style={{ background: K.bg, boxShadow: INPUT_SHADOW }}>
          All entries
        </span>
      </At>
      <At x={1456} y={237} w={100} h={36} className="flex items-center justify-center gap-3 rounded-md border bg-white text-[14px] font-medium" style={line}>
        <Download size={15} strokeWidth={1.75} />
        Export
      </At>
      {cards.map(([l, v], i) => (
        <At key={l} x={332 + i * 309} y={295} w={297} h={78} className="rounded-md border pt-[15px] pl-[14px]" style={{ ...line, background: CARD }}>
          <div className="text-[12px] leading-[18px]" style={muted}>
            {l}
          </div>
          <div key={v} className="text-[20px] leading-7 font-semibold" style={{ animation: 'svc-fade .4s ease-out' }}>
            {v}
          </div>
        </At>
      ))}
      <At x={332} y={393} w={1224} h={62} className="rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.5)' }} />
      {pick(343, 200, 'All projects', ChevronDown)}
      {pick(551, 180, 'All clients', ChevronDown, false, true)}
      {pick(739, 187, 'All team members', ChevronsUpDown, true)}
      {pick(934, 150, 'All', ChevronDown, false, true)}
      {date(1092)}
      <At x={1248} y={416} className="text-[12px] leading-[18px]" style={muted}>
        to
      </At>
      {date(1265)}
      {sel > 0 && (
        <At x={328} y={475} w={1232} h={63} className="flex items-center gap-2 rounded-md border px-3.5 text-[14px] font-medium" style={{ borderColor: pa(30), background: pa(8), animation: 'svc-in .2s ease-out' }}>
          <span className="flex-1">
            {sel} selected: <span style={{ color: P }}>{all}</span>
          </span>
          {act(X, 'Clear')}
          {act(Download, 'Export selected')}
          {act(UserPen, 'Assign client')}
          {act(DollarSign, 'Set rate')}
          {act(ReceiptText, "Don't bill")}
          <span data-t="l-gen" className="flex h-10 items-center gap-2.5 rounded-md px-4 whitespace-nowrap" style={{ background: P, color: K.onPri, opacity: busy ? 0.7 : 1 }}>
            {busy ? <Spinner size={15} /> : <FileText size={15} strokeWidth={1.75} />}
            Generate Invoice
          </span>
        </At>
      )}
      <div className="absolute inset-0" style={{ transform: `translateY(${top - 475}px)`, transition: 'transform .25s' }}>
        <At x={344} y={483}>
          {tick(sel > 0, 'l-all')}
        </At>
        {(
          [
            ['Worked on', 372],
            ['Project', 483],
            ['Member', 636],
            ['Client', 822],
            ['Work', 1008],
            ['Hours', 1215],
            ['Rate', 1322],
            ['Amount', 1395],
            ['Status', 1470],
          ] as [string, number][]
        ).map(([l, x]) => (
          <At key={l} x={x} y={484} className={cap} style={muted}>
            {l}
          </At>
        ))}
        {ENTRIES.map((e, i) => {
          const y = 511 + i * 45;
          const cell = (x: number, node: ReactNode, style?: CSSProperties, w?: number) => (
            <At x={x} y={y} w={w} h={45} className={`flex items-center gap-2 text-[14px] whitespace-nowrap ${w ? 'justify-end' : ''}`} style={style}>
              {node}
            </At>
          );
          const face = (n: string) => (
            <>
              <Avatar name={n} size={24} />
              {n}
            </>
          );
          return (
            <div key={e.id}>
              <At x={332} y={y} w={1224} h={45} className="border-t" style={{ ...line, background: sel > 0 ? pa(5) : undefined }} />
              <At x={344} y={y + 14}>
                {tick(sel > 0)}
              </At>
              {cell(372, `Dec ${e.day.split(' ')[1]}, 2026`, muted)}
              {cell(483, SITE.name, muted)}
              {cell(636, face(e.who))}
              {cell(822, face('Emma Davis'))}
              {cell(1008, e.work, { color: P })}
              {cell(1175, hm(e.min), undefined, 80)}
              {cell(1261, `USD ${RATE}.00`, undefined, 90)}
              {cell(1356, usd(e.min), { fontWeight: 500 }, 90)}
              <At x={1462} y={y + 11} h={23} className="flex items-center rounded-full px-2 text-[12px] font-medium whitespace-nowrap" style={{ background: done ? K.warnBg : 'rgba(60,131,246,.15)', color: done ? K.warn : K.info, transition: 'all .4s' }}>
                {done ? 'In draft invoice' : 'Not invoiced'}
              </At>
            </div>
          );
        })}
      </div>
    </Page>
  );
}

const IDLE: Track = { open: false, total: '0m', dur: '', note: '', focus: null, logs: [] };
const AUTO = { t: 'Tracked session', at: '23 Dec, 10:15', dur: '45m', who: 'Noah Kim' };
const HAND = { t: 'Pricing cards layout', at: '23 Dec, 08:30', dur: '1h 30m', who: 'Noah Kim' };
type TimeSt = { page: 'board' | 'task' | 'sheet' | 'ledger'; d: Dlg; by: 'Day' | 'Member'; menu: boolean; sel: number; busy: boolean; done: boolean };
const TIME0: TimeSt = { page: 'board', d: { ...DLG, track: IDLE }, by: 'Day', menu: false, sel: 0, busy: false, done: false };

export function ProjectTimeScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TimeSt>({ ...TIME0, page: 'sheet' });
  const [cur, setCur] = useCur();
  const set = (p: Partial<TimeSt>) => setS((o) => ({ ...o, ...p }));
  const track = (p: Partial<Track>, sec: number | null = null) => setS((o) => ({ ...o, d: { ...o.d, sec, track: { ...o.d.track!, ...p } } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      await click(SERVICES.id, { dy: -20 });
      set({ page: 'task' });
      await k.wait(900);
      // The timer. The working session is played back fast.
      await click('timer');
      for (let sec = 0; sec < 3; sec++) {
        track({}, sec);
        await k.wait(900);
      }
      for (let i = 1; i <= 30; i++) {
        track({}, i * 90);
        await k.wait(45);
      }
      await k.wait(500);
      await click('timer', { travel: 250 });
      track({ total: '45m', logs: [AUTO] });
      await k.wait(800);
      // Time logged by hand.
      await click('timer-menu', { travel: 300 });
      track({ open: true });
      await k.wait(900);
      await click('log-dur', { travel: 450 });
      track({ focus: 'dur' });
      await k.type((dur) => track({ dur }), HAND.dur, 70);
      await click('log-note', { travel: 350 });
      track({ focus: 'note' });
      await k.type((note) => track({ note }), HAND.t, 40);
      await k.wait(200);
      await click('log-add', { travel: 400 });
      track({ dur: '', note: '', focus: null, total: '2h 15m', logs: [AUTO, HAND] });
      await k.wait(1500);
      track({ open: false });
      await click('close');
      set({ page: 'board' });
      await k.wait(500);
      // Everyone's entries on the project.
      await click('tab-Timesheet');
      set({ page: 'sheet' });
      await k.wait(2500);
      await click('t-group');
      set({ menu: true });
      await k.wait(600);
      await click('tg-Member', { travel: 400, dx: -50 });
      set({ menu: false, by: 'Member' });
      await k.wait(2100);
      // Straight to an invoice.
      await click('t-invoice');
      set({ page: 'ledger' });
      await k.wait(1700);
      await click('l-all');
      set({ sel: ENTRIES.length });
      await k.wait(1000);
      await click('l-gen');
      set({ busy: true });
      await k.wait(1100);
      set({ busy: false, sel: 0, done: true });
      setCur(CURSOR_HIDDEN);
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(TIME0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...TIME0, page: 'sheet' }),
      loopDelay: 500,
    },
  );
  const ledger = s.page === 'ledger';
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active={ledger ? 'Time Tracking' : 'Projects'} crumbs={ledger ? ['Time Tracking'] : ['Projects', SITE.name]} cur={cur}>
        {ledger ? (
          <Ledger sel={s.sel} busy={s.busy} done={s.done} />
        ) : (
          <>
            <Head p={{ ...SITE, pct: 29 }} tab={s.page === 'sheet' ? 'Timesheet' : 'Tasks'} view={s.page === 'sheet' ? undefined : 'Kanban'} />
            {s.page === 'sheet' ? <Timesheet by={s.by} menu={s.menu} /> : <Board tasks={DOING} stages={STAGES} />}
          </>
        )}
        {s.page === 'task' && <TaskDialog d={s.d} task={TASK} />}
      </Stage>
    </div>
  );
}

/* ── 7. The activity log ── */

type Log = Event & { day: string };
const ADDED: Task = { id: 'WR-8', t: 'Launch checklist', col: 0, date: '23 Dec → —', prio: 'Low', who: 'Noah Kim', status: 'To Do' };
const LOGS: Log[] = [
  { day: 'Today', kind: 'move', text: "Task 'Launch checklist' priority changed from 'Low' to 'High'.", who: 'Noah Kim', when: 'just now', group: 'Task Operations' },
  { day: 'Today', kind: 'move', text: "Task 'Homepage design' status changed from 'In Progress' to 'Review'.", who: 'Noah Kim', when: '1 minute ago', group: 'Task Operations' },
  { day: 'Today', kind: 'new', text: "Task 'Launch checklist' was created.", who: 'Noah Kim', when: '1 minute ago', group: 'Task Operations' },
  { day: 'Today', kind: 'user', text: "User 'Lucas Hart' was assigned to task 'Contact form setup'.", who: 'Olivia Reed', when: '2 hours ago', group: 'Task Assignees' },
  { day: 'Yesterday', kind: 'move', text: "Task 'Services page design' status changed from 'To Do' to 'In Progress'.", who: 'Olivia Reed', when: '1 day ago', group: 'Task Operations' },
  { day: 'Yesterday', kind: 'user', text: "User 'Sofia Lane' was assigned to task 'Write the homepage copy'.", who: 'Olivia Reed', when: '1 day ago', group: 'Task Assignees' },
  { day: 'Yesterday', kind: 'new', text: "Task 'Contact form setup' was created.", who: 'Lucas Hart', when: '1 day ago', group: 'Task Operations' },
  { day: '11 Dec 2026', kind: 'move', text: "Task 'Brand moodboard' status changed from 'Review' to 'Done'.", who: 'Olivia Reed', when: '12 days ago', group: 'Task Operations' },
];
/** Filter chips as the app lays them out: label, x, y, width, dot. */
const CHIPS: [string, number, number, number, string?][] = [
  ['All activities', 575, 319, 94],
  ['Project Operations', 675, 319, 144, P],
  ['Project Attributes', 575, 352, 136, '#F59E0B'],
  ['Task Operations', 717, 352, 130, '#10B981'],
  ['Task Assignees', 575, 385, 126, '#8B5CF6'],
  ['Task Labels', 707, 385, 104, '#F97316'],
  ['Task Comments', 575, 418, 129, '#D946EF'],
  ['Task Documents', 710, 418, 132, '#A855F7'],
  ['Subtasks', 575, 451, 88, '#14B8A6'],
  ['Time Tracking', 669, 451, 118, '#F43F5E'],
  ['Containers', 575, 484, 98, '#EAB308'],
  ['Project Files', 679, 484, 106, '#65A30D'],
  ['Discussions', 575, 517, 105, '#EC4899'],
  ['Reactions', 686, 517, 92, '#EF4444'],
  ['Triage', 784, 517, 71, '#22C55E'],
];

type LogSt = { q: string; focus: boolean; menu: boolean; pick: string; cat: string | null };
const LOG0: LogSt = { q: '', focus: false, menu: false, pick: 'All activities', cat: null };

function ActivityTab({ v }: { v: LogSt }) {
  const list = LOGS.filter((l) => (!v.cat || l.group === v.cat) && (v.q.length < 3 || `${l.text} ${l.who}`.toLowerCase().includes(v.q.toLowerCase())));
  const days = [...new Set(list.map((l) => l.day))];
  let y = 251;
  return (
    <Page>
      <At x={316} y={197} w={236} h={32} t="a-search" className="flex items-center gap-2 rounded-[7px] border px-2.5 text-[13px]" style={{ borderColor: v.focus ? P : K.line }}>
        <Search size={14} strokeWidth={1.75} style={muted} />
        <span>
          {v.q || (v.focus ? '' : <span style={muted}>Search activity…</span>)}
          <Caret on={v.focus} />
        </span>
      </At>
      <At x={560} y={197} h={32} t="a-filter" className="flex items-center gap-1.5 rounded-[7px] border px-2.5 text-[13px] font-medium" style={v.cat ? { background: pa(10), borderColor: pa(50), color: P } : line}>
        <Filter size={14} strokeWidth={1.75} />
        Filter
        {v.cat && (
          <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full text-[11px] font-semibold" style={{ background: P, color: K.onPri }}>
            1
          </span>
        )}
      </At>
      {v.cat && (
        <At x={664} y={199} h={28} className="flex items-center text-[12.5px] whitespace-nowrap" style={muted}>
          <span className="flex h-7 items-center gap-1.5 rounded-md px-2.5" style={{ background: pa(10), color: P }}>
            Category <span className="font-medium">{v.cat}</span>
            <X size={11} strokeWidth={2} className="ml-1" />
          </span>
          <span data-t="a-clear" className="px-3">
            Clear all
          </span>
        </At>
      )}
      <At x={1400} y={205} w={172} className="text-right text-[12.5px] leading-[19px]" style={muted}>
        {list.length} of {list.length} activities
      </At>
      <div key={`${v.cat}${v.q.length > 2}`} style={{ animation: 'svc-fade .3s ease-out' }}>
        {days.map((d) => {
          const top = y;
          const of = list.filter((l) => l.day === d);
          y += 54 + of.length * 63;
          return (
            <div key={d}>
              <At x={316} y={top} w={1256} h={26} className="flex gap-2.5 border-b text-[13px] leading-5 font-semibold" style={line}>
                {d}
                <span className="text-[12.5px] font-normal" style={muted}>
                  {of.length} {of.length === 1 ? 'activity' : 'activities'}
                </span>
              </At>
              <At x={330} y={top + 26} w={1} h={14 + of.length * 63} style={{ background: K.line }} />
              {of.map((e, i) => {
                const [I, bg, c] = EV[e.kind];
                const iy = top + 38 + i * 63;
                return (
                  <div key={e.text}>
                    <At x={315} y={iy} w={31} h={31} className="rounded-full border p-px" style={{ ...line, background: K.bg }}>
                      <span className="flex h-full w-full items-center justify-center rounded-full" style={{ background: bg, color: c }}>
                        <I size={14} strokeWidth={1.75} />
                      </span>
                    </At>
                    <At x={357} y={iy + 5} className="text-[13.5px] leading-[21px] whitespace-nowrap">
                      {e.text}
                    </At>
                    <At x={357} y={iy + 31} className="flex items-center gap-[7px] text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold" style={{ background: '#EDE9FE', color: '#374151' }}>
                        {initials(e.who)}
                      </span>
                      {e.when}
                      <span className="h-[3px] w-[3px] rounded-full" style={{ background: 'rgba(112,107,102,.5)' }} />
                      {e.group}
                    </At>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {v.menu && (
        <>
          <At x={560} y={233} w={330} h={374} className="z-20 overflow-hidden rounded-lg border" style={{ ...POP, background: '#fff' }}>
            <div className="flex h-[46px] items-center justify-between border-b px-[14px] text-[13px] font-semibold" style={line}>
              Filters
              <X size={14} strokeWidth={1.75} style={muted} />
            </div>
            <At x={14} y={62} className="text-[11px] leading-4 font-medium tracking-[.05em] uppercase" style={muted}>
              Category
            </At>
            <div className="absolute right-0 bottom-0 left-0 flex h-[50px] items-center justify-end border-t pr-[14px] text-[12.5px]" style={{ ...line, background: K.bg, color: K.muted }}>
              Clear
              <span data-t="a-apply" className="ml-[14px] flex h-[29px] w-[63px] items-center justify-center rounded-md font-medium" style={{ background: P, color: K.onPri }}>
                Apply
              </span>
            </div>
          </At>
          {CHIPS.map(([l, x, cy, w, dot]) => {
            const on = l === v.pick;
            return (
              <At key={l} x={x} y={cy} w={w} h={27} t={`cat-${l}`} className="z-20 flex items-center justify-center gap-1.5 rounded-md border text-[12.5px] whitespace-nowrap" style={{ borderColor: on ? pa(50) : K.line, background: on ? pa(10) : K.bg, color: on ? P : K.muted, fontWeight: on ? 500 : 400, animation: 'svc-in .18s ease-out' }}>
                {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />}
                {l}
              </At>
            );
          })}
        </>
      )}
    </Page>
  );
}

const NEW_TASK: TaskInfo = { ...TASK, id: ADDED.id, title: ADDED.t, stage: 'Planning', from: '23 Dec 2026', to: '28 Dec 2026', left: '5d left', assignee: 'Noah Kim' };
type ActSt = { page: 'board' | 'task' | 'log'; more: boolean; quick: { open: boolean; v: string; busy: boolean }; made: boolean; moved: boolean; drag: Drag | null; d: Dlg; log: LogSt; toast: string | null };
const ACT0: ActSt = { page: 'board', more: false, quick: { open: false, v: '', busy: false }, made: false, moved: false, drag: null, d: { ...DLG, prio: 'Low' }, log: LOG0, toast: null };
const ACT_END: ActSt = { ...ACT0, page: 'log', more: true, made: true, moved: true };

export function ProjectActivityScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ActSt>(ACT_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ActSt>) => setS((o) => ({ ...o, ...p }));
  const log = (p: Partial<LogSt>) => setS((o) => ({ ...o, log: { ...o.log, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      // A new task.
      await k.wait(800);
      await click('quick');
      set({ quick: { open: true, v: '', busy: false } });
      await k.wait(300);
      await k.type((v) => set({ quick: { open: true, v, busy: false } }), ADDED.t, 45);
      await click('add', { travel: 450 });
      set({ quick: { open: false, v: '', busy: false }, made: true, toast: 'Task created successfully' });
      await k.wait(900);
      // A task moved on.
      const a = at(ref.current, HOME.id, -40, -30);
      setCur({ ...a, down: false, shown: true });
      await k.wait(700);
      setCur({ ...a, down: true, shown: true });
      set({ drag: { id: HOME.id, by: 1, go: false } });
      await k.wait(250);
      setCur({ x: a.x + PITCH, y: a.y, down: true, shown: true });
      set({ drag: { id: HOME.id, by: 1, go: true } });
      await k.wait(780);
      setCur({ x: a.x + PITCH, y: a.y, down: false, shown: true });
      set({ drag: null, moved: true, toast: null });
      await k.wait(700);
      // A priority changed.
      await click(ADDED.id, { dy: -20 });
      set({ page: 'task' });
      await k.wait(700);
      await click('prio');
      setS((o) => ({ ...o, d: { ...o.d, prioMenu: true } }));
      await k.wait(500);
      await click('prio-High', { travel: 400, dx: -30 });
      setS((o) => ({ ...o, d: { ...o.d, prioMenu: false, prio: 'High' } }));
      await k.wait(700);
      await click('close');
      set({ page: 'board' });
      await k.wait(500);
      // All of it is already in the log.
      await click('more');
      set({ more: true });
      await k.wait(500);
      await click('tab-Activity', { travel: 450 });
      set({ page: 'log' });
      await k.wait(3000);
      await click('a-filter');
      log({ menu: true });
      await k.wait(800);
      await click('cat-Task Assignees', { travel: 450 });
      log({ pick: 'Task Assignees' });
      await k.wait(400);
      await click('a-apply', { travel: 450 });
      log({ menu: false, cat: 'Task Assignees' });
      await k.wait(2000);
      await click('a-clear');
      log({ cat: null, pick: 'All activities' });
      await k.wait(600);
      await click('a-search', { travel: 500 });
      log({ focus: true });
      await k.type((q) => log({ q }), 'Lucas', 110);
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(ACT0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(ACT_END),
      loopDelay: 500,
    },
  );
  const tasks: Task[] = [...(s.made ? [{ ...ADDED, prio: s.d.prio as Prio }] : []), ...DOING.map((t) => (t.id === HOME.id && s.moved ? { ...t, col: 2, status: 'Review' } : t))];
  const onLog = s.page === 'log';
  return (
    <div ref={ref}>
      <Stage shell="team" open={['Main menu']} active="Projects" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <Head p={{ ...SITE, pct: s.made ? 25 : 29 }} tab={onLog ? 'Activity' : 'Tasks'} view={onLog ? undefined : 'Kanban'} more={s.more} />
        {onLog ? <ActivityTab v={s.log} /> : <Board tasks={tasks} stages={STAGES} quick={s.quick} drag={s.drag} />}
        {s.page === 'task' && <TaskDialog d={s.d} task={NEW_TASK} />}
      </Stage>
    </div>
  );
}

/* ── 8. Reports ── */

const LIB: [string, string[]][] = [
  ['Finance', ['Revenue Summary', 'Invoice Summary', 'Recurring Revenue (MRR/ARR)', 'Payment Gateway Performance', 'Tax Report', 'Discount & Coupon Impact', 'Quotation / Estimate Funnel', 'Outstanding Invoices', 'Cash Flow']],
  ['Invoice', []],
  ['Projects', ['Project Health', 'Task Completion', 'Time Tracking', 'Resource Utilization', 'Project–Client Summary', 'Milestone Tracker', 'Member Performance', 'Client Project Summary', 'Project Overview']],
  ['Leads', []],
  ['Deals', []],
  ['Clients', []],
  ['Service Catalog', []],
  ['Support', []],
  ['Meetings', []],
  ['Emails Inbox', []],
  ['WhatsApp', []],
  ['Forms', []],
  ['Documents', []],
  ['Automation', []],
  ['Team', ['Member Activity Summary', 'Member Deal Performance', 'Member Lead Performance', 'Member Project & Task Breakdown', 'Team Performance', 'Team Workload Distribution', 'Role Performance', 'User Activity Audit', 'Login Activity', 'Member 360° Overview']],
];
const BLUE = '#6366F1';
const GREEN = '#22C55E';
const RED = '#EF4444';
const AMBER = '#F59E0B';
const SLATE = '#94A3B8';
type Period = 'This Month' | 'This Year';
const TEAM = ['Noah Kim', 'Olivia Reed', 'Lucas Hart', 'Sofia Lane'];
/** Per member: total tasks, completed, overdue, hours. */
const WORK: Record<Period, number[][]> = {
  'This Month': [
    [16, 12, 1, 38],
    [17, 15, 0, 42],
    [16, 9, 3, 31],
    [14, 11, 1, 35],
  ],
  'This Year': [
    [104, 96, 4, 412],
    [121, 118, 2, 455],
    [97, 84, 9, 378],
    [98, 91, 3, 390],
  ],
};

/** Round axis steps, five ticks from zero. */
const axis = (max: number) => {
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = Math.max(1, Math.ceil((Math.ceil(raw / pow / 0.5) * 0.5 * pow)));
  return [0, 1, 2, 3, 4].map((i) => i * step);
};

const GRID = { stroke: K.line, strokeDasharray: '3 3' };
const TXT = { fontSize: 11, fill: K.fg };
type Series = { l: string; c: string; v: number[] };

const Legend = ({ items, dots }: { items: [string, string][]; dots?: boolean }) => (
  <div className="absolute right-0 left-0 flex justify-center gap-2.5 text-[12px] leading-[18px]" style={{ bottom: 5 }}>
    {items.map(([l, c]) => (
      <span key={l} className="flex items-center gap-1" style={{ color: c }}>
        <span style={{ width: 14, height: dots ? 14 : 10.5, borderRadius: dots ? 99 : 0, background: c }} />
        {l}
      </span>
    ))}
  </div>
);

/** Horizontal bars, one band per name. */
function Bars({ names, series, w = 1016, h, left = 120, stacked, colors, max }: { names: string[]; series: Series[]; w?: number; h: number; left?: number; stacked?: boolean; colors?: string[]; max?: number }) {
  const x0 = 5 + left;
  const x1 = w - 5;
  const legend = !colors;
  const y1 = h - (legend ? 53 : 35);
  const top = max ?? Math.max(...names.map((_, i) => (stacked ? series.reduce((a, s) => a + s.v[i], 0) : Math.max(...series.map((s) => s.v[i])))));
  const ticks = axis(top);
  const px = (v: number) => (v / ticks[4]) * (x1 - x0);
  const band = (y1 - 5) / names.length;
  const n = stacked ? 1 : series.length;
  const bh = Math.min(colors ? 26 : 99, Math.floor((band * 0.8 - (n - 1) * 4) / n));
  return (
    <div className="relative" style={{ height: h }}>
      <svg width={w} height={h} className="block overflow-visible">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x0 + px(t)} x2={x0 + px(t)} y1={5} y2={y1} {...GRID} />
            <line x1={x0 + px(t)} x2={x0 + px(t)} y1={y1} y2={y1 + 6} stroke={K.muted} />
            <text x={x0 + px(t)} y={y1 + 18} textAnchor="middle" {...TXT}>
              {t}
            </text>
          </g>
        ))}
        {names.map((l, i) => {
          const mid = 5 + band * (i + 0.5);
          let x = x0;
          return (
            <g key={l}>
              <line x1={x0 - 6} x2={x0} y1={mid} y2={mid} stroke={K.muted} />
              <text x={x0 - 8} y={mid + 4} textAnchor="end" {...TXT}>
                {l}
              </text>
              <g style={{ transformOrigin: `${x0}px 0`, animation: 'rp-x .9s cubic-bezier(.3,.9,.4,1)' }}>
                {series.map((s, j) => {
                  const at0 = x;
                  if (stacked) x += px(s.v[i]);
                  const y = stacked ? mid - bh / 2 : mid - (n * bh + (n - 1) * 4) / 2 + j * (bh + 4);
                  return <rect key={s.l} x={at0} y={y} width={px(s.v[i])} height={bh} rx={stacked ? 0 : 3} fill={colors ? colors[i] : s.c} />;
                })}
              </g>
            </g>
          );
        })}
        <path d={`M ${x0} 5 V ${y1} H ${x1}`} fill="none" stroke={K.muted} />
      </svg>
      {legend && <Legend items={series.map((s) => [s.l, s.c])} />}
    </div>
  );
}

/** Upright bars, one band per name. */
function Columns({ names, series }: { names: string[]; series: Series[] }) {
  const [x0, x1, y1] = [65, 491, 147];
  const ticks = axis(Math.max(...series.flatMap((s) => s.v)));
  const py = (v: number) => (v / ticks[4]) * (y1 - 5);
  const band = (x1 - x0) / names.length;
  const bw = Math.floor((band * 0.8 - 4) / 2);
  return (
    <div className="relative" style={{ height: 200 }}>
      <svg width={496} height={200} className="block">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x0} x2={x1} y1={y1 - py(t)} y2={y1 - py(t)} {...GRID} />
            <line x1={x0 - 6} x2={x0} y1={y1 - py(t)} y2={y1 - py(t)} stroke={K.muted} />
            <text x={x0 - 8} y={y1 - py(t) + 4} textAnchor="end" {...TXT}>
              {t}
            </text>
          </g>
        ))}
        {names.map((l, i) => {
          const mid = x0 + band * (i + 0.5);
          return (
            <g key={l}>
              <line x1={mid} x2={mid} y1={5} y2={y1} {...GRID} />
              <line x1={mid} x2={mid} y1={y1} y2={y1 + 6} stroke={K.muted} />
              <text x={mid} y={y1 + 18} textAnchor="middle" {...TXT}>
                {l}
              </text>
              {series.map((s, j) => (
                <rect key={s.l} x={mid - bw - 2 + j * (bw + 4)} y={y1 - py(s.v[i])} width={bw} height={py(s.v[i])} rx={3} fill={s.c} style={{ transformOrigin: `0 ${y1}px`, animation: 'rp-y .9s cubic-bezier(.3,.9,.4,1)' }} />
              ))}
            </g>
          );
        })}
        <path d={`M ${x0} 5 V ${y1} H ${x1}`} fill="none" stroke={K.muted} />
      </svg>
      <Legend items={series.map((s) => [s.l, s.c])} />
    </div>
  );
}

/** Pie (inner 0) or donut, anticlockwise from three o'clock like the app's charts. */
function Pie({ parts, inner, outer, labels }: { parts: [string, number, string][]; inner: number; outer: number; labels?: boolean }) {
  const all = parts.reduce((a, p) => a + p[1], 0);
  const cy = labels ? 100 : 91;
  const r = (inner + outer) / 2;
  let done = 0;
  return (
    <div className="relative" style={{ height: 200 }}>
      <svg width={496} height={200} className="block">
        <g transform={`translate(248 ${cy}) scale(1 -1)`}>
          {parts.map(([l, v, c]) => {
            const from = (done / all) * 360;
            done += v;
            if (!inner) {
              // A full wedge: a thick stroke would leave a notch at the centre.
              const p = (deg: number) => `${outer * Math.cos((deg * Math.PI) / 180)} ${outer * Math.sin((deg * Math.PI) / 180)}`;
              const sweep = (v / all) * 360;
              return <path key={l} d={`M 0 0 L ${p(from)} A ${outer} ${outer} 0 ${sweep > 180 ? 1 : 0} 1 ${p(from + sweep)} Z`} fill={c} style={{ animation: 'svc-fade .7s ease-out' }} />;
            }
            return <circle key={l} r={r} fill="none" stroke={c} strokeWidth={outer - inner} pathLength={100} strokeDasharray={`${(v / all) * 100} 100`} transform={`rotate(${from})`} style={{ animation: 'rp-pie .9s ease-out' }} />;
          })}
        </g>
        {labels &&
          parts.map(([l, v, c], i) => {
            const mid = ((parts.slice(0, i).reduce((a, p) => a + p[1], 0) + v / 2) / all) * 2 * Math.PI;
            const cos = Math.cos(mid);
            return (
              <text key={l} x={248 + cos * (outer + 20)} y={cy - Math.sin(mid) * (outer + 20) + 4} textAnchor={cos >= 0 ? 'start' : 'end'} fontSize={14} fill={c}>
                {l} ({v})
              </text>
            );
          })}
      </svg>
      {!labels && <Legend dots items={parts.map((p) => [p[0], p[2]])} />}
    </div>
  );
}

const Title = ({ children }: { children: ReactNode }) => <div className="mb-3 text-[14px] leading-5 font-semibold">{children}</div>;
const Tile = ({ l, v }: { l: string; v: ReactNode }) => (
  <div className="h-[75px] flex-1 rounded-lg border px-4 pt-3" style={{ ...line, background: CARD }}>
    <div className="text-[11px] leading-[17px] tracking-[.025em] uppercase" style={muted}>
      {l}
    </div>
    <div className="mt-1 text-[20px] leading-7 font-semibold">{v}</div>
  </div>
);
const Tiles = ({ items }: { items: [string, ReactNode][] }) => (
  <div className="flex gap-3">
    {items.map(([l, v]) => (
      <Tile key={l} l={l} v={v} />
    ))}
  </div>
);
const Filters = () => (
  <div className="flex items-center text-[12px] font-medium" style={muted}>
    <span className="w-[106px]">Filter by Program</span>
    <span className="mr-3 flex h-10 w-[200px] items-center justify-between rounded-md border bg-white px-4 text-[14px] font-normal" style={line}>
      All Programs <ChevronsUpDown size={15} strokeWidth={1.75} />
    </span>
    <span className="w-[111px]">Filter by Category</span>
    <span className="flex h-10 w-[200px] items-center justify-between rounded-md border bg-white px-3 text-[14px] font-normal" style={{ ...line, color: K.fg }}>
      All Categories <ChevronDown size={15} strokeWidth={1.75} style={muted} />
    </span>
  </div>
);
/** Table with the app's own column positions, measured from the card's left edge. */
function Table({ cols, rows }: { cols: [string, number, string?][]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-lg border text-[14px]" style={{ ...line, background: CARD }}>
      <div className="relative h-9 border-b" style={{ ...line, background: K.soft }}>
        {cols.map(([l, x]) => (
          <span key={l} className="absolute top-[10px] text-[11px] leading-4 font-medium tracking-[.025em] uppercase" style={{ left: x, ...muted }}>
            {l}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={i} className="relative h-[37px] border-b last:border-b-0" style={line}>
          {r.map((c, j) => (
            <span key={j} className="absolute top-2 leading-5" style={{ left: cols[j][1], color: cols[j][2], fontWeight: j === 0 || (cols[j][2] && cols[j][2] !== K.danger) ? 500 : 400 }}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
const Half = ({ a, b }: { a: ReactNode; b: ReactNode }) => (
  <div className="flex gap-6">
    <div className="w-[496px]">{a}</div>
    <div className="w-[496px]">{b}</div>
  </div>
);

const money = (n: number) => `$${n}`;
const TREND: [string, number][] = [
  ['12-02', 1800],
  ['12-06', 2600],
  ['12-10', 2200],
  ['12-15', 3900],
  ['12-19', 3400],
  ['12-23', 4500],
];
const rate = (a: number, b: number) => `${Math.round((a / b) * 100)}%`;

function Revenue() {
  const x = (i: number) => 65 + (946 / (TREND.length - 1)) * i;
  const y = (v: number) => 165 - (v / 6000) * 160;
  // Smooth line through the points, level at every point's midpoint.
  const path = TREND.map(([, v], i) => (i ? `C ${(x(i - 1) + x(i)) / 2} ${y(TREND[i - 1][1])} ${(x(i - 1) + x(i)) / 2} ${y(v)} ${x(i)} ${y(v)}` : `M ${x(0)} ${y(v)}`)).join(' ');
  return (
    <>
      <Tiles
        items={[
          ['Total Revenue', money(18400)],
          ['Invoice Revenue', money(12900)],
          ['Service Revenue', money(5500)],
          ['Outstanding', money(3200)],
        ]}
      />
      <div>
        <Title>Revenue Trend</Title>
        <svg width={1016} height={200} className="block">
          {[0, 1500, 3000, 4500, 6000].map((t) => (
            <g key={t}>
              <line x1={65} x2={1011} y1={y(t)} y2={y(t)} {...GRID} />
              <text x={57} y={y(t) + 4} textAnchor="end" {...TXT}>
                ${t}
              </text>
            </g>
          ))}
          {TREND.map(([d], i) => (
            <g key={d}>
              <line x1={x(i)} x2={x(i)} y1={5} y2={165} {...GRID} />
              <text x={x(i)} y={183} textAnchor={i === TREND.length - 1 ? 'end' : 'middle'} {...TXT}>
                {d}
              </text>
            </g>
          ))}
          <path d="M 65 5 V 165 H 1011" fill="none" stroke={K.muted} />
          <path d={`${path} V 165 H 65 Z`} fill={BLUE} opacity={0.08} />
          <path d={path} fill="none" stroke={BLUE} strokeWidth={2} pathLength={100} strokeDasharray="100 100" style={{ animation: 'rp-pie 1.1s ease-out' }} />
        </svg>
      </div>
      <div>
        <Title>Invoice by Status</Title>
        <Pie
          labels
          inner={0}
          outer={70}
          parts={[
            ['Paid', 14, GREEN],
            ['Unpaid', 5, AMBER],
            ['Overdue', 2, RED],
          ]}
        />
      </div>
      <div>
        <Title>Top Clients</Title>
        <Table
          cols={[
            ['Client', 12],
            ['Total Paid', 928],
          ]}
          rows={[
            ['Emma Davis', '$8,200.00'],
            ['Liam Carter', '$4,700.00'],
          ]}
        />
      </div>
    </>
  );
}

function Health() {
  const bar = (l: string, v: number, c: string) => (
    <div className="text-[14px] leading-5">
      <div className="mb-1 flex justify-between">
        {l}
        <span className="font-semibold" style={{ color: c }}>
          {v}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full" style={{ background: K.line }}>
        <div className="h-full origin-left rounded-full" style={{ width: `${v}%`, background: c, animation: 'rp-x .9s ease-out' }} />
      </div>
    </div>
  );
  return (
    <>
      <Filters />
      <Tiles
        items={[
          ['Total Projects', 6],
          ['Completed', 2],
          ['Overdue', 0],
          ['Completion Rate', '33%'],
        ]}
      />
      <Half
        a={
          <>
            <Title>Status Breakdown</Title>
            <Pie
              labels
              inner={0}
              outer={75}
              parts={[
                ['Completed', 2, GREEN],
                ['Working', 3, BLUE],
                ['Draft', 1, SLATE],
              ]}
            />
          </>
        }
        b={
          <>
            <Title>On-Time Delivery Rate</Title>
            <div className="flex flex-col gap-3 pt-2">
              {bar('On-Time Delivery', 100, GREEN)}
              {bar('Completion Rate', 33, BLUE)}
            </div>
          </>
        }
      />
      <div>
        <Title>By Program</Title>
        <div className="rounded-lg border p-4" style={{ ...line, background: CARD }}>
          <Bars
            stacked
            w={982}
            h={140}
            left={130}
            names={['No program']}
            max={8}
            series={[
              { l: 'Completed', c: '#21C45D', v: [2] },
              { l: 'Working', c: P, v: [3] },
              { l: 'Draft', c: K.muted, v: [1] },
              { l: 'Archived', c: AMBER, v: [0] },
            ]}
          />
        </div>
      </div>
    </>
  );
}

function Completion() {
  const w = WORK['This Month'];
  return (
    <>
      <Filters />
      <Tiles
        items={[
          ['Tasks', 63],
          ['Completed', 47],
          ['Overdue', 5],
          ['Completion Rate', '74.6%'],
        ]}
      />
      <Half
        a={
          <>
            <Title>Task Status Overview</Title>
            <Pie
              inner={50}
              outer={75}
              parts={[
                ['Completed', 47, GREEN],
                ['Overdue', 5, RED],
                ['Remaining', 11, SLATE],
              ]}
            />
          </>
        }
        b={
          <>
            <Title>By Priority</Title>
            <Columns
              names={['Low', 'Medium', 'High', 'Urgent']}
              series={[
                { l: 'Total', c: BLUE, v: [14, 28, 15, 6] },
                { l: 'Completed', c: GREEN, v: [11, 21, 11, 4] },
              ]}
            />
          </>
        }
      />
      <div>
        <Title>By Assignee</Title>
        <Bars
          h={240}
          left={100}
          names={TEAM}
          series={[
            { l: 'Total', c: BLUE, v: w.map((r) => r[0]) },
            { l: 'Completed', c: GREEN, v: w.map((r) => r[1]) },
            { l: 'Overdue', c: RED, v: w.map((r) => r[2]) },
          ]}
        />
      </div>
    </>
  );
}

function Members({ period }: { period: Period }) {
  const w = WORK[period];
  return (
    <>
      <Filters />
      <div className="w-[502px]">
        <Tile l="Total Members" v={4} />
      </div>
      <div>
        <Title>Completed vs Overdue by Member</Title>
        <Bars
          h={200}
          names={TEAM}
          series={[
            { l: 'Completed', c: GREEN, v: w.map((r) => r[1]) },
            { l: 'Overdue', c: RED, v: w.map((r) => r[2]) },
          ]}
        />
      </div>
      <div>
        <Title>Hours Logged by Member</Title>
        <Bars h={160} names={TEAM} colors={[BLUE, '#8B5CF6', '#06B6D4', AMBER]} series={[{ l: 'Hours', c: BLUE, v: w.map((r) => r[3]) }]} />
      </div>
      <div>
        <Title>Member Details</Title>
        <Table
          cols={[
            ['Member', 12],
            ['Tasks Total', 218],
            ['Completed', 427, K.ok],
            ['Overdue', 622, K.danger],
            ['Rate', 784],
            ['Hours', 893],
          ]}
          rows={w.map((r, i) => [TEAM[i], r[0], r[1], r[2], rate(r[1], r[0]), `${r[3]} hrs`])}
        />
      </div>
    </>
  );
}

function TeamPerf() {
  const w = WORK['This Year'];
  const deals = [3, 2, 1, 5];
  const tickets = [14, 9, 22, 17];
  return (
    <>
      <div>
        <Title>Performance Overview per Member</Title>
        <Bars
          h={220}
          names={TEAM}
          series={[
            { l: 'Tasks', c: GREEN, v: w.map((r) => r[1]) },
            { l: 'Deals Won', c: BLUE, v: deals },
            { l: 'Tickets', c: AMBER, v: tickets },
          ]}
        />
      </div>
      <div>
        <Title>Hours Tracked per Member</Title>
        <Bars h={160} left={130} names={TEAM} colors={[BLUE, GREEN, AMBER, RED]} series={[{ l: 'Hours', c: BLUE, v: w.map((r) => r[3]) }]} />
      </div>
      <div>
        <Title>Team Performance Details</Title>
        <Table
          cols={[
            ['Member', 12],
            ['Tasks Done', 328, K.ok],
            ['Leads Conv.', 458],
            ['Deals Won', 593, K.info],
            ['Value Won', 717],
            ['Tickets', 842],
            ['Hours', 940],
          ]}
          rows={w.map((r, i) => [TEAM[i], r[1], [4, 3, 2, 7][i], deals[i], ['$24,000', '$15,500', '$6,000', '$38,200'][i], tickets[i], r[3]])}
        />
      </div>
    </>
  );
}

function Workload() {
  const load = [
    [26, 22, 41, 20],
    [6, 3, 12, 7],
    [4, 5, 2, 9],
  ];
  return (
    <>
      <div>
        <Title>Workload Distribution per Member</Title>
        <Bars
          stacked
          h={220}
          names={TEAM}
          series={[
            { l: 'Tasks', c: BLUE, v: load[0] },
            { l: 'Tickets', c: AMBER, v: load[1] },
            { l: 'Leads', c: GREEN, v: load[2] },
          ]}
        />
      </div>
      <div>
        <Title>Total Workload per Member</Title>
        <Bars h={160} left={130} names={TEAM} colors={[BLUE, GREEN, AMBER, RED]} series={[{ l: 'Total', c: BLUE, v: TEAM.map((_, i) => load.reduce((a, l) => a + l[i], 0)) }]} />
      </div>
    </>
  );
}

type RepSt = { item: string; group: string | null; period: Period; menu: boolean; y: number; q: string; focus: boolean; dlg: boolean; name: string; nameOn: boolean; pin: boolean; saved: boolean; busy: boolean };
const REP0: RepSt = { item: 'Revenue Summary', group: 'Finance', period: 'This Month', menu: false, y: 0, q: '', focus: false, dlg: false, name: '', nameOn: false, pin: false, saved: false, busy: false };
const REP_END: RepSt = { ...REP0, item: 'Team Performance', group: 'Team', period: 'This Year' };
const SAVED = 'Team workload check';

function Library({ s }: { s: RepSt }) {
  const q = s.q.length > 2 ? s.q.toLowerCase() : '';
  const groups = LIB.map(([g, items]) => [g, q ? items.filter((i) => i.toLowerCase().includes(q)) : items] as const).filter(([, items]) => !q || items.length);
  return (
    <At x={288} y={73} w={256} h={825} className="flex flex-col border-r" style={line}>
      <div className="border-b px-3 pt-3 pb-3" style={line}>
        <div className="mb-3 flex items-center justify-between px-1 text-[14px] leading-5 font-semibold">
          Reports
          <PanelLeftClose size={16} strokeWidth={1.75} style={muted} />
        </div>
        <div data-t="r-search" className="flex h-8 items-center gap-2 rounded-md border bg-white px-2.5 text-[14px]" style={{ borderColor: s.focus ? P : K.line, boxShadow: INPUT_SHADOW }}>
          <Search size={14} strokeWidth={1.75} style={muted} />
          <span className="flex-1">
            {s.q || (s.focus ? '' : <span style={muted}>Search reports...</span>)}
            <Caret on={s.focus} />
          </span>
          {s.q && (
            <span data-t="r-clear">
              <X size={14} strokeWidth={1.75} style={muted} />
            </span>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-hidden py-2">
        {s.saved && (
          <div className="mb-2" style={{ animation: 'svc-in .3s ease-out' }}>
            <div className="px-4 py-1.5 text-[11px] leading-[17px] font-semibold tracking-[.05em] uppercase" style={muted}>
              Saved Reports
            </div>
            <div className="mx-2 flex items-center px-2 py-1.5 text-[13px] leading-5">
              <Pin size={12} strokeWidth={2} className="mr-1.5" style={{ color: P }} />
              {SAVED}
            </div>
            <div className="mt-2 border-t" style={line} />
          </div>
        )}
        {groups.map(([g, items]) => {
          const open = !!q || s.group === g;
          return (
            <div key={g}>
              <div data-t={`rg-${g}`} className="flex h-[30px] items-center px-4 text-[12px] font-semibold tracking-[.05em] uppercase" style={muted}>
                <span className="flex-1">{g}</span>
                {!q && (open ? <ChevronDown size={12} /> : <ChevronRight size={12} />)}
              </div>
              {open && items.length > 0 && (
                <div className="px-2 pb-1" style={{ animation: 'svc-fade .25s ease-out' }}>
                  {items.map((i) => {
                    const on = i === s.item;
                    return (
                      <div key={i} data-t={`ri-${i}`} className="mb-0.5 rounded-md px-2 py-1.5 text-[13px] leading-[19.5px] whitespace-nowrap" style={{ background: on ? pa(10) : undefined, color: on ? P : undefined, fontWeight: on ? 500 : 400 }}>
                        {i}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </At>
  );
}

function PeriodMenu({ value }: { value: Period }) {
  return (
    <At x={1102} y={126} w={256} h={355} className="z-20 rounded-md border p-2" style={{ ...POP, background: K.bg }}>
      {['Always', 'Today', 'This Week', 'This Month', 'This Year'].map((l) => (
        <div key={l} data-t={`per-${l}`} className="mb-0.5 flex h-9 items-center rounded px-3 text-[14px]" style={{ background: l === value ? K.soft : undefined, color: l === value ? P : undefined, fontWeight: l === value ? 500 : 400 }}>
          {l}
        </div>
      ))}
      <div className="mt-1.5 border-t pt-2 text-[12px] leading-[18px] font-medium" style={{ ...line, ...muted }}>
        <div className="mb-1.5 px-3">Custom Range</div>
        {[0, 1].map((i) => (
          <div key={i} className="mx-1 mb-1.5 flex h-8 items-center gap-6 rounded-md border bg-white px-3 text-[14px] font-normal" style={{ ...line, color: K.fg }}>
            mm/dd/yyyy <CalendarDays size={14} />
          </div>
        ))}
        <div className="mx-1 flex h-8 items-center justify-center rounded-md text-[14px]" style={{ background: P, color: K.onPri, opacity: 0.5 }}>
          Apply
        </div>
      </div>
    </At>
  );
}

function SaveDialog({ s }: { s: RepSt }) {
  return (
    <>
      <Overlay />
      <At x={576} y={305} w={448} h={346} className="z-30 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)', animation: 'svc-pop .2s ease-out' }}>
        <At x={398} y={16}>
          <X size={16} strokeWidth={1.75} />
        </At>
        <At x={24} y={22} className="text-[20px] leading-7 font-semibold">
          Save Report
        </At>
        <At x={24} y={72} className="text-[14px] leading-5 font-medium">
          Report Name
        </At>
        <At x={24} y={98} w={398} h={40} t="s-name" className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: s.nameOn ? P : K.line }}>
          {s.name || (s.nameOn ? '' : <span style={muted}>e.g. Q1 2026 Revenue</span>)}
          <Caret on={s.nameOn} />
        </At>
        <At x={24} y={158} className="text-[14px] leading-5 font-medium">
          Description (optional)
        </At>
        <At x={24} y={184} w={398} h={40} className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, ...muted }}>
          Short description...
        </At>
        <At x={24} y={241} t="s-pin" className="flex items-center gap-2 text-[14px] leading-5">
          <span className="flex h-[13px] w-[13px] items-center justify-center rounded-[2px] border" style={{ borderColor: s.pin ? P : '#767676', background: s.pin ? P : '#fff', color: K.onPri }}>
            {s.pin && <Check size={11} strokeWidth={3} />}
          </span>
          Pin this report
        </At>
        <At x={269} y={280} w={80} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={line}>
          Cancel
        </At>
        <At x={357} y={280} w={65} h={40} t="s-save" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: s.name && !s.busy ? 1 : 0.5 }}>
          {s.busy && <Spinner size={14} />}
          <span className={s.busy ? 'ml-1' : undefined}>Save</span>
        </At>
      </At>
    </>
  );
}

export function ProjectReportsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<RepSt>(REP_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<RepSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      const open = async (item: string) => {
        await click(`ri-${item}`, { travel: 500 });
        set({ item, y: 0 });
      };
      await k.wait(1700);
      // Project reports.
      await click('rg-Projects');
      set({ group: 'Projects' });
      await k.wait(600);
      await open('Project Health');
      await k.wait(1900);
      await open('Task Completion');
      await k.wait(2500);
      await open('Member Performance');
      await k.wait(1700);
      set({ y: 170 });
      await k.wait(1700);
      set({ y: 0 });
      await k.wait(500);
      // The whole year instead of the month.
      await click('r-period');
      set({ menu: true });
      await k.wait(700);
      await click('per-This Year', { travel: 450, dx: -40 });
      set({ menu: false, period: 'This Year' });
      await k.wait(1900);
      // Team reports.
      await click('rg-Projects', { travel: 600 });
      set({ group: null });
      await k.wait(350);
      await click('rg-Team', { travel: 500 });
      set({ group: 'Team' });
      await k.wait(600);
      await open('Team Performance');
      await k.wait(2700);
      // Find one by name.
      await click('r-search', { dx: -30 });
      set({ focus: true });
      await k.type((q) => set({ q }), 'workload', 90);
      await k.wait(500);
      await open('Team Workload Distribution');
      set({ focus: false });
      await k.wait(2300);
      // Save it, pinned.
      await click('r-save');
      set({ dlg: true });
      await k.wait(600);
      await click('s-name', { travel: 450, dx: -80 });
      set({ nameOn: true });
      await k.type((name) => set({ name }), SAVED, 45);
      await click('s-pin', { travel: 400 });
      set({ nameOn: false, pin: true });
      await k.wait(300);
      await click('s-save', { travel: 450 });
      set({ busy: true });
      await k.wait(800);
      set({ busy: false, dlg: false, saved: true });
      await k.wait(700);
      await click('r-clear', { travel: 700 });
      set({ q: '' });
      await k.wait(1100);
      await click('r-export');
      await k.wait(1800);
    },
    {
      reset: () => {
        setS(REP0);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(REP_END),
      loopDelay: 500,
    },
  );
  const range = s.period === 'This Year' ? '2026-01-01' : '2026-12-01';
  const btn = 'flex h-8 items-center gap-1.5 rounded-md border bg-white px-3 text-[14px] font-medium whitespace-nowrap';
  return (
    <div ref={ref}>
      <Stage shell="team" open={[]} crumbs={['Reports']} cur={cur}>
        <style>{'@keyframes rp-x{from{transform:scaleX(0)}to{transform:none}}@keyframes rp-y{from{transform:scaleY(0)}to{transform:none}}@keyframes rp-pie{from{stroke-dasharray:0 100}}'}</style>
        <Library s={s} />
        <At x={544} y={73} w={1056} h={64} className="flex items-center gap-2 border-b px-5" style={line}>
          <div className="flex-1 text-[14px] leading-5 font-semibold">
            {s.item}
            <div className="mt-0.5 text-[12px] leading-[18px] font-normal" style={muted}>
              {range} → 2026-12-31
            </div>
          </div>
          <span data-t="r-period" className={btn} style={line}>
            <CalendarDays size={16} strokeWidth={1.75} className="mr-0.5" />
            {s.period}
            <ChevronDown size={14} strokeWidth={1.75} className="ml-0.5" />
          </span>
          <span data-t="r-save" className={btn} style={line}>
            <Bookmark size={14} strokeWidth={1.75} />
            Save
          </span>
          <span data-t="r-export" className={btn} style={line}>
            <Download size={14} strokeWidth={1.75} />
            Export CSV
          </span>
        </At>
        <At x={544} y={137} w={1056} h={761} className="overflow-hidden">
          <div key={s.item + s.period} className="flex flex-col gap-6 p-5" style={{ ...scrolled(s.y) }}>
            {s.item === 'Revenue Summary' && <Revenue />}
            {s.item === 'Project Health' && <Health />}
            {s.item === 'Task Completion' && <Completion />}
            {s.item === 'Member Performance' && <Members period={s.period} />}
            {s.item === 'Team Performance' && <TeamPerf />}
            {s.item === 'Team Workload Distribution' && <Workload />}
          </div>
        </At>
        {s.menu && <PeriodMenu value={s.period} />}
        {s.dlg && <SaveDialog s={s} />}
      </Stage>
    </div>
  );
}
