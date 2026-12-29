'use client';

import { Fragment, type ReactNode } from 'react';
import Image from 'next/image';
import { ArrowUp, ChevronDown, ChevronRight, Copy, Mic, PanelLeft, Plus, Search, SquarePen, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { ClaudeIcon, OpenAIIcon } from '../mcp-server/_components/brandIcons';
import { At, K } from './ServiceAppScreens';
import { Avatar, P, SettingsNav, Stage, pa } from './PortalAppParts';
import { CAL, Ico, PLUS } from './DocAppScreens';
import { CONTACTS, DOWN, Rail } from './EmailAppScreens';
import { line, muted } from './ProfitAppScreens';
import { useFilm } from './ProfitStepScreens';
import { Dots, FILTER, Invoices, shadow, TASK } from './TaspiAppScreens';
import { Deals } from './TaspiStepScreens';
import { AMBER, Asked, C, COPY, Composer, Dialog, Fresh, Gate, Header, INFO, MCP_URL, Marks, Pick, Says, Server, Small, Window, dim, edge, outline, solid, type App } from './McpAppScreens';

/*
 * The four "How MCP Server Works in Taskip" steps, drawn from the live Taskip app (app.taskip.net)
 * at a 1600px wide viewport: the Deals board, Invoices, Tasks and the MCP Server settings with
 * their dialogs. The Claude, ChatGPT and terminal windows are drawings. People, deals, invoices,
 * tasks, amounts and secrets are samples.
 */

type Tools = Parameters<Parameters<typeof useFilm<object>>[2]>[0];
const TASKS = 1;
const INVOICES = 7;

/* ── Tables in a chat ── */

const Table = ({ head, rows, wide, open, tone = edge }: { head: string[]; rows: string[][]; wide: string; open?: string; tone?: { borderColor: string } }) => (
  <div className="mt-3 overflow-hidden rounded-xl border bg-white text-[14px] leading-5" style={{ ...tone, animation: 'svc-in .35s ease-out' }}>
    <div className="grid h-9 items-center border-b px-4 text-[13px]" style={{ ...tone, ...dim, gridTemplateColumns: wide }}>
      {head.map((h) => (
        <span key={h}>{h}</span>
      ))}
    </div>
    {rows.map((r, i) => (
      <div key={r[0]} className={`grid h-9 items-center px-4 ${i < rows.length - 1 ? 'border-b' : ''}`} style={{ ...tone, gridTemplateColumns: wide }}>
        {r.map((c, j) => (
          <span key={j} className={j ? '' : 'font-medium'} style={{ color: c === 'Overdue' ? '#B42318' : undefined }}>
            {c}
          </span>
        ))}
      </div>
    ))}
    {open && (
      <div data-t="c-open" className="flex h-9 items-center gap-2 border-t px-4 text-[13px]" style={{ ...tone, ...dim }}>
        <Image src="/icon.png" alt="" width={15} height={15} />
        {open}
        <ChevronRight size={14} />
      </div>
    )}
  </div>
);

/* ── 1. Any assistant reads the workspace ── */

const ASK_DEALS = 'How is my pipeline looking, and which invoices are still unpaid?';
const SAY_DEALS = 'You have $39,600 open across 6 deals. Three invoices are unpaid, $5,000 in total, and one of them is overdue.';
const STAGES = [
  ['Qualified', '2', '$8,000'],
  ['Proposal Sent', '2', '$14,600'],
  ['Negotiation', '1', '$9,600'],
  ['Contract', '1', '$7,400'],
];
const UNPAID = [
  ['Inv-Dec-2026-1019', 'Emma Davis', '$2,400', '12 Jan 2027', 'Sent'],
  ['Inv-Dec-2026-1018', 'Hannah Cole', '$1,800', '05 Jan 2027', 'Sent'],
  ['Inv-Nov-2026-1015', 'Theo Marsh', '$800', '30 Nov 2026', 'Overdue'],
];
const ASK_TICKETS = 'Which support tickets are still open?';
const SAY_TICKETS = 'Three tickets are still open. The contact form one has high priority:';
const TICKETS = [
  ['#0012', 'Contact form sends twice', 'High', 'In Progress'],
  ['#0014', 'Update invoice address', 'Medium', 'In Progress'],
  ['#0013', 'Add two users to the portal', 'Low', 'Waiting'],
];

const G = { side: '#F9F9F9', line: '#E8E8E8', dim: '#6B6B6B', ink: '#0D0D0D' };
const gdim = { color: G.dim };

/** The same workspace, asked from ChatGPT. */
const Gpt = ({ s }: { s: Read }) => {
  const box = (y: number) => (
    <At x={564} y={y} w={760} h={56} t="g-box" className="flex items-center gap-3 rounded-full border bg-white px-4 text-[16px]" style={{ borderColor: '#DDDDDD', boxShadow: '0 4px 14px rgba(0,0,0,.05)' }}>
      <Plus size={20} strokeWidth={1.75} />
      <span className="flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[13px]" style={{ background: '#F3F3F3' }}>
        <Image src="/icon.png" alt="" width={14} height={14} />
        Taskip
      </span>
      <span className="flex-1">
        {s.gTyped || <span style={{ color: '#8F8F8F' }}>Ask anything</span>}
        {s.gTyped && <Caret />}
      </span>
      <Mic size={18} strokeWidth={1.75} />
      <span data-t="g-send" className="flex h-9 w-9 items-center justify-center rounded-full text-white" style={{ background: G.ink, opacity: s.gTyped ? 1 : 0.3 }}>
        <ArrowUp size={19} strokeWidth={2.2} />
      </span>
    </At>
  );
  return (
    <div className="absolute inset-0 bg-white" style={{ color: G.ink, animation: 'svc-fade .3s ease-out' }}>
      <div className="absolute inset-y-0 left-0 w-[260px] border-r px-3 text-[14px]" style={{ background: G.side, borderColor: G.line }}>
        <div className="flex h-[60px] items-center justify-between px-2">
          <OpenAIIcon className="h-6 w-6" />
          <PanelLeft size={18} strokeWidth={1.75} style={gdim} />
        </div>
        {(
          [
            ['New chat', SquarePen],
            ['Search chats', Search],
          ] as const
        ).map(([l, I]) => (
          <div key={l} className="flex h-9 items-center gap-3 px-2">
            <I size={17} strokeWidth={1.75} />
            {l}
          </div>
        ))}
        <div className="mt-6 px-2 text-[13px]" style={gdim}>
          Chats
        </div>
        {['Homepage headline ideas', 'Portal welcome email'].map((l) => (
          <div key={l} className="mt-1 px-2 py-1.5">
            {l}
          </div>
        ))}
        <div className="absolute bottom-4 left-5 flex items-center gap-3">
          <Avatar name="Noah Kim" size={30} />
          Noah Kim
        </div>
      </div>
      <At x={284} y={16} className="flex items-center gap-1 text-[18px] font-medium">
        ChatGPT
        <ChevronDown size={16} style={gdim} />
      </At>
      {!s.gSent ? (
        <>
          <At x={564} y={352} w={760} className="text-center text-[28px] leading-9">
            What are you working on?
          </At>
          {box(420)}
        </>
      ) : (
        <>
          <At x={564} y={92} w={760} className="text-[16px] leading-7">
            <div className="ml-auto w-fit rounded-[18px] px-4 py-2" style={{ background: '#F3F3F3', animation: 'svc-in .25s ease-out' }}>
              {ASK_TICKETS}
            </div>
            <div className="mt-7 flex items-center gap-2 text-[14px] leading-5" style={gdim}>
              <Image src="/icon.png" alt="" width={18} height={18} />
              {s.gDone ? 'Called Taskip' : 'Calling Taskip'}
              {s.gDone ? <ChevronRight size={14} /> : <Spinner size={14} />}
            </div>
            {s.gSay && <div className="mt-4">{s.gSay}</div>}
            {s.gRows && (
              <>
                <Table head={['Ticket', 'Subject', 'Priority', 'Status']} rows={TICKETS} wide="110px 1fr 120px 130px" tone={{ borderColor: G.line }} />
                <div className="mt-4 flex gap-4" style={gdim}>
                  <Copy size={16} strokeWidth={1.75} />
                  <ThumbsUp size={16} strokeWidth={1.75} />
                  <ThumbsDown size={16} strokeWidth={1.75} />
                </div>
              </>
            )}
          </At>
          {box(856)}
        </>
      )}
    </div>
  );
};

type Read = { page: 'claude' | 'deals' | 'gpt'; typed: string; sent: boolean; calls: number; busy: boolean; say: string; tables: number; gTyped: string; gSent: boolean; gDone: boolean; gSay: string; gRows: boolean };
const READ: Read = { page: 'claude', typed: '', sent: false, calls: 0, busy: false, say: '', tables: 0, gTyped: '', gSent: false, gDone: false, gSay: '', gRows: false };

export function McpReadScreen() {
  const { ref, s, cur } = useFilm<Read>(READ, { ...READ, sent: true, calls: 2, say: SAY_DEALS, tables: 2 }, async ({ k, click, point }, set) => {
    await k.wait(900);
    await click('c-box', { travel: 700, dx: -120 });
    await k.type((typed) => set({ typed }), ASK_DEALS, 30);
    await k.wait(300);
    await click('c-send', { travel: 550 });
    set({ sent: true });
    await k.wait(700);
    for (const calls of [1, 2]) {
      set({ busy: true });
      await k.wait(900);
      set({ calls, busy: false });
      await k.wait(250);
    }
    await k.type((say) => set({ say }), SAY_DEALS, 15);
    set({ tables: 1 });
    await k.wait(500);
    set({ tables: 2 });
    await k.wait(2200);
    await click('c-open', { travel: 750, dx: -290 });
    // The same totals on the real board
    set({ page: 'deals' });
    await k.wait(900);
    await point('stage-1', 900);
    await k.wait(2200);

    set({ page: 'gpt' });
    await k.wait(900);
    await click('g-box', { travel: 700 });
    await k.type((gTyped) => set({ gTyped }), ASK_TICKETS, 30);
    await k.wait(300);
    await click('g-send', { travel: 500 });
    set({ gSent: true, gTyped: '' });
    await k.wait(1300);
    set({ gDone: true });
    await k.wait(300);
    await k.type((gSay) => set({ gSay }), SAY_TICKETS, 16);
    set({ gRows: true });
    await k.wait(3200);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'deals' ? 'settings' : 'bare'} crumbs={['Deals']} cur={cur}>
        {s.page === 'claude' && (
          <Window on="chat">
            {!s.sent ? (
              <Fresh typed={s.typed} />
            ) : (
              <>
                <At x={564} y={48} w={760}>
                  <Asked calls={['List deals', 'List invoices']} done={s.calls} busy={s.busy}>
                    {ASK_DEALS}
                  </Asked>
                  {s.say && <Says>{s.say}</Says>}
                  {s.tables > 0 && <Table head={['Stage', 'Deals', 'Value']} rows={STAGES} wide="1fr 160px 120px" open="Open deals in Taskip" />}
                  {s.tables > 1 && <Table head={['Invoice', 'Client', 'Amount', 'Due', 'Status']} rows={UNPAID} wide="190px 1fr 110px 130px 90px" />}
                </At>
                <Composer y={812} h={104} v="" ph="Reply to Claude..." />
                <Small />
              </>
            )}
          </Window>
        )}
        {s.page === 'gpt' && <Gpt s={s} />}
        {s.page === 'deals' && (
          <>
            <Deals moved={false} />
            <Rail on={CONTACTS} />
          </>
        )}
      </Stage>
    </div>
  );
}

/* ── The Tasks page ── */

type Todo = { key: string; title: string; project: string; client: string; busy?: boolean; prio: 'High' | 'Urgent' | 'Medium'; due: string; fresh?: boolean };
const SOON: Todo[] = [{ key: 'WR-14', title: 'Homepage copy review', project: 'Website Redesign', client: 'Emma Davis', prio: 'High', due: 'Tomorrow' }];
const WEEK: Todo[] = [
  { key: 'WR-15', title: 'Build pricing section', project: 'Website Redesign', client: 'Emma Davis', busy: true, prio: 'Urgent', due: '01 Jan 2027' },
  { key: 'CP-8', title: 'Send December report', project: 'Care Plan', client: 'Hannah Cole', prio: 'Medium', due: '02 Jan 2027' },
];
const REVIEW: Todo = { key: 'WR-16', title: 'Review the phase 1 invoice', project: 'Website Redesign', client: 'Emma Davis', prio: 'Medium', due: 'Tomorrow', fresh: true };
const FLAG = { High: '#F59F0A', Urgent: '#EF4444', Medium: '#3C83F6' };

const LIST = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 14m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z'];
const KANBAN = ['M4 4l6 0', 'M14 4l6 0', 'M4 8m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z', 'M14 8m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z'];
const CHART = [
  'M4 16l6 -7l5 5l5 -6',
  'M15 14m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  'M10 9m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  'M4 16m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  'M20 8m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
];
const BOOKMARK = ['M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z'];
const SORT = ['M3 9l4 -4l4 4m-4 -4v14', 'M21 15l-4 4l-4 -4m4 4v-14'];
const SLIDERS = ['M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 6l8 0', 'M16 6l4 0', 'M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12l2 0', 'M10 12l10 0', 'M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 18l11 0', 'M19 18l1 0'];
const RING = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'];
const FLAG_D = ['M5 14h14l-4.5 -4.5l4.5 -4.5h-14v16'];
const PLAY = ['M7 4v16l13 -8z'];
const MORE = [5, 12, 19].map((x) => `M${x} 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`);

const COLS: [string, number][] = [
  ['Task', 184],
  ['Project', 542],
  ['Client', 692],
  ['Status', 842],
  ['Priority', 972],
  ['Due date', 1092],
  ['Assignees', 1198],
  ['Time', 1318],
  ['Labels', 1418],
];
const hair = { borderColor: 'rgba(228,226,221,.6)' };

const Seg = ({ x, w, items }: { x: number; w: number; items: [string, string] }) => (
  <At x={x} y={90} w={w} h={30} className="flex rounded-[7px] p-0.5 text-[12.5px]" style={{ background: K.soft }}>
    {items.map((l, i) => (
      <span key={l} className={`flex flex-1 items-center justify-center rounded-[5px] ${i ? '' : 'bg-white font-medium'}`} style={i ? { color: 'rgba(49,46,43,.7)' } : shadow}>
        {l}
      </span>
    ))}
  </At>
);
const Tool = ({ x, w, d, dark, children }: { x: number; w: number; d: string[]; dark?: boolean; children: ReactNode }) => (
  <At x={x} y={214.8} w={w} h={32} className="flex items-center gap-1.5 rounded-[7px] border bg-white px-2.5 text-[13px] whitespace-nowrap" style={line}>
    <Ico d={d} size={14} style={dark ? undefined : muted} />
    {children}
  </At>
);

/** Tasks, Mine, grouped by due date. */
const Tasks = ({ soon, logged }: { soon: Todo[]; logged: string }) => {
  const n = soon.length + WEEK.length;
  const stats: [string, string][] = [
    [`${n}`, 'open'],
    ['0', 'overdue'],
    ['0', 'due today'],
  ];
  const tabs: [string, number][] = [
    ['All open', n],
    ['Today', 0],
    ['Next 7 days', n],
    ['Overdue', 0],
    ['No due date', 0],
    ['Completed', 4],
  ];
  const week = 391.8 + (soon.length - 1) * 44;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={100} y={89} className="text-[24px] leading-8 font-semibold">
        Tasks
      </At>
      <Seg x={178.7} w={144} items={['Mine', 'Team']} />
      <Seg x={334.7} w={176} items={['Project', 'CRM']} />
      <At x={100} y={123} className="text-[12.5px] leading-[18.75px] whitespace-nowrap" style={muted}>
        {stats.map(([a, b]) => (
          <Fragment key={b}>
            <b className="font-semibold" style={{ color: K.fg }}>
              {a}
            </b>{' '}
            {b}&nbsp; ·&nbsp;{' '}
          </Fragment>
        ))}
        across{' '}
        <b className="font-semibold" style={{ color: K.fg }}>
          2
        </b>{' '}
        projects&nbsp; ·&nbsp;{' '}
        <span data-t="logged">
          <b className="font-semibold" style={{ color: K.fg }}>
            {logged}
          </b>{' '}
          logged this week
        </span>
      </At>
      <At x={1468.4} y={109.8} w={103.6} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
        <Ico d={PLUS} />
        New task
      </At>
      <At x={100} y={153.8} w={1472} h={38} className="flex gap-4 border-b text-[13px] whitespace-nowrap" style={line}>
        {tabs.map(([l, c], i) => (
          <span key={l} className={`flex h-[38px] items-center gap-1.5 border-b-[3px] pt-[3px] ${i ? '' : 'font-medium'}`} style={{ borderColor: i ? 'transparent' : P, color: i ? 'rgba(49,46,43,.7)' : undefined }}>
            {l}
            <span className="flex h-[18px] w-5 items-center justify-center rounded-full text-[11px] font-medium" style={{ background: i ? 'rgba(112,107,102,.15)' : pa(15), color: i ? 'rgba(49,46,43,.8)' : P }}>
              {c}
            </span>
          </span>
        ))}
      </At>
      <At x={100} y={203.8} w={1472} h={736} className="rounded-xl bg-white" />
      <At x={112} y={213.8} w={331.5} h={34} className="flex items-center rounded-[7px] border px-0.5 text-[12.5px]" style={{ ...line, background: K.soft }}>
        {(
          [
            ['List', LIST, 61.2],
            ['Board', KANBAN, 77],
            ['Calendar', CAL, 95.2],
            ['Timeline', CHART, 92],
          ] as const
        ).map(([l, d, w], i) => (
          <span key={l} className={`flex h-7 items-center justify-center gap-1.5 rounded-[5px] ${i ? '' : 'bg-white font-medium'}`} style={{ width: w, ...(i ? muted : shadow) }}>
            <Ico d={d} size={14} />
            {l}
          </span>
        ))}
      </At>
      <At x={451.5} y={214.8} w={236} h={32} className="flex items-center gap-1.5 rounded-[7px] border bg-white px-2.5 text-[13px]" style={{ ...line, color: '#A09C96' }}>
        <Search size={14} strokeWidth={2} style={muted} />
        Search tasks, keys, projects…
      </At>
      <Tool x={695.5} w={73.4} d={FILTER} dark>
        <span className="font-medium">Filter</span>
      </Tool>
      <Tool x={776.9} w={79} d={BOOKMARK}>
        Views
      </Tool>
      <Tool x={863.8} w={145.2} d={LIST}>
        <span style={muted}>Group:</span>
        <span className="font-medium">Due date</span>
      </Tool>
      <Tool x={1017.1} w={119.9} d={SORT}>
        Soonest first
      </Tool>
      <At x={1332.8} y={221.4} className="flex gap-4 text-[12.5px] leading-[18.75px] whitespace-nowrap" style={muted}>
        <span>Select all</span>
        <span>{n} tasks</span>
      </At>
      <Tool x={1452.9} w={107.1} d={SLIDERS}>
        Customize
      </Tool>
      <At x={112} y={257.8} w={1448} h={30} className="border-b" style={line} />
      {COLS.map(([l, x]) => (
        <At key={l} x={x} y={264.4} className="text-[10.5px] leading-[15.75px] font-medium tracking-[.04em] whitespace-nowrap uppercase" style={{ color: l === 'Due date' ? K.fg : K.muted }}>
          {l}
          {l === 'Due date' && ' ↑'}
        </At>
      ))}
      {(
        [
          ['Tomorrow', soon, 299.8],
          ['This week', WEEK, week],
        ] as const
      ).map(([g, rows, y]) => (
        <Fragment key={g}>
          <At x={112} y={y} w={1448} h={36} className="flex items-center border-b pr-2 pl-[3px] text-[12px]" style={{ ...line, ...muted }}>
            <Ico d={DOWN} size={14} />
            <span className="mx-2 h-[7px] w-[7px] rounded-full" style={{ background: 'rgba(112,107,102,.4)' }} />
            <span className="mr-2 text-[13.5px] font-semibold" style={{ color: K.fg }}>
              {g}
            </span>
            {rows.length}
            <span className="ml-auto">Select all</span>
          </At>
          {rows.map((r, i) => (
            <At key={r.key} x={112} y={y + 36 + i * 44} w={1448} h={44} t={`task-${r.key}`} className="border-b text-[12.5px] leading-[18.75px] whitespace-nowrap" style={{ ...hair, background: r.fresh ? pa(5) : undefined }}>
              <At x={8.5} y={14} w={15} h={15} className="rounded border" style={{ borderColor: 'rgba(112,107,102,.5)' }} />
              <At x={40.5} y={12} style={muted}>
                <Ico d={RING} size={19} />
              </At>
              <At x={72} y={10} className="flex items-center gap-1.5">
                <Ico d={TASK} size={14} style={muted} />
                <span className="rounded px-1 font-mono text-[11px] leading-[18.5px]" style={{ ...muted, background: 'rgba(242,241,237,.6)' }}>
                  {r.key}
                </span>
                <span className="text-[13.5px] font-medium">{r.title}</span>
              </At>
              <At x={424} y={12} className="flex items-center gap-1.5" style={muted}>
                <span className="h-2 w-2 rounded" style={{ background: pa(60) }} />
                {r.project}
              </At>
              <At x={574} y={12} style={{ color: 'rgba(49,46,43,.8)' }}>
                {r.client}
              </At>
              <At x={724} y={10} h={24} className="flex items-center gap-1.5 rounded-full border px-2 font-medium" style={{ ...line, ...muted }}>
                <span className="h-2 w-2 rounded-full" style={{ background: r.busy ? '#3C83F6' : K.muted }} />
                {r.busy ? 'In Progress' : 'Backlog'}
                <Ico d={DOWN} size={12} />
              </At>
              <At x={854} y={10} h={24} className="flex items-center gap-1 rounded-full border px-2 font-medium" style={{ ...line, ...muted }}>
                <Ico d={FLAG_D} style={{ color: FLAG[r.prio] }} />
                {r.prio}
                <Ico d={DOWN} size={12} />
              </At>
              <At x={974} y={12} className={r.due === 'Tomorrow' ? 'font-medium' : ''} style={r.due === 'Tomorrow' ? undefined : muted}>
                {r.due}
              </At>
              <At x={1080} y={10}>
                <Avatar name="Noah Kim" size={24} />
              </At>
              <At x={1205} y={15} style={muted}>
                <Ico d={PLAY} size={14} />
              </At>
              <At x={1416} y={14} style={muted}>
                <Ico d={MORE} />
              </At>
            </At>
          ))}
        </Fragment>
      ))}
    </div>
  );
};

/* ── 2. The assistant does the work ── */

const ASK_DO = 'Draft the phase 1 invoice for Northlane, $2,400. Give me a task to review it tomorrow, and move the Acme deal to Negotiation.';
const SAY_DO = 'All three are done. The invoice is a draft, so nothing goes to Emma until you send it.';
const DO: [string, string][] = [
  ['Create invoice', 'Draft for Emma Davis, Northlane: Website Redesign, phase 1, $2,400.00'],
  ['Create task', 'Review the phase 1 invoice, due tomorrow, for Noah Kim'],
  ['Move deal stage', 'Acme website redesign: Proposal Sent → Negotiation'],
];
const DID: [string, string, string][] = [
  ['Inv-Dec-2026-1019', 'Emma Davis, $2,400.00', 'Draft'],
  ['Review the phase 1 invoice', 'Due tomorrow', 'Task'],
  ['Acme website redesign', '$12,000.00', 'Negotiation'],
];

type Act = { page: 'chat' | 'invoices' | 'tasks' | 'deals'; typed: string; sent: boolean; calls: number; busy: boolean; ask: boolean; say: string; did: boolean };
const ACT: Act = { page: 'chat', typed: '', sent: false, calls: 0, busy: false, ask: false, say: '', did: false };

export function McpActScreen() {
  const { ref, s, cur } = useFilm<Act>(ACT, { ...ACT, sent: true, calls: 3, say: SAY_DO, did: true }, async ({ k, click, point }, set) => {
    await k.wait(900);
    await click('c-box', { travel: 700, dx: -120 });
    await k.type((typed) => set({ typed }), ASK_DO, 24);
    await k.wait(300);
    await click('c-send', { travel: 550 });
    set({ sent: true });
    await k.wait(900);
    for (let i = 0; i < DO.length; i++) {
      set({ ask: true });
      await k.wait(i ? 700 : 1200);
      await click('c-allow', { travel: i ? 400 : 750 });
      set({ ask: false, busy: true });
      await k.wait(900);
      set({ calls: i + 1, busy: false });
      await k.wait(300);
    }
    await k.type((say) => set({ say }), SAY_DO, 17);
    set({ did: true });
    await k.wait(1700);
    await click('did-0', { travel: 700, dx: 250 });
    // The draft, the task and the deal in Taskip
    set({ page: 'invoices' });
    await k.wait(600);
    await point('new-status', 800);
    await k.wait(1700);
    await click(`rail-${TASKS}`, { travel: 800 });
    set({ page: 'tasks' });
    await k.wait(500);
    await point(`task-${REVIEW.key}`, 800, -350);
    await k.wait(1700);
    await click(`rail-${CONTACTS}`, { travel: 800 });
    set({ page: 'deals' });
    await k.wait(600);
    await point('acme', 850);
    await k.wait(2800);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'chat' ? 'bare' : 'settings'} crumbs={[{ chat: '', invoices: 'Invoices', tasks: 'Tasks', deals: 'Deals' }[s.page]]} cur={cur}>
        {s.page === 'chat' && (
          <Window on="chat">
            {!s.sent ? (
              <Fresh typed={s.typed} />
            ) : (
              <>
                <At x={564} y={64} w={760}>
                  <Asked calls={DO.map(([l]) => l)} done={s.calls} busy={s.busy || s.ask} wait={s.ask}>
                    {ASK_DO}
                  </Asked>
                  {s.ask && <Gate tool={DO[s.calls][0]}>{DO[s.calls][1]}</Gate>}
                  {s.say && <Says>{s.say}</Says>}
                  {s.did && (
                    <div style={{ animation: 'svc-in .35s ease-out' }}>
                      <div className="mt-4 overflow-hidden rounded-xl border bg-white" style={edge}>
                        {DID.map(([a, b, c], i) => (
                          <div key={a} data-t={`did-${i}`} className={`flex h-[52px] items-center gap-3 px-4 text-[15px] ${i < 2 ? 'border-b' : ''}`} style={edge}>
                            <Image src="/icon.png" alt="" width={18} height={18} />
                            <span className="font-medium">{a}</span>
                            <span className="text-[14px]" style={dim}>
                              {b}
                            </span>
                            <span className="ml-auto rounded-md px-2 text-[13px] leading-6" style={{ background: C.bubble }}>
                              {c}
                            </span>
                            <ChevronRight size={15} style={dim} />
                          </div>
                        ))}
                      </div>
                      <Marks />
                    </div>
                  )}
                </At>
                <Composer y={812} h={104} v="" ph="Reply to Claude..." />
                <Small />
              </>
            )}
          </Window>
        )}
        {s.page === 'invoices' && <Invoices draft />}
        {s.page === 'tasks' && <Tasks soon={[...SOON, REVIEW]} logged="6h 40m" />}
        {s.page === 'deals' && <Deals moved />}
        {s.page !== 'chat' && <Rail on={{ invoices: INVOICES, tasks: TASKS, deals: CONTACTS }[s.page]} />}
      </Stage>
    </div>
  );
}

/* ── The dialog of a client that gets its own secret ── */

const SECRET = 'mcp_sample_7hQ2vNd8Lp5s4bKz9mQ1yE3uJ8cF5g';
const AGAIN = 'mcp_sample_Rk4tW9sB2nV7xZ1pM6cY3dG8fJ5q';
const short = (v: string) => `${v.slice(0, 15)}...${v.slice(-12)}`;
const SHIELD = ['M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06', 'M15 19l2 2l4 -4'];
type Client = { name: string; needs: string; h: number; how: ReactNode[] };
const CURSOR: Client = {
  name: 'Cursor IDE',
  needs: 'Cursor IDE installed.',
  h: 440,
  how: [
    'Open Settings (Cmd+, or Ctrl+,)',
    'Go to Tools & Integration → MCP Tools',
    'Click "Add Custom MCP" and name it "Taskip"',
    `Set URL to: ${MCP_URL}`,
    <>
      Add a header: Authorization: Bearer
      <br />
      {SECRET}
    </>,
    'Save and reload Cursor',
  ],
};
const CODE: Client = {
  name: 'Claude Code (CLI)',
  needs: 'Claude Code CLI installed on your machine.',
  h: 362,
  how: [
    'Open your terminal app',
    <>
      Run: claude mcp add --transport http taskip {MCP_URL} --header
      <br />
      &quot;Authorization: Bearer {SECRET}&quot;
    </>,
    'Verify with: claude mcp list',
  ],
};
type Gen = 'no' | 'busy' | 'yes';

/** Step 2 of "Set Up MCP" for every client but Claude on the web: an endpoint and a secret of its own. */
const Secret = ({ c, gen, copied }: { c: Client; gen: Gen; copied: boolean }) => {
  const ready = gen === 'yes';
  const foot = ready ? c.h + 257 : 319;
  const h = foot + 65;
  const top = Math.round((956 - h) / 2);
  const value = (y: number, title: string, v: string, done: boolean, t?: string) => (
    <>
      <At x={506} y={top + y} className="text-[16px] leading-6 font-semibold whitespace-nowrap">
        {title}
      </At>
      <At x={506} y={top + y + 32} w={588} h={54} className="flex items-center justify-between rounded-md border bg-white pr-2 pl-3" style={line}>
        <span className="font-mono text-[12px]">{v}</span>
        <span data-t={t} className="flex h-9 w-[83.2px] items-center justify-center gap-2 rounded-md text-[14px] font-medium" style={solid}>
          <Ico d={done ? ['M5 12l5 5l10 -10'] : COPY} />
          Copy
        </span>
      </At>
    </>
  );
  return (
    <Dialog from={top} top={top} h={h} step={2}>
      <At x={489} y={top + 79} className="flex h-6 items-center gap-2 text-[12px] font-medium tracking-[.025em] whitespace-nowrap" style={muted}>
        PLATFORM:
        <span className="flex h-6 items-center rounded-full border px-2.5 font-semibold tracking-normal" style={{ color: P, background: pa(10), borderColor: pa(30) }}>
          {c.name}
        </span>
      </At>
      <At x={489} y={top + 119} w={622} h={46} className="flex items-center gap-2 rounded-md border px-3 text-[14px] whitespace-nowrap" style={{ background: 'rgba(245,159,10,.1)', borderColor: 'rgba(245,159,10,.2)', color: AMBER }}>
        <Ico d={INFO} />
        {c.needs}
      </At>
      {ready ? (
        <>
          <At x={489} y={top + 181} w={622} h={c.h} className="rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.2)' }} />
          {value(198, 'Copy Endpoint URL', MCP_URL, false)}
          {value(300, 'Copy Secret', short(SECRET), copied, 'copy')}
          <At x={506} y={top + 402} className="text-[16px] leading-6 font-semibold">
            Instructions
          </At>
          <At x={526} y={top + 434} w={568} className="text-[14px] leading-5" style={muted}>
            {c.how.map((l, i) => (
              <div key={i} className="relative mb-1.5 whitespace-nowrap">
                <span className="absolute top-2 -left-[14px] h-[5px] w-[5px] rounded-full bg-current" />
                {l}
              </div>
            ))}
          </At>
          <At x={489} y={top + c.h + 197} w={622} h={44} className="flex items-center gap-2 rounded-md border px-3 text-[12px] whitespace-nowrap" style={{ background: 'rgba(245,159,10,.1)', borderColor: 'rgba(245,159,10,.2)', color: AMBER }}>
            <Ico d={SHIELD} />
            Keep this secret private - anyone who has it can access your Taskip workspace through MCP.
          </At>
        </>
      ) : (
        <At x={489} y={top + 181} w={622} h={122} className="flex flex-col items-center gap-3 rounded-md border border-dashed pt-6 text-[14px] leading-5 whitespace-nowrap" style={line}>
          <span style={muted}>Generate a unique endpoint URL and secret for {c.name}.</span>
          <span data-t="generate" className="flex h-10 items-center gap-2 rounded-md px-4 font-medium" style={{ ...solid, opacity: gen === 'busy' ? 0.5 : 1 }}>
            {gen === 'busy' && <Spinner size={16} />}
            {gen === 'busy' ? 'Generating…' : 'Generate Connection'}
          </span>
        </At>
      )}
      <At x={968.7} y={top + foot} w={67.1} h={40} className="flex items-center justify-center rounded-md border text-[14px] font-medium" style={outline}>
        Back
      </At>
      <At x={1043.8} y={top + foot} w={67.2} h={40} t="done" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={solid}>
        Done
      </At>
    </Dialog>
  );
};

/** The question behind the two buttons of a row. */
const Sure = ({ title, sub, yes, bad, w }: { title: string; sub: string; yes: string; bad?: boolean; w: number }) => (
  <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)' }}>
    <At x={544} y={387} w={512} h={182} className="rounded-lg border p-6" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-in .2s ease-out' }}>
      <div className="text-[20px] leading-7 font-semibold tracking-[-.02em]">{title}</div>
      <div className="mt-2 text-[14px] leading-5" style={muted}>
        {sub}
      </div>
      <div className="mt-4 flex justify-end gap-2 text-[14px] font-medium">
        <span className="flex h-10 w-[80.5px] items-center justify-center rounded-md border bg-white" style={line}>
          Cancel
        </span>
        <span data-t="sure" className="flex h-10 items-center justify-center rounded-md" style={{ width: w, background: bad ? '#EF4444' : P, color: K.onPri }}>
          {yes}
        </span>
      </div>
    </At>
  </div>
);

type Setup = { dialog: 0 | 1 | 2; hot: string | null; gen: Gen; copied: boolean; toast: string | null };
const SHUT: Setup = { dialog: 0, hot: null, gen: 'no', copied: false, toast: null };

/** Set Up MCP → pick the client → generate → copy its secret. */
async function connect({ k, click, point }: Tools, set: (p: Partial<Setup>) => void, name: string) {
  await click('setup', { travel: 850 });
  set({ dialog: 1 });
  await k.wait(700);
  await point(`app-${name}`, 650);
  set({ hot: name });
  await k.wait(300);
  await click(`app-${name}`, { travel: 50 });
  set({ dialog: 2 });
  await k.wait(800);
  await click('generate', { travel: 600 });
  set({ gen: 'busy' });
  await k.wait(800);
  set({ gen: 'yes' });
  await k.wait(900);
  await click('copy', { travel: 650 });
  set({ copied: true, toast: 'Copied to clipboard!' });
  await k.wait(1500);
}

const Dialogs = ({ s, c }: { s: Setup; c: Client }) => (
  <>
    {s.dialog === 1 && <Pick hot={s.hot} />}
    {s.dialog === 2 && <Secret c={c} gen={s.gen} copied={s.copied} />}
  </>
);

/* ── 3. One secret per app, and any of them can be cut off ── */

const APPS: App[] = [
  { app: 'Claude', on: '01-12-2026', last: '3 hours ago' },
  { app: 'ChatGPT', on: '08-12-2026', last: '1 day ago' },
  { app: 'VS Code', on: '15-12-2026', last: 'Never' },
];
const NEW: App = { app: 'Cursor IDE', on: '29-12-2026', last: 'Never' };

type Safe = Setup & { again: boolean; off: boolean; sure: 'again' | 'off' | null };
const SAFE: Safe = { ...SHUT, again: false, off: false, sure: null };

export function McpSecureScreen() {
  const { ref, s, cur } = useFilm<Safe>(SAFE, { ...SAFE, dialog: 2, gen: 'yes' }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1100);
    await connect(t, set, 'Cursor IDE');
    await click('done', { travel: 750 });
    set({ dialog: 0, toast: null });
    await k.wait(500);
    await point('row-Cursor IDE', 700);
    await k.wait(1100);

    await click('again-VS Code', { travel: 850 });
    set({ sure: 'again' });
    await k.wait(1500);
    await click('sure', { travel: 700 });
    set({ sure: null, again: true, toast: 'Secret regenerated' });
    await k.wait(2300);
    set({ toast: null });

    await click('off-ChatGPT', { travel: 850 });
    set({ sure: 'off' });
    await k.wait(1600);
    await click('sure', { travel: 700 });
    set({ sure: null, off: true });
    await k.wait(700);
    await point('row-Claude', 850);
    await k.wait(2600);
  });
  const rows = [...APPS.map((a) => (a.app === 'VS Code' && s.again ? { ...a, secret: AGAIN } : a)).filter((a) => !(s.off && a.app === 'ChatGPT')), ...(s.gen === 'yes' ? [NEW] : [])];
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Settings']} toast={s.toast} cur={cur}>
        <SettingsNav active="AI & MCP" />
        <Header tab="mcp" />
        <Server rows={rows} />
        <Dialogs s={s} c={CURSOR} />
        {s.sure === 'again' && <Sure title="Regenerate secret for VS Code?" sub="This will invalidate the current secret. Any client using it will need to be reconnected with the new one." yes="Regenerate" w={108.8} />}
        {s.sure === 'off' && <Sure title="Disconnect ChatGPT?" sub="This app will no longer be able to access your workspace through MCP. You can reconnect it anytime." yes="Disconnect" w={107.6} bad />}
        <Rail on="settings" />
      </Stage>
    </div>
  );
}

/* ── 4. Taskip inside the tool the team already works in ── */

const T = { bg: '#1F1E1D', dim: '#8F8B82', ink: '#EDEAE2', ok: '#7FB77E', clay: '#D97757', line: '#45423D' };
const ADD = `claude mcp add --transport http taskip ${MCP_URL} --header "Authorization: Bearer ${SECRET}"`;
const ASK_LOG = 'Log 1h 30m on the pricing section, then tell me what is due next in Taskip';
const SAY_LOG = 'Logged 1h 30m on Build pricing section (WR-15). You are at 8h 10m this week.';
const NEXT: [string, string][] = [
  ['Homepage copy review', 'tomorrow'],
  ['Build pricing section', '01 Jan 2027'],
  ['Send December report', '02 Jan 2027'],
];

const Prompt = () => (
  <>
    <span style={{ color: T.ok }}>~/northlane-site</span> <span style={{ color: T.dim }}>$</span>{' '}
  </>
);
const Dot = ({ c = T.ink }: { c?: string }) => <span className="mt-[9px] mr-3 inline-block h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c }} />;

type Team = Setup & {
  page: 'settings' | 'terminal' | 'tasks';
  /** 1 the server is added · 2 the check runs · 3 it is connected · 4 Claude Code is open */
  sh: number;
  line: string;
  typed: string;
  asked: boolean;
  calls: number;
  say: string;
  next: boolean;
};
const TEAM: Team = { ...SHUT, page: 'settings', sh: 0, line: '', typed: '', asked: false, calls: 0, say: '', next: false };

const Terminal = ({ s }: { s: Team }) => (
  <div className="absolute inset-0 font-mono text-[17px] leading-7" style={{ background: T.bg, color: T.ink, animation: 'svc-fade .3s ease-out' }}>
    <div className="flex h-12 items-center gap-2 border-b px-5 text-[14px]" style={{ background: '#2A2927', borderColor: T.line, color: T.dim }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
        <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />
      ))}
      <span className="flex-1 pr-14 text-center">northlane-site</span>
    </div>
    <div className="px-10 pt-7">
      <div className="break-all">
        <Prompt />
        {s.sh ? ADD : s.line}
        {!s.sh && <Caret />}
      </div>
      {s.sh > 0 && <div style={{ color: T.dim }}>Added HTTP MCP server taskip with URL: {MCP_URL}</div>}
      {s.sh > 0 && (
        <div className="mt-3">
          <Prompt />
          {s.sh > 1 ? 'claude mcp list' : s.line}
          {s.sh === 1 && <Caret />}
        </div>
      )}
      {s.sh === 2 && <div style={{ color: T.dim }}>Checking MCP server health...</div>}
      {s.sh > 2 && (
        <>
          <div>
            taskip: {MCP_URL} (HTTP) - <span style={{ color: T.ok }}>✓ Connected</span>
          </div>
          <div className="mt-3">
            <Prompt />
            {s.sh > 3 ? 'claude' : s.line}
            {s.sh === 3 && <Caret />}
          </div>
        </>
      )}
      {s.sh > 3 && (
        <div style={{ animation: 'svc-fade .3s ease-out' }}>
          <div className="mt-4 flex w-[620px] items-center gap-4 rounded-lg border px-5 py-3" style={{ borderColor: T.clay }}>
            <ClaudeIcon className="h-7 w-7" />
            <span>
              <span className="block font-bold">Claude Code</span>
              <span className="block text-[15px] leading-6" style={{ color: T.dim }}>
                ~/northlane-site
              </span>
            </span>
          </div>
          {s.asked && (
            <div className="mt-5 space-y-3">
              <div className="rounded px-3 py-1" style={{ background: '#33312E' }}>
                <span style={{ color: T.dim }}>&gt; </span>
                {ASK_LOG}
              </div>
              {['List my tasks', 'Log time entry'].slice(0, s.calls + 1).map((l, i) => (
                <div key={l} className="flex">
                  <Dot c={i < s.calls ? T.ok : T.dim} />
                  <span>
                    taskip - {l} <span style={{ color: T.dim }}>(MCP)</span>
                  </span>
                  {i === s.calls && (
                    <span className="mt-1.5 ml-3">
                      <Dots size={5} c={T.dim} gap={4} />
                    </span>
                  )}
                </div>
              ))}
              {s.say && (
                <div className="flex">
                  <Dot />
                  <span>
                    {s.say}
                    {s.next && (
                      <span className="block" style={{ animation: 'svc-in .3s ease-out' }}>
                        <span className="mt-2 block">Due next:</span>
                        {NEXT.map(([a, b], i) => (
                          <span key={a} className="block">
                            {i + 1}. {a} <span style={{ color: T.dim }}>· {b}</span>
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
    {s.sh > 3 && (
      <At x={40} y={872} w={1520} h={52} className="flex items-center rounded-lg border px-4" style={{ borderColor: T.line }}>
        <span className="mr-3" style={{ color: T.dim }}>
          &gt;
        </span>
        {s.typed}
        <Caret />
      </At>
    )}
  </div>
);

export function McpTeamScreen() {
  const { ref, s, cur } = useFilm<Team>(TEAM, { ...TEAM, page: 'terminal', sh: 4, asked: true, calls: 2, say: SAY_LOG, next: true }, async (t, set) => {
    const { k, point, setCur } = t;
    const hide = () => setCur({ x: 800, y: 900, down: false, shown: false });
    await k.wait(1100);
    await connect(t, set, 'Claude Code (CLI)');

    set({ page: 'terminal', dialog: 0, toast: null });
    hide();
    await k.wait(900);
    set({ line: ADD });
    await k.wait(1300);
    set({ sh: 1, line: '' });
    await k.wait(700);
    await k.type((l) => set({ line: l }), 'claude mcp list', 50);
    await k.wait(250);
    set({ sh: 2, line: '' });
    await k.wait(900);
    set({ sh: 3 });
    await k.wait(1100);
    await k.type((l) => set({ line: l }), 'claude', 70);
    await k.wait(250);
    set({ sh: 4, line: '' });
    await k.wait(800);
    await k.type((typed) => set({ typed }), ASK_LOG, 32);
    await k.wait(350);
    set({ asked: true, typed: '' });
    await k.wait(1100);
    set({ calls: 1 });
    await k.wait(1100);
    set({ calls: 2 });
    await k.wait(400);
    await k.type((say) => set({ say }), SAY_LOG, 18);
    set({ next: true });
    await k.wait(2800);

    set({ page: 'tasks' });
    await k.wait(700);
    await point('logged', 900);
    await k.wait(3000);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'terminal' ? 'bare' : 'settings'} crumbs={[s.page === 'tasks' ? 'Tasks' : 'Settings']} toast={s.toast} cur={cur}>
        {s.page === 'settings' && (
          <>
            <SettingsNav active="AI & MCP" />
            <Header tab="mcp" />
            <Server rows={s.gen === 'yes' ? [APPS[0], { ...NEW, app: CODE.name }] : [APPS[0]]} />
            <Dialogs s={s} c={CODE} />
          </>
        )}
        {s.page === 'terminal' && <Terminal s={s} />}
        {s.page === 'tasks' && <Tasks soon={SOON} logged="8h 10m" />}
        {s.page !== 'terminal' && <Rail on={s.page === 'tasks' ? TASKS : 'settings'} />}
      </Stage>
    </div>
  );
}
