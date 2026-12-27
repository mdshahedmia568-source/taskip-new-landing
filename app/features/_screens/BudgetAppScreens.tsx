'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Check, ChevronDown, DollarSign, Download, FileText, Filter, PenLine, Play, Rows2, Search, Send, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { Avatar, P, Stage } from './PortalAppParts';
import { Head, Overlay, POP } from './ProjectAppScreens';
import { SITE } from './ProjectStepScreens';
import { FinanceTab, GROW, line, muted, usd, white, type Finance } from './ProfitAppScreens';
import { BILL, SettingsTab, choose, useFilm, type Bill, type Limit } from './ProfitStepScreens';

/*
 * Budget Approval hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport:
 * a project's budget settings, its Timesheet, the Track time popover whose timer is refused, the
 * "Ask the client for more budget" window and the Finance tab. Projects, people and figures are samples.
 */

const GREEN = '#126E34';
const HOURS = '40';
const EXTRA = '10';
const WHY = 'Extra revision round';
const RATE = 75;

/* ── Timesheet ── */

type Entry = { work: string; time: string; h: number; who: string; ok?: boolean };
/** 40 hours are tracked in all. The first ten are drafts, so Finance does not count them yet. */
const DAYS: [string, Entry[]][] = [
  [
    'Wed 23 Dec',
    [
      { work: 'Pricing page', time: '14:00 – 16:00', h: 2, who: 'Noah Kim' },
      { work: 'Checkout form', time: '09:00 – 12:00', h: 3, who: 'Lucas Hart' },
    ],
  ],
  [
    'Tue 22 Dec',
    [
      { work: 'Checkout form', time: '13:00 – 16:00', h: 3, who: 'Lucas Hart' },
      { work: 'Mobile menu', time: '10:00 – 12:00', h: 2, who: 'Lucas Hart' },
    ],
  ],
  [
    'Mon 21 Dec',
    [
      { work: 'Homepage layout', time: '09:00 – 13:00', h: 4, who: 'Noah Kim', ok: true },
      { work: 'Header and footer', time: '14:00 – 17:00', h: 3, who: 'Lucas Hart', ok: true },
    ],
  ],
  ['Fri 18 Dec', [{ work: 'Homepage layout', time: '09:00 – 14:00', h: 5, who: 'Noah Kim', ok: true }]],
];
const HEADS: [string, number][] = [
  ['Work', 356],
  ['Time', 846],
  ['Duration', 974],
  ['Member', 1062],
  ['Billable', 1176],
  ['Status', 1290],
  ['Amount', 1412],
];
const caps = 'text-[10.5px] leading-[15.75px] font-medium tracking-[.06em] uppercase whitespace-nowrap';

function Tool({ x, w, y = 269, h = 32, children }: { x: number; w: number; y?: number; h?: number; children: ReactNode }) {
  return (
    <At x={x} y={y} w={w} h={h} className="flex items-center justify-center gap-1.5 rounded-[7px] border text-[13px] whitespace-nowrap" style={{ ...line, background: K.bg }}>
      {children}
    </At>
  );
}

function Day({ d, y }: { d: (typeof DAYS)[number]; y: number }) {
  const [name, entries] = d;
  return (
    <>
      <At x={316} y={y} w={1256} h={50} className="border-b text-[13px]" style={line}>
        <ChevronDown size={14} strokeWidth={2} className="absolute" style={{ left: 3, top: 25, color: K.muted }} />
        <span className="absolute h-2 w-2 rounded-full" style={{ left: 24, top: 28, background: P }} />
        <span className="absolute top-[22px] left-10 text-[13.5px] leading-5 font-semibold">
          {name}
          <span className="ml-2 text-[12px] font-normal" style={muted}>
            {entries.length}
          </span>
        </span>
        <span className="absolute top-[22px] right-0 leading-5 font-semibold">
          <span className="mr-2.5 text-[12px] font-normal" style={muted}>
            all billable
          </span>
          {entries.reduce((a, e) => a + e.h, 0)}h
        </span>
      </At>
      {entries.map((e, i) => (
        <At key={e.time + e.who} x={0} y={y + 50 + i * 52} w={1572} h={52} className="text-[13px] leading-[19.5px] whitespace-nowrap">
          <span className="absolute right-0 bottom-0 h-px" style={{ left: 316, background: K.line }} />
          <span className="absolute text-[14px] leading-[21px]" style={{ left: 356, top: 16 }}>
            {e.work}
          </span>
          <span className="absolute" style={{ left: 846, top: 7 }}>
            {e.time}
            <span className="mt-px block text-[11px] leading-[16.5px]" style={muted}>
              Manual
            </span>
          </span>
          <span className="absolute text-[13.5px] font-semibold" style={{ left: 974, top: 16 }}>
            {e.h}h
          </span>
          <span className="absolute" style={{ left: 1062, top: 14 }}>
            <Avatar name={e.who} />
          </span>
          <span className="absolute text-[12.5px] font-medium" style={{ left: 1176, top: 16, color: GREEN }}>
            Billable
          </span>
          <span className="absolute" style={{ left: 1290, top: 4 }}>
            <span className="flex h-6 w-28 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium" style={{ background: e.ok ? 'rgba(33,196,93,.2)' : K.soft, color: e.ok ? GREEN : K.muted }}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {e.ok ? 'Approved' : 'Draft'}
            </span>
            <span className="mt-0.5 block text-[11px] leading-[16.5px]" style={muted}>
              {e.ok ? 'Not invoiced yet' : 'Billed after approval'}
            </span>
          </span>
          <span className="absolute" style={{ left: 1412, top: e.ok ? 7 : 16, color: e.ok ? K.fg : K.muted }}>
            {e.ok ? usd(e.h * RATE) : '—'}
            {e.ok && (
              <span className="mt-px block text-[11px] leading-[16.5px]" style={muted}>
                {RATE}/hr
              </span>
            )}
          </span>
        </At>
      ))}
    </>
  );
}

export function Timesheet() {
  const stats: [string, ReactNode, number][] = [
    ['Tracked', `${HOURS}h`, 316],
    [
      'Billable',
      <span key="b" style={{ color: GREEN }}>
        {HOURS}h
        <span className="ml-1.5 text-[12px] font-normal" style={muted}>
          100%
        </span>
      </span>,
      418,
    ],
    [
      'Non-billable',
      <span key="n" style={muted}>
        0m
      </span>,
      536,
    ],
    ['Amount', usd(30 * RATE), 668],
  ];
  const tops = DAYS.map((_, i) => 403 + DAYS.slice(0, i).reduce((a, [, e]) => a + 50 + e.length * 52, 0));
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      {stats.map(([l, v, x], i) => (
        <At key={l} x={x} y={201}>
          {i > 0 && <span className="absolute w-px" style={{ left: -24, top: 0, height: 41, background: K.line }} />}
          <div className={caps} style={muted}>
            {l}
          </div>
          <div className="mt-1 text-[18px] leading-[21.8px] font-semibold whitespace-nowrap">{v}</div>
        </At>
      ))}
      <Tool x={1490} y={206} w={82}>
        <Download size={14} strokeWidth={2} />
        Export
      </Tool>
      <At x={288} y={257} w={1312} h={1} style={{ background: K.line }} />
      <At x={316} y={268} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2.5 text-[13px]" style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={2} />
        Search time entries…
      </At>
      <Tool x={560} y={268} w={73}>
        <Filter size={14} strokeWidth={2} />
        <span className="font-medium">Filter</span>
      </Tool>
      <Tool x={641} y={268} w={115}>
        <Rows2 size={14} strokeWidth={2} style={muted} />
        <span style={muted}>Group:</span>
        <span className="font-medium">Day</span>
      </Tool>
      <At x={1300} y={274} w={99} className="text-right text-[12.5px] leading-[18.75px] whitespace-nowrap" style={muted}>
        12 entries
      </At>
      <Tool x={1407} y={269} w={165} h={30}>
        <FileText size={14} strokeWidth={2} />
        <span className="text-[12.5px] font-medium">Invoice unbilled time</span>
      </Tool>
      <At x={316} y={311} w={1256} h={53} className="flex items-center justify-between rounded-lg border pr-[15px] pl-[15px] text-[13px]" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
        <span className="font-medium">
          1 of your entries in this project isn&apos;t submitted yet
          <span className="font-normal" style={muted}>
            {' '}
            · 2h
          </span>
        </span>
        <span className="flex h-8 w-[186px] items-center justify-center gap-1.5 rounded-[7px] font-medium" style={{ background: P, color: K.onPri }}>
          <Send size={14} strokeWidth={2} />
          Submit for approval (1)
        </span>
      </At>
      {HEADS.map(([l, x]) => (
        <At key={l} x={x} y={380} className={caps} style={muted}>
          {l}
        </At>
      ))}
      <At x={316} y={403} w={1256} h={1} style={{ background: K.line }} />
      {DAYS.map((d, i) => (
        <Day key={d[0]} d={d} y={tops[i]} />
      ))}
      <Head p={SITE} tab="Timesheet" more={false} />
    </div>
  );
}

/* ── Track time ── */

const PROJECTS: [string, string][] = [
  [SITE.name, 'Fabrikam GmbH'],
  ['Mobile App MVP', 'Northwind Co.'],
  ['Brand Identity', 'Lumen Studio'],
];
export type Pop = { track: boolean; pick: boolean; hot: string | null; project: string | null };

const Select = ({ y, t, v, ph }: { y: number; t?: string; v?: string | null; ph: string }) => (
  <At x={1012} y={y} w={326} h={40} t={t} className="flex items-center justify-between rounded-md border bg-white px-4 text-[14px]" style={{ ...line, color: v ? K.fg : K.muted }}>
    {v ?? ph}
    <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
  </At>
);

export function TrackTime({ s }: { s: Pop }) {
  const small = 'text-[12px] leading-[18px] whitespace-nowrap';
  const section = 'text-[11px] leading-[16.5px] font-semibold tracking-[.03em] uppercase whitespace-nowrap';
  const foot = s.project ? 417 : 337;
  return (
    <div className="absolute inset-0 z-20">
      <At x={995} y={58} w={360} h={s.project ? 455 : 345} className="rounded-md border" style={POP} />
      <At x={1012} y={75} className="text-[14px] leading-5 font-semibold whitespace-nowrap">
        Today
        <span className="ml-2 text-[12px] font-normal" style={muted}>
          My Time
        </span>
      </At>
      <At x={1238} y={77} w={100} className={`text-right ${small}`} style={muted}>
        <span className="font-semibold" style={{ color: K.fg }}>
          0m
        </span>{' '}
        · Off day
      </At>
      <At x={1012} y={107} w={326} h={1} style={{ background: K.line }} />
      <At x={1012} y={120} className={section} style={muted}>
        Continue
      </At>
      <At x={1012} y={150.5} w={8} h={8} className="rounded-[3px]" style={{ background: P, opacity: 0.7 }} />
      <At x={1028} y={144.8} className="text-[13px] leading-[19.5px] font-medium whitespace-nowrap">
        Homepage layout
        <span className="ml-1.5 text-[12px] font-normal" style={muted}>
          {SITE.name}
        </span>
      </At>
      <At x={1314} y={142.5} w={24} h={24} className="flex items-center justify-center rounded-full border" style={{ ...line, background: K.bg, color: P }}>
        <Play size={10} strokeWidth={2} fill="currentColor" />
      </At>
      <At x={1012} y={182.5} className={section} style={muted}>
        Start something new
      </At>
      <At x={1160} y={190} w={178} h={1} style={{ background: K.line }} />
      <At x={1012} y={211} w={326} h={38} className="flex gap-1 rounded-[10px] p-[3px] text-[13px]" style={{ background: K.soft }}>
        <span className="flex flex-1 items-center justify-center rounded-lg font-semibold shadow-sm" style={{ background: K.bg }}>
          Project
        </span>
        <span className="flex flex-1 items-center justify-center font-medium" style={muted}>
          CRM
        </span>
      </At>
      <At x={1012} y={261} w={326} className={`flex items-center justify-between ${small}`}>
        <span className="font-medium">Project</span>
        <span className="flex items-center gap-1" style={muted}>
          <Filter size={12} strokeWidth={2} />
          Filter by client or company
        </span>
      </At>
      <Select y={285} t="project" v={s.project} ph="Select a project" />
      {s.project && (
        <>
          <At x={1012} y={337} w={326} h={22} className={`flex items-center justify-between ${small}`}>
            <span className="font-medium">
              Task{' '}
              <span className="font-normal" style={muted}>
                (optional)
              </span>
            </span>
            <span className="flex h-[22px] items-center gap-1 rounded-full px-2 text-[11px] font-semibold" style={{ background: 'rgba(0,179,137,.1)', color: P }}>
              <Check size={11} strokeWidth={2.5} />
              Assigned to me
            </span>
          </At>
          <Select y={365} ph="No task — track on the project" />
          <At x={1012} y={478} className={`font-medium ${small}`} style={{ color: P }}>
            Log time manually
          </At>
        </>
      )}
      <At x={1012} y={foot} w={326} h={1} style={{ background: K.line }} />
      <At x={1012} y={foot + 15} w={80} h={32} className="flex items-center justify-center gap-1 rounded-md border text-[12px] font-medium" style={{ ...line, background: K.bg, color: GREEN }}>
        <DollarSign size={13} strokeWidth={2} />
        Billable
      </At>
      <At x={1100} y={foot + 15} w={32} h={32} className="flex items-center justify-center rounded-md border" style={{ ...line, ...muted, background: K.bg }}>
        <PenLine size={14} strokeWidth={2} />
      </At>
      <At x={1243.7} y={foot + 13} w={94.3} h={36} t="start" className="flex items-center justify-center gap-4 rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: s.project ? 1 : 0.5 }}>
        <Play size={14} strokeWidth={0} fill="currentColor" />
        Start
      </At>
      {s.pick && (
        <At x={1012} y={329} w={326} className="rounded-md border" style={POP}>
          <div className="flex h-[49px] items-center gap-2 border-b px-6 text-[14px]" style={{ ...line, ...muted }}>
            <Search size={16} strokeWidth={2} />
            <span>
              <Caret />
              Search projects...
            </span>
          </div>
          <div className="p-1">
            {PROJECTS.map(([n, who]) => (
              <div key={n} data-t={`p-${n}`} className="rounded px-2 py-1.5 text-[14px] leading-5" style={{ background: (s.hot ?? PROJECTS[0][0]) === n ? '#EEECE8' : undefined }}>
                {n}
                <div className="text-[12px] leading-[18px]" style={muted}>
                  {who}
                </div>
              </div>
            ))}
          </div>
        </At>
      )}
    </div>
  );
}

/** The timer did not start. */
export function Refused() {
  return (
    <At
      x={1276}
      y={24}
      w={300}
      h={63}
      className="z-40 overflow-hidden rounded border"
      style={{ ...line, background: 'linear-gradient(to right, rgba(180,35,24,.08), transparent), #FBFAF9', boxShadow: '0 20px 25px -5px rgba(0,0,0,.1), 0 8px 10px -6px rgba(0,0,0,.1)', animation: 'svc-in .3s ease-out' }}
    >
      <At x={14} y={19.6} w={22} h={22} className="flex items-center justify-center rounded-[7px] text-white" style={{ background: '#EF4444' }}>
        <X size={14} strokeWidth={2.4} />
      </At>
      <At x={48} y={12} w={100} className="text-[13.5px] leading-[18.6px] font-semibold">
        The budget is reached
      </At>
      <At x={159.4} y={15.2} h={31} t="more-budget" className="flex items-center px-2.5 text-[12.5px] font-semibold whitespace-nowrap" style={{ color: P }}>
        Request more
      </At>
      <X size={14} strokeWidth={2.2} className="absolute" style={{ left: 271, top: 13, color: K.muted }} />
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left" style={{ background: K.danger, animation: 'svc-bar 6s linear forwards' }} />
    </At>
  );
}

/* ── Ask the client for more budget ── */

type Ask = { extra: string; why: string; typing: 'extra' | 'why' | null };

function AskClient({ s }: { s: Ask }) {
  const label = 'text-[12px] leading-[18px] font-medium whitespace-nowrap';
  const input: CSSProperties = { ...line, boxShadow: INPUT_SHADOW };
  return (
    <>
      <Overlay />
      <At x={576} y={279} w={448} h={398} className="z-30 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <At x={24} y={24} className="text-[20px] leading-5 font-semibold whitespace-nowrap">
          Ask the client for more budget
        </At>
        <At x={414} y={16}>
          <X size={16} strokeWidth={2} style={{ opacity: 0.7 }} />
        </At>
        <At x={24} y={50} w={398} className="text-[14px] leading-5" style={muted}>
          The client is asked to approve. Once they do, the budget goes up and time tracking can go on.
        </At>
        <At x={24} y={106} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
          Current budget:{' '}
          <span className="font-medium" style={{ color: K.fg }}>
            {HOURS}h
          </span>
        </At>
        <At x={24} y={136} className={label}>
          Extra (hours)
        </At>
        <At x={24} y={160} w={398} h={40} t="extra" className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={input}>
          {s.extra}
          {s.typing === 'extra' && <Caret />}
        </At>
        <At x={24} y={212} className={label}>
          Why is it needed? (optional)
        </At>
        <At x={24} y={236} w={398} h={80} t="why" className="rounded-md border bg-white px-3 py-2 text-[14px] leading-5" style={input}>
          {s.why}
          {s.typing === 'why' && <Caret />}
        </At>
        <At x={212.5} y={332} w={80.5} h={40} className="flex items-center justify-center rounded-md border text-[14px] font-medium" style={white}>
          Cancel
        </At>
        <At x={300.9} y={332} w={121.1} h={40} t="send" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
          Send request
        </At>
      </At>
    </>
  );
}

/* ── The film ── */

/** Finance counts the 30 approved hours; the drafts join once they are approved. */
export const FINANCE: Finance = {
  rev: 30 * RATE,
  labor: 1470,
  inv: 1500,
  paid: 1500,
  team: [
    ['Noah Kim', 18, 900, 98],
    ['Lucas Hart', 12, 570, 98],
  ],
  costed: 98,
  budget: { hours: 30, maxHours: 40 },
  request: { extra: EXTRA, why: WHY },
};

type St = Bill & Pop & Ask & { page: 'settings' | 'time' | 'finance'; refused: boolean; ask: boolean; toast: string | null };
const START: St = { ...BILL, page: 'settings', track: false, pick: false, project: null, extra: '', why: '', typing: null, refused: false, ask: false, toast: null };
const END: St = { ...START, page: 'finance' };

export function BudgetHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async (t, set) => {
    const { k, click } = t;
    const limit = async (l: Limit, wait: number) => {
      await click('limit', { travel: 600 });
      set({ lMenu: true });
      await k.wait(500);
      await choose(t, `l-${l}`, () => set({ hot: l }));
      set({ lMenu: false, hot: null, limit: l });
      await k.wait(wait);
    };
    await k.wait(1300);
    // A budget in hours.
    await click('hours', { travel: 800 });
    set({ focus: 'hours' });
    await k.type((hours) => set({ hours }), HOURS, 150);
    await k.wait(500);
    set({ focus: null });
    // What happens once it is used up.
    await limit('Limited overrun', 1500);
    await limit('Warn only', 1500);
    await limit('Hard limit', 1200);
    await click('save-budget', { travel: 800 });
    set({ toast: 'Budget updated' });
    await k.wait(1800);
    // Later, with all 40 hours tracked.
    set({ page: 'time', toast: null });
    await k.wait(2200);
    await click('track', { travel: 850 });
    set({ track: true });
    await k.wait(800);
    await click('project', { travel: 650 });
    set({ pick: true });
    await k.wait(600);
    await choose(t, `p-${SITE.name}`, () => set({ hot: SITE.name }));
    set({ pick: false, hot: null, project: SITE.name });
    await k.wait(900);
    await click('start', { travel: 700 });
    await k.wait(250);
    set({ refused: true });
    await k.wait(2000);
    // Ask for more, straight from the message.
    await click('more-budget', { travel: 800 });
    set({ ask: true, track: false, refused: false });
    await k.wait(1000);
    await click('extra', { travel: 750 });
    set({ typing: 'extra' });
    await k.type((extra) => set({ extra }), EXTRA, 150);
    await k.wait(350);
    await click('why', { travel: 500 });
    set({ typing: 'why' });
    await k.type((why) => set({ why }), WHY, 55);
    await k.wait(500);
    await click('send', { travel: 700 });
    set({ ask: false, typing: null, toast: 'Request sent' });
    await k.wait(1700);
    // The request waits on the Finance tab.
    await click('tab-Finance', { travel: 850 });
    set({ page: 'finance', toast: null });
    await k.wait(4200);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'settings' && <SettingsTab p={SITE} at="Billing & budget" y={262} bill={s} />}
        {s.page === 'time' && <Timesheet />}
        {s.page === 'finance' && <FinanceTab y={0} p={SITE} d={FINANCE} />}
        <At x={1242} y={18} w={113} h={36} t="track" />
        {s.track && <TrackTime s={s} />}
        {s.refused && <Refused />}
        {s.ask && <AskClient s={s} />}
      </Stage>
    </div>
  );
}
