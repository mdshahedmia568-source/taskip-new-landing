'use client';

import type { ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { P, PublicInvoice, SettingsNav, Stage, pa, scrolled, type Bill as Invoice, type Pay } from './PortalAppParts';
import { ProjectHead } from './PortalAppScreens';
import { Overlay, POP } from './ProjectAppScreens';
import { SITE, STAGES } from './ProjectStepScreens';
import { FinanceTab, GROW, Panel, line, muted, usd, white, type Finance } from './ProfitAppScreens';
import { BILL, LIMITS, SettingsTab, choose, useFilm, type Bill, type Limit } from './ProfitStepScreens';
import { FINANCE, Refused, Timesheet, TrackTime, type Pop } from './BudgetAppScreens';

/*
 * "How Budget Approval Works in Taskip", steps 1 to 6, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: a project's Billing & budget settings and Finance
 * tab, the refused timer, the "Ask the client for more budget" window, the client's Budget
 * approval card on the project Overview and the owner's Budget Policy page. Labels, help texts and
 * messages are the app's own. Projects, people and figures are samples.
 */

const WHY = 'Extra revision round';
const CLIENT = 'Emma Davis';
const INVOICE: Invoice = { amt: 750, no: 'Inv-Dec-2026-1019', item: 'Extra hours (10h)', subject: SITE.name };

/* ── Shared fields ── */

const Label = ({ children }: { children: ReactNode }) => <div className="mb-1.5 text-[12px] leading-[18px] font-medium">{children}</div>;
const help = 'text-[12px] leading-[18px]';

function Input({ v, focus, t, w, ph }: { v: string; focus?: boolean; t?: string; w?: number; ph?: string }) {
  return (
    <div data-t={t} className="flex h-10 items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, width: w, boxShadow: INPUT_SHADOW, color: v ? K.fg : K.muted }}>
      {v || (focus ? '' : ph)}
      {focus && <Caret />}
    </div>
  );
}

function Select({ v, t, items, open, hot }: { v: string; t?: string; items: readonly string[]; open?: boolean; hot?: string | null }) {
  return (
    <div className="relative">
      <div data-t={t} className="flex h-10 items-center justify-between rounded-md border bg-white px-3 text-[14px]" style={line}>
        {v}
        <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
      </div>
      {open && (
        <div className="absolute right-0 left-0 z-20 rounded-md border p-1" style={{ ...POP, top: 44 }}>
          {items.map((l) => (
            <div key={l} data-t={`${t}-${l}`} className="relative flex h-8 items-center rounded pl-8 text-[14px]" style={{ background: (hot ?? v) === l ? '#EEECE8' : undefined }}>
              {v === l && <Check size={16} strokeWidth={2} className="absolute" style={{ left: 7 }} />}
              {l}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Ask the client for more budget ── */

const WAYS = ['Bill later', 'Invoice first'] as const;
type Way = (typeof WAYS)[number];
const AXES = ['Hours budget', 'Money budget'] as const;
type Axis = (typeof AXES)[number];
type Ask = { ask: boolean; axis: Axis; way: Way; extra: string; why: string; typing: 'extra' | 'why' | null; open: 'axis' | 'way' | null; hot: string | null; busy: boolean };
const ASK: Ask = { ask: false, axis: 'Hours budget', way: 'Bill later', extra: '', why: '', typing: null, open: null, hot: null, busy: false };

/** `both` when the project has a budget in hours and in money; `s.busy` when one of them already waits for an answer. */
function AskWindow({ s, both }: { s: Ask; both?: boolean }) {
  const hours = s.axis === 'Hours budget';
  return (
    <>
      <Overlay />
      <div className="absolute inset-0 z-30 flex items-center justify-center">
        <div className="relative w-[448px] rounded-lg border p-6" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
          <X size={16} strokeWidth={2} className="absolute" style={{ right: 16, top: 16, opacity: 0.7 }} />
          <div className="text-[20px] leading-5 font-semibold">Ask the client for more budget</div>
          <div className="mt-1.5 text-[14px] leading-5" style={muted}>
            The client is asked to approve. Once they do, the budget goes up and time tracking can go on.
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {both && (
              <div>
                <Label>What to extend</Label>
                <Select t="axis" v={s.axis} items={AXES} open={s.open === 'axis'} hot={s.hot} />
              </div>
            )}
            <div className={help} style={muted}>
              Current budget:{' '}
              <span className="font-medium" style={{ color: K.fg }}>
                {hours ? '40h' : usd(3000)}
              </span>
            </div>
            {s.busy ? (
              <div data-t="busy" className="rounded-md border px-3 py-2 text-[14px] leading-5" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
                A request for this is already waiting for the client&apos;s answer.
              </div>
            ) : (
              <>
                <div>
                  <Label>Extra ({hours ? 'hours' : 'USD'})</Label>
                  <Input t="extra" v={s.extra} focus={s.typing === 'extra'} />
                </div>
                <div>
                  <Label>How should it be paid?</Label>
                  <Select t="way" v={s.way} items={WAYS} open={s.open === 'way'} hot={s.hot} />
                  <div className={`mt-1 ${help}`} style={muted}>
                    {s.way === 'Invoice first' ? 'An invoice is sent to the client when they approve. Time tracking goes on once it is paid.' : 'Time tracking goes on when the client approves, and the work is invoiced later.'}
                  </div>
                </div>
                <div>
                  <Label>Why is it needed? (optional)</Label>
                  <div data-t="why" className="h-20 rounded-md border bg-white px-3 py-2 text-[14px] leading-5" style={{ ...line, boxShadow: INPUT_SHADOW }}>
                    {s.why}
                    {s.typing === 'why' && <Caret />}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="mt-4 flex justify-end gap-2 text-[14px] font-medium">
            <span data-t="cancel" className="flex h-10 items-center rounded-md border px-4" style={white}>
              Cancel
            </span>
            <span data-t="send" className="flex h-10 items-center rounded-md px-4" style={{ background: P, color: K.onPri, opacity: s.busy ? 0.5 : 1 }}>
              Send request
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

type Tools = Parameters<Parameters<typeof useFilm>[2]>[0];

/** Opens a select, moves to an option and picks it. */
async function pick<S extends { hot: string | null }>(t: Tools, set: (p: Partial<S>) => void, id: string, v: string, open: Partial<S>, done: Partial<S>) {
  await t.click(id, { travel: 700 });
  set(open);
  await t.k.wait(550);
  await choose(t, `${id}-${v}`, () => set({ hot: v } as Partial<S>));
  set({ ...done, hot: null });
  await t.k.wait(700);
}

/** Fills the amount and the reason, then sends the request. */
async function fill({ k, click }: Tools, set: (p: Partial<Ask>) => void, extra: string) {
  await click('extra', { travel: 650 });
  set({ typing: 'extra' });
  await k.type((v) => set({ extra: v }), extra, 140);
  await k.wait(350);
}
async function send({ k, click }: Tools, set: (p: Partial<Ask>) => void) {
  await click('why', { travel: 550 });
  set({ typing: 'why' });
  await k.type((v) => set({ why: v }), WHY, 50);
  await k.wait(450);
  await click('send', { travel: 650 });
}

/* ── 1. What happens at the budget ── */

/** 42 hours are already logged against a budget of 40 hours and USD 3000. */
const OVER: Finance = {
  rev: 3150,
  labor: 2030,
  inv: 1500,
  paid: 1500,
  team: [
    ['Noah Kim', 24, 1200, 98],
    ['Lucas Hart', 18, 830, 98],
  ],
  costed: 98,
};
const atBudget = (l: Limit): Finance => ({
  ...OVER,
  budget: { hours: 42, maxHours: 40, max: 3000, over: l === 'Limited overrun' ? 10 : 0, note: LIMITS[l] + (l === 'Limited overrun' ? ' Stops at 110%.' : '') },
});

type CapSt = Bill & { page: 'settings' | 'finance'; toast: string | null };
const C0: CapSt = { ...BILL, page: 'settings', toast: null };

export function BudgetCapsScreen() {
  const { ref, s, cur } = useFilm<CapSt>(C0, { ...C0, page: 'finance', hours: '40', amount: '3000', limit: 'Limited overrun' }, async (t, set) => {
    const { k, click, point } = t;
    const see = async (l: Limit) => {
      await click('limit', { travel: 700 });
      set({ lMenu: true });
      await k.wait(550);
      await choose(t, `l-${l}`, () => set({ hot: l }));
      set({ lMenu: false, hot: null, limit: l });
      await k.wait(1300);
      await click('save-budget', { travel: 700 });
      set({ toast: 'Budget updated' });
      await k.wait(1200);
      await click('tab-Finance', { travel: 800 });
      set({ page: 'finance', toast: null });
      await k.wait(900);
      await point('cap-note', 2300);
    };
    await k.wait(1100);
    for (const [id, v] of [
      ['hours', '40'],
      ['amount', '3000'],
    ] as const) {
      await click(id, { travel: 700 });
      set({ focus: id });
      await k.type((n) => set({ [id]: n }), v, 120);
      await k.wait(350);
    }
    set({ focus: null });
    await see('Limited overrun');
    await click('tab-Settings', { travel: 800 });
    set({ page: 'settings' });
    await k.wait(800);
    await see('Warn only');
    await click('tab-Settings', { travel: 800 });
    set({ page: 'settings' });
    await k.wait(800);
    // Back to the default: the 42 hours already logged stay.
    await see('Hard limit');
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'settings' ? <SettingsTab p={SITE} at="Billing & budget" y={262} bill={s} /> : <FinanceTab y={0} p={SITE} d={atBudget(s.limit)} more />}
        {/* Where the pointer rests to read the Budget card. */}
        <At x={1420} y={575} w={2} h={2} t="cap-note" />
      </Stage>
    </div>
  );
}

/* ── The owner's Budget Policy page ── */

const MODES: Limit[] = ['Hard limit', 'Limited overrun', 'Warn only'];
const PEOPLE = ['Owner (always)', 'Administrators', 'Managers', 'Project leads'];
const VIA = ['In app notification', 'Email'];
type Policy = {
  modes: string[];
  mode: Limit;
  overrun: string;
  leads: boolean;
  marks: string;
  to: string[];
  via: string[];
  refused: boolean;
  must: boolean;
  behalf: boolean;
  ways: string[];
  way: Way;
  wait: boolean;
  release: boolean;
  open: 'mode' | 'way' | null;
  hot: string | null;
  focus: 'marks' | 'overrun' | null;
  y: number;
  toast: string | null;
};
/** The defaults of a new workspace. */
const POLICY: Policy = {
  modes: MODES,
  mode: 'Hard limit',
  overrun: '10',
  leads: true,
  marks: '80, 90, 100',
  to: ['Owner (always)', 'Administrators'],
  via: ['In app notification'],
  refused: false,
  must: false,
  behalf: false,
  ways: ['Bill later'],
  way: 'Bill later',
  wait: true,
  release: false,
  open: null,
  hot: null,
  focus: null,
  y: 0,
  toast: null,
};
const flip = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);

/** The page's own plain-words summary of the choices. */
function summary(s: Policy): string[] {
  const names: Record<string, string> = { 'Owner (always)': 'the owner', Administrators: 'administrators', Managers: 'managers', 'Project leads': 'project leads' };
  const both = s.ways.length === 2;
  return [
    s.modes.length === 3 ? 'Projects may use any cap mode.' : `Projects may only use: ${s.modes.join(', ')}.`,
    `New projects start as: ${s.mode}.`,
    s.leads ? "Project leads can change a project's budget caps." : "Only administrators and managers can change a project's budget caps.",
    `At ${s.marks
      .split(', ')
      .map((m) => `${m}%`)
      .join(', ')} of a budget, ${s.to.map((p) => names[p]).join(', ')} are told by ${s.via.map((v) => v.toLowerCase()).join(' and ')}.`,
    s.refused ? 'When someone is refused time at the limit, the same people are told, once a day per project.' : 'Nobody is told when time is refused at the limit.',
    s.must ? 'Nobody on the team can raise a budget directly: they ask the client with a request.' : 'Administrators, managers and leads can raise a budget directly.',
    'A request waiting 48 hours for the client is escalated to the administrators.',
    s.behalf ? 'An administrator can answer a request for the client, and it is recorded.' : 'Only the client can answer a request.',
    both ? `A request can be billed later or invoiced first; new ones start as ${s.way.toLowerCase()}.` : `A request can only be: ${s.ways.join(', ').toLowerCase()}.`,
    ...(both
      ? [
          s.wait ? 'With an invoice first, work waits until the invoice is paid.' : 'With an invoice first, work goes on as soon as the client approves.',
          s.release ? 'An administrator can let work go on before payment, with a note.' : 'Work cannot go on before payment.',
        ]
      : []),
  ];
}

const Split = ({ title, sub, first, children }: { title: string; sub: string; first?: boolean; children: ReactNode }) => (
  <section className={`grid grid-cols-[240px_minmax(0,1fr)] gap-x-10 p-6 ${first ? '' : 'border-t'}`} style={line}>
    <div>
      <div className="text-[16px] leading-6 font-semibold">{title}</div>
      <div className="mt-1 text-[14px] leading-5" style={muted}>
        {sub}
      </div>
    </div>
    <div className="grid gap-5">{children}</div>
  </section>
);

const Fld = ({ l, hint, children }: { l: string; hint?: string; children: ReactNode }) => (
  <div className="grid content-start gap-1.5">
    <div className="text-[14px] leading-5 font-medium">{l}</div>
    {children}
    {hint && (
      <div className={help} style={muted}>
        {hint}
      </div>
    )}
  </div>
);

const Checks = ({ items, on, lock }: { items: readonly string[]; on: string[]; lock?: string }) => (
  <div className="grid gap-2">
    {items.map((l) => (
      <div key={l} className="flex items-center gap-2 text-[14px] leading-none">
        <span data-t={`c-${l}`} className="flex h-4 w-4 items-center justify-center rounded border" style={{ borderColor: on.includes(l) ? P : K.line, background: on.includes(l) ? P : undefined, color: K.onPri, opacity: l === lock ? 0.5 : 1 }}>
          {on.includes(l) && <Check size={14} strokeWidth={2} />}
        </span>
        {l}
      </div>
    ))}
  </div>
);

const Turn = ({ l, d, on, t, className = '' }: { l: string; d: string; on: boolean; t: string; className?: string }) => (
  <div className={`flex items-center justify-between gap-4 ${className}`} style={line}>
    <div>
      <div className="text-[14px] leading-none font-medium">{l}</div>
      <div className={`mt-1.5 ${help}`} style={muted}>
        {d}
      </div>
    </div>
    <span data-t={t} className="h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors duration-200" style={{ background: on ? P : K.line }}>
      <span className="block h-5 w-5 rounded-full shadow-md transition-transform duration-200" style={{ background: K.bg, transform: on ? 'translateX(20px)' : undefined }} />
    </span>
  </div>
);

const TABS = ['Project Lists', 'Task Templates', 'Project programs', 'Time Tracking', 'Billing Profiles', 'Budget Policy'];

function PolicyPage({ s }: { s: Policy }) {
  return (
    <>
      <At x={326} y={73} w={1274} h={883} className="overflow-hidden">
        <div className="absolute" style={{ left: 156, top: 20, width: 960, ...scrolled(s.y) }}>
          <div className="text-[24px] leading-7 font-semibold">Projects &amp; Tasks</div>
          <div className="mt-1 text-[14px] leading-5" style={muted}>
            What a project may do when it reaches its budget, who is told, and how extra budget is requested.
          </div>
          <div className="mt-4 flex h-10 gap-1 border-b text-[14px]" style={line}>
            {TABS.map((l) => (
              <span key={l} className="flex h-10 items-center border-b-2 px-3" style={{ borderColor: l === 'Budget Policy' ? P : 'transparent', color: l === 'Budget Policy' ? K.fg : K.muted, fontWeight: l === 'Budget Policy' ? 600 : 400 }}>
                {l}
              </span>
            ))}
          </div>
          <div className="mt-5 flex h-[62px] items-center gap-3 rounded-md border px-4 text-[14px]" style={{ borderColor: pa(30), background: pa(10) }}>
            <span className="h-2 w-2 rounded-full" style={{ background: P }} />
            <span className="flex-1">
              <span className="font-medium">Projects &amp; Tasks is on for everyone.</span> <span style={muted}>Turn modules on or off in one place.</span>
            </span>
            <span className="flex h-9 items-center rounded-md border px-3 font-medium" style={{ background: '#fff', borderColor: '#C7C3BD' }}>
              Open Modules &amp; Menu
            </span>
          </div>
          <div className="mt-5 rounded-md border bg-white" style={line}>
            <Split first title="Cap modes" sub="What projects may do when they reach their budget.">
              <div className={help} style={muted}>
                What a project may do when it reaches its budget. Hard stops time at the budget, limited overrun stops it a set percent above, and warn only never stops it.
              </div>
              <Checks items={MODES} on={s.modes} />
              <div className="grid grid-cols-2 gap-5">
                <Fld l="Mode for new projects">
                  <Select t="mode" v={s.mode} items={MODES} open={s.open === 'mode'} hot={s.hot} />
                </Fld>
                <Fld l="Default overrun (%)" hint="Used when a project is set to limited overrun without its own percent.">
                  <Input t="overrun" v={s.overrun} focus={s.focus === 'overrun'} />
                </Fld>
              </div>
              <Turn t="leads" on={s.leads} l="Project leads can change budget caps" d="When off, only administrators and managers can change a project's caps. A client never sees or sets a budget." />
            </Split>
            <Split title="Budget alerts" sub="Who is told, and how, as a budget nears its limit.">
              <Fld l="Alert at these percents of a budget" hint="Going over the budget always sends one more alert.">
                <Input t="marks" v={s.marks} focus={s.focus === 'marks'} ph="80, 90, 100" />
              </Fld>
              <div className="grid grid-cols-2 gap-5">
                <Fld l="Who is told">
                  <Checks items={PEOPLE} on={s.to} lock={PEOPLE[0]} />
                </Fld>
                <Fld l="How">
                  <Checks items={VIA} on={s.via} />
                </Fld>
              </div>
              <Turn t="refused" on={s.refused} l="Tell them when time is refused" d="Sent when someone cannot track time because a limit is reached, at most once a day per project." />
            </Split>
            <Split title="Budget requests" sub="How the team asks clients for more budget and gets paid.">
              <div className={help} style={muted}>
                When the team needs more budget, they ask the client with a request. These choices say who may do what, and how a request is paid.
              </div>
              <div>
                <Turn className="pb-3.5" t="must" on={s.must} l="The team must ask the client for more budget" d="When on, nobody on the team can raise a budget directly, administrators included. The client approves each increase instead." />
                <Turn className="border-t pt-3.5" t="behalf" on={s.behalf} l="Administrators can answer for the client" d="For a client who cannot or will not answer. The request shows that an administrator answered, and the client is told." />
              </div>
              <Fld l="Tell administrators after (hours)" hint="How long a request may wait for the client before the administrators are told.">
                <Input v="48" w={112} />
              </Fld>
              <Fld l="Ways to fulfil a request" hint="Bill later: work goes on and is invoiced later. Invoice first: an invoice is sent when the client approves.">
                <Checks items={WAYS} on={s.ways} />
              </Fld>
              <Fld l="Default for new requests">
                <Select t="dway" v={s.way} items={WAYS} open={s.open === 'way'} hot={s.hot} />
              </Fld>
              <div>
                <Turn className="pb-3.5" t="wait" on={s.wait} l="Work waits for payment" d="With an invoice first, the budget goes up only when the invoice is paid. When off, it goes up as soon as the client approves." />
                <Turn className="border-t pt-3.5" t="release" on={s.release} l="Administrators can let work go on before payment" d="They must leave a note. The invoice stays owed." />
              </div>
            </Split>
            <Split title="What this does" sub="A plain words summary of your current choices.">
              <ul className="list-disc space-y-1 pl-5 text-[14px] leading-5">
                {summary(s).map((l) => (
                  <li key={l} style={{ animation: 'svc-fade .4s ease-out' }}>
                    {l}
                  </li>
                ))}
              </ul>
            </Split>
            <div className="flex justify-end border-t px-6 py-4" style={line}>
              <span data-t="save" className="flex h-10 items-center rounded-md px-4 text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
                Save
              </span>
            </div>
          </div>
          <div className="mt-6 border-t pt-4 pb-5" style={line}>
            <div className="mb-2 text-[12px] leading-[18px] font-semibold tracking-[.05em] uppercase" style={muted}>
              Related settings
            </div>
            <span className="inline-flex h-9 items-center gap-1.5 rounded-md border bg-white px-3 text-[14px]" style={line}>
              Projects &amp; Tasks: Billing Profiles
              <ArrowRight size={14} strokeWidth={2} style={muted} />
            </span>
          </div>
        </div>
      </At>
      <SettingsNav active="Projects & Tasks" />
    </>
  );
}

const PolicyStage = ({ s, cur }: { s: Policy; cur: Parameters<typeof Stage>[0]['cur'] }) => (
  <Stage shell="settings" crumbs={['Settings', 'Budget']} toast={s.toast} cur={cur}>
    <PolicyPage s={s} />
  </Stage>
);

/** Where each part of the page is in view. */
const Y = { alerts: 440, requests: 800, end: 1190 };

/* ── 2. Alerts ── */

const ALERTED: Policy = { ...POLICY, marks: '75, 90, 100', to: [...POLICY.to, 'Managers', 'Project leads'], via: VIA, refused: true, y: Y.alerts };

export function BudgetAlertsScreen() {
  const { ref, s, cur } = useFilm<Policy>(POLICY, ALERTED, async ({ k, click }, set) => {
    await k.wait(1200);
    set({ y: Y.alerts });
    await k.wait(1300);
    await click('marks', { travel: 750 });
    set({ focus: 'marks', marks: '' });
    await k.type((marks) => set({ marks }), ALERTED.marks, 90);
    await k.wait(600);
    set({ focus: null });
    let to = POLICY.to;
    for (const who of ['Managers', 'Project leads']) {
      await click(`c-${who}`, { travel: 600 });
      to = flip(to, who);
      set({ to });
      await k.wait(450);
    }
    await click('c-Email', { travel: 700 });
    set({ via: VIA });
    await k.wait(700);
    await click('refused', { travel: 750 });
    set({ refused: true });
    await k.wait(1100);
    // The summary says it in plain words.
    set({ y: Y.end });
    await k.wait(2600);
    await click('save', { travel: 800 });
    set({ toast: 'Budget policy saved' });
    await k.wait(2200);
  });
  return (
    <div ref={ref}>
      <PolicyStage s={s} cur={cur} />
    </div>
  );
}

/* ── 3. Refused time becomes a request ── */

const LIMITED: Finance = { ...FINANCE, budget: { hours: 30, maxHours: 40, max: 3000 }, request: undefined };
type ReqSt = Ask & Pop & { page: 'time' | 'finance'; refused: boolean; toast: string | null };
const R0: ReqSt = { ...ASK, page: 'time', track: false, pick: false, project: null, refused: false, toast: null };

export function BudgetRequestScreen() {
  const { ref, s, cur } = useFilm<ReqSt>(R0, { ...R0, page: 'finance' }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1000);
    await click('track', { travel: 800 });
    set({ track: true, project: SITE.name });
    await k.wait(900);
    await click('start', { travel: 700 });
    await k.wait(250);
    set({ refused: true });
    await k.wait(1700);
    await click('more-budget', { travel: 800 });
    set({ ask: true, track: false, refused: false });
    await k.wait(1000);
    // Hours or money.
    await pick<ReqSt>(t, set, 'axis', 'Money budget', { open: 'axis' }, { open: null, axis: 'Money budget' });
    await fill(t, set, '750');
    set({ typing: null });
    await pick<ReqSt>(t, set, 'way', 'Invoice first', { open: 'way' }, { open: null, way: 'Invoice first' });
    await k.wait(900);
    await send(t, set);
    set({ ask: false, typing: null, toast: 'Request sent' });
    await k.wait(1500);
    await click('tab-Finance', { travel: 800 });
    set({ page: 'finance', toast: null });
    await k.wait(2600);
    // One request at a time for the same budget.
    await click('ask', { travel: 850 });
    set({ ask: true, busy: true });
    await k.wait(700);
    await point('busy', 2200);
    await click('cancel', { travel: 650 });
    set({ ask: false });
    await k.wait(1300);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'time' ? <Timesheet /> : <FinanceTab y={0} p={SITE} d={{ ...LIMITED, request: { extra: '750', why: WHY, money: true } }} />}
        <At x={1242} y={18} w={113} h={36} t="track" />
        {s.track && <TrackTime s={s} />}
        {s.refused && <Refused />}
        {s.ask && <AskWindow s={s} both />}
      </Stage>
    </div>
  );
}

/* ── The client's project Overview ── */

type Card = { card: 'ask' | 'pay' | null; note: string; noting: boolean };
const COUNTS: [number, number, number][] = [
  [2, 29, 0],
  [2, 29, 0],
  [0, 0, 0],
  [3, 43, 3],
  [0, 0, 0],
];
const TILES: [string, string, string, string][] = [
  ['In progress', '2', 'Working & review', K.info],
  ['Overdue', '0', 'On schedule', K.fg],
  ['Due in 7 days', '4', 'Upcoming deadlines', K.fg],
  ['Time tracked', '40h', '40h billable', K.fg],
];

function Approval({ s, way }: { s: Card; way: Way }) {
  return (
    <Panel title="Budget approval" className="mb-3.5">
      {s.card === 'ask' ? (
        <div className="flex flex-col gap-3 px-5 py-4">
          <div className="text-[13px] leading-[19.5px]">
            <span className="font-medium">Noah Kim</span> asks for <span className="font-semibold">+10h</span>
            <div className="mt-1" style={muted}>
              {WHY}
            </div>
          </div>
          <div data-t="will" className="text-[12.5px] leading-[18.75px]" style={muted}>
            {way === 'Bill later'
              ? 'If you approve, the budget goes up by this much and the team can keep tracking time.'
              : 'If you approve, an invoice for this amount is sent to you. The budget goes up and the team can keep tracking time once it is paid.'}
          </div>
          <div data-t="note" className="h-20 rounded-md border bg-white px-3 py-2 text-[14px] leading-5" style={{ ...line, boxShadow: INPUT_SHADOW, color: s.note ? K.fg : K.muted }}>
            {s.note || (s.noting ? '' : 'Add a note (optional)')}
            {s.noting && <Caret />}
          </div>
          <div className="flex gap-2 text-[14px] font-medium">
            <span data-t="approve" className="flex h-9 items-center rounded-md px-3" style={{ background: P, color: K.onPri }}>
              Approve
            </span>
            <span data-t="decline" className="flex h-9 items-center rounded-md border px-3" style={white}>
              Decline
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 px-5 py-4 text-[13px] leading-5" style={{ animation: 'svc-fade .3s ease-out' }}>
          <span className="flex-1">
            <span className="font-semibold">+10h</span> Approved. Waiting for your payment.
          </span>
          <span data-t="invoice" className="text-[14px] font-medium underline underline-offset-2" style={{ color: P }}>
            View invoice
          </span>
        </div>
      )}
    </Panel>
  );
}

function ClientOverview({ s, way }: { s: Card; way: Way }) {
  const len = 2 * Math.PI * 41;
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <ProjectHead tab="Overview" pct={SITE.pct} />
      <At x={308} y={204} w={1268}>
        {s.card && <Approval s={s} way={way} />}
        <div className="flex h-[156px] overflow-hidden rounded-[14px] border" style={line}>
          <div className="flex items-center gap-5 pl-[22px]" style={{ width: 462, background: 'rgba(228,226,221,.8)' }}>
            <span className="relative flex h-24 w-24 items-center justify-center text-[16px] font-semibold">
              <svg className="absolute inset-0 -rotate-90" width={96} height={96}>
                <circle cx={48} cy={48} r={41} fill="none" stroke={K.soft} strokeWidth={11} />
                <circle cx={48} cy={48} r={41} fill="none" stroke={P} strokeWidth={11} strokeLinecap="round" strokeDasharray={`${(len * SITE.pct) / 100} ${len}`} />
              </svg>
              {SITE.pct}%
            </span>
            <span>
              <span className="block text-[10.5px] leading-[15.75px] font-medium tracking-[.06em] uppercase" style={muted}>
                Project progress
              </span>
              <span className="mt-1.5 block text-[17px] leading-[25.5px] font-semibold">3 of 7 tasks completed</span>
              <span className="mt-[11px] inline-flex h-[25px] items-center gap-1.5 rounded-full px-[11px] text-[12.5px] font-medium" style={{ background: 'rgba(33,196,93,.1)', color: '#126E34' }}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                On schedule
              </span>
            </span>
          </div>
          {TILES.map(([l, v, d, c]) => (
            <div key={l} className="flex-1 border-l px-5 pt-[18px]" style={line}>
              <div className="text-[12.5px] leading-[18.75px]" style={muted}>
                {l}
              </div>
              <div className="mt-[7px] text-[26px] leading-[27.3px] font-semibold" style={{ color: c }}>
                {v}
              </div>
              <div className="mt-[5px] text-[11.5px] leading-[16px]" style={muted}>
                {d}
              </div>
            </div>
          ))}
        </div>
        <Panel
          title="Work by stage"
          className="mt-3.5"
          right={
            <span className="text-[12.5px] font-normal" style={muted}>
              5 stages · 7 tasks
            </span>
          }
        >
          <div className="grid grid-cols-5 gap-3 px-5 py-4">
            {COUNTS.map(([n, pct, ok], i) => {
              const c = i === 3 ? '#21C45D' : K.muted;
              return (
                <div key={STAGES[i][0]} className="h-32 rounded-[11px] px-4 pt-[15px]" style={{ background: `color-mix(in srgb, ${c} 15%, transparent)` }}>
                  <div className="flex items-center gap-2 text-[13.5px] leading-[18px] font-medium">
                    <span className="h-2 w-2 rounded" style={{ background: c }} />
                    {STAGES[i][0]}
                  </div>
                  <div className="mt-3 text-[26px] leading-[26px] font-semibold">
                    {n}
                    <span className="ml-1.5 text-[12px] font-normal" style={muted}>
                      {pct}% of project
                    </span>
                  </div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full" style={{ background: 'rgba(112,107,102,.2)' }}>
                    <div className="h-full rounded-full" style={{ width: n ? `${(ok / n) * 100}%` : 0, background: c }} />
                  </div>
                  <div className="mt-2 text-[11.5px] leading-4" style={muted}>
                    {ok} of {n} completed
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </At>
    </div>
  );
}

const CLIENT_SHELL = { shell: 'client', active: 'Projects', open: ['Main menu'] } as const;
const NOTE = 'Go ahead, thank you.';
/** The budget after ten more hours. */
const RAISED: Finance = { ...FINANCE, budget: { hours: 30, maxHours: 50 }, request: undefined };

/* ── 4. The client answers ── */

type CliSt = Card & { client: boolean; toast: string | null };
const L0: CliSt = { client: true, card: 'ask', note: '', noting: false, toast: null };

export function BudgetClientScreen() {
  const { ref, s, cur } = useFilm<CliSt>(L0, L0, async ({ k, click, point }, set) => {
    await k.wait(1500);
    await point('will', 2000, -300);
    await click('note', { travel: 700 });
    set({ noting: true });
    await k.type((note) => set({ note }), NOTE, 60);
    await k.wait(600);
    set({ noting: false });
    await point('decline', 900);
    await click('approve', { travel: 550 });
    set({ card: null, toast: 'Request approved' });
    await k.wait(2300);
    // The team sees the answer, and the budget is 50 hours.
    set({ client: false, toast: null });
    await k.wait(4000);
  });
  return (
    <div ref={ref}>
      <Stage {...(s.client ? CLIENT_SHELL : { shell: 'team' as const })} open={s.client ? ['Main menu'] : []} crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.client ? <ClientOverview s={s} way="Bill later" /> : <FinanceTab y={0} p={SITE} d={{ ...RAISED, done: { extra: '10', by: CLIENT, note: NOTE } }} />}
      </Stage>
    </div>
  );
}

/* ── 5. Bill later, or invoice first ── */

type PaySt = Ask & Card & { page: 'finance' | 'client' | 'invoice'; stage: 'none' | 'sent' | 'waiting' | 'paid'; pay: Pay; toast: string | null };
const P0: PaySt = { ...ASK, page: 'finance', stage: 'none', card: 'ask', note: '', noting: false, pay: 'idle', toast: null };

export function BudgetPayScreen() {
  const { ref, s, cur } = useFilm<PaySt>(P0, { ...P0, stage: 'waiting' }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1200);
    await click('ask', { travel: 850 });
    set({ ask: true });
    await k.wait(900);
    await fill(t, set, '10');
    set({ typing: null });
    await pick<PaySt>(t, set, 'way', 'Invoice first', { open: 'way' }, { open: null, way: 'Invoice first' });
    await k.wait(1200);
    await send(t, set);
    set({ ask: false, typing: null, stage: 'sent', toast: 'Request sent' });
    await k.wait(1900);
    // The client approves.
    set({ page: 'client', toast: null });
    await k.wait(900);
    await point('will', 1900, -200);
    await click('approve', { travel: 650 });
    set({ card: 'pay', toast: 'Request approved' });
    await k.wait(1900);
    // The team waits for the payment.
    set({ page: 'finance', stage: 'waiting', toast: null });
    await k.wait(2900);
    // The client pays.
    set({ page: 'client' });
    await k.wait(700);
    await click('invoice', { travel: 750 });
    set({ page: 'invoice' });
    await k.wait(1400);
    await click('confirm', { travel: 850 });
    set({ pay: 'busy' });
    await k.wait(1100);
    set({ pay: 'paid' });
    await k.wait(1800);
    // The budget is up and work goes on.
    set({ page: 'finance', stage: 'paid' });
    await k.wait(3600);
  });
  const done = { extra: '10', by: CLIENT, invoice: INVOICE.no };
  const d: Finance =
    s.stage === 'paid'
      ? { ...RAISED, inv: FINANCE.inv + INVOICE.amt, paid: FINANCE.paid + INVOICE.amt, done }
      : {
          ...FINANCE,
          inv: FINANCE.inv + (s.stage === 'waiting' ? INVOICE.amt : 0),
          request: s.stage === 'sent' ? { extra: '10', why: WHY } : undefined,
          paying: s.stage === 'waiting' ? { extra: '10', invoice: INVOICE.no, status: 'sent' } : undefined,
        };
  const client = s.page === 'client';
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'invoice' ? 'bare' : client ? 'client' : 'team'} active={client ? 'Projects' : undefined} open={client ? ['Main menu'] : []} crumbs={['Projects', SITE.name]} toast={s.toast} cur={cur}>
        <style>{GROW}</style>
        {s.page === 'finance' && <FinanceTab y={0} p={SITE} d={d} />}
        {client && <ClientOverview s={s} way="Invoice first" />}
        {s.page === 'invoice' && <PublicInvoice pay={s.pay} gw="stripe" bill={INVOICE} />}
        {s.ask && <AskWindow s={s} />}
      </Stage>
    </div>
  );
}

/* ── 6. The policy ── */

export function BudgetPolicyScreen() {
  const { ref, s, cur } = useFilm<Policy>(POLICY, POLICY, async (t, set) => {
    const { k, click } = t;
    await k.wait(1500);
    // The mode new projects start with, and who may change it.
    await pick<Policy>(t, set, 'mode', 'Limited overrun', { open: 'mode' }, { open: null, mode: 'Limited overrun' });
    await click('overrun', { travel: 650 });
    set({ focus: 'overrun', overrun: '' });
    await k.type((overrun) => set({ overrun }), '15', 160);
    await k.wait(500);
    set({ focus: null });
    await click('leads', { travel: 750 });
    set({ leads: false });
    await k.wait(900);
    // Requests.
    set({ y: Y.requests });
    await k.wait(1200);
    await click('must', { travel: 750 });
    set({ must: true });
    await k.wait(700);
    await click('behalf', { travel: 600 });
    set({ behalf: true });
    await k.wait(700);
    await click('c-Invoice first', { travel: 750 });
    set({ ways: [...WAYS] });
    await k.wait(800);
    set({ y: Y.end });
    await k.wait(1100);
    await click('release', { travel: 750 });
    set({ release: true });
    await k.wait(2600);
    await click('save', { travel: 800 });
    set({ toast: 'Budget policy saved' });
    await k.wait(2400);
  });
  return (
    <div ref={ref}>
      <PolicyStage s={s} cur={cur} />
    </div>
  );
}
