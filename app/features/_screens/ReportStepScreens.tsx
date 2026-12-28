'use client';

import { type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { At, K } from './ServiceAppScreens';
import { Avatar, CARD } from './PortalAppParts';
import { EMMA } from './EmailAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { POP } from './ProjectAppScreens';
import {
  AMBER, Bars, Columns, DRAW, END, FULL, Filters, GREEN, HALF, Health, INDIGO, Legend, NAMES, Pie, RED, RIGHT, ReportsPage, Revenue, SALES, SLATE, Services, Table, Tiles, Title, Trend, usd,
  type Period, type Slug, type View,
} from './ReportAppScreens';

/*
 * "How Reporting Works in Taskip", steps 1 to 4, drawn from the live Taskip app (app.taskip.net)
 * at a 1600px wide viewport: finance, project, service and team reports on the Reports page, with
 * its custom date range, client filter and chart tooltips. Clients, people and figures are samples.
 */

const OK = '#126E34';
const LATE = '#B42318';

type Tools = Parameters<Parameters<typeof useFilm<View>>[2]>[0];
type Put = (p: Partial<View>) => void;

/** Picks a report in the list and waits for it to load. */
async function openReport(t: Tools, set: Put, slug: Slug) {
  const name = NAMES[slug];
  await choose(t, `r-${name}`, () => set({ hot: name }));
  set({ active: slug, hot: null, busy: true, tip: null });
  await t.k.wait(550);
  set({ shown: slug, busy: false, y: 0 });
}

/** Rests the pointer on a chart mark until its figures have been read. */
async function read(t: Tools, set: Put, id: string, tip: string, ms = 1500) {
  await t.point(id, 700);
  set({ tip });
  await t.k.wait(ms);
  set({ tip: null });
}

/** Opens the date menu and picks one of its ready ranges. */
async function pickPeriod(t: Tools, set: Put, period: Period) {
  await t.click('period', { travel: 700 });
  set({ menu: true });
  await t.k.wait(450);
  await choose(t, `p-${period}`, () => set({ hot: period }));
  set({ menu: false, hot: null, period, busy: true });
  await t.k.wait(550);
  set({ dates: period, busy: false });
}

const PEOPLE = ['Lucas Hart', 'Olivia Reed', 'Ethan Cole', 'Mia Torres', 'Sofia Lane', 'Noah Kim'];
/** Index of a hovered row, or null. */
const rowOf = (list: string[], tip: string | null) => {
  const i = tip ? list.indexOf(tip) : -1;
  return i < 0 ? null : i;
};

/* ── 1. Revenue ── */

const FUNNEL: [string, number][] = [
  ['Draft', 5],
  ['Sent', 37],
  ['Accepted', 27],
  ['Converted', 24],
];
const Funnel = ({ tip }: { tip: string | null }) => (
  <>
    <Tiles
      y={20}
      items={[
        ['Total', 42],
        ['Acceptance Rate', '73%'],
        ['Conversion Rate', '64.9%'],
        ['Avg Approval Days', '3.4 days'],
      ]}
    />
    <Title y={118.5}>Quotation Funnel</Title>
    <At x={20} y={150.5}>
      <Columns w={FULL} h={220} data={FUNNEL} ticks={[0, 10, 20, 30, 40]} each={[SLATE, INDIGO, GREEN, AMBER]} max={56} r={4} over={rowOf(FUNNEL.map((f) => f[0]), tip)} unit="Quotations" />
    </At>
  </>
);

type Due = [no: string, amount: string, days: number, status: 'Overdue' | 'Pending'];
const OWED: [string, Due[]][] = [
  [
    '0–30',
    [
      ['INV-0145', '$2,700.00', 12, 'Overdue'],
      ['INV-0141', '$1,500.00', 24, 'Overdue'],
      ['INV-0148', '$2,400.00', 0, 'Pending'],
      ['INV-0147', '$1,900.00', 0, 'Pending'],
      ['INV-0146', '$1,200.00', 0, 'Pending'],
    ],
  ],
  ['30–60', [['INV-0129', '$1,800.00', 41, 'Overdue']]],
  ['60–90', [['INV-0117', '$950.00', 68, 'Overdue']]],
];
const DUE: CSSProperties = { ...line, gridTemplateColumns: '244fr 245fr 298fr 227fr' };

function Owed() {
  let y = 374.5;
  return (
    <>
      <Tiles y={20} cols={2} items={[['Total Outstanding', '$12450']]} />
      <Title y={118.5}>Aging Buckets — Invoice Count</Title>
      <At x={20} y={150.5}>
        <Columns
          w={FULL}
          data={[
            ['0–30 days', 5],
            ['30–60 days', 1],
            ['60–90 days', 1],
            ['90+ days', 0],
          ]}
          ticks={[0, 2, 4, 6, 8]}
          each={[GREEN, AMBER, RED, '#7F1D1D']}
          max={56}
          r={4}
        />
      </At>
      {OWED.map(([age, rows]) => {
        const top = y;
        y += 32 + 38 + rows.length * 41 + 24;
        return (
          <div key={age}>
            <Title y={top}>
              {age} days — {rows.length} Invoices
            </Title>
            <At x={20} y={top + 32} w={FULL} className="overflow-hidden rounded-lg border" style={{ ...line, background: CARD }}>
              <div className="grid h-[36.5px] items-center border-b text-[11px] font-medium tracking-[.025em] uppercase" style={{ ...DUE, ...muted, background: K.soft }}>
                <span className="px-3">Invoice No</span>
                <span className="px-3 text-right">Amount</span>
                <span className="px-3 text-right">Days Overdue</span>
                <span className="px-3 text-center">Status</span>
              </div>
              {rows.map(([no, amount, days, status]) => (
                <div key={no} className="grid h-[41px] items-center border-b text-[14px] last:border-b-0" style={DUE}>
                  <span className="px-3 font-mono text-[12px]">{no}</span>
                  <span className="px-3 text-right">{amount}</span>
                  <span className="px-3 text-right" style={muted}>
                    {days}d
                  </span>
                  <span className="text-center">
                    <span className="inline-block rounded px-2 py-0.5 text-[11px] leading-5 font-medium" style={status === 'Overdue' ? { color: RED, background: `${RED}18` } : { color: AMBER, background: `${AMBER}18` }}>
                      {status}
                    </span>
                  </span>
                </div>
              ))}
            </At>
          </div>
        );
      })}
    </>
  );
}

const QUARTER: View = { ...END, period: 'Custom', dates: 'Custom', range: { from: '10/01/2026', to: '12/31/2026', on: null } };

export function ReportRevenueScreen() {
  const { ref, s, cur } = useFilm<View>({ ...END, period: 'This Month', dates: 'This Month' }, QUARTER, async (t, set) => {
    const { k, click } = t;
    await k.wait(1700);
    await click('period', { travel: 700 });
    set({ menu: true });
    await k.wait(500);
    await click('from', { travel: 550, dx: -60 });
    set({ range: { from: '', to: '', on: 'from' } });
    await k.type((from) => set({ range: { from, to: '', on: 'from' } }), '10/01/2026', 55);
    await click('to', { travel: 300, dx: -60 });
    const from = '10/01/2026';
    set({ range: { from, to: '', on: 'to' } });
    await k.type((to) => set({ range: { from, to, on: 'to' } }), '12/31/2026', 55);
    set({ range: QUARTER.range });
    await click('apply', { travel: 400 });
    set({ menu: false, period: 'Custom', busy: true });
    await k.wait(550);
    set({ dates: 'Custom', busy: false });
    await k.wait(1500);
    await read(t, set, 'pie-Paid', 'Paid', 1100);
    await read(t, set, 'pie-Overdue', 'Overdue', 1300);

    await openReport(t, set, 'funnel');
    await k.wait(1200);
    await read(t, set, 'col-Sent', 'Sent', 1000);
    await read(t, set, 'col-Converted', 'Converted', 1500);

    await openReport(t, set, 'owed');
    await k.wait(1700);
    set({ y: 165 });
    await k.wait(2600);
    await openReport(t, set, 'revenue');
    await k.wait(2200);
  });
  return (
    <div ref={ref}>
      <ReportsPage s={s} cur={cur}>
        {s.shown === 'revenue' && <Revenue period={s.dates} tip={s.tip} />}
        {s.shown === 'funnel' && <Funnel tip={s.tip} />}
        {s.shown === 'owed' && <Owed />}
      </ReportsPage>
    </div>
  );
}

/* ── 2. Project health ── */

/** Total, completed and overdue tasks of each teammate. */
const TASKS: [string, number, number, number][] = [
  ['Lucas Hart', 48, 33, 2],
  ['Olivia Reed', 41, 30, 1],
  ['Ethan Cole', 37, 19, 5],
  ['Mia Torres', 28, 18, 1],
  ['Sofia Lane', 20, 14, 0],
  ['Noah Kim', 12, 7, 0],
];

const Tasks = ({ tip }: { tip: string | null }) => (
  <>
    <Filters />
    <Tiles
      y={84}
      items={[
        ['Tasks', 186],
        ['Completed', 121],
        ['Overdue', 9],
        ['Completion Rate', '65%'],
      ]}
    />
    <Title y={182.5}>Task Status Overview</Title>
    <At x={20} y={214.5}>
      <Pie
        r={75}
        inner={50}
        legend
        plain
        data={[
          { l: 'Completed', n: 121, c: GREEN },
          { l: 'Overdue', n: 9, c: RED },
          { l: 'Remaining', n: 56, c: SLATE },
        ]}
      />
    </At>
    <Title x={RIGHT} y={182.5}>
      By Priority
    </Title>
    <At x={RIGHT} y={214.5}>
      <Columns
        foot={18}
        colors={[INDIGO, GREEN]}
        ticks={[0, 20, 40, 60, 80]}
        data={[
          ['High', 58, 40],
          ['Medium', 74, 51],
          ['Low', 36, 21],
          ['None', 18, 9],
        ]}
      />
      <Legend
        w={HALF}
        y={178}
        items={[
          ['Total', INDIGO],
          ['Completed', GREEN],
        ]}
      />
    </At>
    <Title y={438.5}>By Assignee</Title>
    <At x={20} y={470.5}>
      <Bars w={FULL} h={264} foot={18} left={105} apart colors={[INDIGO, GREEN, RED]} ticks={[0, 15, 30, 45, 60]} rows={TASKS} names={['Total', 'Completed', 'Overdue']} at={420} over={rowOf(PEOPLE, tip)} />
      <Legend
        w={FULL}
        y={242}
        items={[
          ['Total', INDIGO],
          ['Completed', GREEN],
          ['Overdue', RED],
        ]}
      />
    </At>
  </>
);

type Sum = { projects: [string, string | number][]; ring: number[]; tasks: [string, string | number][]; prio: number[]; pt: number[]; who: string[][]; hours: number; by: [string, number][]; bt: number[]; team: [string, number][]; tt: number[] };
const WHOLE: Sum = {
  projects: [
    ['Total', 24],
    ['Completed', 9],
    ['Working', 10],
    ['Overdue', 2],
    ['Draft', 2],
    ['Archived', 3],
    ['Completion Rate', '38%'],
    ['On-Time Rate', '91%'],
  ],
  ring: [9, 10, 2, 3, 2],
  tasks: [
    ['Total', 186],
    ['Completed', 121],
    ['Overdue', 9],
    ['Completion Rate', '65%'],
    ['Avg Days', '4.2 days'],
  ],
  prio: [58, 74, 36, 18],
  pt: [0, 20, 40, 60, 80],
  who: TASKS.map(([n, a, b]) => [n, `${a}`, `${b}`]),
  hours: 642,
  by: [
    ['Website Redesign', 168],
    ['Mobile App MVP', 142],
    ['Brand Refresh', 97],
    ['SEO Retainer', 88],
    ['Client Portal', 84],
    ['Landing Page', 63],
  ],
  bt: [0, 45, 90, 135, 180],
  team: [
    ['Lucas Hart', 176],
    ['Olivia Reed', 151],
    ['Ethan Cole', 118],
    ['Mia Torres', 92],
    ['Sofia Lane', 64],
    ['Noah Kim', 41],
  ],
  tt: [0, 45, 90, 135, 180],
};
/** The same report for one client. */
const ONE: Sum = {
  projects: [
    ['Total', 5],
    ['Completed', 2],
    ['Working', 2],
    ['Overdue', 0],
    ['Draft', 1],
    ['Archived', 0],
    ['Completion Rate', '40%'],
    ['On-Time Rate', '100%'],
  ],
  ring: [2, 2, 1, 0, 0],
  tasks: [
    ['Total', 41],
    ['Completed', 27],
    ['Overdue', 2],
    ['Completion Rate', '66%'],
    ['Avg Days', '3.6 days'],
  ],
  prio: [14, 17, 7, 3],
  pt: [0, 5, 10, 15, 20],
  who: [
    ['Lucas Hart', '18', '13'],
    ['Olivia Reed', '14', '9'],
    ['Ethan Cole', '9', '5'],
  ],
  hours: 206,
  by: [
    ['Website Redesign', 168],
    ['Landing Page', 38],
  ],
  bt: [0, 45, 90, 135, 180],
  team: [
    ['Lucas Hart', 92],
    ['Olivia Reed', 71],
    ['Ethan Cole', 43],
  ],
  tt: [0, 25, 50, 75, 100],
};

const CLIENTS = ['Hannah Cole', 'Emma Davis', 'Theo Marsh', 'Grace Lin', 'Owen Price'];
const Person = ({ name }: { name: string }) => (
  <span className="flex items-center gap-2 text-[14px] font-medium whitespace-nowrap" style={{ color: K.fg }}>
    <Avatar name={name} size={24} />
    {name}
  </span>
);
const Small = ({ x = 20, y, children }: { x?: number; y: number; children: ReactNode }) => (
  <At x={x} y={y} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
    {children}
  </At>
);

function Overview({ client, menu, hot }: { client: boolean; menu: boolean; hot: string | null }) {
  const d = client ? ONE : WHOLE;
  const time = 938.5 + 38 + d.who.length * 37 + 32;
  const rows = Math.max(160, 36 * d.by.length, 36 * d.team.length);
  return (
    <>
      <At x={20} y={20} h={45} className="z-10 flex items-center gap-2 text-[12px] font-medium whitespace-nowrap" style={muted}>
        Filter by Client
        <span data-t="client" className="relative flex h-[45px] w-[220px] items-center justify-between rounded-md border bg-white px-4 text-[14px] font-normal" style={line}>
          {client ? <Person name={EMMA.who} /> : 'All Clients'}
          <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
          {menu && (
            <span className="absolute top-12 -left-px block h-[230px] w-[300px] overflow-hidden rounded-md border" style={POP}>
              <span className="flex h-9 items-center gap-2 border-b px-3" style={line}>
                <Search size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
                Search client...
              </span>
              <span className="block px-3 pt-2 pb-1 text-[12px] leading-[18px] font-medium">Recent</span>
              {CLIENTS.map((n) => (
                <span key={n} data-t={`c-${n}`} className="mx-1 flex h-9 items-center rounded px-2" style={{ background: (hot ?? CLIENTS[0]) === n ? '#EEECE8' : undefined }}>
                  <Person name={n} />
                </span>
              ))}
            </span>
          )}
        </span>
        {client && (
          <>
            <span style={{ color: LATE, fontWeight: 400 }}>Clear</span>
            <span className="ml-1 flex h-7 items-center rounded-md border px-3 font-normal" style={{ color: K.info, background: K.infoBg, borderColor: 'rgba(60,131,246,.3)' }}>
              Showing:&nbsp;<b>{EMMA.who}</b>&nbsp;({EMMA.from})
            </span>
          </>
        )}
      </At>
      <Filters y={97} />
      <Title y={169}>Project</Title>
      <Tiles y={201} items={d.projects} />
      <At x={20} y={378}>
        <Pie
          w={FULL}
          h={220}
          r={80}
          inner={50}
          gap={3}
          legend
          data={['Completed', 'Working', 'Draft', 'Archived', 'Overdue'].map((l, i) => ({ l, n: d.ring[i], c: [GREEN, INDIGO, SLATE, AMBER, RED][i] })).filter((p) => p.n > 0)}
        />
      </At>
      <Title y={630}>Tasks</Title>
      <Tiles y={662} cols={5} items={d.tasks} />
      <Small y={752.5}>Tasks by Priority</Small>
      <At x={20} y={778.5}>
        <Bars w={FULL} h={144} left={125} ticks={d.pt} rows={['High', 'Medium', 'Low', 'None'].map((l, i) => [l, d.prio[i]])} />
      </At>
      <Small y={938.5}>Top Assignees</Small>
      <Table
        y={964.5}
        tone={[undefined, undefined, OK]}
        cols={[
          ['Member', '395fr'],
          ['Total', '241fr'],
          ['Completed', '378fr'],
        ]}
        rows={d.who}
      />
      <Title y={time + 26}>Time Tracking</Title>
      <Tiles y={time + 58} cols={2} items={[['Total Hours', `${d.hours} hrs`]]} />
      <Small y={time + 148.5}>Hours by Project</Small>
      <At x={20} y={time + 174.5}>
        <Bars w={HALF} h={Math.max(160, 36 * d.by.length)} left={125} ticks={d.bt} rows={d.by} />
      </At>
      <Small x={RIGHT} y={time + 148.5}>
        Hours by Member
      </Small>
      <At x={RIGHT} y={time + 174.5}>
        <Bars w={HALF} h={Math.max(160, 36 * d.team.length)} left={125} ticks={d.tt} rows={d.team} />
      </At>
      <Title y={time + 206.5 + rows}>Team Members</Title>
    </>
  );
}

type Projects = View & { client: boolean; people: boolean };
const PROJECTS: Projects = { ...END, active: 'health', shown: 'health', open: ['Projects'], client: false, people: false };

export function ReportProjectsScreen() {
  const { ref, s, cur } = useFilm<Projects>(PROJECTS, PROJECTS, async (tools, set) => {
    const t = tools as Tools;
    const { k, click } = t;
    await k.wait(1500);
    await read(t, set, 'pie-In Progress', 'In Progress', 1100);
    await read(t, set, 'pie-On Hold', 'On Hold', 1200);

    await openReport(t, set, 'tasks');
    await k.wait(1500);
    await read(t, set, 'row-Lucas Hart', 'Lucas Hart', 1100);
    await read(t, set, 'row-Ethan Cole', 'Ethan Cole', 1900);

    await openReport(t, set, 'overview');
    await k.wait(1900);
    await click('client', { travel: 700 });
    set({ people: true });
    await k.wait(500);
    await choose(t, 'c-Emma Davis', () => set({ hot: 'Emma Davis' }));
    set({ people: false, hot: null, client: true, busy: true });
    await k.wait(550);
    set({ busy: false });
    await k.wait(2400);
    set({ y: 610 });
    await k.wait(2600);
    await openReport(t, set, 'health');
    set({ client: false });
    await k.wait(2000);
  });
  return (
    <div ref={ref}>
      <ReportsPage s={s} cur={cur}>
        {s.shown === 'health' && <Health tip={s.tip} />}
        {s.shown === 'tasks' && <Tasks tip={s.tip} />}
        {s.shown === 'overview' && <Overview client={s.client} menu={s.people} hot={s.hot} />}
      </ReportsPage>
    </div>
  );
}

/* ── 3. Services ── */

type Span = 'This Month' | 'This Year';
const STATE: Record<Span, { n: [string, number][]; k: [string, number][]; kt: number[] }> = {
  'This Month': {
    n: [
      ['Completed', 4],
      ['In Progress', 4],
      ['Pending', 2],
    ],
    k: [
      ['Completed', 5300],
      ['In Progress', 6800],
      ['Pending', 1800],
    ],
    kt: [0, 2000, 4000, 6000, 8000],
  },
  'This Year': {
    n: [
      ['Completed', 58],
      ['In Progress', 19],
      ['Pending', 7],
      ['Cancelled', 3],
    ],
    k: [
      ['Completed', 71200],
      ['In Progress', 24900],
      ['Pending', 8100],
      ['Cancelled', 2500],
    ],
    kt: [0, 20000, 40000, 60000, 80000],
  },
};

function Orders({ span, tip }: { span: Span; tip: string | null }) {
  const { sold, k, n } = SALES[span];
  const st = STATE[span];
  const names = sold.map((x) => x[0]);
  return (
    <>
      <Tiles
        y={20}
        cols={2}
        items={[
          ['Total Orders', sold.reduce((a, x) => a + x[1], 0)],
          ['Total Revenue', usd(sold.reduce((a, x) => a + x[1] * x[2], 0))],
        ]}
      />
      <Title y={118.5}>Orders by Status</Title>
      <At x={20} y={150.5} className="z-10">
        <Pie r={75} legend plain tip={tip} data={st.n.map(([l, v], i) => ({ l, n: v, c: [INDIGO, GREEN, AMBER, RED][i] }))} />
      </At>
      <Title x={RIGHT} y={118.5}>
        Revenue by Status
      </Title>
      <At x={RIGHT} y={150.5}>
        <Bars w={HALF} h={160} left={145} ticks={st.kt} rows={st.k} />
      </At>
      <Title y={374.5}>Top Services by Orders</Title>
      <At x={20} y={406.5}>
        <Bars w={FULL} h={180} left={145} ticks={n} rows={sold.map(([l, v]) => [l, v])} names={['orders']} at={420} over={rowOf(names, tip)} />
      </At>
      <Title y={610.5}>Top Services by Revenue</Title>
      <At x={20} y={642.5}>
        <Bars w={FULL} h={180} left={145} ticks={k} pre="$" post="k" rows={sold.map(([l, v, p]) => [l, (v * p) / 1000])} />
      </At>
    </>
  );
}

const SHOP: View = { ...END, active: 'services', shown: 'services', open: ['Service Catalog'] };

export function ReportServicesScreen() {
  const { ref, s, cur } = useFilm<View>({ ...SHOP, active: 'orders', shown: 'orders', period: 'This Month', dates: 'This Month' }, SHOP, async (t, set) => {
    const { k, point } = t;
    await k.wait(1700);
    await pickPeriod(t, set, 'This Year');
    await k.wait(1400);
    await read(t, set, 'pie-Completed', 'Completed', 1200);
    await read(t, set, 'row-SEO Retainer', 'SEO Retainer', 1500);
    await k.wait(300);

    await openReport(t, set, 'services');
    await k.wait(1500);
    await read(t, set, 'row-Website Design', 'Website Design', 1400);
    await read(t, set, 'row-Mobile App MVP', 'Mobile App MVP', 1400);
    for (const name of ['Website Design', 'Mobile App MVP', 'Brand Identity']) {
      await point(`line-${name}`, name === 'Website Design' ? 650 : 350, 300);
      set({ hot: name });
      await k.wait(750);
    }
    set({ hot: null });
    await k.wait(1700);
  });
  return (
    <div ref={ref}>
      <ReportsPage s={s} cur={cur}>
        {s.shown === 'orders' && <Orders span={s.dates === 'This Month' ? 'This Month' : 'This Year'} tip={s.tip} />}
        {s.shown === 'services' && <Services over={rowOf(SALES['This Year'].sold.map((x) => x[0]), s.tip)} hot={s.hot} />}
      </ReportsPage>
    </div>
  );
}

/* ── 4. Workload and hours ── */

/** How much of each teammate's time is taken, in percent. */
const LOAD: [string, number][] = [
  ['Lucas Hart', 92],
  ['Olivia Reed', 84],
  ['Ethan Cole', 71],
  ['Mia Torres', 63],
  ['Sofia Lane', 46],
  ['Noah Kim', 38],
];
const Capacity = ({ tip }: { tip: string | null }) => (
  <>
    <Filters />
    <Title y={84}>Utilization by Member</Title>
    <At x={20} y={116} className="z-10">
      <Bars w={FULL} h={240} left={115} ticks={[0, 25, 50, 75, 100]} post="%" rows={LOAD} each={LOAD.map(([, v]) => (v >= 80 ? GREEN : v >= 50 ? AMBER : RED))} names={['Utilization']} say={(v) => `${v}%`} at={420} over={rowOf(PEOPLE, tip)} />
    </At>
    <Title y={380}>Task Breakdown by Member</Title>
    <At x={20} y={412}>
      <Bars w={FULL} h={240} foot={18} left={115} ticks={[0, 15, 30, 45, 60]} colors={[GREEN, INDIGO, RED]} rows={TASKS.map(([n, all, done, late]) => [n, done, all - done - late, late])} />
      <Legend
        w={FULL}
        y={218}
        items={[
          ['Completed', GREEN],
          ['Pending', INDIGO],
          ['Overdue', RED],
        ]}
      />
    </At>
  </>
);

const DAYS: [string, number][] = [
  ['12-01', 32], ['12-02', 35], ['12-03', 31], ['12-04', 36], ['12-07', 30], ['12-08', 34], ['12-09', 38], ['12-10', 33], ['12-11', 37], ['12-14', 29],
  ['12-15', 36], ['12-16', 39], ['12-17', 34], ['12-18', 35], ['12-21', 31], ['12-22', 37], ['12-23', 33], ['12-24', 32], ['12-25', 30],
];
const Hours = ({ tip }: { tip: string | null }) => {
  const i = DAYS.findIndex((d) => d[0] === tip);
  return (
    <>
      <Filters />
      <Tiles y={84} cols={2} items={[['Total Hours', '642 hrs']]} />
      <Title y={182.5}>Daily Hours Trend</Title>
      <At x={20} y={214.5}>
        <Trend days={DAYS.map((d) => d[0])} lines={[[INDIGO, DAYS.map((d) => d[1])]]} ticks={[0, 10, 20, 30, 40]} tip={i < 0 ? null : { i, l: 'Hours' }} post=" hrs" />
      </At>
      <Title y={438.5}>Hours by Project</Title>
      <At x={20} y={470.5}>
        <Bars w={HALF} h={216} left={125} ticks={WHOLE.bt} rows={WHOLE.by} />
      </At>
      <Title x={RIGHT} y={438.5}>
        Hours by Member
      </Title>
      <At x={RIGHT} y={470.5}>
        <Bars w={HALF} h={216} left={125} ticks={WHOLE.tt} rows={WHOLE.team} each={[GREEN, INDIGO, AMBER, RED, '#8B5CF6']} />
      </At>
    </>
  );
};

const Members = () => (
  <>
    <Filters />
    <Tiles y={84} cols={2} items={[['Total Members', 6]]} />
    <Title y={182.5}>Completed vs Overdue by Member</Title>
    <At x={20} y={214.5}>
      <Bars w={FULL} h={264} foot={18} left={125} apart colors={[GREEN, RED]} ticks={[0, 9, 18, 27, 36]} rows={TASKS.map(([n, , done, late]) => [n, done, late])} />
      <Legend
        w={FULL}
        y={242}
        items={[
          ['Completed', GREEN],
          ['Overdue', RED],
        ]}
      />
    </At>
    <Title y={502.5}>Hours Logged by Member</Title>
    <At x={20} y={534.5}>
      <Bars w={FULL} h={216} left={125} ticks={WHOLE.tt} rows={WHOLE.team} each={[INDIGO, '#8B5CF6', '#06B6D4', AMBER, GREEN, RED]} />
    </At>
    <Title y={774.5}>Member Details</Title>
    <Table
      y={806.5}
      tone={[undefined, undefined, OK, LATE]}
      cols={[
        ['Member', '201fr'],
        ['Tasks Total', '205fr'],
        ['Completed', '193fr'],
        ['Overdue', '159fr'],
        ['Rate', '112fr'],
        ['Hours', '144fr'],
      ]}
      rows={TASKS.map(([n, all, done, late], i) => [n, `${all}`, `${done}`, `${late}`, `${Math.round((done / all) * 100)}%`, `${WHOLE.team[i][1]} hrs`])}
    />
  </>
);

/** Name, runs that worked and runs that failed. */
const RUNS: [string, number, number][] = [
  ['Welcome new contacts', 118, 0],
  ['Invoice paid, thank the client', 62, 2],
  ['Quotation accepted, start the project', 29, 4],
  ['Overdue invoice reminder', 20, 2],
  ['Nudge on stale deals', 9, 0],
];
const short = (n: string) => (n.length > 24 ? `${n.slice(0, 24)}…` : n);
const DAILY = ['12-01', '12-03', '12-05', '12-07', '12-09', '12-11', '12-13', '12-15', '12-17', '12-19', '12-21', '12-23', '12-25'];

const Runs = () => (
  <>
    <Tiles
      y={20}
      items={[
        ['Total Executions', 246],
        ['Successful', 238],
        ['Failed', 8],
        ['Success Rate', '96.7%'],
      ]}
    />
    <Title y={118.5}>Success Rate</Title>
    <At x={20} y={150.5} w={448}>
      <div className="mb-1 flex justify-between text-[14px] leading-5">
        Workflow Success Rate
        <span className="font-semibold" style={{ color: GREEN }}>
          96.7%
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full" style={{ background: K.line }}>
        <div className="h-full origin-left rounded-full" style={{ width: '96.7%', background: GREEN, animation: `rp-x .9s ${DRAW}` }} />
      </div>
    </At>
    <Title y={210.5}>Execution Outcome</Title>
    <At x={20} y={242.5}>
      <Pie
        r={75}
        inner={50}
        legend
        plain
        data={[
          { l: 'Successful', n: 238, c: GREEN },
          { l: 'Failed', n: 8, c: RED },
        ]}
      />
    </At>
    <Title x={RIGHT} y={210.5}>
      Daily Executions
    </Title>
    <At x={RIGHT} y={242.5}>
      <Trend
        w={HALF}
        foot={18}
        dots
        days={DAILY}
        ticks={[0, 6, 12, 18, 24]}
        lines={[
          [GREEN, [14, 17, 19, 16, 21, 18, 20, 17, 22, 19, 16, 21, 18]],
          [RED, [0, 1, 0, 0, 2, 0, 1, 0, 1, 0, 2, 0, 1]],
        ]}
      />
      <Legend
        w={HALF}
        y={178}
        shape="line"
        items={[
          ['Successful', GREEN],
          ['Failed', RED],
        ]}
      />
    </At>
    <Title y={466.5}>Top Workflows by Executions</Title>
    <At x={20} y={498.5}>
      <Bars w={FULL} h={250} foot={18} left={165} max={999} apart colors={[GREEN, RED]} ticks={[0, 30, 60, 90, 120]} rows={RUNS.map(([n, a, b]) => [short(n), a, b])} />
      <Legend
        w={FULL}
        y={228}
        items={[
          ['Successful', GREEN],
          ['Failed', RED],
        ]}
      />
    </At>
    <Title y={772.5}>Top Workflow Details</Title>
    <Table
      y={804.5}
      cols={[
        ['Workflow', '516fr'],
        ['Executions', '187fr'],
        ['Successful', '191fr'],
        ['Failed', '120fr'],
      ]}
      tone={[undefined, undefined, OK, LATE]}
      rows={RUNS.map(([n, a, b]) => [n, `${a + b}`, `${a}`, `${b}`])}
    />
  </>
);

const TEAM: View = { ...END, period: 'This Month', dates: 'This Month', active: 'capacity', shown: 'capacity', open: ['Projects'] };

export function ReportWorkloadScreen() {
  const { ref, s, cur } = useFilm<View>(TEAM, TEAM, async (t, set) => {
    const { k } = t;
    await k.wait(1500);
    await read(t, set, 'row-Lucas Hart', 'Lucas Hart', 1200);
    await read(t, set, 'row-Noah Kim', 'Noah Kim', 1500);

    await openReport(t, set, 'hours');
    await k.wait(1500);
    await read(t, set, 'day-11', '12-16', 1600);

    await openReport(t, set, 'members');
    await k.wait(1900);
    set({ y: 286 });
    await k.wait(2600);

    await choose(t, 'g-Automation', () => set({ hot: 'Automation' }));
    set({ hot: null, open: ['Projects', 'Automation'] });
    await k.wait(400);
    await openReport(t, set, 'runs');
    await k.wait(3000);
    await openReport(t, set, 'capacity');
    set({ open: ['Projects'] });
    await k.wait(2000);
  });
  return (
    <div ref={ref}>
      <ReportsPage s={s} cur={cur}>
        {s.shown === 'capacity' && <Capacity tip={s.tip} />}
        {s.shown === 'hours' && <Hours tip={s.tip} />}
        {s.shown === 'members' && <Members />}
        {s.shown === 'runs' && <Runs />}
      </ReportsPage>
    </div>
  );
}
