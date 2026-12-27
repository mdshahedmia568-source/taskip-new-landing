'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BellRing, Calendar, CalendarClock, Check, ChevronDown, ChevronsUpDown, Clock, Columns3, CreditCard, Download, Filter, Headset, Info, TriangleAlert, X } from 'lucide-react';
import { CURSOR_HIDDEN, Caret, at, clickOn, useScript, type Script, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K, type IconT } from './ServiceAppScreens';
import { P, Stage, scrolled } from './PortalAppParts';
import { Board, ProjectHead } from './PortalAppScreens';
import { DropFiles } from './FormAppScreens';
import { Head, Overlay, POP, type Proj } from './ProjectAppScreens';
import { SITE, useCur, type Click } from './ProjectStepScreens';
import { APP, DateBox, FinanceTab, GROW, ITEMS, Menu, Panel, ProfitPage, VIEW, box, line, muted, usd, white, type Expense, type Finance, type Item, type View } from './ProfitAppScreens';

/*
 * "How Project Profitability Works in Taskip", steps 1 to 6, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: a project's Finance tab, its Billing & budget and
 * Access & client portal settings, the Add expense window, the Expenses page and the Profit page.
 * Projects, people and figures are samples.
 */

/* ── Shared ── */

type Tools = { k: Script; click: Click; point: (id: string, wait: number, dx?: number) => Promise<void>; el: HTMLDivElement | null; setCur: (c: CursorState) => void };

/** State, pointer and loop for one film. */
export function useFilm<S extends object>(start: S, end: S, run: (t: Tools, set: (p: Partial<S>) => void) => Promise<void>) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(end);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) =>
      run(
        {
          k,
          el: ref.current,
          setCur,
          click: (id, o) => clickOn(k, ref.current, setCur, id, o),
          point: async (id, wait, dx = 0) => {
            setCur({ ...at(ref.current, id, dx), down: false, shown: true });
            await k.wait(wait);
          },
        },
        set,
      ),
    {
      reset: () => {
        setS(start);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(end),
      loopDelay: 800,
    },
  );
  return { ref, s, cur };
}

/** Moves to an option in an open list, lights it and picks it. */
export async function choose({ k, click, point }: Tools, id: string, light: () => void) {
  await point(id, 550);
  light();
  await k.wait(250);
  await click(id, { travel: 50 });
}

const EVENT: Proj = { name: 'Event Planning', key: 'EP', status: 'Working', prio: 'Medium', pct: 58, dates: '09 Nov 2026 – 22 Jan 2027', lead: 'Olivia Reed', members: ['Noah Kim', 'Lucas Hart'], backlog: 3 };
const LANDING: Proj = { name: 'Landing Page', key: 'LP', status: 'Working', prio: 'Medium', pct: 82, dates: '16 Nov 2026 – 08 Jan 2027', lead: 'Olivia Reed', members: ['Lucas Hart'], backlog: 1 };

/* ── A project's settings ── */

/** A shield with a keyhole. */
const Shield: IconT = ({ size = 16, strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <circle cx="12" cy="10" r="1.6" />
    <path d="M12 11.6V15" />
  </svg>
);
const NAV: [string, IconT][] = [
  ['General', Info],
  ['Stages', Columns3],
  ['Access & client portal', Shield],
  ['Billing & budget', CreditCard],
  ['Time Tracking', Clock],
  ['Planning', CalendarClock],
  ['Notifications', BellRing],
  ['Client requests', Headset],
  ['Danger zone', TriangleAlert],
];
type Section = 'General' | 'Access & client portal' | 'Billing & budget';

const CARD: CSSProperties = { ...line, background: '#FBFAF9', boxShadow: '0 1px 2px rgba(0,0,0,.05)' };
const label = 'text-[12px] leading-[18px] font-medium whitespace-nowrap';

/** One settings card. Its children sit at the live page's coordinates, less the card's own top left corner. */
const Card = ({ title, sub, h, children }: { title: string; sub?: string; h: number; children: ReactNode }) => (
  <div className="absolute left-0 w-[1004px] rounded-xl border" style={{ ...CARD, height: h }}>
    <At x={-1} y={-1} w={1004} h={sub ? 82 : 56} className="border-b px-[21px] pt-[17px]" style={line}>
      <div className="text-[14.5px] leading-[21.75px] font-semibold">{title}</div>
      {sub && (
        <div className="mt-1.5 text-[14px] leading-5" style={muted}>
          {sub}
        </div>
      )}
    </At>
    {children}
  </div>
);

/** A labelled input or select. */
function Field({ x, y, w, l, v, ph, h = 36, kind, focus, t, hint }: { x: number; y: number; w: number; l: string; v?: string; ph?: string; h?: number; kind?: 'select' | 'updown' | 'date'; focus?: boolean; t?: string; hint?: string }) {
  const Arrow = kind === 'updown' ? ChevronsUpDown : ChevronDown;
  return (
    <>
      <At x={x} y={y} className={label}>
        {l}
      </At>
      <At x={x} y={y + 24} w={w} h={h} t={t} className={`flex items-center rounded-lg border bg-white px-3 ${h > 40 ? 'text-[14px] font-medium' : 'text-[13px]'}`} style={{ ...line, boxShadow: INPUT_SHADOW, color: v ? K.fg : K.muted }}>
        {kind === 'date' && <Calendar size={16} strokeWidth={2} className="mr-4 ml-1" style={{ color: K.fg }} />}
        <span className="flex-1 whitespace-nowrap">
          {v || (focus ? '' : ph)}
          {focus && <Caret />}
        </span>
        {(kind === 'select' || kind === 'updown') && <Arrow size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />}
      </At>
      {hint && (
        <At x={x} y={y + 62} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
          {hint}
        </At>
      )}
    </>
  );
}

const Switch = ({ on, y, t }: { on: boolean; y: number; t?: string }) => (
  <At x={938} y={y} w={44} h={24} t={t} className="rounded-full p-0.5 transition-colors duration-200" style={{ background: on ? P : K.line }}>
    <span className="block h-5 w-5 rounded-full shadow-md transition-transform duration-200" style={{ background: K.bg, transform: on ? 'translateX(20px)' : undefined }} />
  </At>
);

const SaveBar = ({ y }: { y: number }) => (
  <At x={-1} y={y} w={1004} h={57} className="flex items-center justify-end border-t px-5" style={line}>
    <span data-t="save" className="flex h-8 items-center rounded-md px-3 text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
      Save
    </span>
  </At>
);

function General({ p }: { p: Proj }) {
  return (
    <Card title="General" sub="Name, description, dates, tags and visibility." h={687}>
      <Field x={20} y={97} w={894} l="Project name" v={p.name} />
      <At x={926} y={97} className={label}>
        Key
      </At>
      <At x={926} y={121} w={56} h={36} className="flex items-center justify-center rounded-lg border text-[12.5px] font-semibold" style={{ ...line, background: K.soft }}>
        {p.key}
      </At>
      <At x={20} y={173} className={label}>
        Description
      </At>
      <At x={20} y={197} w={962} h={64} className="rounded-lg border px-3 py-2.5 text-[13px] leading-[21px]" style={line}>
        {p.name}
      </At>
      <Field x={20} y={277} w={231.5} l="Status" v={p.status} kind="select" />
      <Field x={263.5} y={277} w={231.5} l="Priority" v={p.prio} kind="select" />
      <Field x={507} y={277} w={231.5} l="Start Date" ph="Select a date" kind="date" />
      <Field x={750.5} y={277} w={231.5} l="End Date" ph="Select a date" kind="date" />
      <Field x={20} y={353} w={312.7} h={45} l="Select Tags" ph="Select Tags" kind="updown" />
      <Field x={344.7} y={353} w={312.7} h={45} l="Select Category" ph="Select Category" kind="updown" />
      <Field x={669.3} y={353} w={312.7} h={45} l="Program" ph="No program" kind="updown" />
      <At x={20} y={438} className={label}>
        Visibility
      </At>
      {[
        ['Public', 'Everyone in your workspace can find and access this project. Visible to all users'],
        ['Private', 'Only project members can find and access this project.'],
      ].map(([l, d], i) => (
        <At key={l} x={20} y={468 + i * 50} className="flex gap-2.5 whitespace-nowrap">
          <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: P }}>
            {i === 1 && <span className="h-2.5 w-2.5 rounded-full" style={{ background: P }} />}
          </span>
          <span>
            <span className="block text-[14px] leading-5 font-medium">{l}</span>
            <span className="mt-0.5 block text-[12px] leading-[18px]" style={muted}>
              {d}
            </span>
          </span>
        </At>
      ))}
      <At x={20} y={574} className={label}>
        Show task prefix
      </At>
      <At x={20} y={594} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
        Show keys like TTM-5 on this project&apos;s tasks everywhere. Turn off to hide them.
      </At>
      <Switch on y={574} />
      <SaveBar y={628} />
    </Card>
  );
}

/** What happens when the budget is reached, with the line shown under the choice. */
export const LIMITS = {
  'Hard limit': 'Time can no longer be tracked once the budget is reached.',
  'Limited overrun': 'Time can go over the budget by the percent below, then stops.',
  'Warn only': 'Time is never stopped. People are told as the budget is used up.',
};
export type Limit = keyof typeof LIMITS;
export type Bill = { type: string; rate: string; cost: string; contract: string; menu: boolean; hot: string | null; focus: 'cost' | 'contract' | 'hours' | 'amount' | null; hours: string; amount?: string; limit: Limit; lMenu: boolean };
export const BILL: Bill = { type: 'Hourly', rate: '75', cost: '', contract: '', menu: false, hot: null, focus: null, hours: '', limit: 'Hard limit', lMenu: false };
const TYPES = ['Hourly', 'Fixed Price', 'Retainer', 'Non-billable', 'Internal'];
const soft: CSSProperties = { background: 'rgba(242,241,237,.3)' };
const cap = 'text-[11.5px] leading-[17.25px] font-semibold tracking-[.03em] uppercase';

function Billing({ b }: { b: Bill }) {
  return (
    <Card title="Billing & budget" h={946}>
      <At x={20} y={71} className={cap} style={muted}>
        Billing
      </At>
      <At x={20} y={100} w={962} h={449} className="rounded-lg" style={soft} />
      <Field x={34} y={118.5} w={459} l="Billing Type" v={b.type} kind="select" t="btype" />
      <Field x={509} y={114} w={459} h={45} l="Currency" v="🇺🇸 United States dollar (USD) ($)" kind="updown" />
      <Field x={34} y={195} w={459} l="Billable Rate (per hour)" v={b.rate} ph="Leave blank to inherit" />
      <Field x={509} y={195} w={459} l="Cost Rate (per hour)" v={b.cost} ph="Leave blank to inherit" focus={b.focus === 'cost'} t="cost" />
      <Field x={34} y={267} w={934} l="Contract value (USD)" v={b.contract} ph="Not set" focus={b.focus === 'contract'} t="contract" hint="What the client agreed to pay. It is compared with what is invoiced and paid, and is not the budget cap." />
      <Field x={34} y={359} w={934} l="Billing Profile" v="None — use project rate only" kind="select" hint="Provides a default billable/cost rate when this project doesn't set its own." />
      <At x={34} y={457} className="text-[14px] leading-5 font-medium whitespace-nowrap">
        Billable by default
        <span className="mt-0.5 block text-[12px] leading-[18px] font-normal" style={muted}>
          Tasks and time entries are billable unless overridden.
        </span>
      </At>
      <At x={-14} y={0}>
        <Switch on y={465} />
      </At>
      <At x={891.6} y={515} t="save-billing" className="text-[14px] leading-5 font-medium whitespace-nowrap" style={{ color: P }}>
        Save billing
      </At>
      <At x={20} y={573} w={962} h={1} style={{ background: K.line }} />
      <At x={20} y={598} className={cap} style={muted}>
        Budget
      </At>
      <At x={20} y={627} w={962} h={301} className="rounded-lg" style={soft} />
      <Field x={34} y={641} w={461} l="Maximum hours" v={b.hours} ph="No limit" focus={b.focus === 'hours'} t="hours" />
      <Field x={507} y={641} w={461} l="Maximum billable amount" v={b.amount} ph="No limit" focus={b.focus === 'amount'} t="amount" />
      <At x={34} y={713} className={label}>
        Alert thresholds
      </At>
      <At x={34} y={737} w={64} h={24} className="flex items-center rounded-full border bg-white px-3 text-[11.5px]" style={{ ...line, ...muted }}>
        + Add
      </At>
      <At x={34} y={767} className="flex gap-3 text-[11.5px] leading-[17.25px] underline underline-offset-2" style={muted}>
        <span>50%</span>
        <span>80%</span>
        <span>100%</span>
      </At>
      <Field x={34} y={796} w={461} l="When the budget is reached" v={b.limit} kind="select" t="limit" />
      {b.limit === 'Limited overrun' && <Field x={507} y={796} w={461} l="Allowed overrun (%)" v="10" />}
      <At x={34} y={864} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
        {LIMITS[b.limit]}
      </At>
      <At x={884} y={894} t="save-budget" className="text-[14px] leading-5 font-medium whitespace-nowrap" style={{ color: P }}>
        Save budget
      </At>
      {b.lMenu && (
        <At x={34} y={860} w={463} className="z-20 rounded-md border p-1" style={POP}>
          {(Object.keys(LIMITS) as Limit[]).map((l) => (
            <div key={l} data-t={`l-${l}`} className="relative flex h-8 items-center rounded pl-8 text-[14px] leading-5" style={{ background: (b.hot ?? b.limit) === l ? '#EEECE8' : undefined }}>
              {b.limit === l && <Check size={16} strokeWidth={2} className="absolute" style={{ left: 7 }} />}
              {l}
            </div>
          ))}
        </At>
      )}
      {b.menu && (
        <At x={34} y={182} w={461} className="z-20 rounded-md border p-1" style={POP}>
          {TYPES.map((l) => (
            <div key={l} data-t={`bt-${l}`} className="relative flex h-8 items-center rounded pl-8 text-[14px] leading-5" style={{ background: (b.hot ?? b.type) === l ? '#EEECE8' : undefined }}>
              {b.type === l && <Check size={16} strokeWidth={2} className="absolute" style={{ left: 7 }} />}
              {l}
            </div>
          ))}
        </At>
      )}
    </Card>
  );
}

const Row = ({ y, l, d, on, pick, first, t }: { y: number; l: string; d: string; on?: boolean; pick?: string; first?: boolean; t?: string }) => (
  <>
    {!first && <At x={20} y={y} w={962} h={1} style={{ background: K.line }} />}
    <At x={20} y={y + 15.5} className="text-[14px] leading-5 font-medium whitespace-nowrap">
      {l}
      <span className="mt-0.5 block text-[12px] leading-[18px] font-normal" style={muted}>
        {d}
      </span>
    </At>
    {pick ? (
      <At x={772} y={y + 19} w={210} h={32} className="flex items-center justify-between rounded-md border bg-white px-3 text-[12px]" style={line}>
        {pick}
        <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
      </At>
    ) : (
      <Switch on={!!on} y={y + 23} t={t} />
    )}
  </>
);

function Access({ shared }: { shared: boolean }) {
  return (
    <Card title="Access & client portal" sub="Control what clients and team members can do on this project." h={1090}>
      <Row first y={96} l="Show time details to client" d="Clients can see logged hours and time entries in the client portal." on />
      <Row y={165} l="Clients can create tasks" d="Clients can add new tasks directly." on />
      <Row y={234} l="Team members can create tasks" d="Members can add new tasks, not just leads and admins." on />
      <At x={20} y={319} className="text-[14px] leading-5 font-semibold whitespace-nowrap">
        Team member permissions
        <span className="mt-0.5 block text-[12px] leading-[18px] font-normal" style={muted}>
          Admins, managers and project leads can always do all of these.
        </span>
      </At>
      <Row first y={366} l="Drag and drop" d="Move task cards between stages on the board, and re-assign them by dragging." pick="Their own tasks" />
      <Row y={435} l="Change status" d="Change a task's status from the card or the task." pick="Their own tasks" />
      <Row y={504} l="Change priority" d="Change a task's priority." pick="Managers and leads only" />
      <At x={20} y={589} className="text-[14px] leading-5 font-semibold">
        Client portal
      </At>
      <Row first y={616} l="Show new tasks to clients by default" d="New tasks are visible to clients in the portal unless changed on the task." on />
      <Row y={685} l="Show health to client" d="Clients can see the project health score in the client portal." />
      <Row y={754} l="Show finances to client" d="Clients can see what is planned, invoiced and collected on this project. Costs, time spent and profit are never shown." on={shared} t="finances" />
      <Row y={823} l="Let clients submit requests" d="Clients can submit feedback, bugs, and change requests through the client portal." on />
      <At x={20} y={892} w={962} h={1} style={{ background: K.line }} />
      <At x={20} y={907.5} className="text-[14px] leading-5 font-medium whitespace-nowrap">
        Clients can submit
        <span className="mt-0.5 block text-[12px] leading-[18px] font-normal" style={muted}>
          Choose which request types clients can pick from when submitting a request.
        </span>
        <span className="mt-2 flex gap-4 font-normal">
          {['Feedback', 'Bug', 'Change request'].map((l) => (
            <span key={l} className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded" style={{ background: P, color: K.onPri }}>
                <Check size={14} strokeWidth={2} />
              </span>
              {l}
            </span>
          ))}
        </span>
        <span className="mt-2 block text-[12px] leading-[18px] font-normal" style={muted}>
          At least one type must stay selected.
        </span>
      </At>
      <SaveBar y={1031} />
    </Card>
  );
}

export function SettingsTab({ p, at: section, y = 0, bill = BILL, shared = false }: { p: Proj; at: Section; y?: number; bill?: Bill; shared?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      {NAV.map(([l, I], i) => (
        <At key={l} x={316} y={227 + i * 41.5} w={224} h={37.5} t={`nav-${l}`} className="flex items-center gap-2 rounded-lg border px-3 text-[13px]" style={section === l ? { ...CARD, fontWeight: 500 } : { borderColor: 'transparent', color: l === 'Danger zone' ? 'rgba(239,68,68,.7)' : K.muted }}>
          <I size={16} strokeWidth={2} />
          {l}
        </At>
      ))}
      <At x={556} y={187} w={1020} h={769} className="overflow-hidden">
        <div key={section} className="absolute" style={{ left: 8, top: section === 'General' ? 24 : 0, animation: 'svc-fade .25s ease-out' }}>
          <div style={scrolled(y)}>
            {section === 'General' && <General p={p} />}
            {section === 'Billing & budget' && (
              <>
                <Billing b={bill} />
                {/* Only the top of the next card is ever in view. */}
                <At x={0} y={970}>
                  <Card title="Time tracking" h={301}>
                    {null}
                  </Card>
                </At>
              </>
            )}
            {section === 'Access & client portal' && <Access shared={shared} />}
          </div>
        </div>
      </At>
      <Head p={p} tab="Settings" more />
    </div>
  );
}

/** From the Finance tab to Billing & budget in the settings. */
async function toBilling({ k, click }: Tools, set: (p: { more?: boolean; page?: 'settings'; at?: Section; y?: number }) => void) {
  await click('more', { travel: 800 });
  set({ more: true });
  await k.wait(600);
  await click('tab-Settings', { travel: 700 });
  set({ page: 'settings', at: 'General', y: 0 });
  await k.wait(900);
  await click('nav-Billing & budget', { travel: 800 });
  set({ at: 'Billing & budget' });
  await k.wait(900);
}

/* ── 1. The Finance tab ── */

const APP_BUDGET: Finance = {
  rev: 18000,
  labor: 11700,
  inv: 16000,
  paid: 13000,
  planned: 40000,
  team: [
    ['Noah Kim', 131, 6400, 98],
    ['Lucas Hart', 109, 5300, 98],
  ],
  costed: 98,
  budget: { hours: 240, maxHours: 500, max: 40000 },
};
const LANDING_FINANCE: Finance = { rev: 2000, labor: 2600, inv: 2000, paid: 2000, team: [['Lucas Hart', 54, 2600, 98]], costed: 98 };
const WITH_LOSS: Item[] = [
  ...ITEMS.slice(0, 5).map((i) => (i.name === APP ? { ...i, used: 48, planned: 40000 } : i)),
  { name: LANDING.name, type: 'Fixed price', all: { rev: 2000, cost: 2600, inv: 2000 }, quarter: { rev: 2000, cost: 2600, inv: 2000 }, up: 0 },
];
type FinSt = { page: 'profit' | 'app' | 'landing'; y: number };

export function ProfitFinanceScreen() {
  const { ref, s, cur } = useFilm<FinSt>({ page: 'profit', y: 0 }, { page: 'app', y: 0 }, async ({ k, click }, set) => {
    await k.wait(1400);
    await click(`open-${APP}`, { travel: 850 });
    set({ page: 'app' });
    await k.wait(3400);
    set({ y: 262 });
    await k.wait(3000);
    // The one that loses money.
    set({ page: 'profit', y: 0 });
    await k.wait(700);
    set({ y: 88 });
    await k.wait(900);
    await click(`open-${LANDING.name}`, { travel: 850 });
    set({ page: 'landing', y: 0 });
    await k.wait(3400);
  });
  const name = s.page === 'app' ? APP : LANDING.name;
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.page === 'profit' ? ['Projects'] : ['Projects', name]} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'profit' && <ProfitPage v={{ ...VIEW, y: s.y }} items={WITH_LOSS} />}
        {s.page === 'app' && <FinanceTab y={s.y} d={APP_BUDGET} />}
        {s.page === 'landing' && <FinanceTab y={s.y} p={LANDING} d={LANDING_FINANCE} />}
      </Stage>
    </div>
  );
}

/* ── 2. The billing type ── */

const SITE_TEAM: Finance['team'] = [
  ['Noah Kim', 74, 3700, 98],
  ['Lucas Hart', 54, 2550, 98],
];
/** 128 hours at 75 before; what was invoiced once the project is fixed price. */
const SITE_HOURLY: Finance = { rev: 9600, labor: 6250, inv: 12000, paid: 9000, team: SITE_TEAM, costed: 98 };
const SITE_FIXED: Finance = { ...SITE_HOURLY, rev: 12000, planned: 14000 };
type BillSt = { page: 'finance' | 'settings'; more: boolean; at: Section; fixed: boolean; toast: string | null; y: number } & Bill;
const B0: BillSt = { ...BILL, page: 'finance', more: false, at: 'General', fixed: false, toast: null, y: 0 };

export function ProfitBillingScreen() {
  const { ref, s, cur } = useFilm<BillSt>(B0, { ...B0, page: 'settings', more: true, at: 'Billing & budget', type: 'Fixed Price', contract: '14000' }, async (t, set) => {
    const { k, click } = t;
    await k.wait(2200);
    await toBilling(t, set);
    await click('btype', { travel: 750 });
    set({ menu: true });
    await k.wait(900);
    await choose(t, 'bt-Fixed Price', () => set({ hot: 'Fixed Price' }));
    set({ menu: false, hot: null, type: 'Fixed Price' });
    await k.wait(800);
    await click('contract', { travel: 700 });
    set({ focus: 'contract' });
    await k.type((contract) => set({ contract }), '14000', 110);
    await k.wait(500);
    await click('save-billing', { travel: 800 });
    set({ focus: null, toast: 'Billing settings updated' });
    await k.wait(1700);
    await click('tab-Finance', { travel: 850 });
    set({ page: 'finance', fixed: true });
    await k.wait(1500);
    set({ toast: null });
    await k.wait(2400);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'finance' ? <FinanceTab y={0} p={SITE} d={s.fixed ? SITE_FIXED : SITE_HOURLY} more={s.more} /> : <SettingsTab p={SITE} at={s.at} bill={s} />}
      </Stage>
    </div>
  );
}

/* ── 3. Expenses ── */

const CATS = ['Subcontractor', 'Software', 'Travel', 'Hosting', 'Other'];
const NEW: Expense = { date: '2026-12-26', cat: 'Subcontractor', desc: 'UI design work', vendor: 'Studio North', amt: 300 };
const OLD: Expense = { date: '2026-12-22', cat: 'Software', desc: 'Plugin licence', vendor: 'Formbase', amt: 50 };
const LEDGER: (Expense & { project: string; who: string })[] = [
  { ...NEW, project: SITE.name, who: 'Noah Kim' },
  { ...OLD, project: SITE.name, who: 'Olivia Reed' },
  { date: '2026-12-18', cat: 'Hosting', desc: 'Staging server', vendor: 'Cloudline', amt: 80, project: APP, who: 'Lucas Hart' },
  { date: '2026-12-12', cat: 'Subcontractor', desc: 'Product photos', vendor: 'Lumen Studio', amt: 450, project: 'Shopify Build', who: 'Olivia Reed' },
  { date: '2026-12-09', cat: 'Travel', desc: 'Client workshop', vendor: 'Northline Rail', amt: 180, project: 'Brand Identity', who: 'Noah Kim' },
  { date: '2026-12-03', cat: 'Software', desc: 'Rank tracker', vendor: 'Searchlight', amt: 120, project: 'SEO Retainer', who: 'Olivia Reed' },
];

type Dlg = { cat: string; desc: string; amt: string; vendor: string; focus: 'desc' | 'amt' | 'vendor' | null; menu: boolean; hot: string | null };
const DLG0: Dlg = { cat: 'Other', desc: '', amt: '', vendor: '', focus: null, menu: false, hot: null };

function AddExpense({ d }: { d: Dlg }) {
  const input = (x: number, y: number, w: number, l: string, v: string, t?: string, tail?: ReactNode, focus?: boolean) => (
    <>
      <At x={x} y={y} className={label}>
        {l}
      </At>
      <At x={x} y={y + 24} w={w} h={40} t={t} className="flex items-center rounded-md border bg-white px-3 text-[14px] whitespace-nowrap" style={{ ...line, boxShadow: INPUT_SHADOW }}>
        <span className="flex-1">
          {v}
          {focus && <Caret />}
        </span>
        {tail}
      </At>
    </>
  );
  return (
    <>
      <Overlay />
      <At x={576} y={113} w={448} h={729} className="z-30 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <At x={24} y={24} className="text-[20px] leading-5 font-semibold">
          Add expense
        </At>
        <At x={414} y={16}>
          <X size={16} strokeWidth={2} style={{ opacity: 0.7 }} />
        </At>
        {input(24, 60, 398, 'Category', d.cat, 'cat', <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />)}
        {input(24, 136, 398, 'Description', d.desc, 'desc', null, d.focus === 'desc')}
        {input(24, 212, 193, 'Amount (USD)', d.amt, 'amt', null, d.focus === 'amt')}
        {input(229, 212, 193, 'Date', '12/26/2026', undefined, <Calendar size={14} strokeWidth={2.25} className="mr-10" />)}
        {input(24, 288, 398, 'Currency', '', undefined, <ChevronsUpDown size={16} strokeWidth={2} className="mr-1" style={{ opacity: 0.5 }} />)}
        <At x={41} y={322} className="text-[14px] leading-5 font-medium">
          🇺🇸 United States dollar (USD) ($)
        </At>
        {input(24, 364, 398, 'Vendor (optional)', d.vendor, 'vendor', null, d.focus === 'vendor')}
        <At x={24} y={440} className={label}>
          Receipt (optional)
        </At>
        <DropFiles x={24} y={464} w={398} h={181} max={20} types="jpg, jpeg, png, gif, svg, webp, bmp, pdf, csv, txt, doc, docx, xlsx, xls, zip, rar" />
        <At x={266.7} y={661} h={40} className="flex items-center rounded-md border bg-white px-4 text-[14px] font-medium" style={line}>
          Cancel
        </At>
        <At x={355.2} y={661} h={42} t="save-expense" className="flex items-center rounded-lg border px-4 text-[14px] font-medium" style={{ ...line, background: K.soft }}>
          Save
        </At>
        {d.menu && (
          <At x={24} y={128} w={400} className="z-40 rounded-md border p-1" style={POP}>
            {CATS.map((l) => (
              <div key={l} data-t={`c-${l}`} className="relative flex h-8 items-center rounded pl-8 text-[14px] leading-5" style={{ background: (d.hot ?? d.cat) === l ? '#EEECE8' : undefined }}>
                {d.cat === l && <Check size={16} strokeWidth={2} className="absolute" style={{ left: 7 }} />}
                {l}
              </div>
            ))}
          </At>
        )}
      </At>
    </>
  );
}

type Track = { filter: string | null; fMenu: boolean; fHot: string | null };

function ExpensesPage({ s }: { s: Track }) {
  const rows = LEDGER.filter((e) => !s.filter || e.cat === s.filter);
  const total = (l: typeof LEDGER) => usd(l.reduce((a, e) => a + e.amt, 0));
  const cats = [...new Set(rows.map((e) => e.cat))].sort();
  const count = (v: string) => (
    <span className="text-[12.5px] font-normal" style={muted}>
      {v}
    </span>
  );
  const sums = (title: string, items: [string, string][]) => (
    <div>
      <div className="text-[12.5px] leading-[18.75px]" style={muted}>
        {title}
      </div>
      <div className="mt-2">
        {items.map(([l, v]) => (
          <div key={l} className="flex h-[27.5px] items-center justify-between text-[13px] tabular-nums">
            {l}
            <span>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <div className="absolute" style={{ left: 312, top: 97, width: 1264 }}>
        <div className="flex h-[52px] items-start justify-between">
          <div>
            <div className="text-[20px] leading-7 font-semibold">Expenses</div>
            <div className="mt-1 text-[14px] leading-5" style={muted}>
              Money spent across your projects.
            </div>
          </div>
          <span data-t="csv" className="flex h-10 items-center gap-4 rounded-md border px-4 text-[14px] font-medium" style={white}>
            <Download size={16} strokeWidth={2} />
            Export CSV
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="relative">
            <span data-t="filter" className={`${box} gap-3`} style={white}>
              <Filter size={16} strokeWidth={2} />
              {s.filter ?? 'All categories'}
              <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
            </span>
            {s.fMenu && <Menu t="f" items={['All categories', ...CATS]} value={s.filter ?? 'All categories'} hot={s.fHot} />}
          </span>
          <span className={`${box} gap-3`} style={white}>
            All currencies
            <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </span>
          <DateBox v="mm/dd/yyyy" />
          <DateBox v="mm/dd/yyyy" />
          <span className={`${box} w-[180px]`} style={{ ...white, ...muted, boxShadow: INPUT_SHADOW }}>
            Vendor
          </span>
          <span className="flex h-[45px] w-[200px] items-center justify-between rounded-md border px-2 text-[14px]" style={{ ...line, ...muted, background: K.bg }}>
            Added by
            <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </span>
          <span className={`${box} w-[200px] justify-between font-medium`} style={{ ...line, ...muted, background: K.bg, paddingLeft: 16, paddingRight: 16 }}>
            Client
            <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </span>
          {s.filter && <span className="flex h-9 items-center px-3 text-[14px] leading-5 font-medium">Clear filters</span>}
        </div>
        <Panel title="Total (USD)" right={count(`${rows.length} expenses`)}>
          <div className="px-5 py-4">
            <div className="text-[16px] leading-6 font-semibold">{total(rows)}</div>
            <div className="mt-4 grid grid-cols-2 gap-6">
              {sums(
                'By category',
                cats.map((c) => [c, total(rows.filter((e) => e.cat === c))]),
              )}
              {sums('By month', [['2026-12', total(rows)]])}
            </div>
          </div>
        </Panel>
        <Panel title="Expenses" right={count(String(rows.length))}>
          <div className="px-5 py-3">
            {rows.map((e, i) => (
              <div key={e.desc} className={`flex h-10 items-center gap-3 text-[13px] leading-[19.5px] ${i ? 'border-t' : ''}`} style={{ ...line, ...muted }}>
                <span className="w-24 tabular-nums">{e.date}</span>
                <span className="w-40" style={{ color: P }}>
                  {e.project}
                </span>
                <span className="w-28">{e.cat}</span>
                <span className="flex-1">
                  <span style={{ color: K.fg }}>{e.desc}</span> · {e.vendor}
                </span>
                <span className="w-32">{e.who}</span>
                <span className="w-28 text-right font-medium" style={{ color: K.fg }}>
                  {usd(e.amt)}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

type ExpSt = { page: 'finance' | 'tracker'; open: boolean; added: boolean; toast: string | null } & Dlg & Track;
const E0: ExpSt = { ...DLG0, page: 'finance', open: false, added: false, toast: null, filter: null, fMenu: false, fHot: null };

export function ProfitExpenseScreen() {
  const { ref, s, cur } = useFilm<ExpSt>(E0, { ...E0, page: 'tracker' }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1500);
    await click('add-expense', { travel: 850 });
    set({ open: true });
    await k.wait(800);
    await click('cat', { travel: 700 });
    set({ menu: true });
    await k.wait(600);
    await choose(t, 'c-Subcontractor', () => set({ hot: 'Subcontractor' }));
    set({ menu: false, hot: null, cat: 'Subcontractor' });
    await k.wait(350);
    for (const [id, text] of [
      ['desc', NEW.desc],
      ['amt', String(NEW.amt)],
      ['vendor', NEW.vendor],
    ] as const) {
      await click(id, { travel: 500 });
      set({ focus: id });
      await k.type((v) => set({ [id]: v }), text, 60);
      await k.wait(250);
    }
    await click('save-expense', { travel: 700 });
    set({ focus: null, open: false, added: true, toast: 'Expense added' });
    await k.wait(3400);
    // Every project's expenses.
    set({ page: 'tracker', toast: null });
    await k.wait(2200);
    await click('filter', { travel: 800 });
    set({ fMenu: true });
    await k.wait(500);
    await choose(t, 'f-Subcontractor', () => set({ fHot: 'Subcontractor' }));
    set({ fMenu: false, fHot: null, filter: 'Subcontractor' });
    await k.wait(2000);
    await click('csv', { travel: 850 });
    await k.wait(1500);
  });
  const d: Finance = { ...SITE_FIXED, expenses: s.added ? [NEW, OLD] : [OLD] };
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.page === 'finance' ? ['Projects', SITE.name] : ['Projects']} toast={s.toast} cur={cur}>
        {s.page === 'finance' ? <FinanceTab y={0} p={SITE} d={d} /> : <ExpensesPage s={s} />}
        {s.open && <AddExpense d={s} />}
      </Stage>
    </div>
  );
}

/* ── 4. The Profit page ── */

/** Budget used and contract value, in the order of ITEMS. */
const PLANS = [
  [62, 14000],
  [48, 40000],
  [66, 18000],
  [80, 12500],
  [72, 9000],
  [41, 8000],
];
const PLANNED: Item[] = ITEMS.map((i, n) => ({ ...i, used: PLANS[n][0], planned: PLANS[n][1] }));

export function ProfitCompareScreen() {
  const { ref, s, cur } = useFilm<View>(VIEW, VIEW, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1200);
    set({ y: 88 });
    await k.wait(1000);
    await click('sort-Revenue', { travel: 800 });
    set({ sort: 'Revenue' });
    await k.wait(1500);
    await click('sort-Margin', { travel: 750 });
    set({ sort: 'Margin' });
    await k.wait(1300);
    // Budget used, and revenue against the contract.
    await point('sort-Budget used', 1100);
    await point('sort-vs planned', 1400);
    set({ y: 0 });
    await k.wait(800);
    await click('type', { travel: 800 });
    set({ menu: 'type' });
    await k.wait(500);
    await choose(t, 'b-Fixed price', () => set({ hot: 'Fixed price' }));
    set({ menu: null, hot: null, type: 'Fixed price' });
    await k.wait(1500);
    await click('period', { travel: 800 });
    set({ menu: 'period' });
    await k.wait(500);
    await choose(t, 'p-This quarter', () => set({ hot: 'This quarter' }));
    set({ menu: null, hot: null, period: 'This quarter' });
    await k.wait(1200);
    await click('compare', { travel: 750 });
    set({ compare: true });
    await k.wait(2000);
    await click('csv', { travel: 850 });
    await k.wait(1500);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Projects']} cur={cur}>
        <style>{GROW}</style>
        <ProfitPage v={s} items={PLANNED} />
      </Stage>
    </div>
  );
}

/* ── 5. Time with no cost rate ── */

/** Lucas has no cost rate, so only Noah's hours are in the labor cost. */
const EVENT_FINANCE: Finance = {
  rev: 5000,
  labor: 3000,
  inv: 4400,
  paid: 3600,
  team: [
    ['Noah Kim', 60, 3000, 98],
    ['Lucas Hart', 22, 0, 0],
  ],
  costed: 72,
};
type GapSt = { page: 'profit' | 'finance' | 'settings'; more: boolean; at: Section; toast: string | null; y: number } & Bill;
const G0: GapSt = { ...BILL, page: 'profit', more: false, at: 'General', toast: null, y: 0 };

export function ProfitGapsScreen() {
  const { ref, s, cur } = useFilm<GapSt>(G0, { ...G0, page: 'finance', y: 91 }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(900);
    set({ y: 88 });
    await k.wait(900);
    await click(`open-${EVENT.name}`, { travel: 850 });
    set({ page: 'finance', y: 0 });
    await k.wait(2200);
    set({ y: 91 });
    await k.wait(1000);
    await point('costed-Noah Kim', 1300);
    await point('costed-Lucas Hart', 1600);
    await point('note', 2200, -380);
    // Give the project a cost rate.
    await toBilling(t, set);
    await click('cost', { travel: 750 });
    set({ focus: 'cost' });
    await k.type((cost) => set({ cost }), '45', 160);
    await k.wait(500);
    await click('save-billing', { travel: 800 });
    set({ focus: null, toast: 'Billing settings updated' });
    await k.wait(2800);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.page === 'profit' ? ['Projects'] : ['Projects', EVENT.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'profit' && <ProfitPage v={{ ...VIEW, y: s.y }} />}
        {s.page === 'finance' && <FinanceTab y={s.y} p={EVENT} d={EVENT_FINANCE} more={s.more} />}
        {s.page === 'settings' && <SettingsTab p={EVENT} at={s.at} bill={s} />}
      </Stage>
    </div>
  );
}

/* ── 6. What the client sees ── */

type CliSt = { client: boolean; at: Section; y: number; shared: boolean };

export function ProfitClientScreen() {
  const { ref, s, cur } = useFilm<CliSt>({ client: false, at: 'General', y: 0, shared: false }, { client: false, at: 'Access & client portal', y: 344, shared: true }, async ({ k, click, point }, set) => {
    await k.wait(1100);
    await click('nav-Access & client portal', { travel: 800 });
    set({ at: 'Access & client portal' });
    await k.wait(1400);
    set({ y: 344 });
    await k.wait(1100);
    await point('finances', 1500, -560);
    await click('finances', { travel: 800 });
    set({ shared: true });
    await k.wait(1500);
    await click('save', { travel: 750 });
    await k.wait(1000);
    // The same project in the client's portal: no Finance tab.
    set({ client: true });
    await k.wait(3600);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.client ? 'client' : 'team'} active={s.client ? 'Projects' : undefined} open={s.client ? ['Main menu'] : []} crumbs={['Projects', SITE.name]} cur={cur}>
        {s.client ? (
          <>
            <ProjectHead tab="Tasks" pct={SITE.pct} />
            <Board moved />
          </>
        ) : (
          <SettingsTab p={SITE} at={s.at} y={s.y} shared={s.shared} />
        )}
      </Stage>
    </div>
  );
}

