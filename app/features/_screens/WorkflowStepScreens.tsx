'use client';

import { type ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { At, K } from './ServiceAppScreens';
import { P, Stage } from './PortalAppParts';
import { Ico, TEMPLATE } from './DocAppScreens';
import { Rail } from './EmailAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { Overlay } from './ProjectAppScreens';
import { ADMIN, Build, Drawer, Field, Lab, List, Logs, Merge, Panel, ROWS, Rules, Sec, Start, head, type Log, type Row, type RuleState, type Run, type Step } from './WorkflowAppScreens';

/*
 * "How Workflow Automation Works in Taskip", the four steps, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: the template library, the builder and its step
 * settings, "Test with a contact", the execution logs and the workflow list. Workflows, people
 * and figures are samples.
 */

type Tools = Parameters<Parameters<typeof useFilm<State>>[2]>[0];
type Setter = (p: Partial<State>) => void;

type State = {
  view: 'list' | 'build';
  over: 'start' | 'templates' | 'test' | null;
  title: string;
  flow: Step[];
  sel: string | null;
  /** What has been typed or picked in the step settings, by field. */
  v: Record<string, string>;
  merge: string | null;
  rules: RuleState['rules'];
  pop: string | null;
  hot: string | null;
  q: string;
  pal: number;
  focus: string | null;
  dirty: boolean;
  live: boolean;
  tested: 'no' | 'found' | 'picked' | 'done';
  logs: boolean;
  chip: string;
  one: Run | null;
  runs: Run[];
  group: string;
  menu: boolean;
  toast: string | null;
};
const BASE: State = { view: 'build', over: null, title: '', flow: [], sel: null, v: {}, merge: null, rules: 'shut', pop: null, hot: null, q: '', pal: 0, focus: null, dirty: false, live: false, tested: 'no', logs: false, chip: 'All', one: null, runs: [], group: 'All triggers', menu: false, toast: null };

/** A step under `after`, or under one of its branches when `out` is given. */
const step = (id: string, kind: Step['kind'], name: string, after?: string, o: Partial<Step> & { out?: number } = {}): Step => {
  const { out = 0, ...rest } = o;
  return { id, kind, name, x: 0, y: 0, outs: kind === 'End' ? [] : [''], ok: true, after: after ? { id: after, out } : undefined, ...rest };
};
/** Places steps one under the other, 140px apart. */
const column = (...steps: Step[]) => steps.map((n, i) => ({ ...n, y: i * 140 }));

/* ── Step settings ── */

const PICKS: [string, [string, string][]][] = [
  ['Contact', [['First name', 'contact.first_name'], ['Last name', 'contact.last_name'], ['Full name', 'contact.full_name'], ['Email', 'contact.email'], ['Phone', 'contact.phone'], ['Owner name', 'contact.owner.name']]],
  ['Deal', [['Deal amount', 'opportunity.amount']]],
  ['Trigger', [['Form name', 'trigger.data.form_name']]],
];

/** The "Insert merge field" link and, when open, its list. */
function MergeField({ id, s }: { id: string; s: State }) {
  return (
    <div className="relative">
      <Merge t={`m-${id}`} />
      {s.merge === id && (
        <div className="absolute z-20 overflow-hidden rounded-md border p-2" style={{ ...line, left: 0, top: 29, width: 256, height: 282, background: K.bg, boxShadow: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)', animation: 'svc-in .18s ease-out' }}>
          <div className="flex h-8 items-center rounded-md border px-2 text-[14px]" style={{ borderColor: K.fg, color: 'rgba(112,107,102,.7)' }}>
            Search merge fields
          </div>
          {PICKS.map(([g, items]) => (
            <div key={g} className="mt-2">
              <div className="text-[12px] leading-[18px] font-medium" style={muted}>
                {g}
              </div>
              {items.map(([l, key]) => (
                <div key={l} data-t={`mf-${l}`} className="mt-1 flex h-6 items-center justify-between rounded px-2 text-[14px] whitespace-nowrap" style={{ background: s.hot === l ? K.soft : undefined }}>
                  {l}
                  <code className="font-mono text-[11px]" style={muted}>{`{{${key}}}`}</code>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Settings({ s, n, h }: { s: State; n: Step; h: number }) {
  const text = (l: string, id: string, o: { opt?: boolean; h?: number; merge?: boolean; ph?: string } = {}) => (
    <div className="mt-5">
      <Lab must={!o.opt}>{l}</Lab>
      <div className="mt-[7px]">
        <Field v={s.v[id] ?? ''} t={id} on={s.focus === id} h={o.h} ph={o.ph} />
      </div>
      {o.merge && <MergeField id={id} s={s} />}
    </div>
  );
  const pick = (l: string, v: string, o: { id?: string; must?: boolean; first?: boolean } = {}) => (
    <div className={o.first ? undefined : 'mt-5'}>
      <Lab must={o.must}>{l}</Lab>
      <div className="mt-[7px]">
        <Field v={v} t={o.id} sel on={o.id ? s.focus === o.id : false} ph="Select…" />
      </div>
    </div>
  );
  const sec = (l: string) => (
    <div className="mt-5">
      <Sec>{l}</Sec>
    </div>
  );
  const body: Record<string, () => ReactNode> = {
    'Send email': () => (
      <>
        {pick('Template', '')}
        {text('Subject', 'subject', { merge: true })}
        {text('Body', 'body', { h: 98, merge: true })}
      </>
    ),
    'Set lifecycle stage': () => (
      <>
        {sec('Settings')}
        {pick('Contact type', s.v.type ?? '', { id: 'type', must: true })}
        {sec('Advanced')}
        {text('Lead status', 'status', { opt: true })}
      </>
    ),
    'Update contact field': () => (
      <>
        {text('Field', 'field')}
        {text('Value', 'value', { merge: true })}
      </>
    ),
    'Create deal': () => (
      <>
        {sec('Settings')}
        {text('Pipeline', 'pipe')}
        {text('Stage', 'stage')}
        {text('Name', 'name')}
        {sec('Advanced')}
        {text('Amount', 'amt', { opt: true })}
        {pick('Owner', '')}
      </>
    ),
    'Notify team': () => (
      <>
        {text('Notify', 'who', { opt: true, ph: 'Comma separated ids' })}
        <div className="mt-5">
          <Lab>Channels</Lab>
          <div className="mt-1.5 flex flex-col gap-1 text-[14px] leading-5">
            {['In app', 'Email', 'Push'].map((c) => (
              <span key={c} data-t={`ch-${c}`} className="flex items-center gap-2">
                <span className="flex h-[13px] w-[13px] items-center justify-center rounded-[2px] border" style={s.v[c] ? { background: '#0075FF', borderColor: '#0075FF', color: '#fff' } : { background: '#fff', borderColor: '#767676' }}>
                  {s.v[c] && <Check size={11} strokeWidth={3.5} />}
                </span>
                {c}
              </span>
            ))}
          </div>
        </div>
        {text('Message', 'msg', { h: 98, merge: true })}
      </>
    ),
    'Send webhook': () => (
      <>
        {sec('Settings')}
        {text('URL', 'url')}
        {pick('Method', s.v.method ?? '', { id: 'method', must: true })}
        {sec('Advanced')}
        <div className="mt-4">
          <Lab>Headers</Lab>
          {s.v.row && (
            <div className="mt-[7px] flex items-center gap-2" style={{ animation: 'svc-in .2s ease-out' }}>
              <Field v={s.v.hk ?? ''} t="hk" on={s.focus === 'hk'} w={137} />
              <Field v={s.v.hv ?? ''} t="hv" on={s.focus === 'hv'} w={137} />
              <span className="pl-1.5" style={muted}>
                ×
              </span>
            </div>
          )}
          <span data-t="addrow" className="mt-2.5 block w-fit text-[14px] leading-5" style={{ color: P }}>
            Add row
          </span>
        </div>
        {text('Body', 'json', { opt: true, h: 98, merge: true })}
      </>
    ),
  };
  return (
    <Panel id={n.id} h={h} fixed={n.kind === 'Trigger'} y={s.merge === 'json' ? 330 : 0}>
      {n.kind === 'Trigger' && (
        <>
          {pick('Trigger', n.name, { first: true })}
          {n.name === 'Form submitted' && text('Form', 'form')}
        </>
      )}
      {n.kind === 'Action' && (
        <>
          {pick('Action', n.name, { first: true })}
          {body[n.name]?.()}
        </>
      )}
      {n.kind === 'Wait' && (
        <>
          <Sec>Settings</Sec>
          {pick('Wait', 'For a duration')}
          {sec('Advanced')}
          {text('Amount', 'amount', { opt: true })}
          {pick('Unit', 'days')}
        </>
      )}
      {n.kind === 'If else' && (
        <>
          <div className="pt-2">
            <Rules s={{ branch: s.v.branch ?? 'Branch 1', focus: s.focus, rules: s.rules, field: s.v.rf ?? 'First name', op: s.v.op ?? 'is', value: s.v.rv ?? '', pop: s.pop, hot: s.hot }} />
          </div>
          <div className="mt-4 text-[14px] leading-5" style={{ color: P }}>
            Add branch
          </div>
        </>
      )}
      {n.kind === 'End' && (
        <div className="pt-2 text-[14px]" style={muted}>
          This step has no settings.
        </div>
      )}
    </Panel>
  );
}

/* ── Templates ── */

const LIBRARY: [string, [string, string, string][]][] = [
  [
    'Contacts',
    [
      ['Welcome new contacts', 'Send a welcome email as soon as a contact is added.', 'Contact created'],
      ['Follow up with new contacts', 'Create a task for the contact owner to reach out within two days.', 'Contact created'],
      ['Nurture new contacts', 'Welcome email, a check-in after three days and a task if there is no reply.', 'Contact created'],
    ],
  ],
  [
    'Deals',
    [
      ['Celebrate a won deal', 'Tell the team when a deal changes status, and note it on the record.', 'Opportunity status changed'],
      ['Nudge on stale deals', 'Create a task for the owner when a deal has had no activity for a while.', 'Opportunity stale'],
    ],
  ],
  [
    'Invoices',
    [
      ['Remind about overdue invoices', 'Email the client when an invoice passes its due date.', 'Invoice overdue'],
      ['Thank customers for paying', 'Send a thank you email when an invoice is paid.', 'Invoice paid'],
    ],
  ],
];

function Templates({ y }: { y: number }) {
  return (
    <>
      <Overlay />
      <At x={480} y={72} w={635} h={812} className="z-30 overflow-hidden rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <div className="absolute" style={{ left: 24, top: 24 - y, right: 24, transition: 'top 700ms cubic-bezier(.45,.05,.25,1)' }}>
          <div className="text-[20px] leading-5 font-semibold">Workflow templates</div>
          <div className="mt-1.5 text-[14px] leading-5" style={muted}>
            Pick a template. It opens as an unpublished draft you can change.
          </div>
          <div className="mt-4 flex h-9 items-center rounded-md border px-3 text-[14px]" style={{ ...line, color: 'rgba(112,107,102,.7)' }}>
            Search templates
          </div>
          {LIBRARY.map(([g, items]) => (
            <div key={g} className="mt-4">
              <div className={head} style={muted}>
                {g}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {items.map(([l, d, tr]) => (
                  <div key={l} className="relative rounded-lg border text-[12px] leading-[18px]" style={{ ...line, height: 184.5 }}>
                    <span className="absolute flex h-8 w-8 items-center justify-center rounded-md" style={{ left: 12, top: 12, background: 'rgba(0,179,137,.1)', color: P }}>
                      <Ico d={TEMPLATE} />
                    </span>
                    <span className="absolute text-[14px] leading-5 font-semibold whitespace-nowrap" style={{ left: 12, top: 52 }}>
                      {l}
                    </span>
                    <span className="absolute" style={{ left: 12, right: 12, top: 80, ...muted }}>
                      {d}
                    </span>
                    <span className="absolute text-[11px]" style={{ left: 12, top: 124, ...muted }}>
                      Trigger: {tr}
                    </span>
                    <span data-t={`use-${l}`} className="absolute font-semibold" style={{ left: 12, top: 149, color: P }}>
                      Use template
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16 }} />
      </At>
    </>
  );
}

/* ── Test with a contact ── */

type Would = { l: string; st: 'Would run' | 'Would wait'; note?: string; text?: string[] };
const WOULD: Would[] = [
  { l: 'Contact created', st: 'Would run' },
  { l: 'If / else', st: 'Would run', note: 'Branch taken: High value' },
  { l: 'Notify team', st: 'Would run', text: ['Hannah Cole is a high value lead'] },
  { l: 'End', st: 'Would run' },
];

function Test({ s }: { s: State }) {
  const input = (t: string, children: ReactNode, on?: boolean) => (
    <div data-t={t} className="flex h-9 items-center justify-between rounded-md border px-2 text-[14px]" style={{ borderColor: on ? K.fg : K.line }}>
      {children}
    </div>
  );
  const has = s.tested === 'picked' || s.tested === 'done';
  return (
    <Drawer title="Test with a contact" sub="See which path a contact would take. Nothing is changed or sent to them." w={448}>
      <div className="absolute flex flex-col" style={{ left: 24, right: 24, top: 116 }}>
        <Field v="Contact" sel />
        <div className="mt-3">
          {has
            ? input('who', <>Hannah Cole (hannah@example.com)<span style={{ color: P }}>Change</span></>)
            : input('who', s.v.find ? <span>{s.v.find}</span> : <span style={{ color: 'rgba(112,107,102,.7)' }}>Search contacts</span>, s.focus === 'who')}
        </div>
        {s.tested === 'found' && (
          <div data-t="hannah" className="mt-1 flex h-8 items-center gap-2 rounded px-2 text-[14px]" style={{ background: s.hot === 'hannah' ? K.soft : undefined }}>
            Hannah Cole <span style={muted}>hannah@example.com</span>
          </div>
        )}
        <span data-t="run" className="mt-3.5 flex h-10 w-[87px] items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: has ? 1 : 0.5 }}>
          Run test
        </span>
        {s.tested === 'done' && (
          <div className="mt-4 text-[14px] leading-5" style={{ animation: 'svc-fade .3s ease-out' }}>
            <div style={muted}>The contact would reach the end of the workflow.</div>
            {WOULD.map((w, i) => (
              <div key={w.l} className="mt-2 rounded-md border p-3" style={{ ...line, animation: `svc-in .3s ease-out ${i * 300}ms both` }}>
                <div className="flex justify-between">
                  <span className="font-medium">{w.l}</span>
                  <span style={muted}>{w.st}</span>
                </div>
                {w.note && (
                  <div className="mt-1" style={muted}>
                    {w.note}
                  </div>
                )}
                {w.text && (
                  <div className="mt-1 rounded p-2" style={{ background: K.soft }}>
                    {w.text.map((t) => (
                      <div key={t}>{t}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}

/* ── Frame and moves ── */

const COLS = [24, 132, 232, 350];
type ListProps = { rows?: Row[]; total?: number };

function Screen({ s, cur, list, rest = { active: 0 } }: { s: State; cur: ReturnType<typeof useFilm>['cur']; list?: ListProps; rest?: { active: number; done?: number; errors?: number } }) {
  const n = s.flow.find((f) => f.id === s.sel);
  const count = (st: string) => s.runs.filter((r) => r.status === st).length;
  return (
    <Stage shell="settings" crumbs={['Workflows']} toast={s.toast} cur={cur}>
      {s.view === 'list' ? (
        <List {...list} group={s.group} menu={s.menu} hot={s.hot} />
      ) : (
        <Build top={s} flow={s.flow} sel={s.sel} q={s.q} pal={s.pal} rest={rest} panel={(h) => n && <Settings s={s} n={n} h={h} />} />
      )}
      <Rail on={ADMIN} />
      {s.over === 'start' && <Start />}
      {s.over === 'templates' && <Templates y={s.pal} />}
      {s.over === 'test' && <Test s={s} />}
      {s.logs && (
        <Logs
          cols={COLS}
          n={{ Entered: s.runs.length, Active: count('Active'), Waiting: count('Waiting'), Completed: count('Completed'), Exited: count('Exited'), Failed: count('Failed') }}
          runs={s.chip === 'All' ? s.runs : s.runs.filter((r) => r.status === s.chip)}
          chip={s.chip}
          one={s.one}
        />
      )}
    </Stage>
  );
}

/** Moves every film shares. They keep their own copy of the steps and of what has been filled in. */
function moves(t: Tools, set: Setter, from: State) {
  const { k, click, el } = t;
  let flow = from.flow;
  let v = from.v;
  const put = (p: Record<string, string>) => {
    v = { ...v, ...p };
    set({ v });
  };
  const m = {
    put,
    change: (id: string, p: Partial<Step>) => {
      flow = flow.map((n) => (n.id === id ? { ...n, ...p } : n));
      set({ flow, dirty: true });
    },
    done: async (id: string) => {
      m.change(id, { ok: true });
      set({ focus: null });
      await k.wait(380);
    },
    to: async (group: string) => {
      set({ pal: el?.querySelector<HTMLElement>(`[data-t="grp-${group}"]`)?.offsetTop ?? 0 });
      await k.wait(700);
    },
    add: async (label: string, n: Step) => {
      await click(`add-${label}`, { travel: 480 });
      flow = [...flow, n];
      set({ flow, sel: n.id, dirty: true });
      await k.wait(480);
    },
    type: async (id: string, text: string, ms = 24, travel = 420) => {
      await click(id, { travel });
      set({ focus: id });
      const was = v[id] ?? '';
      await k.type((x) => put({ [id]: was + x }), text, ms);
    },
    merge: async (id: string, label: string) => {
      await click(`m-${id}`, { travel: 380 });
      set({ merge: id });
      await k.wait(id === 'json' ? 600 : 260);
      await choose(t, `mf-${label}`, () => set({ hot: label }));
      const key = PICKS.flatMap(([, i]) => i).find(([l]) => l === label)![1];
      put({ [id]: `${v[id] ?? ''}{{${key}}}` });
      set({ merge: null, hot: null });
      await k.wait(260);
    },
    pick: async (id: string, text: string) => {
      await click(id, { travel: 420 });
      set({ focus: id });
      await k.wait(260);
      put({ [id]: text });
      await k.wait(260);
    },
    publish: async () => {
      await click('shut', { travel: 550 });
      set({ sel: null, pal: 0 });
      await k.wait(600);
      await click('publish', { travel: 500 });
      set({ live: true, dirty: false, toast: 'Workflow published' });
      await k.wait(1500);
    },
  };
  return m;
}

/* ── 1 · Build workflows with complete information ── */

const DRAFT = column(step('start', 'Trigger', 'Contact created'), step('email', 'Action', 'Send email', 'start'));
const BUILD = column(
  step('start', 'Trigger', 'Form submitted'),
  step('email', 'Action', 'Send email', 'start'),
  step('lead', 'Action', 'Set lifecycle stage', 'email'),
  step('field', 'Action', 'Update contact field', 'lead'),
  step('deal', 'Action', 'Create deal', 'field'),
  step('end', 'End', 'End', 'deal'),
);
const BUILD_V = { subject: 'Welcome, {{contact.first_name}}', body: 'Hi {{contact.first_name}}, thanks for getting in touch.', form: 'Website enquiry', type: 'Lead', status: 'New', field: 'Enquiry from', value: '{{contact.first_name}} {{contact.email}}', pipe: 'Sales', stage: 'New', name: 'Website enquiry' };
const BUILD_END: State = { ...BASE, title: 'Welcome new contacts', flow: BUILD, sel: 'field', v: BUILD_V };
const BUILD_START: State = { ...BASE, view: 'list', title: 'Welcome new contacts', flow: DRAFT, v: { subject: BUILD_V.subject, body: BUILD_V.body } };

export function WorkflowBuildScreen() {
  const { ref, s, cur } = useFilm<State>(BUILD_START, BUILD_END, async (t, set) => {
    const { k, click } = t;
    const m = moves(t, set, BUILD_START);
    await k.wait(700);
    await click('create', { travel: 650 });
    set({ over: 'start' });
    await k.wait(450);
    await click('template', { travel: 550 });
    set({ over: 'templates' });
    await k.wait(900);
    set({ pal: 300 });
    await k.wait(1200);
    set({ pal: 0 });
    await k.wait(850);
    await click('use-Welcome new contacts', { travel: 550 });
    set({ over: null, view: 'build', toast: 'Workflow created' });
    await k.wait(900);

    // A new trigger asks for its form until it is given one.
    await click('node-start', { travel: 550, dy: -20 });
    set({ sel: 'start' });
    await k.wait(300);
    await click('search', { travel: 450 });
    set({ focus: 'q', toast: null });
    await k.type((q) => set({ q }), 'form', 70);
    await k.wait(200);
    await click('add-Form submitted', { travel: 350 });
    m.change('start', { name: 'Form submitted', ok: false });
    set({ q: '', focus: null });
    await k.wait(900);
    await m.type('form', BUILD_V.form, 32);
    await m.done('start');

    await m.to('Contact');
    await m.add('Set lifecycle stage', { ...BUILD[2], ok: false });
    await m.pick('type', 'Lead');
    await m.type('status', 'New', 50);
    await m.done('lead');
    await m.add('Update contact field', { ...BUILD[3], ok: false });
    await m.type('field', BUILD_V.field, 32);
    await m.merge('value', 'First name');
    m.put({ value: '{{contact.first_name}} ' });
    await m.merge('value', 'Email');
    await m.done('field');
    await k.wait(400);

    await m.to('Pipeline');
    await m.add('Create deal', { ...BUILD[4], ok: false });
    await m.type('pipe', 'Sales', 40);
    await m.type('stage', 'New', 50, 300);
    await m.type('name', BUILD_V.name, 26, 300);
    await m.done('deal');
    await m.to('Other');
    await m.add('End', BUILD[5]);
    await m.publish();
    await k.wait(900);
  });
  return (
    <div ref={ref}>
      <Screen s={s} cur={cur} />
    </div>
  );
}

/* ── 2 · Branch logic with conditions and delays ── */

const TRIGGER = step('start', 'Trigger', 'Contact created');
const BRANCH: Step[] = [
  TRIGGER,
  step('split', 'If else', 'If / else', 'start', { y: 140, sum: '1', outs: ['High value', 'Else'] }),
  step('team', 'Action', 'Notify team', 'split', { x: -180, y: 300 }),
  step('wait', 'Wait', 'Wait', 'split', { x: 180, y: 300, out: 1, sum: '2 days' }),
  step('email', 'Action', 'Send email', 'wait', { x: 180, y: 440 }),
  step('end1', 'End', 'End', 'team', { x: -180, y: 440 }),
  step('end2', 'End', 'End', 'email', { x: 180, y: 580 }),
];
const BRANCH_V = { branch: 'High value', rf: 'Value', op: 'is at least', rv: '5000', msg: '{{contact.full_name}} is a high value lead', 'In app': '1', Email: '1', amount: '2', subject: 'Any questions?', body: 'Hi {{contact.first_name}}, can we help with anything?' };
const DAY = '12/28/2026, 10:';
const FAILED: Run = {
  name: 'Theo Marsh',
  status: 'Failed',
  step: 'Send email',
  at: '12/26/2026, 10:03:12 AM',
  rows: [
    ['Status', 'Failed'],
    ['Current step', 'Send email'],
    ['Steps run', '4'],
    ['Entered', '12/26/2026, 10:03:12 AM'],
    ['Left', `${DAY}03:14 AM`],
  ],
  err: 'The email could not be sent.',
  log: [
    { l: 'Contact created', st: 'Done', at: '12/26/2026, 10:03:12 AM' },
    { l: 'If / else', st: 'Done', at: '12/26/2026, 10:03:12 AM' },
    { l: 'Wait', st: 'Done', at: `${DAY}03:13 AM` },
    { l: 'Send email', st: 'Failed', at: `${DAY}03:14 AM`, err: 'The email could not be sent.' },
  ],
};
/** The same run after Retry: its last step goes through and the contact reaches the end. */
const retried = (r: Run, at: string): Run => ({
  ...r,
  status: 'Completed',
  step: 'End',
  err: undefined,
  rows: r.rows.filter(([l]) => l !== 'Current step').map(([l, v]) => [l, l === 'Status' ? 'Completed' : l === 'Steps run' ? `${+v + 1}` : l === 'Left' ? at : v]),
  log: [...r.log.map((g): Log => (g.st === 'Failed' ? { l: g.l, st: 'Done', at } : g)), { l: 'End', st: 'Done', at }],
});
const ran = (name: string, status: string, at: string, st = status === 'Waiting' ? 'Wait' : 'End'): Run => ({ name, status, step: st, at, rows: [], log: [] });
const BRANCH_RUNS = [FAILED, ran('Hannah Cole', 'Completed', `${DAY}21:40 AM`), ran('Emma Davis', 'Waiting', '12/27/2026, 4:12:08 PM')];
const BRANCH_END: State = { ...BASE, title: 'Welcome by value', flow: BRANCH, sel: 'split', v: BRANCH_V, rules: 'rule' };
const BRANCH_START: State = { ...BASE, title: 'Welcome by value', flow: [TRIGGER] };

export function WorkflowBranchScreen() {
  const { ref, s, cur } = useFilm<State>(BRANCH_START, BRANCH_END, async (t, set) => {
    const { k, click } = t;
    const m = moves(t, set, BRANCH_START);
    await k.wait(700);
    await m.to('Other');
    await m.add('If / else', { ...BRANCH[1], ok: false, outs: ['Branch 1', 'Else'] });
    await click('branch', { travel: 500 });
    set({ focus: 'branch' });
    await k.type((x) => {
      m.put({ branch: x });
      m.change('split', { outs: [x, 'Else'] });
    }, 'High value', 34);
    set({ focus: null });
    await click('rules', { travel: 300 });
    set({ rules: 'none' });
    await k.wait(300);
    await click('rule', { travel: 300 });
    set({ rules: 'rule' });
    await k.wait(250);
    await click('field', { travel: 300 });
    set({ pop: 'field' });
    await k.wait(200);
    await choose(t, 'f-Value', () => set({ hot: 'Value' }));
    set({ pop: null, hot: null });
    m.put({ rf: 'Value' });
    await click('op', { travel: 300 });
    set({ pop: 'op' });
    await k.wait(200);
    await choose(t, 'o-is at least', () => set({ hot: 'is at least' }));
    set({ pop: null, hot: null });
    m.put({ op: 'is at least' });
    await click('value', { travel: 300 });
    set({ focus: 'value' });
    await k.type((rv) => m.put({ rv }), '5000', 80);
    await click('apply', { travel: 350 });
    set({ rules: 'done' });
    await m.done('split');

    await m.to('Messaging');
    await m.add('Notify team', { ...BRANCH[2], ok: false });
    await click('ch-In app', { travel: 400, dx: -16 });
    m.put({ 'In app': '1' });
    await click('ch-Email', { travel: 200, dx: -16 });
    m.put({ Email: '1' });
    await m.merge('msg', 'Full name');
    await m.type('msg', ' is a high value lead', 24, 300);
    await m.done('team');

    await m.to('Other');
    await m.add('Wait', { ...BRANCH[3], sum: '1 days' });
    await click('amount', { travel: 450 });
    set({ focus: 'amount' });
    await k.wait(200);
    m.put({ amount: '2' });
    m.change('wait', { sum: '2 days' });
    await k.wait(400);
    set({ focus: null });
    await m.to('Messaging');
    await m.add('Send email', { ...BRANCH[4], ok: false });
    await m.type('subject', BRANCH_V.subject, 26);
    await m.type('body', BRANCH_V.body, 14, 300);
    await m.done('email');
    await m.to('Other');
    await m.add('End', BRANCH[5]);
    await m.add('End', BRANCH[6]);
    await m.publish();

    await click('test', { travel: 600 });
    set({ over: 'test', toast: null });
    await k.wait(450);
    await click('who', { travel: 450 });
    set({ focus: 'who' });
    await k.type((find) => m.put({ find }), 'Hannah', 50);
    set({ tested: 'found' });
    await k.wait(250);
    await choose(t, 'hannah', () => set({ hot: 'hannah' }));
    set({ tested: 'picked', focus: null, hot: null });
    await k.wait(200);
    await click('run', { travel: 350 });
    set({ tested: 'done' });
    await k.wait(2600);
    await click('close', { travel: 600 });
    set({ over: null });
    await k.wait(400);

    await click('logs', { travel: 500 });
    set({ logs: true, runs: BRANCH_RUNS });
    await k.wait(900);
    await click('run-Theo Marsh', { travel: 500 });
    set({ one: FAILED });
    await k.wait(1900);
    await click('retry', { travel: 500 });
    set({ one: retried(FAILED, `${DAY}24:02 AM`), toast: 'Retry started' });
    await k.wait(2800);
  });
  return (
    <div ref={ref}>
      <Screen s={s} cur={cur} rest={{ active: 0 }} />
    </div>
  );
}

/* ── 3 · Track every workflow in a visual timeline ── */

const OVERDUE = 'Overdue invoice reminder';
const TRACK: Step[] = [
  step('start', 'Trigger', 'Invoice overdue'),
  step('email', 'Action', 'Send email', 'start', { y: 140 }),
  step('wait', 'Wait', 'Wait', 'email', { y: 280, sum: '3 days' }),
  step('split', 'If else', 'If / else', 'wait', { y: 420, sum: '1', outs: ['Replied', 'Else'] }),
  step('end1', 'End', 'End', 'split', { x: -180, y: 560 }),
  step('task', 'Action', 'Create task', 'split', { x: 180, y: 560, out: 1 }),
  step('end2', 'End', 'End', 'task', { x: 180, y: 700 }),
];
const EMMA: Run = {
  name: 'Emma Davis',
  status: 'Completed',
  step: 'End',
  at: '12/22/2026, 8:00:02 AM',
  rows: [
    ['Status', 'Completed'],
    ['Steps run', '6'],
    ['Entered', '12/22/2026, 8:00:02 AM'],
    ['Left', '12/25/2026, 8:00:06 AM'],
  ],
  log: [
    { l: 'Invoice overdue', st: 'Done', at: '12/22/2026, 8:00:02 AM' },
    { l: 'Send email', st: 'Done', at: '12/22/2026, 8:00:04 AM' },
    { l: 'Wait', st: 'Done', at: '12/25/2026, 8:00:04 AM' },
    { l: 'If / else', st: 'Done', at: '12/25/2026, 8:00:05 AM' },
    { l: 'Create task', st: 'Done', at: '12/25/2026, 8:00:06 AM' },
    { l: 'End', st: 'Done', at: '12/25/2026, 8:00:06 AM' },
  ],
};
const THEO: Run = {
  name: 'Theo Marsh',
  status: 'Failed',
  step: 'Send email',
  at: '12/27/2026, 8:00:02 AM',
  rows: [
    ['Status', 'Failed'],
    ['Current step', 'Send email'],
    ['Steps run', '2'],
    ['Entered', '12/27/2026, 8:00:02 AM'],
    ['Left', '12/27/2026, 8:00:05 AM'],
  ],
  err: 'The email could not be sent.',
  log: [
    { l: 'Invoice overdue', st: 'Done', at: '12/27/2026, 8:00:02 AM' },
    { l: 'Send email', st: 'Failed', at: '12/27/2026, 8:00:05 AM', err: 'The email could not be sent.' },
  ],
};
const TRACK_RUNS = [THEO, ran('Hannah Cole', 'Waiting', '12/26/2026, 8:00:02 AM'), ran('Mia Torres', 'Waiting', '12/26/2026, 8:00:02 AM'), EMMA, ran('Ethan Cole', 'Completed', '12/19/2026, 8:00:03 AM'), ran('Sofia Lane', 'Completed', '12/18/2026, 8:00:02 AM')];
const TRACK_END: State = { ...BASE, title: OVERDUE, flow: TRACK, live: true, logs: true, runs: TRACK_RUNS, one: EMMA, group: 'Invoice' };
const TRACK_START: State = { ...TRACK_END, view: 'list', logs: false, one: null, group: 'All triggers' };

export function WorkflowTimelineScreen() {
  const { ref, s, cur } = useFilm<State>(TRACK_START, TRACK_END, async (t, set) => {
    const { k, click } = t;
    await k.wait(900);
    await click('group', { travel: 650 });
    set({ menu: true });
    await k.wait(500);
    await choose(t, 'g-Invoice', () => set({ hot: 'Invoice' }));
    set({ menu: false, hot: null, group: 'Invoice' });
    await k.wait(900);
    await click(`row-${OVERDUE}`, { travel: 700 });
    set({ view: 'build' });
    await k.wait(1100);
    await click('logs', { travel: 600 });
    set({ logs: true });
    await k.wait(1300);
    await click('run-Emma Davis', { travel: 600 });
    set({ one: EMMA });
    await k.wait(4000);
    await click('back', { travel: 600 });
    set({ one: null });
    await k.wait(500);
    await click('chip-Failed', { travel: 450 });
    set({ chip: 'Failed' });
    await k.wait(900);
    await click('run-Theo Marsh', { travel: 500 });
    set({ one: THEO });
    await k.wait(3200);
  });
  const rows = s.group === 'Invoice' ? ROWS.filter((r) => r.trigger.startsWith('Invoice')) : ROWS;
  return (
    <div ref={ref}>
      <Screen s={s} cur={cur} list={{ rows }} rest={{ active: 2, done: 3, errors: 1 }} />
    </div>
  );
}

/* ── 4 · Connect to any external service ── */

const SYNC = 'Paid invoice sync';
const HOOK = column(step('start', 'Trigger', 'Invoice paid'), step('hook', 'Action', 'Send webhook', 'start'), step('team', 'Action', 'Notify team', 'hook'), step('end', 'End', 'End', 'team'));
const JSON_A = '{ "event": "invoice.paid", "client": "';
const HOOK_V = { url: 'https://hooks.example.com/paid', method: 'POST', row: '1', hk: 'Content-Type', hv: 'application/json', json: `${JSON_A}{{contact.full_name}}" }`, msg: 'Paid invoice sent to accounting', 'In app': '1' };
const HOOKED: Run = {
  name: 'Emma Davis',
  status: 'Failed',
  step: 'Send webhook',
  at: `${DAY}31:12 AM`,
  rows: [
    ['Status', 'Failed'],
    ['Current step', 'Send webhook'],
    ['Steps run', '2'],
    ['Entered', `${DAY}31:12 AM`],
    ['Left', `${DAY}31:14 AM`],
  ],
  err: 'The webhook answered 500.',
  log: [
    { l: 'Invoice paid', st: 'Done', at: `${DAY}31:12 AM` },
    { l: 'Send webhook', st: 'Failed', at: `${DAY}31:14 AM`, err: 'The webhook answered 500.' },
  ],
};
const SENT = ((): Run => {
  const at = `${DAY}33:40 AM`;
  const r = retried(HOOKED, at);
  return { ...r, rows: r.rows.map(([l, v]) => [l, l === 'Steps run' ? '4' : v]), log: [...r.log.slice(0, 2), { l: 'Notify team', st: 'Done', at }, r.log[2]] };
})();
const HOOK_RUNS = [HOOKED, ran('Hannah Cole', 'Completed', `${DAY}30:47 AM`), ran('Theo Marsh', 'Completed', `${DAY}30:05 AM`)];
const DOZENS: Row[] = [
  { name: SYNC, cat: 'Invoices', trigger: 'Invoice paid', on: true, enrolled: '0 / 3', last: '28-Dec-2026 10:33:40', total: 3, errors: 1 },
  ...ROWS.slice(0, 4),
  { name: 'New deal to the team chat', cat: 'Deals', trigger: 'Deal created', on: true, enrolled: '0 / 47', last: '26-Dec-2026 11:08:31', total: 47, errors: 0 },
  { name: 'Website enquiry follow-up', cat: 'Contacts', trigger: 'Form submitted', on: true, enrolled: '3 / 86', last: '26-Dec-2026 09:52:14', total: 89, errors: 0 },
  { name: 'Booking to the calendar service', cat: 'Bookings', trigger: 'Appointment booked', on: true, enrolled: '0 / 38', last: '24-Dec-2026 15:20:09', total: 38, errors: 0 },
  { name: 'Portal access, send the guide', cat: 'Contacts', trigger: 'Portal access given', on: true, enrolled: '1 / 25', last: '23-Dec-2026 13:44:27', total: 26, errors: 0 },
  ROWS[4],
];
const HOOK_END: State = { ...BASE, title: SYNC, flow: HOOK, sel: 'hook', v: HOOK_V };
const HOOK_START: State = { ...BASE, title: SYNC, flow: HOOK.slice(0, 1) };

export function WorkflowConnectScreen() {
  const { ref, s, cur } = useFilm<State>(HOOK_START, HOOK_END, async (t, set) => {
    const { k, click } = t;
    const m = moves(t, set, HOOK_START);
    await k.wait(700);
    await m.to('Other');
    await m.add('Send webhook', { ...HOOK[1], ok: false });
    await m.type('url', HOOK_V.url, 26);
    await m.pick('method', 'POST');
    await m.done('hook');
    await click('addrow', { travel: 400 });
    m.put({ row: '1' });
    await k.wait(300);
    await m.type('hk', HOOK_V.hk, 28, 300);
    await m.type('hv', HOOK_V.hv, 24, 300);
    await m.type('json', JSON_A, 16, 350);
    set({ focus: null });
    await m.merge('json', 'Full name');
    await m.type('json', '" }', 60, 300);
    set({ focus: null });
    await k.wait(700);
    await m.to('Messaging');
    await m.add('Notify team', { ...HOOK[2], ok: false });
    await click('ch-In app', { travel: 400, dx: -16 });
    m.put({ 'In app': '1' });
    await m.type('msg', HOOK_V.msg, 22);
    await m.done('team');
    await m.to('Other');
    await m.add('End', HOOK[3]);
    await m.publish();

    await click('logs', { travel: 500 });
    set({ logs: true, runs: HOOK_RUNS, toast: null });
    await k.wait(1100);
    await click('run-Emma Davis', { travel: 550 });
    set({ one: HOOKED });
    await k.wait(2400);
    await click('retry', { travel: 550 });
    set({ one: SENT, runs: [SENT, ...HOOK_RUNS.slice(1)], toast: 'Retry started' });
    await k.wait(2900);
    await click('close', { travel: 550 });
    set({ logs: false, one: null, toast: null });
    await k.wait(400);
    await click('home', { travel: 700 });
    set({ view: 'list' });
    await k.wait(3000);
  });
  return (
    <div ref={ref}>
      <Screen s={s} cur={cur} list={{ rows: DOZENS, total: 24 }} rest={{ active: 0, done: s.runs.filter((r) => r.status === 'Completed').length, errors: s.runs.length ? 1 : 0 }} />
    </div>
  );
}
