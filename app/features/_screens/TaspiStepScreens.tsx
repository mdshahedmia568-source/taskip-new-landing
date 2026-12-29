'use client';

import type { ReactNode } from 'react';
import { ChevronDown, Ellipsis, Search } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { P, Stage } from './PortalAppParts';
import { CAL, Ico, PLUS } from './DocAppScreens';
import { ASK, ASK_H, BOX, CONTACTS, DOWN, EMMA, Folders, Letter, List, MAIL, Pane, Rail, Spinning } from './EmailAppScreens';
import { MOTION, PENCIL, SEND } from './ChatAppScreens';
import { line, muted } from './ProfitAppScreens';
import { useFilm } from './ProfitStepScreens';
import { BLUE, BOLT, Confirm, Dash, Dots, FILTER, HISTORY, type Hint, OPEN, Panel, PERSON, pop, Rate, Reply, Said, shadow, SPARK, Taken, Working } from './TaspiAppScreens';

/*
 * The four "How Taspi (AI Agent) Works in Taskip" steps, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: the Taspi panel with its confirm and result cards
 * over the dashboard, the Deals board and an open email. People, deals, tickets, emails and
 * amounts are samples.
 */

type Tools = Parameters<Parameters<typeof useFilm<Talking>>[2]>[0];
type Talking = { open: boolean; typed: string; focus: boolean; step: number };
const QUIET: Talking = { open: false, typed: '', focus: false, step: 0 };

async function open({ k, click }: Tools, set: (p: Partial<Talking>) => void) {
  await k.wait(1100);
  await click('taspi', { travel: 850 });
  set({ open: true });
  await k.wait(1100);
}

async function ask({ k, click }: Tools, set: (p: Partial<Talking>) => void, text: string, step: number) {
  await click('ask', { travel: 600, dx: -80, dy: -30 });
  set({ focus: true });
  await k.type((typed) => set({ typed }), text, 32);
  await k.wait(250);
  await click('send', { travel: 500 });
  set({ typed: '', step });
}

/** Confirms the card on screen: `step` while it runs, then the next one. */
async function confirm({ k, click }: Tools, set: (p: Partial<Talking>) => void, id: string, step: number) {
  await k.wait(1200);
  await click(id, { travel: 600 });
  set({ step });
  await k.wait(1100);
  set({ step: step + 1 });
}

const TaspiButton = () => <At x={1363} y={18} w={36} h={36} t="taspi" />;

const Thinking = () => (
  <Reply>
    <span className="flex h-[22.75px] items-center">
      <Dots size={6} gap={4} c={K.muted} />
    </span>
  </Reply>
);

const More = ({ children }: { children: ReactNode }) => (
  <span className="mt-2 block" style={pop}>
    {children}
  </span>
);

/* ── Result cards ── */

const card = 'overflow-hidden border';

/** What Taspi shows for a tool without a card of its own: the record's fields. */
const Result = ({ title, rows }: { title: string; rows: [string, string][] }) => (
  <div className={`${card} self-start rounded-[10px] text-[12.5px] leading-[18.75px] whitespace-nowrap`} style={{ ...pop, ...line, background: K.bg }}>
    <div className="border-b px-3 py-2 font-medium" style={line}>
      {title}
    </div>
    {rows.map(([l, v], i) => (
      <div key={l} className={`flex justify-between gap-4 px-3 py-1.5 ${i < rows.length - 1 ? 'border-b' : ''}`} style={{ borderColor: 'rgba(228,226,221,.6)' }}>
        <span style={muted}>{l}</span>
        <span>{v}</span>
      </div>
    ))}
  </div>
);

const Completed = ({ children }: { children: string }) => (
  <div className="flex items-center gap-2 self-start rounded-[10px] border px-3 py-2.5 text-[12.5px] leading-[18.75px] whitespace-nowrap" style={{ ...pop, ...line, ...muted, background: K.bg }}>
    <Ico d={['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 12l2 2l4 -4']} style={{ color: K.ok }} />
    {children} completed.
  </div>
);

/* ── 1. One request, three modules ── */

const PHONE = ['M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2'];
const OFFICE = ['M3 21l18 0', 'M9 8l1 0', 'M9 12l1 0', 'M9 16l1 0', 'M14 8l1 0', 'M14 12l1 0', 'M14 16l1 0', 'M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16'];

const LeadCard = () => (
  <div className={`${card} w-[230px] self-start rounded-xl`} style={{ ...pop, ...line, ...shadow, background: K.bg }}>
    <div className="flex h-[63px] items-center gap-2.5 px-4" style={{ background: BLUE, color: '#fff' }}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full text-[14px] font-semibold" style={{ background: 'rgba(255,255,255,.2)' }}>
        H
      </span>
      <span className="flex-1">
        <span className="block text-[10px] leading-[15px] font-medium opacity-70">Lead</span>
        <span className="block text-[14px] leading-5 font-semibold">Hannah Cole</span>
      </span>
      <span className="mb-4 rounded-full px-2 py-0.5 text-[10px] leading-[15px] font-semibold" style={{ background: 'rgba(255,255,255,.9)', color: K.fg }}>
        New
      </span>
    </div>
    <div className="flex flex-col gap-2 border-b px-4 py-3 text-[12px] leading-[18px] whitespace-nowrap" style={{ ...line, ...muted }}>
      {(
        [
          [MAIL, 'hannah@harborpine.com'],
          [PHONE, '+1 202 555 0148'],
          [OFFICE, 'Harbor & Pine'],
        ] as const
      ).map(([d, l]) => (
        <span key={l} className="flex items-center gap-2">
          <Ico d={d} size={14} />
          {l}
        </span>
      ))}
    </div>
    <div className="px-4 py-2.5" style={{ background: K.soft }}>
      <span className="block text-[10px] leading-[15px] font-medium" style={muted}>
        Deal Value
      </span>
      <span className="block text-[14px] leading-5 font-semibold">USD 4800.00</span>
    </div>
    <div className="flex h-[33.5px] items-center justify-center gap-1.5 border-t text-[11px] font-medium" style={{ ...line, color: K.info }}>
      View Full Lead
      <Ico d={OPEN} size={12} />
    </div>
  </div>
);

const ALL = 'Add Hannah Cole from Harbor & Pine as a lead, open a ticket for her booking form, and tell her on WhatsApp we are on it';

/** Steps: 1 sent · 2 reading · 3–4 the lead · 5–6 the ticket · 7–8 the WhatsApp message · 9 all done. */
const ModulesTalk = ({ n }: { n: number }) => (
  <>
    <Said>{ALL}</Said>
    {n === 1 && <Thinking />}
    {n === 2 && (
      <Reply key="work">
        <Working now="Fetching contacts" word="Pondering" />
      </Reply>
    )}
    {n > 2 && (
      <Reply
        key="do"
        results={
          <>
            {n > 4 && <LeadCard />}
            {n > 6 && (
              <Result
                title="Create support ticket"
                rows={[
                  ['Subject', 'Booking form shows an error'],
                  ['Status', 'open'],
                  ['Priority', 'high'],
                ]}
              />
            )}
            {n > 8 && <Completed>Send whatsapp message</Completed>}
            <Rate />
          </>
        }
      >
        <Taken n={2} />
        Sure, three things for Hannah. First, the lead.
        {n > 4 && <More>Lead added. Next, the ticket.</More>}
        {n > 6 && <More>Ticket opened. Last, the WhatsApp message.</More>}
        {n > 8 && <More>All done! Hannah is in your CRM, her ticket is open and the message is sent.</More>}
      </Reply>
    )}
    {(n === 3 || n === 4) && (
      <Confirm verb="create lead" id="ok-1" busy={n === 4}>
        {'Add Hannah Cole (Harbor & Pine) as a new lead with a deal value of USD 4,800.00.'}
      </Confirm>
    )}
    {(n === 5 || n === 6) && (
      <Confirm verb="create support ticket" id="ok-2" nth={2} busy={n === 6}>
        Open the ticket “Booking form shows an error” for Hannah Cole with high priority.
      </Confirm>
    )}
    {(n === 7 || n === 8) && (
      <Confirm verb="send whatsapp message" id="ok-3" nth={3} busy={n === 8}>
        Send to Hannah Cole: “Hi Hannah! We got your note about the booking form and we are on it.”
      </Confirm>
    )}
  </>
);
const MODULES_BUSY: Record<number, string> = { 1: 'Thinking…', 2: 'Fetching contacts...', 4: 'Creating lead...', 6: 'Running create support ticket...', 8: 'Running send whatsapp message...' };

export function TaspiModulesScreen() {
  const { ref, s, cur } = useFilm<Talking>(QUIET, { ...QUIET, open: true, step: 9 }, async (t, set) => {
    const { k } = t;
    await open(t, set);
    await ask(t, set, ALL, 1);
    await k.wait(700);
    set({ step: 2 });
    await k.wait(1300);
    set({ step: 3 });
    await confirm(t, set, 'ok-1', 4);
    await confirm(t, set, 'ok-2', 6);
    await confirm(t, set, 'ok-3', 8);
    await k.wait(4200);
  });
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" cur={cur}>
        <Dash sent={false} />
        <Rail on={4} />
        <TaspiButton />
        {s.open && <Panel talk={s.step ? <ModulesTalk n={s.step} /> : null} busy={MODULES_BUSY[s.step]} asks={[3, 5, 7].includes(s.step)} credits={s.step > 8 ? 13 : 12} typed={s.typed} focus={s.focus} />}
      </Stage>
    </div>
  );
}

/* ── The Deals board ── */

const TARGET = ['M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0', 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'];
const TODO = ['M3.5 5.5l1.5 1.5l2.5 -2.5', 'M3.5 11.5l1.5 1.5l2.5 -2.5', 'M3.5 17.5l1.5 1.5l2.5 -2.5', 'M11 6l9 0', 'M11 12l9 0', 'M11 18l9 0'];
const BARS = ['M3 12m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M9 8m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M15 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M4 20l14 0'];
const LISTS = ['M13 5h8', 'M13 9h5', 'M13 15h8', 'M13 19h5', 'M3 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M3 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z'];
const KANBAN = ['M4 4l6 0', 'M14 4l6 0', 'M4 8m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z', 'M14 8m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z'];
const ROWS = ['M9 6l11 0', 'M9 12l11 0', 'M9 18l11 0', 'M5 6l0 .01', 'M5 12l0 .01', 'M5 18l0 .01'];
const STACK = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 14m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z'];
const SORT = ['M3 9l4 -4l4 4m-4 -4v14', 'M21 15l-4 4l-4 -4m4 4v-14'];
const TICK = ['M3 3m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z', 'M9 12l2 2l4 -4'];

const TABS: [string, string[], number][] = [
  ['Deals', TARGET, 77.8],
  ['Tasks', TODO, 78.6],
  ['Forecast', BARS, 96.2],
  ['Pipelines', LISTS, 98.4],
  ['Bulk actions', HISTORY, 117.6],
];

type Deal = { name: string; who: string; office?: boolean; due: string; late?: boolean; owner: string; amount: number; todo?: number };
const STAGES = ['Qualified', 'Proposal Sent', 'Negotiation', 'Contract', 'Won'];
const ACME: Deal = { name: 'Acme website redesign', who: 'Acme · Owen Price', office: true, due: 'Jan 15', owner: 'Noah Kim', amount: 12000, todo: 1 };
const DEALS: Deal[][] = [
  [
    { name: 'Harbor & Pine online shop', who: 'Hannah Cole', due: 'Jan 22', owner: 'Olivia Reed', amount: 4800 },
    { name: 'Oakfield Dental SEO', who: 'Oakfield Dental · Grace Lin', office: true, due: 'Overdue 3d', late: true, owner: 'Lucas Hart', amount: 3200, todo: 2 },
  ],
  [{ name: 'Brightside Cafe branding', who: 'Theo Marsh', due: 'Jan 19', owner: 'Mia Torres', amount: 2600 }],
  [{ name: 'Lumen Labs website', who: 'Lumen Labs · Grace Lin', office: true, due: 'Jan 8', owner: 'Ethan Cole', amount: 9600 }],
  [{ name: 'Northlane phase 2', who: 'Northlane · Emma Davis', office: true, due: 'Jan 5', owner: 'Lucas Hart', amount: 7400 }],
  [{ name: 'Lakeview support plan', who: 'Lakeview Hotel', office: true, due: 'Dec 18', owner: 'Olivia Reed', amount: 6000 }],
];
const cash = (n: number) => `$${n.toLocaleString('en-US')}.00`;
const FACE: Record<string, string> = { E: '#FEF9C3', L: '#DCFCE7', M: '#EDE9FE', N: '#EDE9FE', O: '#FFEDD5' };

const Tick = ({ x, y }: { x: number; y: number }) => <At x={x} y={y} w={17} h={17} className="rounded border" style={{ borderColor: 'rgba(112,107,102,.4)', background: K.bg }} />;

const DealCard = ({ d, t, fresh }: { d: Deal; t?: string; fresh?: boolean }) => (
  <div data-t={t} className="relative mb-2 h-[128.5px] rounded-lg" style={{ background: K.bg, boxShadow: '0 1px 2px rgba(0,0,0,.08)', animation: fresh ? 'svc-in .45s ease-out' : undefined }}>
    <At x={12} y={12} w={216} className="truncate text-[15px] leading-[21px] font-medium">
      {d.name}
    </At>
    <Tick x={237} y={11.5} />
    <At x={264} y={12} style={muted}>
      <Ellipsis size={16} strokeWidth={2} />
    </At>
    <At x={12} y={39} className="flex items-center gap-1.5 text-[12.5px] leading-[18.8px] whitespace-nowrap" style={muted}>
      <Ico d={d.office ? OFFICE : PERSON} size={14} />
      {d.who}
    </At>
    <At x={12} y={64} className="flex items-center gap-1.5 text-[12.5px] leading-[18.8px] whitespace-nowrap" style={{ color: d.late ? K.danger : K.muted }}>
      <Ico d={CAL} size={14} />
      {d.due}
    </At>
    <At x={12} y={92.5} className="flex items-center gap-2 text-[13px] leading-[19.5px] font-semibold">
      <span className="flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-medium" style={{ background: FACE[d.owner[0]], color: '#374151' }}>
        {d.owner[0]}
      </span>
      {cash(d.amount)}
    </At>
    {d.todo && (
      <At x={261} y={97.5} style={{ color: 'rgba(49,46,43,.8)' }}>
        <Ico d={TICK} size={14} />
        <span className="absolute flex h-[15px] w-[15px] items-center justify-center rounded-full text-[9.5px] font-bold" style={{ left: 7, top: -8, background: '#EF4444', color: K.onPri }}>
          {d.todo}
        </span>
      </At>
    )}
  </div>
);

const tool = 'flex items-center gap-1.5 rounded-[7px] border px-2.5 text-[13px] leading-[19.5px] whitespace-nowrap';

export function Deals({ moved }: { moved: boolean }) {
  const cols = DEALS.map((c, i) => (i === (moved ? 2 : 1) ? [ACME, ...c] : c));
  const sum = (c: Deal[]) => c.reduce((a, d) => a + d.amount, 0);
  const total = cols.slice(0, 4).reduce((a, c) => a + sum(c), 0);
  const won = sum(cols[4]);
  return (
    <>
      <At x={92} y={95} className="flex items-center gap-1 text-[21px] leading-[25.2px] font-semibold">
        New Business
        <Ico d={DOWN} style={muted} />
      </At>
      <At x={92} y={127} className="flex items-center gap-[9px] text-[12.5px] leading-[18.8px] whitespace-nowrap" style={muted}>
        {[
          [total, 'open'],
          [total / 2, 'weighted'],
          [won, 'won this month'],
        ].map(([n, l], i) => (
          <span key={l} className="flex items-center gap-[9px]">
            {i > 0 && <span className="h-[3px] w-[3px] rounded-full" style={{ background: K.line }} />}
            <span>
              <b className="font-medium" style={{ color: K.fg }}>
                {cash(n as number)}
              </b>{' '}
              {l}
            </span>
          </span>
        ))}
      </At>
      <At x={1477} y={93} w={103} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium" style={{ background: P, color: K.onPri }}>
        <Ico d={PLUS} />
        Add deal
      </At>
      <At x={92} y={158} w={1488} h={37} className="flex border-b" style={line}>
        {TABS.map(([l, d, w], i) => (
          <span key={l} className={`flex h-9 items-center justify-center gap-1.5 border-b-2 text-[13px] whitespace-nowrap ${i ? '' : 'font-medium'}`} style={{ width: w, borderColor: i ? 'transparent' : P, color: i ? K.muted : P }}>
            <Ico d={d} size={15} />
            {l}
          </span>
        ))}
      </At>
      <At x={92} y={206} w={148.3} h={32} className="flex items-center rounded-[7px] border px-0.5 text-[13px]" style={{ ...line, background: 'rgba(242,241,237,.6)' }}>
        <span className="flex h-7 w-[78px] items-center justify-center gap-1.5 rounded-[5px] font-medium" style={{ background: K.bg, ...shadow }}>
          <Ico d={KANBAN} size={15} />
          Board
        </span>
        <span className="flex flex-1 items-center justify-center gap-1.5" style={muted}>
          <Ico d={ROWS} size={15} />
          List
        </span>
      </At>
      <At x={248.3} y={206} w={114.7} h={32} className={`${tool} font-medium`} style={line}>
        <Ico d={STACK} size={14} style={muted} />
        All deals
        <ChevronDown size={14} strokeWidth={2} style={muted} />
      </At>
      <At x={371} y={206} w={97.8} h={32} className={tool} style={line}>
        <Ico d={PERSON} size={14} style={muted} />
        My deals
      </At>
      <At x={476.8} y={206} w={236} h={32} className={tool} style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={2} />
        <span className="flex-1">Search deals</span>
        <span className="rounded border px-[5px] text-[11px] leading-[17px]" style={line}>
          /
        </span>
        <span className="-mr-0.5 ml-1 flex h-[30px] items-center border-l pl-2" style={{ ...line, color: P }}>
          <Ico d={SPARK} size={14} />
        </span>
      </At>
      <At x={720.8} y={206} w={73.4} h={32} className={`${tool} font-medium`} style={line}>
        <Ico d={FILTER} size={14} />
        Filter
      </At>
      <At x={802.2} y={206} w={150.8} h={32} className={tool} style={line}>
        <Ico d={SORT} size={14} style={muted} />
        <span style={muted}>Sort:</span>
        <span className="font-medium">Board order</span>
      </At>
      <At x={1286.4} y={206} w={124.9} h={32} className={tool} style={line}>
        <Ico d={SPARK} size={14} style={{ color: P }} />
        Do with Taspi
      </At>
      <At x={1429} y={212.5} className="flex gap-[17px] text-[12.5px] leading-[18.8px] whitespace-nowrap" style={muted}>
        <span>Select all</span>
        <span>{cols.flat().length} deals</span>
      </At>
      <At x={1548} y={206} w={32} h={32} className="flex items-center justify-center rounded-[7px] border" style={{ ...line, ...muted }}>
        <Ellipsis size={16} strokeWidth={2} />
      </At>
      <At x={92} y={249} w={1488} h={707} className="overflow-hidden">
        {cols.map((c, i) => (
          <At key={STAGES[i]} x={i * 322} y={0} w={308} h={671} t={`stage-${i}`} className="rounded-[10px]" style={{ background: K.soft }}>
            <At x={10} y={11} className="flex items-center gap-2 text-[13.5px] leading-[20.3px] font-semibold whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgba(112,107,102,.5)' }} />
              {STAGES[i]}
              <span className="text-[12px] font-normal" style={muted}>
                {c.length}
              </span>
            </At>
            <Tick x={223.5} y={12.5} />
            <At x={253} y={14} style={muted}>
              <Ico d={PLUS} size={14} />
            </At>
            <At x={281} y={14} style={muted}>
              <Ellipsis size={14} strokeWidth={2} />
            </At>
            <At x={10} y={38} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
              <b className="font-medium" style={{ color: K.fg }}>
                {cash(sum(c))}
              </b>{' '}
              · {i === 4 ? 'This month' : `50% · ${cash(sum(c) / 2)}`}
            </At>
            {i < 4 && (
              <At x={10} y={62} w={288} h={3} className="rounded-[3px]" style={{ background: K.line }}>
                <span className="block h-full w-1/2 rounded-[3px]" style={{ background: 'rgba(112,107,102,.5)' }} />
              </At>
            )}
            <At x={8} y={i < 4 ? 73 : 64} w={292} h={1} style={{ background: K.line }} />
            <At x={8} y={i < 4 ? 82 : 73} w={292}>
              {c.map((d) => (
                <DealCard key={d.name} d={d} t={d === ACME ? 'acme' : undefined} fresh={moved && d === ACME} />
              ))}
            </At>
            <At x={18} y={636} className="flex items-center gap-2 text-[13px] leading-[19.5px]" style={muted}>
              <Ico d={PLUS} size={14} />
              Add deal
            </At>
          </At>
        ))}
      </At>
    </>
  );
}

/* ── 2. A deal, a task and a ticket move ── */

const MOVE = 'Move the Acme deal to Negotiation';
const ASSIGN = 'Assign the QA task to Sarah';
const SHUT = 'Close ticket #204 as resolved';

/** Three turns of four steps each: sent and reading · to confirm · running · done. */
const TURNS: { q: string; now: string; word: string; lead: string; verb: string; what: string; done: string; title: string; rows: [string, string][] }[] = [
  {
    q: MOVE,
    now: 'Running list deals',
    word: 'Pondering',
    lead: 'Found it: Acme website redesign, now in Proposal Sent.',
    verb: 'move deal stage',
    what: 'Move “Acme website redesign” from Proposal Sent to Negotiation.',
    done: 'Done! The deal is in Negotiation.',
    title: 'Move deal stage',
    rows: [
      ['Name', 'Acme website redesign'],
      ['Stage', 'Negotiation'],
      ['Value', '12,000'],
    ],
  },
  {
    q: ASSIGN,
    now: 'Fetching tasks',
    word: 'Connecting the dots',
    lead: 'Here is the QA task on the Acme project.',
    verb: 'assign task',
    what: 'Assign “QA on the test site” to Sarah.',
    done: 'Assigned! Sarah has the task.',
    title: 'Assign task',
    rows: [
      ['Name', 'QA on the test site'],
      ['Assignee', 'Sarah'],
      ['Status', 'working'],
    ],
  },
  {
    q: SHUT,
    now: 'Running get support ticket',
    word: 'Digging in',
    lead: 'Ticket #204 is “Login link not working”.',
    verb: 'update ticket status',
    what: 'Change ticket #204 “Login link not working” from open to closed.',
    done: 'Closed! Ticket #204 is resolved.',
    title: 'Update ticket status',
    rows: [
      ['Subject', 'Login link not working'],
      ['Ticket number', '#204'],
      ['Status', 'closed'],
    ],
  },
];

const MovesTalk = ({ n }: { n: number }) => (
  <>
    {TURNS.map((x, i) => {
      const at = n - i * 4;
      if (at < 1) return null;
      return (
        <div key={x.q} className="contents">
          <Said>{x.q}</Said>
          {at === 1 ? (
            <Reply key="work">
              <Working now={x.now} word={x.word} />
            </Reply>
          ) : (
            <Reply
              key="do"
              results={
                <>
                  {at > 3 && <Result title={x.title} rows={x.rows} />}
                  <Rate />
                </>
              }
            >
              <Taken n={2} />
              {x.lead}
              {at > 3 && <More>{x.done}</More>}
            </Reply>
          )}
          {(at === 2 || at === 3) && (
            <Confirm verb={x.verb} id={`ok-${i}`} busy={at === 3}>
              {x.what}
            </Confirm>
          )}
        </div>
      );
    })}
  </>
);
const movesBusy = (n: number) => {
  const x = TURNS[(n - 1) >> 2];
  return n % 4 === 1 ? `${x.now}...` : n % 4 === 3 ? `Running ${x.verb}...` : undefined;
};

type Moves = Talking & { moved: boolean };

export function TaspiMovesScreen() {
  const { ref, s, cur } = useFilm<Moves>({ ...QUIET, moved: false }, { ...QUIET, open: true, step: 12, moved: true }, async (t, set) => {
    const { k, click, point } = t;
    await point('acme', 900);
    await open(t, set);
    for (const [i, x] of TURNS.entries()) {
      await ask(t, set, x.q, i * 4 + 1);
      await k.wait(1300);
      set({ step: i * 4 + 2 });
      await confirm(t, set, `ok-${i}`, i * 4 + 3);
      await k.wait(1500);
    }
    // The deal is on the real board, not only in the chat.
    await click('close', { travel: 800 });
    set({ open: false, focus: false });
    await k.wait(400);
    set({ moved: true });
    await k.wait(500);
    await point('acme', 3200);
  });
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={['Deals']} cur={cur}>
        <Deals moved={s.moved} />
        <Rail on={CONTACTS} />
        <TaspiButton />
        {s.open && <Panel talk={s.step ? <MovesTalk n={s.step} /> : null} busy={s.step ? movesBusy(s.step) : undefined} asks={s.step % 4 === 2} credits={12 + (s.step >> 2)} typed={s.typed} focus={s.focus} />}
      </Stage>
    </div>
  );
}

/* ── 3. An email summed up and answered ── */

const HELLO = `Looking at "${EMMA.subject}" — want me to draft a reply, send one, or summarize it?`;
const HINTS: Hint[] = [
  ['Write a draft reply', PENCIL, '#EEF2FF', '#6366F1'],
  ['Reply and send', SEND, '#ECFDF5', '#10B981'],
  ['Summarize this thread', SPARK, '#FFFBEB', '#F59E0B'],
  ['What does this need from me?', BOLT, '#FAF5FF', '#A855F7'],
];
const YES = 'Reply that January 12 works. Keep it short and friendly';
const BEFORE = 'Hi Emma,\n\nJanuary 12 works for us! We will add the pricing table tomorrow.';
const ADDED = ' The final invoice goes out today.';
const AFTER = '\n\nTalk soon,\nNoah';

/** The reply to check before it goes out; its text can be changed right here. */
const Review = ({ added, edit, busy }: { added: string; edit: boolean; busy: boolean }) => (
  <div className="shrink-0 overflow-hidden rounded-xl border" style={{ ...pop, ...line, ...shadow, background: K.bg }}>
    <div data-t="reply" className="m-4 h-[224px] overflow-hidden rounded bg-white text-[14px] leading-7 whitespace-pre-wrap" style={muted}>
      {BEFORE}
      {added}
      {edit && <Caret />}
      {AFTER}
    </div>
    <div className="flex h-[57px] items-center gap-2 border-t px-4 text-[12px]" style={{ ...line, background: K.soft }}>
      <span className="flex-1" style={muted}>
        Review before sending
      </span>
      <span className="flex h-8 items-center rounded-lg border px-3 font-medium" style={{ ...line, ...muted, background: K.bg, opacity: busy ? 0.5 : 1 }}>
        Cancel
      </span>
      <span data-t="go" className="flex h-[30px] items-center gap-1.5 rounded-lg px-4 font-semibold" style={{ background: BLUE, color: '#fff', ...shadow, opacity: busy ? 0.7 : 1 }}>
        {busy ? <Spinning size={14} /> : <Ico d={SEND} size={14} />}
        {busy ? 'Sending…' : 'Send'}
      </span>
    </div>
  </div>
);

type Drafts = Talking & { added: string; edit: boolean; sent: boolean };

/** Steps: 1 reading · 2 the summary · 3 writing · 4 the reply, to review · 5 sending · 6 sent. */
const DraftsTalk = ({ s: { step: n, added, edit } }: { s: Drafts }) => (
  <>
    <Said>Summarize this email thread</Said>
    {n === 1 ? (
      <Reply key="work">
        <Working now="Running get email thread" word="Pondering" />
      </Reply>
    ) : (
      <Reply key="sum" results={<Rate />}>
        <Taken n={2} />
        <b className="font-semibold">Summary</b>
        <ul className="mt-1 list-disc pl-4">
          <li>Emma approved the new homepage.</li>
          <li>She wants to launch on January 12.</li>
          <li>She needs the pricing table and the final invoice before that.</li>
        </ul>
        <span className="mt-2 block">She is waiting for you to confirm the date.</span>
      </Reply>
    )}
    {n > 2 && <Said>{YES}</Said>}
    {n === 3 && (
      <Reply key="write">
        <Working now="Running reply email" word="Finding the words" />
      </Reply>
    )}
    {n > 3 && (
      <Reply
        key="reply"
        results={
          <>
            {n > 5 && <Completed>Reply email</Completed>}
            <Rate />
          </>
        }
      >
        <Taken n={1} />
        Here is your reply to Emma. Change anything you like, then send it.
        {n > 5 && <More>Sent! Emma has your answer.</More>}
      </Reply>
    )}
    {(n === 4 || n === 5) && <Review added={added} edit={edit} busy={n === 5} />}
  </>
);
const DRAFTS_BUSY: Record<number, string> = { 1: 'Running get email thread...', 3: 'Running reply email...', 5: 'Running reply email...' };
const SENT_H = 246;

export function TaspiDraftsScreen() {
  const start: Drafts = { ...QUIET, added: '', edit: false, sent: false };
  const { ref, s, cur } = useFilm<Drafts>(start, { ...start, open: true, step: 4, added: ADDED }, async (t, set) => {
    const { k, click } = t;
    await open(t, set);
    await k.wait(700);
    await click('hint-Summarize this thread', { travel: 700 });
    set({ step: 1 });
    await k.wait(1600);
    set({ step: 2 });
    await k.wait(2600);
    await ask(t, set, YES, 3);
    await k.wait(1500);
    set({ step: 4, focus: false });
    await k.wait(1500);
    // The draft is yours to change before it goes out.
    await click('reply', { travel: 700, dx: 40, dy: -20 });
    set({ edit: true });
    await k.wait(300);
    await k.type((added) => set({ added }), ADDED, 42);
    await k.wait(900);
    await click('go', { travel: 700 });
    set({ edit: false, step: 5 });
    await k.wait(1200);
    set({ step: 6 });
    await k.wait(2000);
    await click('close', { travel: 800 });
    set({ open: false });
    await k.wait(400);
    set({ sent: true });
    await k.wait(3400);
  });
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" active="Emails" crumbs={['Emails']} cur={cur}>
        <Rail />
        <Folders unread={4} />
        <List open={EMMA.subject} read={[EMMA.subject]} unread={4} />
        <Pane mail={EMMA} full={48 + ASK_H + (s.sent ? 13 + SENT_H : 0)}>
          <Letter who={EMMA.who} from={EMMA.from} to={BOX} at={EMMA.at} h={ASK_H}>
            {ASK}
          </Letter>
          {s.sent && (
            <Letter who="Noah Kim" from={BOX} to={EMMA.from} at="Just now" h={SENT_H} fresh>
              {BEFORE + ADDED + AFTER}
            </Letter>
          )}
        </Pane>
        <TaspiButton />
        {s.open && <Panel talk={s.step ? <DraftsTalk s={s} /> : null} busy={DRAFTS_BUSY[s.step]} asks={s.step === 4} credits={12 + (s.step > 1 ? 1 : 0) + (s.step > 5 ? 1 : 0)} typed={s.typed} focus={s.focus} hello={HELLO} hints={HINTS} />}
      </Stage>
    </div>
  );
}

/* ── 4. One question, every module ── */

const WEEK = "How's the business looking this week?";
const NEXT = 'Which invoices are unpaid, and which deals are in Negotiation?';

const OK = '#21C45D';
const RED = '#EF4444';
const AMBER = '#F59F0A';
const COUNTS: [string, number, [string, string][]][] = [
  ['Invoices', 18, [['16 paid', OK], ['1 unpaid', K.muted], ['1 overdue', RED]]],
  ['Tasks', 12, [['4 completed', OK], ['8 pending', K.muted]]],
  ['Projects', 10, [['5 active', BLUE], ['3 completed', OK]]],
  ['Tickets', 9, [['2 open', AMBER], ['3 in progress', BLUE], ['4 closed', OK]]],
];

const Head = ({ children, right }: { children: ReactNode; right?: string }) => (
  <div className="flex h-[35px] items-center justify-between border-b px-3 text-[12px] font-semibold" style={{ ...line, ...muted, background: K.soft }}>
    {children}
    {right && <span className="font-normal">{right}</span>}
  </div>
);

const Overview = () => (
  <div className={`${card} w-[324px] rounded-xl`} style={{ ...pop, ...line, ...shadow, background: K.bg }}>
    <Head>Dashboard Overview</Head>
    <div className="grid h-[58px] grid-cols-3 border-b" style={line}>
      {[
        ['USD 64,400', 'Revenue'],
        ['23', 'Contacts'],
        ['14', 'Leads'],
      ].map(([v, l], i) => (
        <span key={l} className={`px-3 pt-2.5 ${i ? 'border-l' : ''}`} style={line}>
          <span className="block text-[14px] leading-5 font-semibold whitespace-nowrap">{v}</span>
          <span className="mt-0.5 block text-[10px] leading-[15px]" style={muted}>
            {l}
          </span>
        </span>
      ))}
    </div>
    {COUNTS.map(([l, n, parts], i) => (
      <div key={l} className={`flex h-[35px] items-center gap-1.5 px-3 text-[12px] whitespace-nowrap ${i ? 'border-t' : ''}`} style={line}>
        <span style={muted}>{l}</span>
        <b className="flex-1 font-semibold">{n}</b>
        {parts.map(([p, c]) => (
          <span key={p} className="ml-0.5 flex items-center gap-1 text-[11px]" style={muted}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
            {p}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const Unpaid = () => (
  <div className={`${card} w-[301px] rounded-xl`} style={{ ...pop, ...line, background: K.bg }}>
    <Head>2 Invoices</Head>
    {(
      [
        ['Inv-Nov-2026-1015', 'Theo Marsh', 'USD 800.00', 'Overdue'],
        ['Inv-Dec-2026-1018', 'Hannah Cole', 'USD 1800.00', 'Sent'],
      ] as const
    ).map(([no, who, amount, status], i) => (
      <div key={no} className={`flex h-[54.5px] items-center gap-2 px-3 text-[12px] leading-[18px] whitespace-nowrap ${i ? 'border-t' : ''}`} style={{ ...line, background: i ? undefined : 'rgba(239,68,68,.1)' }}>
        <span className="flex-1">
          <span className="block font-medium" style={{ color: i ? undefined : K.danger }}>
            {no}
          </span>
          <span className="mt-0.5 block" style={muted}>
            {who}
          </span>
        </span>
        <span className="text-[11px] font-medium" style={muted}>
          {amount}
        </span>
        <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={i ? { background: 'rgba(60,131,246,.2)', color: '#0F172A' } : { background: 'rgba(239,68,68,.2)', color: K.danger }}>
          {status}
        </span>
        <span className="ml-1 flex" style={muted}>
          <Ico d={OPEN} size={14} />
        </span>
      </div>
    ))}
  </div>
);

const Closing = () => (
  <div className={`${card} rounded-[10px] text-[12.5px] leading-[18.75px] whitespace-nowrap`} style={{ ...pop, ...line, background: K.bg }}>
    <div className="flex items-baseline justify-between border-b px-3 py-2 font-medium" style={line}>
      List deals
      <span className="text-[12px] font-normal" style={muted}>
        2 results
      </span>
    </div>
    {['Acme website redesign', 'Lumen Labs website'].map((d, i) => (
      <div key={d} className={`flex justify-between gap-4 px-3 py-2 ${i ? '' : 'border-b'}`} style={{ borderColor: 'rgba(228,226,221,.6)' }}>
        <span className="font-medium">{d}</span>
        <span style={muted}>Stage: Negotiation</span>
      </div>
    ))}
  </div>
);

/** Steps: 1 sent · 2 reading · 3 the overview · 4–5 reading invoices, then deals · 6 both lists. */
const AskTalk = ({ n }: { n: number }) => (
  <>
    <Said>{WEEK}</Said>
    {n === 1 && <Thinking />}
    {n === 2 && (
      <Reply key="work">
        <Working now="Fetching dashboard stats" word="Pondering" />
      </Reply>
    )}
    {n > 2 && (
      <Reply
        key="over"
        results={
          <>
            <Overview />
            <Rate />
          </>
        }
      >
        <Taken n={2} />
        Looking good! Revenue this year is <b className="font-semibold">USD 64,400</b> and 5 projects are active.
        <span className="mt-2 block">Two things need you: 1 overdue invoice and 2 open tickets.</span>
      </Reply>
    )}
    {n > 3 && <Said>{NEXT}</Said>}
    {(n === 4 || n === 5) && (
      <Reply key="work-2">
        <Working now={n === 4 ? 'Fetching invoices' : 'Running list deals'} word="Connecting the dots" />
      </Reply>
    )}
    {n > 5 && (
      <Reply
        key="lists"
        results={
          <>
            <Unpaid />
            <Closing />
            <Rate />
          </>
        }
      >
        <Taken n={3} />
        2 invoices are unpaid, <b className="font-semibold">USD 2,600</b> in total, and 2 deals are in Negotiation.
      </Reply>
    )}
  </>
);
const ASK_BUSY: Record<number, string> = { 1: 'Thinking…', 2: 'Fetching dashboard stats...', 4: 'Fetching invoices...', 5: 'Running list deals...' };

export function TaspiAskScreen() {
  const { ref, s, cur } = useFilm<Talking>(QUIET, { ...QUIET, open: true, step: 3 }, async (t, set) => {
    const { k } = t;
    await open(t, set);
    await ask(t, set, WEEK, 1);
    await k.wait(700);
    set({ step: 2 });
    await k.wait(1500);
    set({ step: 3 });
    await k.wait(3800);
    await ask(t, set, NEXT, 4);
    await k.wait(1200);
    set({ step: 5 });
    await k.wait(1200);
    set({ step: 6 });
    await k.wait(4500);
  });
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" cur={cur}>
        <Dash sent={false} />
        <Rail on={4} />
        <TaspiButton />
        {s.open && <Panel talk={s.step ? <AskTalk n={s.step} /> : null} busy={ASK_BUSY[s.step]} asks={false} credits={s.step > 5 ? 14 : s.step > 2 ? 13 : 12} typed={s.typed} focus={s.focus} />}
      </Stage>
    </div>
  );
}
