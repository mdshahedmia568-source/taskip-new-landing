'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Bold, Check, ChevronDown, ChevronRight, ChevronsUpDown, Code, ImagePlus, Italic, Link, List, ListOrdered, Plus, Search, Smile, Strikethrough, Underline, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, Box, K, type IconT } from './ServiceAppScreens';
import { Avatar, CARD, EASE, P, PagerRow, Stage } from './PortalAppParts';
import { POP } from './ProjectAppScreens';
import { DropFiles, TRASH, TWO } from './FormAppScreens';
import { Ico } from './DocAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';

/*
 * Support Tickets hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport:
 * the Tickets list, the Create New Ticket sheet and a ticket's own page. People, tickets and
 * messages are samples.
 */

const SUBJECT = 'Checkout button not working on mobile';
const ABOUT = 'Clients tap Pay now on a phone and nothing happens.';
const NOTE = 'Script error on iOS Safari. Fix is live.';
const REPLY = 'Hi Emma, this is fixed now. The Pay now button works on every phone. Thanks for letting us know!';
const NO = '#0015';
const TODAY = '27-Dec-2026';

/* ── Icons the app uses ── */

const COLUMNS = [4, 14.5].flatMap((x) => [6, 10, 14, 18].map((y) => `M${x} ${y}l5.5 0`));
const FUNNEL = ['M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z'];
const TICKET = ['M15 5l0 2', 'M15 11l0 2', 'M15 17l0 2', 'M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2'];
const LOADER = ['M12 6l0 -3', 'M16.25 7.75l2.15 -2.15', 'M18 12l3 0', 'M16.25 16.25l2.15 2.15', 'M12 18l0 3', 'M7.75 16.25l-2.15 2.15', 'M6 12l-3 0', 'M7.75 7.75l-2.15 -2.15'];
const SOLVED = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 12l2 2l4 -4'];
const UNREAD = ['M13.593 19.855a9.96 9.96 0 0 1 -5.893 -.855l-4.7 1l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c2.128 1.816 3.053 4.363 2.693 6.813', 'M22 22l-5 -5', 'M17 22l5 -5'];
const CHAT = ['M8 9h8', 'M8 13h6', 'M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z'];
const PERSON = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2'];
const FLAG = ['M5 14h14l-4.5 -4.5l4.5 -4.5h-14v16'];
const dots = (at: [number, number][]) => at.map(([x, y]) => `M${x} ${y}m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`);
const MORE = dots([[5, 12], [12, 12], [19, 12]]);
const KEBAB = dots([[12, 12], [12, 19], [12, 5]]);
const BRAIN = ['M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8', 'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8', 'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5', 'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0', 'M6.5 16a3.5 3.5 0 0 1 0 -7h.5', 'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10'];
const SHARE = ['M6 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M18 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M8.7 10.7l6.6 -3.4', 'M8.7 13.3l6.6 3.4'];
const SEND = ['M10 14l11 -11', 'M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5'];
const EDIT = ['M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1', 'M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z', 'M16 5l3 3'];
const PLUG = ['M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054z', 'M4 20l3.5 -3.5', 'M15 4l-3.5 3.5', 'M20 9l-3.5 3.5'];
const NOTES = ['M13 20l7 -7', 'M13 20v-6a1 1 0 0 1 1 -1h6v-7a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7'];
const LOCK = ['M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z', 'M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0', 'M8 11v-4a4 4 0 1 1 8 0v4'];
/** The reply box's tools: x on the page and the icon. */
const TOOLS: [number, string[]][] = [
  [340, ['M7 5h6a3.5 3.5 0 0 1 0 7h-6z', 'M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7']],
  [370, ['M11 5l6 0', 'M7 19l6 0', 'M14 5l-4 14']],
  [400, ['M5 12l14 0', 'M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5']],
  [430, ['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M14 4l-4 16']],
  [471, ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463']],
  [501, ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0']],
  [531, ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5']],
  [561, ['M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z', 'M5 10a7 7 0 0 0 14 0', 'M8 21l8 0', 'M12 17l0 4']],
  [591, ['M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z']],
  [632, ['M16 4l4 0l0 4', 'M14 10l6 -6', 'M8 20l-4 0l0 -4', 'M4 20l6 -6', 'M16 20l4 0l0 -4', 'M14 14l6 6', 'M8 4l-4 0l0 4', 'M4 4l6 6']],
  [662, ['M6 9l6 6l6 -6']],
];

/* ── Priority and status ── */

type Prio = 'Low' | 'Medium' | 'High' | 'Urgent';
type Status = 'Open' | 'In Progress' | 'Closed' | 'Replied' | 'Waiting' | 'Queue';
type Tone = { dot: string; bg: string; ink: string };
const AMBER: Tone = { dot: '#F59F0A', bg: K.warnBg, ink: K.warn };
const TEAL: Tone = { dot: K.pri, bg: K.pri10, ink: K.pri };
const GREEN: Tone = { dot: '#21C45D', bg: K.okBg, ink: K.ok };
const RED: Tone = { dot: '#EF4444', bg: 'rgba(239,68,68,.2)', ink: K.danger };
const PRIOS: Record<Prio, Tone> = { Low: AMBER, Medium: TEAL, High: GREEN, Urgent: RED };
const STATES: Record<Status, Tone> = {
  Open: { dot: K.muted, bg: K.soft, ink: K.muted },
  'In Progress': { dot: '#3C83F6', bg: 'rgba(60,131,246,.2)', ink: K.info },
  Closed: RED,
  Replied: GREEN,
  Waiting: AMBER,
  Queue: TEAL,
};

const Badge = ({ prio, status, t }: { prio?: Prio; status?: Status; t?: string }) => (
  <span data-t={t} className="flex h-6 w-fit items-center gap-1.5 rounded-full border px-2 text-[12.5px] font-medium whitespace-nowrap" style={{ ...line, ...muted }}>
    {prio && (
      <span className="flex" style={{ color: PRIOS[prio].dot }}>
        <Ico d={FLAG} size={14} />
      </span>
    )}
    {status && <span className="h-2 w-2 rounded-full" style={{ background: STATES[status].dot }} />}
    {prio ?? status}
    {t && <ChevronDown size={12} strokeWidth={2} />}
  </span>
);

/** The coloured list a priority or status badge opens. */
function Tones({ x, y, items, value, t }: { x: number; y: number; items: Record<string, Tone>; value: string; t: string }) {
  return (
    <At x={x} y={y} w={150} className="z-20 flex flex-col gap-2 rounded-md border p-2" style={POP}>
      {Object.entries(items).map(([l, c]) => (
        <div key={l} data-t={`${t}-${l}`} className="flex h-[34px] items-center justify-between rounded-md px-2 text-[12px] font-medium" style={{ background: c.bg, color: c.ink }}>
          {l}
          <span className="flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: l === value ? K.pri : K.muted }}>
            {l === value && <span className="h-2.5 w-2.5 rounded-full" style={{ background: K.pri }} />}
          </span>
        </div>
      ))}
    </At>
  );
}

/* ── The list ── */

type Ticket = { no: string; subject: string; n: number; who: string; mail: string; agent: string; prio: Prio; status: Status; made: string; last: string };
const ROWS: Ticket[] = [
  { no: '#0014', subject: 'Update invoice address', n: 3, who: 'Daniel Moore', mail: 'daniel@harbour.example', agent: 'Olivia Reed', prio: 'Medium', status: 'In Progress', made: '1 day ago', last: '3 hours ago' },
  { no: '#0013', subject: 'Add two users to the portal', n: 5, who: 'Sofia Rossi', mail: 'sofia@lumen.example', agent: 'Noah Kim', prio: 'Low', status: 'Waiting', made: '2 days ago', last: '1 day ago' },
  { no: '#0012', subject: 'Contact form sends twice', n: 4, who: 'Emma Davis', mail: 'emma@northlane.example', agent: 'Lucas Hart', prio: 'High', status: 'In Progress', made: '3 days ago', last: '1 day ago' },
  { no: '#0011', subject: 'New logo files needed', n: 2, who: 'Ella Brooks', mail: 'ella@fernway.example', agent: 'Olivia Reed', prio: 'Medium', status: 'Closed', made: '5 days ago', last: '4 days ago' },
  { no: '#0010', subject: 'Domain renewal question', n: 6, who: 'Daniel Moore', mail: 'daniel@harbour.example', agent: 'Noah Kim', prio: 'Low', status: 'Closed', made: '1 week ago', last: '6 days ago' },
];
const COLS: [string, number][] = [
  ['Id', 336],
  ['Subject', 421],
  ['Client', 728],
  ['Assigned', 926],
  ['Priority', 1068],
  ['Status', 1163],
  ['SLA', 1263],
  ['Created At', 1300],
  ['Last Activity', 1392],
];

function TicketList({ made, prio, status, n }: { made: boolean; prio: Prio; status: Status; n: number }) {
  const mine: Ticket = { no: NO, subject: SUBJECT, n, who: 'Emma Davis', mail: 'emma@northlane.example', agent: 'Noah Kim', prio, status, made: n > 1 ? '1 minute ago' : '1 second ago', last: '1 second ago' };
  const rows = made ? [mine, ...ROWS] : ROWS;
  const closed = rows.filter((r) => r.status === 'Closed').length;
  const stats: [string, number, string[], string, string][] = [
    ['Total Tickets', rows.length, TICKET, K.pri10, K.pri],
    ['Pending', rows.length - closed, LOADER, 'rgba(245,159,10,.1)', K.warn],
    ['Solved', closed, SOLVED, 'rgba(33,196,93,.1)', K.ok],
    ['Non Replied', rows.filter((r) => r.n < 2).length, UNREAD, 'rgba(239,68,68,.1)', K.danger],
  ];
  const btn = 'flex items-center justify-center gap-2 rounded-md border text-[14px] font-medium whitespace-nowrap';
  const end = 345 + rows.length * 57;
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Tickets
      </At>
      <At x={308} y={154} w={320} h={38} className="flex items-center gap-2 rounded-lg border pl-2 text-[14px] font-medium" style={{ ...line, ...muted }}>
        <Search size={20} strokeWidth={2} style={{ opacity: 0.8 }} />
        Search Tickets
      </At>
      <At x={1070.1} y={153} w={137.7} h={40} className={btn} style={line}>
        Assigned to me
      </At>
      <At x={1215.8} y={153} w={99.3} h={40} className={btn} style={line}>
        <Ico d={FUNNEL} />
        Filters
      </At>
      <At x={1323.1} y={153} w={97.7} h={40} className={btn} style={line}>
        <Ico d={COLUMNS} />
        Fields
      </At>
      <At x={1428.8} y={153} w={151.2} h={40} t="new" className="flex items-center justify-center gap-1 rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        <Plus size={16} strokeWidth={2} />
        New Ticket
      </At>
      {stats.map(([l, v, d, bg, ink], i) => (
        <At key={l} x={308 + i * 321} y={209} w={309} h={84} className="flex items-center gap-3 rounded-lg border pl-4" style={line}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: bg, color: ink }}>
            <Ico d={d} size={18} />
          </span>
          <span>
            <span className="block text-[12px] leading-[18px] font-medium" style={muted}>
              {l}
            </span>
            <span className="block text-[24px] leading-8 font-semibold">{v}</span>
          </span>
        </At>
      ))}
      <Box x={320} y={317} />
      {COLS.map(([l, x]) => (
        <At key={l} x={x + 26} y={317} className="text-[10.5px] leading-5 font-medium tracking-[.04em] whitespace-nowrap uppercase" style={muted}>
          {l}
        </At>
      ))}
      <At x={1518} y={317} w={50} className="text-right text-[10.5px] leading-5 font-medium tracking-[.04em] uppercase" style={muted}>
        Actions
      </At>
      {rows.map((r, i) => {
        const y = 345 + i * 57;
        const cell = (x: number, top: number, node: ReactNode, className = '', style?: CSSProperties) => (
          <At x={x - 308} y={top} className={`whitespace-nowrap ${className}`} style={style}>
            {node}
          </At>
        );
        return (
          <At key={r.no} x={308} y={y} w={1272} h={57} className="border-t" style={{ borderColor: 'rgba(228,226,221,.6)', animation: made && !i && n < 2 ? 'svc-in .35s ease-out' : undefined }}>
            <Box x={12} y={20} />
            {cell(348, 16, r.no, 'flex h-6 items-center rounded-full border px-2.5 text-[12px] font-semibold', { ...line, color: '#7A7771' })}
            {cell(433, 6, <span data-t={i ? undefined : 'row'}>[{r.no}] {r.subject.length > 34 ? `${r.subject.slice(0, 31)}...` : r.subject}</span>, 'text-[14px] leading-5 font-medium')}
            {cell(
              433,
              30,
              <>
                <Ico d={CHAT} size={14} />
                <span className="ml-1.5">{r.n}</span>
                <span className="ml-3.5 flex">
                  <Ico d={PERSON} size={14} />
                </span>
                <span className="ml-1.5">{r.who}</span>
                <span className="mr-2 ml-3.5 text-[10px] italic">Agent</span>
                <Avatar name={r.agent} size={20} />
                <span className="ml-2" style={{ color: K.fg }}>
                  {r.agent}
                </span>
              </>,
              'flex h-5 items-center text-[12px]',
              muted,
            )}
            {cell(740, 16, <Avatar name={r.who} size={24} />)}
            {cell(772, 8, r.who, 'text-[14px] leading-5')}
            {cell(772, 29, r.mail, 'text-[12px] leading-[18px]', muted)}
            {cell(938, 18, <><Avatar name={r.agent} size={20} />{r.agent}</>, 'flex h-5 items-center gap-2 text-[12px]')}
            {cell(1080, 16, <Badge prio={r.prio} />)}
            {cell(1175, 16, <Badge status={r.status} />)}
            {cell(1312, 19, r.made, 'text-[12px] leading-[18px]')}
            {cell(1404, 19, r.last, 'text-[12px] leading-[18px]')}
            {cell(1544, 16, <Ico d={MORE} />, 'flex h-6 w-6 items-center justify-center rounded-[5px] border shadow-sm', { ...line, color: '#7A7771' })}
          </At>
        );
      })}
      <At x={308} y={end} w={1272} h={1} style={{ background: K.line }} />
      <PagerRow y={end} n={rows.length} x={312} per={30} />
    </div>
  );
}

/* ── Create New Ticket ── */

const CLIENTS = [
  ['Emma Davis', 'emma@northlane.example'],
  ['Daniel Moore', 'daniel@harbour.example'],
  ['Sofia Rossi', 'sofia@lumen.example'],
  ['Ella Brooks', 'ella@fernway.example'],
];
const AGENTS = ['Noah Kim', 'Olivia Reed', 'Lucas Hart'];
const FORMAT: IconT[] = [Bold, Italic, Underline, Strikethrough, Code, List, ListOrdered, Link, Smile, ImagePlus];
const TYPES = 'jpg, jpeg, png, gif, svg, webp, bmp, csv, txt, pdf, doc, docx, xlsx, xls, zip, rar, mp4, mp3';

type Form = { subject: string; client: boolean; agent: boolean; prio: Prio | null; about: string; focus: 'subject' | 'about' | 'note' | 'reply' | null; menu: 'client' | 'agent' | 'prio' | 'setPrio' | 'setStatus' | 'send' | null; hot: string | null };
const FORM: Form = { subject: '', client: false, agent: false, prio: null, about: '', focus: null, menu: null, hot: null };

const Name = ({ y, children, star }: { y: number; children: string; star?: boolean }) => (
  <At x={16} y={y} className="text-[14px] leading-[17px] font-medium whitespace-nowrap">
    {children}
    {star && <span style={{ color: K.danger }}> *</span>}
  </At>
);
const Find = ({ children, right, h, pad }: { children: string; right?: boolean; h: number; pad: number }) => (
  <div className="flex items-center border-b text-[14px]" style={{ ...line, ...muted, height: h, paddingLeft: pad }}>
    <Search size={16} strokeWidth={2} className="mr-2" style={{ opacity: 0.5, color: K.fg }} />
    <span className="flex-1">{children}</span>
    {right && (
      <span className="pr-6 text-[12px] font-medium" style={{ color: K.fg }}>
        Deselect all
      </span>
    )}
  </div>
);
const Recent = () => (
  <div className="flex h-[30px] items-center px-2 text-[12px] font-medium" style={muted}>
    Recent
  </div>
);

function NewTicket({ f }: { f: Form }) {
  const field = 'flex items-center rounded-md border text-[14px]';
  const white: CSSProperties = { ...line, background: '#fff' };
  const faded = { opacity: 0.5 };
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .3s ease-out' }} />
      <At x={1100} y={0} w={500} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, animation: `tk-sheet .4s ${EASE}` }}>
        <At x={16} y={16} className="text-[20px] leading-7 font-semibold whitespace-nowrap">
          Create New Ticket
        </At>
        <At x={16} y={50} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
          Fill out the form below to submit a new ticket and get support quickly.
        </At>
        <X size={24} strokeWidth={2} className="absolute" style={{ left: 459, top: 15 }} />
        <Name y={83} star>
          Subject
        </Name>
        <At x={16} y={110} w={467} h={40} t="subject" className={`${field} px-3`} style={white}>
          {f.subject || (f.focus !== 'subject' && <span style={muted}>Enter ticket subject</span>)}
          {f.focus === 'subject' && <Caret />}
        </At>
        <Name y={164} star>
          Select a Client
        </Name>
        <At x={16} y={188} w={467} h={40} t="client" className={`${field} justify-between px-4 font-medium`} style={white}>
          {f.client ? (
            <span className="flex items-center gap-2 text-[12px]">
              <Avatar name="Emma Davis" size={30} />
              Emma Davis
            </span>
          ) : (
            'Select Client...'
          )}
          <ChevronsUpDown size={16} strokeWidth={2} style={faded} />
        </At>
        <Name y={245}>Select Agents</Name>
        <At x={16} y={272} w={467} h={45} t="agent" className={`${field} justify-between px-2`} style={line}>
          {f.agent ? (
            <span className="flex h-7 items-center gap-1 rounded border px-1 text-[12px]" style={{ ...line, background: K.soft }}>
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] font-medium" style={{ background: '#EDE9FE', color: '#374151' }}>
                N
              </span>
              Noah Kim
              <X size={12} strokeWidth={2} />
            </span>
          ) : (
            <span className="px-2" style={muted}>
              Select agents
            </span>
          )}
          <ChevronsUpDown size={16} strokeWidth={2} style={faded} />
        </At>
        <Name y={330} star>
          Ticket Priority
        </Name>
        <At x={16} y={357} w={467} h={40} t="prio" className={`${field} justify-between px-3`} style={white}>
          {f.prio ?? 'Select priority'}
          <ChevronDown size={16} strokeWidth={2} style={faded} />
        </At>
        <Name y={410} star>
          Ticket Description
        </Name>
        <At x={16} y={437} w={467} h={170} t="about" className="rounded-lg border text-[14px]" style={line}>
          <div className="h-[120px] border-b px-6 pt-6 leading-5" style={line}>
            {f.about || (f.focus !== 'about' && <span style={muted}>Enter description...</span>)}
            {f.focus === 'about' && <Caret />}
          </div>
          <span className="absolute flex h-10 w-10 items-center justify-between rounded-md bg-white" style={{ left: 12, top: 124 }}>
            H6
            <ChevronDown size={16} strokeWidth={2} style={faded} />
          </span>
          <span className="absolute flex h-8 w-8 items-center justify-center rounded-md" style={{ left: 56, top: 128, background: '#EEECE8' }}>
            P
          </span>
          {FORMAT.map((I, i) => (
            <span key={i} className="absolute" style={{ left: 100 + i * 36, top: 136 }}>
              <I size={16} strokeWidth={2} />
            </span>
          ))}
        </At>
        <Name y={623}>Attachment</Name>
        <DropFiles x={16} y={651} w={467} h={181} types={TYPES} />
        <At x={267} y={848} w={86.5} h={40} className="flex items-center justify-center rounded-md border text-[16px]" style={line}>
          Cancel
        </At>
        <At x={361.4} y={848} w={121.6} h={40} t="save" className="flex items-center justify-center rounded-md text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
          Create Ticket
        </At>
        {f.menu === 'client' && (
          <At x={20} y={216} w={460} className="z-10 rounded-md border pb-1" style={POP}>
            <Find h={45} pad={12}>
              Search client...
            </Find>
            <div className="px-1 pt-1">
              <Recent />
              {CLIENTS.map(([n, m], i) => (
                <div key={n} data-t={`c-${n}`} className="flex h-12 items-center gap-2 rounded pl-8 text-[12px] leading-[18px]" style={{ background: i ? undefined : '#EEECE8' }}>
                  <Avatar name={n} size={30} />
                  <span>
                    <span className="block font-medium">{n}</span>
                    <span className="block" style={muted}>
                      {m}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </At>
        )}
        {f.menu === 'agent' && (
          <At x={16} y={321} w={467} className="z-10 rounded-md border pb-1" style={POP}>
            <Find h={49} pad={24} right={f.agent}>
              Select agents
            </Find>
            <div className="px-1 pt-1">
              <Recent />
              {AGENTS.map((n, i) => (
                <div key={n} data-t={`g-${n}`} className="relative flex h-11 items-center gap-2 rounded pl-[31px] text-[14px] font-medium" style={{ background: i ? undefined : '#EEECE8' }}>
                  {f.agent && !i && <Check size={16} strokeWidth={2} className="absolute left-2" />}
                  <Avatar name={n} size={24} />
                  {n}
                </div>
              ))}
            </div>
          </At>
        )}
        {f.menu === 'prio' && (
          <At x={16} y={401} w={469} className="z-10 rounded-md border p-1 text-[14px]" style={POP}>
            {Object.keys(PRIOS).map((l) => (
              <div key={l} data-t={`p-${l}`} className="flex h-8 items-center rounded pl-8" style={{ background: l === (f.hot ?? 'Low') ? '#EEECE8' : undefined }}>
                {l}
              </div>
            ))}
          </At>
        )}
      </At>
    </>
  );
}

/* ── A ticket ── */

type Open = { status: Status; now: Prio; note: string; noted: boolean; reply: string; sent: boolean };

function Message({ y, who, ago, at, text }: { y: number; who: string; ago: string; at: string; text: string }) {
  return (
    <>
      <At x={325} y={y}>
        <Avatar name={who} size={36} />
      </At>
      <At x={373} y={y + 4} className="flex h-5 items-center gap-2 text-[14px] font-semibold whitespace-nowrap">
        {who}
        <span className="text-[12px] font-normal" style={muted}>
          {ago} ( {TODAY} . {at} )
        </span>
      </At>
      <span className="absolute" style={{ left: 1215, top: y + 6, ...muted }}>
        <Ico d={KEBAB} />
      </span>
      <At x={373} y={y + 30} w={866} h={43.8} className="flex items-center rounded-md px-3.5 text-[14px]" style={{ background: 'rgba(242,241,237,.7)' }}>
        {text}
      </At>
    </>
  );
}

function TicketPage({ f, s }: { f: Form; s: Open }) {
  const card = 'rounded-md border shadow-sm';
  const row = (y: number, l: string) => (
    <At x={1297} y={y} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
      {l}
    </At>
  );
  const icon = (x: number, y: number, d: string[]) => (
    <span className="absolute" style={{ left: x, top: y, ...muted }}>
      <Ico d={d} />
    </span>
  );
  const tab = (x: number, l: string, d: string[], on?: boolean) => (
    <At x={x} y={0} h={42} className="flex items-center gap-2 border-b-2 px-3 text-[14px] font-medium whitespace-nowrap" style={{ borderColor: on ? K.pri : 'transparent', color: on ? K.pri : K.muted }}>
      <Ico d={d} />
      {l}
    </At>
  );
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} w={948} h={846} className={card} style={{ ...line, background: CARD }} />
      <At x={325} y={110} className="flex h-5 items-center gap-1 text-[14px]" style={muted}>
        <span data-t="back">Tickets</span>
        <ChevronRight size={12} strokeWidth={2} />
        <span className="font-medium" style={{ color: K.fg }}>
          {NO}
        </span>
      </At>
      <At x={325} y={134} className="text-[20px] leading-7 font-semibold whitespace-nowrap">
        [{NO}] {SUBJECT}
      </At>
      <At x={1006} y={110} w={137} h={36} className="flex items-center justify-center gap-2 rounded-md border text-[14px] font-medium whitespace-nowrap" style={{ borderColor: 'rgba(0,179,137,.3)', background: K.pri10, color: K.pri }}>
        <Ico d={BRAIN} />
        AI Overview
      </At>
      <At x={1151} y={110} w={44} h={36} className="rounded border" style={line} />
      {icon(1165, 120, SHARE)}
      <At x={1203} y={110} w={36} h={36} className="rounded-md border" style={line} />
      {icon(1213, 120, KEBAB)}
      <At x={325} y={174} w={914} h={1} style={{ background: K.line }} />
      <At x={325} y={195} w={914} h={24.5} className="flex items-center gap-3 text-[11px] font-semibold uppercase" style={muted}>
        <span className="h-px flex-1" style={{ background: K.line }} />
        Sun, Dec 27
        <span className="h-px flex-1" style={{ background: K.line }} />
      </At>
      <Message y={233.5} who="Emma Davis" ago="1 minute ago" at="10:12AM" text={ABOUT} />
      {s.sent && (
        <div style={{ animation: 'svc-in .35s ease-out' }}>
          <Message y={326.3} who="Noah Kim" ago="1 second ago" at="10:13AM" text={REPLY} />
        </div>
      )}
      <At x={325} y={729} w={914} h={34} className="flex items-center gap-2 rounded-md border px-2.5 text-[12px]" style={{ borderColor: K.soft, background: 'rgba(242,241,237,.4)', ...muted }}>
        <span className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-medium" style={{ background: K.pri10 }}>
          O
        </span>
        Olivia Reed is also on this ticket
      </At>
      <At x={325} y={771} w={914} h={151} t="reply" className={card} style={{ ...line, background: K.bg }}>
        <div className="h-[55px] border-b" style={{ ...line, background: 'rgba(242,241,237,.5)' }} />
        <div className="px-[21px] pt-[22px] text-[14px] leading-5">
          {s.reply || (f.focus !== 'reply' && <span style={muted}>Type a message...</span>)}
          {f.focus === 'reply' && <Caret />}
        </div>
      </At>
      {TOOLS.map(([x, d]) => (
        <span key={x} className="absolute" style={{ left: x, top: 784, color: x === 591 ? K.info : K.muted }}>
          <Ico d={d} />
        </span>
      ))}
      {[458, 619].map((x) => (
        <At key={x} x={x} y={782} w={1} h={20} style={{ background: K.line }} />
      ))}
      <At x={1104.7} y={778} w={92.3} h={42} className="flex items-center justify-center gap-2 rounded-l-lg text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        <Ico d={SEND} />
        Send
      </At>
      <At x={1197} y={778} w={33} h={42} t="more" className="flex items-center justify-center rounded-r-lg border-l" style={{ borderColor: 'rgba(248,250,252,.2)', background: P, color: K.onPri }}>
        <ChevronDown size={16} strokeWidth={2} />
      </At>
      {f.menu === 'send' && (
        <At x={1006} y={824} w={224} className="z-20 rounded-md border p-1 text-[14px]" style={POP}>
          {['Send', 'Send and Close', 'Send and Waiting'].map((l) => (
            <div key={l} data-t={`s-${l}`} className="flex h-8 items-center rounded px-2" style={{ background: l === f.hot ? '#EEECE8' : undefined }}>
              {l}
            </div>
          ))}
        </At>
      )}

      <At x={1280} y={93} w={300} h={846} className={card} style={{ ...line, background: CARD }} />
      <At x={1297} y={110} className="text-[12px] leading-[18px] font-semibold uppercase" style={muted}>
        Requester Details
      </At>
      {row(148, 'Client Name :')}
      <At x={1414} y={146} className="flex h-6 items-center gap-2 text-[14px] whitespace-nowrap">
        <Avatar name="Emma Davis" size={24} />
        Emma...
      </At>
      {icon(1509, 150, TWO)}
      {icon(1541, 150, EDIT)}
      {row(190, 'Email :')}
      <At x={1409} y={190} w={122} className="truncate text-[14px] leading-5">
        emma@northlane.example
      </At>
      {icon(1541, 192, TWO)}
      {row(230, 'Priority :')}
      <At x={1409} y={228}>
        <Badge prio={s.now} t="setPrio" />
      </At>
      {row(268, 'Status :')}
      <At x={1409} y={266}>
        <Badge status={s.status} t="setStatus" />
      </At>
      {row(307, 'Assigned to')}
      <At x={1409} y={304} w={170} h={36} className="flex items-center gap-1.5 rounded-l border border-r-0 px-2.5 text-[14px]" style={{ ...line, ...muted }}>
        <Avatar name="Noah Kim" size={20} />
        Noah Kim
      </At>
      <At x={1281} y={357} w={298} h={43} className="overflow-hidden border-y" style={line}>
        {/* Scrolled along to the open tab, as the live row is wider than the panel. */}
        {tab(-86, 'Integrations', PLUG)}
        {tab(42, 'Recent Tickets', TICKET)}
        {tab(189, 'Notes', NOTES, true)}
      </At>
      {s.noted && (
        <At x={1297} y={416} w={266} className="rounded-md border border-l-[3px] px-3 pt-3 pb-3 shadow-sm" style={{ borderColor: 'rgba(245,159,10,.3)', borderLeftColor: '#F59F0A', background: 'rgba(245,159,10,.1)', animation: 'svc-in .35s ease-out' }}>
          <div className="flex h-[45px] items-center gap-2 border-b pb-2 text-[12px]" style={{ borderColor: 'rgba(245,159,10,.2)', ...muted }}>
            <Avatar name="Noah Kim" size={24} />
            <span className="flex-1 leading-[18px]">
              <span className="block font-semibold">Noah Kim</span>
              1 second ago
            </span>
            <span className="flex h-[30px] items-center gap-1.5 rounded-md border px-2 shadow-sm" style={{ ...line, background: K.bg }}>
              <Ico d={EDIT} />
              <span className="h-3.5 w-px" style={{ background: K.line }} />
              <Ico d={TRASH} />
            </span>
          </div>
          <div className="pt-2 text-[14px] leading-[22.75px]" style={muted}>
            {NOTE}
          </div>
          <div className="mt-1.5 flex justify-end">
            <span className="flex h-[19px] items-center gap-1 rounded px-1.5 text-[10px] font-medium" style={{ background: K.soft, ...muted }}>
              <Ico d={LOCK} size={12} />
              Private
            </span>
          </div>
        </At>
      )}
      <At x={1297} y={786} w={266} h={136} className="rounded-lg border" style={line}>
        <At x={8} y={8} w={248} h={80} t="note" className="rounded-md bg-white px-3 py-2 text-[14px] leading-5">
          {s.note || (f.focus !== 'note' && <span style={{ ...muted, opacity: 0.7 }}>Write note...</span>)}
          {f.focus === 'note' && <Caret />}
        </At>
        <At x={12} y={103} className="text-[12px] leading-[18px]" style={muted}>
          {s.note.length} / 1000
        </At>
        <At x={174} y={98} w={36} h={28} className="flex items-center justify-center rounded-md border bg-white" style={line}>
          <Ico d={LOCK} />
        </At>
        <At x={216} y={98} w={36} h={28} t="addNote" className="flex items-center justify-center rounded-md" style={{ background: P, color: K.onPri, opacity: s.note ? 1 : 0.5 }}>
          <Ico d={SEND} />
        </At>
      </At>
      {f.menu === 'setPrio' && <Tones x={1376} y={268} items={PRIOS} value={s.now} t="sp" />}
      {f.menu === 'setStatus' && <Tones x={1393} y={306} items={STATES} value={s.status} t="st" />}
    </div>
  );
}

/* ── The film ── */

type St = Form & Open & { page: 'list' | 'ticket'; open: boolean; made: boolean };
const START: St = { ...FORM, page: 'list', open: false, made: false, status: 'Open', now: 'High', note: '', noted: false, reply: '', sent: false };
const END: St = { ...START, made: true, status: 'Closed', now: 'Urgent', noted: true, sent: true };

export function TicketHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async (t, set) => {
    const { k, click } = t;
    // Every client issue in one list, then a new one.
    await k.wait(2000);
    await click('new', { travel: 900 });
    set({ open: true });
    await k.wait(1100);
    await click('subject', { travel: 600 });
    set({ focus: 'subject' });
    await k.type((subject) => set({ subject }), SUBJECT, 42);
    set({ focus: null });
    await k.wait(300);
    await click('client', { travel: 500 });
    set({ menu: 'client' });
    await k.wait(700);
    await click('c-Emma Davis', { travel: 500 });
    set({ menu: null, client: true });
    await k.wait(400);
    await click('agent', { travel: 500 });
    set({ menu: 'agent' });
    await k.wait(700);
    await click('g-Noah Kim', { travel: 500 });
    set({ agent: true });
    await k.wait(700);
    set({ menu: null });
    await k.wait(300);
    await click('prio', { travel: 500 });
    set({ menu: 'prio' });
    await k.wait(400);
    await choose(t, 'p-High', () => set({ hot: 'High' }));
    set({ menu: null, hot: null, prio: 'High' });
    await k.wait(400);
    await click('about', { travel: 500, dy: -30 });
    set({ focus: 'about' });
    await k.type((about) => set({ about }), ABOUT, 32);
    set({ focus: null });
    await k.wait(500);
    await click('save', { travel: 750 });
    await k.wait(400);
    set({ open: false, made: true });
    await k.wait(1900);
    // The ticket itself: how urgent it is and where it stands.
    await click('row', { travel: 800 });
    set({ page: 'ticket' });
    await k.wait(1600);
    await click('setPrio', { travel: 800 });
    set({ menu: 'setPrio' });
    await k.wait(700);
    await click('sp-Urgent', { travel: 500 });
    set({ menu: null, now: 'Urgent' });
    await k.wait(700);
    await click('setStatus', { travel: 500 });
    set({ menu: 'setStatus' });
    await k.wait(700);
    await click('st-In Progress', { travel: 500 });
    set({ menu: null, status: 'In Progress' });
    await k.wait(800);
    // A note only the team sees, then the answer to the client.
    await click('note', { travel: 700 });
    set({ focus: 'note' });
    await k.type((note) => set({ note }), NOTE, 40);
    set({ focus: null });
    await k.wait(300);
    await click('addNote', { travel: 450 });
    set({ note: '', noted: true });
    await k.wait(1300);
    await click('reply', { travel: 800, dy: 30 });
    set({ focus: 'reply' });
    await k.type((reply) => set({ reply }), REPLY, 28);
    set({ focus: null });
    await k.wait(400);
    await click('more', { travel: 700 });
    set({ menu: 'send' });
    await k.wait(600);
    await choose(t, 's-Send and Close', () => set({ hot: 'Send and Close' }));
    set({ menu: null, hot: null, reply: '', sent: true, status: 'Closed' });
    await k.wait(2200);
    await click('back', { travel: 900 });
    set({ page: 'list' });
    await k.wait(2600);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.page === 'list' ? ['Tickets'] : ['Tickets', SUBJECT]} cur={cur}>
        <style>{'@keyframes tk-sheet{from{transform:translateX(100%)}to{transform:none}}'}</style>
        {s.page === 'list' ? <TicketList made={s.made} prio={s.now} status={s.status} n={s.sent ? 2 : 1} /> : <TicketPage f={s} s={s} />}
        {s.open && <NewTicket f={s} />}
      </Stage>
    </div>
  );
}
