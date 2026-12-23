'use client';

import { Fragment, useRef, useState, type ReactNode } from 'react';
import { AtSign, Check, ChevronDown, Clock, Download, Ellipsis, FileText, Files, Filter, Flag, Hash, MessageSquareText, Mic, Pencil, Pin, Plus, Search, Send, Smile, SquareArrowOutUpRight, Type, Upload, UserPlus } from 'lucide-react';
import { Caret, CURSOR_HIDDEN, at, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { Avatar, Label, Mark, Meter, P, PBtn, PagerRow, Pill, PublicInvoice, SettingsNav, SettingsPage, Stage, pa, type Pay } from './PortalAppParts';
import { Board, ClientDash, ProjectHead } from './PortalAppScreens';

/*
 * "How Client Portal Works in Taskip": the four steps, drawn from the live Taskip app
 * (app.taskip.net). Names, projects and numbers are sample data.
 */

const useCur = () => useState<CursorState>(CURSOR_HIDDEN);

/* ── 1. Progress: board, overview, milestones ── */

const MILES: [string, string, string, number, number][] = [
  ['Planning and brand', 'Completed', 'Due today', 2, 100],
  ['Design approval', 'Active', 'in 1 day', 2, 50],
  ['Website launch', 'Planned', 'in 5 days', 3, 0],
];
const M_TONE: Record<string, [string, string]> = { Completed: [K.okBg, K.ok], Active: ['rgba(60,131,246,.2)', K.info], Planned: [K.soft, K.muted] };

function Milestones({ drawn, hot }: { drawn: boolean; hot: boolean }) {
  return (
    <>
      <At x={308} y={203} className="flex items-center gap-1.5 text-[13px] font-medium">
        <Flag size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        {MILES.length} milestones
      </At>
      {MILES.map(([t, st, due, n, pct], i) => (
        <At key={t} x={308} y={240 + i * 97} w={1268} h={89} t={`mile-${i}`} className="rounded-[10px] border px-3.5 py-3 transition-shadow" style={{ borderColor: K.line, background: K.bg, boxShadow: hot && i === 1 ? '0 4px 12px rgba(0,0,0,.08)' : undefined }}>
          <div className="flex items-center gap-2 text-[13.5px] leading-5 font-medium">
            {t}
            <span className="rounded-full px-2 text-[11px] leading-[20px]" style={{ background: M_TONE[st][0], color: M_TONE[st][1] }}>
              {st}
            </span>
          </div>
          <div className="mt-1 flex gap-3 text-[12px] leading-[18px]" style={{ color: K.muted }}>
            {due}
            <span style={{ color: P }}>{n} tasks</span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px]" style={{ color: K.muted }}>
            <Meter v={drawn ? pct : 0} className="flex-1" />
            <span className="w-9 text-right">{pct}%</span>
          </div>
        </At>
      ))}
    </>
  );
}

const TILES: [string, string, string, string][] = [
  ['In progress', '2', 'Working & review', '#3C83F6'],
  ['Overdue', '0', 'On schedule', K.fg],
  ['Due in 7 days', '4', 'Upcoming deadlines', K.fg],
  ['Time tracked', '42h', '36h billable', K.fg],
];
const HEALTH: [string, string][] = [
  ['Overdue tasks', 'No overdue tasks.'],
  ['Schedule', 'On schedule.'],
  ['Budget', 'No budget set.'],
  ['Activity', 'Active today.'],
  ['Client requests waiting', 'No client requests waiting.'],
];

function Overview({ drawn }: { drawn: boolean }) {
  const len = 2 * Math.PI * 41;
  return (
    <>
      <At x={308} y={207} w={1268} h={156} className="flex items-center rounded-[14px] border px-6" style={{ borderColor: K.line, background: K.bg }}>
        <span className="relative flex h-24 w-24 items-center justify-center text-[20px] font-semibold">
          <svg className="absolute inset-0" width={96} height={96}>
            <circle cx={48} cy={48} r={41} fill="none" stroke={K.soft} strokeWidth={9} />
            <circle cx={48} cy={48} r={41} fill="none" stroke={P} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${drawn ? len * 0.43 : 0} ${len}`} transform="rotate(-90 48 48)" style={{ transition: 'stroke-dasharray 1s ease-out' }} />
          </svg>
          43%
        </span>
        <span className="ml-5 w-[250px]">
          <span className="block text-[10.5px] font-medium tracking-[.06em]" style={{ color: K.muted }}>
            PROJECT PROGRESS
          </span>
          <span className="mt-1 block text-[14px] font-semibold">3 of 7 tasks completed</span>
          <span className="mt-2.5 flex gap-2">
            <Pill round bg={K.okBg} color={K.ok}>
              On schedule
            </Pill>
            <Pill round bg="rgba(33,196,93,.15)" color="#21A651">
              On track 100
            </Pill>
          </span>
        </span>
        {TILES.map(([l, v, s, c]) => (
          <span key={l} className="flex-1 border-l pl-5" style={{ borderColor: K.line }}>
            <span className="block text-[12.5px]" style={{ color: K.muted }}>
              {l}
            </span>
            <span className="my-1 block text-[26px] leading-8 font-semibold" style={{ color: c }}>
              {v}
            </span>
            <span className="text-[12px]" style={{ color: K.muted }}>
              {s}
            </span>
          </span>
        ))}
      </At>
      <At x={308} y={377} w={1268} h={400} className="rounded-[14px] border" style={{ borderColor: K.line, background: K.bg }}>
        <div className="flex h-[49px] items-center border-b px-5 text-[14px] font-semibold" style={{ borderColor: K.line }}>
          <span className="flex-1">Health</span>
          <Pill round bg="rgba(33,196,93,.15)" color="#21A651">
            On track 100
          </Pill>
        </div>
        {HEALTH.map(([l, note], i) => (
          <div key={l} className="absolute" style={{ left: 20, right: 20, top: 65 + i * 63 }}>
            <div className="flex justify-between text-[12.5px] leading-[19px] font-medium">
              {l}
              <span className="text-[11px] font-normal" style={{ color: K.muted }}>
                0
              </span>
            </div>
            <div className="mt-1 h-1.5 rounded-full" style={{ background: K.soft }} />
            <div className="mt-1 text-[12px] leading-[18px]" style={{ color: K.muted }}>
              {note}
            </div>
          </div>
        ))}
      </At>
    </>
  );
}

type ProgSt = { tab: 'Tasks' | 'Overview' | 'Milestones'; moved: boolean; live: boolean; drawn: boolean; hot: boolean };
const PROG: ProgSt = { tab: 'Tasks', moved: false, live: false, drawn: false, hot: false };

export function PortalProgressScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ProgSt>({ ...PROG, tab: 'Overview', moved: true, drawn: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<ProgSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(1400);
      set({ moved: true, live: true });
      await k.wait(1800);
      set({ live: false });
      await clickOn(k, ref.current, setCur, 'tab-Overview');
      set({ tab: 'Overview' });
      await k.wait(100);
      set({ drawn: true });
      await k.wait(2900);
      await clickOn(k, ref.current, setCur, 'tab-Milestones', { travel: 600 });
      set({ tab: 'Milestones', drawn: false });
      await k.wait(100);
      set({ drawn: true });
      await k.wait(900);
      setCur({ ...at(ref.current, 'mile-1', -300), down: false, shown: true });
      await k.wait(650);
      set({ hot: true });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(PROG);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...PROG, tab: 'Overview', moved: true, drawn: true }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="client" active="Projects" open={['Main menu']} crumbs={['Projects', 'Website Redesign']} cur={cur}>
        <ProjectHead tab={s.tab} pct={s.moved ? 43 : 29} />
        {s.tab === 'Tasks' && <Board moved={s.moved} live={s.live} />}
        {s.tab === 'Overview' && <Overview drawn={s.drawn} />}
        {s.tab === 'Milestones' && <Milestones drawn={s.drawn} hot={s.hot} />}
      </Stage>
    </div>
  );
}

/* ── 2. One place for every conversation ── */

const ASK = 'Looks great! Can we use the lighter green on the button?';
type Chat = { who: string; at: string; text: string; file?: string };
const HISTORY: Chat[] = [
  { who: 'Lucas Hart', at: '09:12 AM', text: 'Good morning Emma! The wireframes are approved, so Olivia has started the visual design.' },
  { who: 'Emma Davis', at: '09:20 AM', text: 'Perfect, thank you. I added our new photos to the project files.' },
  { who: 'Olivia Reed', at: '11:04 AM', text: 'Here is the first homepage draft. Have a look and tell me what you would change.', file: 'homepage-draft.pdf' },
];

function Line({ m, react }: { m: Chat; react?: boolean }) {
  return (
    <div className="flex gap-3 px-4 py-2.5" style={{ animation: 'svc-in .3s ease-out' }}>
      <span className="relative h-9">
        <Avatar name={m.who} size={36} />
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white" style={{ background: '#21C45D' }} />
      </span>
      <div className="text-[14px] leading-[21px]">
        <div className="flex items-center gap-2 font-semibold">
          {m.who}
          <span className="text-[10px] font-normal" style={{ color: K.muted }}>
            {m.at}
          </span>
        </div>
        <div>{m.text}</div>
        {m.file && (
          <span data-t="file" className="mt-2 flex items-center gap-3 rounded-lg border p-2.5" style={{ width: 300, borderColor: K.line }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md" style={{ background: pa(10), color: P }}>
              <FileText size={18} strokeWidth={1.75} />
            </span>
            <span className="flex-1 leading-4">
              <span className="block text-[12px] font-semibold">{m.file}</span>
              <span className="text-[10px]" style={{ color: K.muted }}>
                2.4 MB
              </span>
            </span>
            <Download size={16} strokeWidth={1.75} style={{ color: K.muted }} />
          </span>
        )}
        {react && (
          <span className="mt-1.5 inline-flex h-6 items-center gap-1 rounded-full border px-2 text-[12px]" style={{ borderColor: pa(40), background: pa(10), animation: 'svc-pop .25s ease-out' }}>
            👍 1
          </span>
        )}
      </div>
    </div>
  );
}

function SidePanel({ unread }: { unread: boolean }) {
  const head = (l: string, y: number) => (
    <At x={90} y={y} w={262} className="flex items-center gap-1 text-[12px] leading-5 font-medium" style={{ color: K.muted }}>
      <ChevronDown size={14} />
      {l}
    </At>
  );
  const row = (y: number, on: boolean, node: ReactNode, t?: string) => (
    <At x={82} y={y} w={274} h={34} t={t} className="flex items-center gap-2 rounded-md px-3 text-[14px]" style={{ background: on ? '#fff' : undefined, fontWeight: on ? 500 : 400, boxShadow: on ? '0 1px 2px rgba(0,0,0,.06)' : undefined }}>
      {node}
    </At>
  );
  const muted = { size: 15, strokeWidth: 1.75, style: { color: K.muted } };
  return (
    <>
      <At x={74} y={73} w={290} h={883} className="border-r" style={{ borderColor: K.line, background: K.bg }} />
      <At x={90} y={89} w={262} h={28} className="flex items-center gap-3 text-[16px] font-semibold">
        <span className="flex-1">Discussion</span>
        <Search {...muted} />
        <Pencil {...muted} />
      </At>
      <At x={90} y={133} className="flex gap-1.5 text-[12px] font-medium">
        {['All', 'Unread', 'Channels', 'DMs'].map((f, i) => (
          <span key={f} className="flex h-7 items-center rounded-full border px-3" style={{ background: i ? '#fff' : P, borderColor: i ? K.line : P, color: i ? K.muted : K.onPri }}>
            {f}
          </span>
        ))}
      </At>
      {row(
        176,
        false,
        <>
          <MessageSquareText {...muted} />
          Threads
        </>,
      )}
      {row(
        211,
        false,
        <>
          <Clock {...muted} />
          Later
        </>,
      )}
      {head('Project Inboxes', 262)}
      {row(
        286,
        true,
        <>
          <Hash {...muted} />
          Website Redesign
        </>,
      )}
      {row(
        322,
        false,
        <>
          <Hash {...muted} />
          Mobile App Development
        </>,
      )}
      {head('Direct Messages', 374)}
      {['Olivia Reed', 'Noah Kim', 'Lucas Hart'].map((n, i) => (
        <Fragment key={n}>
          {row(
            398 + i * 36,
            false,
            <>
              <Avatar name={n} size={22} />
              <span className="flex-1">{n}</span>
              {unread && i === 1 && (
                <span className="rounded-full px-1.5 text-[9px] leading-4 font-bold" style={{ background: P, color: K.onPri }}>
                  1
                </span>
              )}
            </>,
          )}
        </Fragment>
      ))}
    </>
  );
}

type ChatSt = { v: string; focus: boolean; sent: boolean; react: boolean; typing: boolean; reply: boolean };
const CHAT: ChatSt = { v: '', focus: false, sent: false, react: false, typing: false, reply: false };

export function PortalChatScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ChatSt>({ ...CHAT, sent: true, reply: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<ChatSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(1100);
      await clickOn(k, ref.current, setCur, 'composer', { dx: -300 });
      set({ focus: true });
      await k.type((v) => set({ v }), ASK, 45);
      await k.wait(300);
      await clickOn(k, ref.current, setCur, 'send', { travel: 600 });
      set({ v: '', focus: false, sent: true });
      await k.wait(1000);
      set({ react: true });
      await k.wait(700);
      set({ typing: true });
      await k.wait(1700);
      set({ typing: false, reply: true });
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(CHAT);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...CHAT, sent: true, reply: true }),
      loopDelay: 500,
    },
  );
  const ic = { size: 17, strokeWidth: 1.75, style: { color: K.muted } };
  return (
    <div ref={ref}>
      <Stage shell="clientRail" crumbs={['Discussions']} cur={cur}>
        <SidePanel unread />
        <At x={364} y={73} w={1236} h={883} className="bg-white" />
        <At x={384} y={84} className="leading-5">
          <span className="flex items-center gap-1 text-[14px] font-semibold">
            <Hash size={15} />
            Website Redesign
          </span>
          <span className="text-[11px]" style={{ color: K.muted }}>
            Messages and files for this project
          </span>
        </At>
        <At x={1180} y={88} w={396} h={30} className="flex items-center justify-end gap-4 text-[12px]" style={{ color: K.muted }}>
          <span className="flex -space-x-1.5">
            {['Emma Davis', 'Olivia Reed', 'Lucas Hart'].map((n) => (
              <Avatar key={n} name={n} />
            ))}
          </span>
          4 members · 3 online
          <UserPlus {...ic} />
          <Search {...ic} />
          <Ellipsis {...ic} />
        </At>
        <At x={364} y={133} w={1236} h={40} className="flex gap-5 border-b px-5 text-[13px]" style={{ borderColor: K.line }}>
          {(
            [
              ['Messages', Hash],
              ['Files', Files],
              ['Pins', Pin],
            ] as const
          ).map(([l, I], i) => (
            <span key={l} className="flex h-10 items-center gap-1.5 border-b-2" style={{ borderColor: i ? 'transparent' : P, color: i ? K.muted : P, fontWeight: i ? 400 : 500 }}>
              <I size={14} strokeWidth={1.75} />
              {l}
            </span>
          ))}
        </At>
        <At x={368} y={173} w={1220} h={634} className="flex flex-col justify-end overflow-hidden pb-2">
          <div className="my-3 flex items-center gap-3 px-4">
            <span className="h-px flex-1" style={{ background: K.line }} />
            <span className="rounded-full border px-2.5 text-[10px] leading-5 font-semibold uppercase" style={{ borderColor: K.line, color: K.muted }}>
              Today
            </span>
            <span className="h-px flex-1" style={{ background: K.line }} />
          </div>
          {HISTORY.map((m) => (
            <Line key={m.at} m={m} />
          ))}
          {s.sent && <Line m={{ who: 'Emma Davis', at: '11:16 AM', text: ASK }} react={s.react || s.reply} />}
          {s.reply && <Line m={{ who: 'Olivia Reed', at: '11:18 AM', text: 'Of course! I updated the button, here is the new version.', file: 'homepage-draft-v2.pdf' }} />}
          {s.typing && (
            <div className="flex items-center gap-2 px-4 py-2 text-[12px]" style={{ color: K.muted }}>
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full motion-safe:animate-bounce" style={{ background: K.muted, animationDelay: `${i * 130}ms` }} />
                ))}
              </span>
              Olivia Reed is typing...
            </div>
          )}
        </At>
        <At x={384} y={817} w={1188} h={111} t="composer" className="rounded-[24px] border bg-white px-5 pt-4" style={{ borderColor: s.focus ? P : pa(30) }}>
          <span className="text-[14px]" style={{ color: s.v ? K.fg : K.muted }}>
            {s.v || (s.focus ? '' : 'Message #Website Redesign')}
            <Caret on={s.focus} />
          </span>
          <span className="absolute flex items-center gap-4" style={{ left: 20, bottom: 16 }}>
            <Plus {...ic} />
            <Type {...ic} />
            <Smile {...ic} />
            <AtSign {...ic} />
            <Mic {...ic} />
            <span className="text-[10px]" style={{ color: K.muted }}>
              Enter to send · Shift+Enter for new line · Max 2 GB per file
            </span>
          </span>
          <span data-t="send" className="absolute flex h-9 w-9 items-center justify-center rounded-full" style={{ right: 11, bottom: 8, background: P, color: K.onPri, opacity: s.v ? 1 : 0.6 }}>
            <Send size={16} strokeWidth={1.75} />
          </span>
        </At>
      </Stage>
    </div>
  );
}

/* ── 3. Invoices: list, pay, PDF ── */

const BILLS: [string, string, string, string][] = [
  ['Inv-Dec-2026-1018', 'Website Redesign, Phase 1', '28 Dec 2026', '$2,450.00'],
  ['Inv-Nov-2026-1011', 'Brand Identity Package', '30 Nov 2026', '$1,200.00'],
  ['Inv-Oct-2026-1004', 'Monthly Care Plan', '31 Oct 2026', '$450.00'],
  ['Inv-Sep-2026-0996', 'Monthly Care Plan', '30 Sep 2026', '$450.00'],
  ['Inv-Aug-2026-0987', 'SEO Audit', '31 Aug 2026', '$600.00'],
];

function ClientInvoices({ paid, hot }: { paid: boolean; hot: boolean }) {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Invoices
      </At>
      <At x={308} y={137} w={1268} h={38} className="border-b text-[13px]" style={{ borderColor: K.line }}>
        <span className="absolute flex h-[38px] items-center border-b-2 font-medium" style={{ borderColor: P }}>
          All Invoices
        </span>
      </At>
      <At x={308} y={185} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search invoices
      </At>
      <At x={1334} y={185} className="flex gap-2">
        <PBtn>
          <Filter size={14} strokeWidth={1.75} />
          Filter
          <ChevronDown size={14} />
        </PBtn>
        <PBtn style={{ color: K.muted }}>
          Sort By Date
          <ChevronDown size={14} />
        </PBtn>
      </At>
      <At x={308} y={231} w={1268} h={36} className="border-b" style={{ borderColor: K.line }} />
      {(
        [
          ['Invoice No', 324],
          ['Due Date', 860],
          ['Amount', 1080],
          ['Status', 1281],
          ['Actions', 1514],
        ] as [string, number][]
      ).map(([l, x]) => (
        <At key={l} x={x} y={241} className="text-[10.5px] leading-4 font-medium tracking-[.05em] uppercase" style={{ color: K.muted }}>
          {l}
        </At>
      ))}
      {BILLS.map(([no, sub, due, amt], i) => {
        const y = 267 + i * 53;
        const ok = i > 0 || paid;
        return (
          <div key={no} className="text-[13px] whitespace-nowrap">
            <At x={308} y={y} w={1268} h={53} className="border-b transition-colors" style={{ borderColor: K.line, background: hot && !i ? 'rgba(238,236,232,.6)' : undefined }} />
            <At x={324} y={y + 6} t={i ? undefined : 'bill'} className="flex items-center gap-3 leading-5 font-medium">
              {no}
              <SquareArrowOutUpRight size={14} strokeWidth={1.75} style={{ color: P }} />
            </At>
            <At x={324} y={y + 28} className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
              {sub}
            </At>
            <At x={860} y={y + 16} className="leading-5" style={{ color: K.muted }}>
              {due}
            </At>
            <At x={1080} y={y + 16} className="leading-5">
              {amt}
            </At>
            <At x={1281} y={y + 15}>
              <Pill bg={ok ? K.okBg : K.infoBg} color={ok ? K.ok : K.info}>
                {ok ? 'Paid' : 'Sent'}
              </Pill>
            </At>
            <At x={1530} y={y + 18}>
              <Ellipsis size={16} strokeWidth={1.75} style={{ color: K.muted }} />
            </At>
          </div>
        );
      })}
      <PagerRow y={267 + BILLS.length * 53} n={BILLS.length} />
    </div>
  );
}

type PaySt = { page: 'dash' | 'list' | 'invoice'; open: string[]; pay: Pay; paid: boolean; hot: boolean; got: boolean };
const PAY: PaySt = { page: 'dash', open: [], pay: 'idle', paid: false, hot: false, got: false };

export function PortalPayScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<PaySt>({ ...PAY, page: 'list', open: ['Docs & finance'] });
  const [cur, setCur] = useCur();
  const set = (p: Partial<PaySt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click = (id: string, travel = 700, dx = 0) => clickOn(k, ref.current, setCur, id, { travel, dx });
      await k.wait(1300);
      await click('g-Docs & finance');
      set({ open: ['Docs & finance'] });
      await k.wait(550);
      await click('s-Invoices', 450);
      set({ page: 'list' });
      await k.wait(900);
      await click('bill', 700, -30);
      set({ hot: true });
      await k.wait(250);
      set({ page: 'invoice', hot: false });
      await k.wait(1100);
      await click('gw-stripe', 650, -180);
      await k.wait(300);
      await click('confirm', 450);
      set({ pay: 'busy' });
      await k.wait(1400);
      set({ pay: 'paid' });
      await k.wait(1300);
      await click('pdf');
      set({ got: true });
      await k.wait(1500);
      setCur(CURSOR_HIDDEN);
      set({ page: 'list', paid: true });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(PAY);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...PAY, page: 'list', open: ['Docs & finance'] }),
      loopDelay: 500,
    },
  );
  return (
    <div ref={ref}>
      {s.page === 'invoice' ? (
        <Stage shell="bare" cur={cur}>
          <PublicInvoice pay={s.pay} gw="stripe" got={s.got} />
        </Stage>
      ) : (
        <Stage shell="client" active={s.page === 'dash' ? 'Dashboard' : 'Invoices'} open={s.open} crumbs={s.page === 'dash' ? [] : ['Docs & Finance', 'Invoices']} cur={cur}>
          {s.page === 'dash' ? <ClientDash drawn /> : <ClientInvoices paid={s.paid} hot={s.hot} />}
        </Stage>
      )}
    </div>
  );
}

/* ── 4. Logo and brand colour ── */

const GREEN = '#00B389';
const VIOLET = '#6D28D9';
const PRESETS = [GREEN, '#0E7490', '#475569', '#1D4ED8', VIOLET, '#A21CAF', '#BE185D', '#B91C1C', '#F26B4E', '#4D7C0F'];
const CONTRAST: Record<string, [string, string][]> = {
  [GREEN]: [
    ['Light', '2.57 Fail · 2.53 Fail'],
    ['Dark', '1.98 Fail · 7.91 AAA'],
  ],
  [VIOLET]: [
    ['Light', '6.78 AA · 6.70 AA'],
    ['Dark', '3.41 AA Large · 4.60 AA'],
  ],
};

function BrandPreview({ x, dark, c }: { x: number; dark?: boolean; c: string }) {
  const fg = dark ? '#F2F1ED' : K.fg;
  const link = dark && c === VIOLET ? '#A78BFA' : c;
  return (
    <At x={x} y={752} w={307} h={242} className="rounded-lg border p-4 text-[12px]" style={{ background: dark ? '#1C1A18' : '#fff', borderColor: dark ? '#38342F' : K.line, color: fg }}>
      <div className="mb-3 font-medium" style={{ opacity: 0.7 }}>
        {dark ? 'Dark' : 'Light'}
      </div>
      <div className="flex items-center gap-2 font-medium">
        <span className="rounded-md px-3 py-1.5 transition-colors" style={{ background: c, color: K.onPri }}>
          Primary action
        </span>
        <span className="rounded-md border px-3 py-1.5" style={{ borderColor: dark ? '#38342F' : K.line }}>
          Secondary
        </span>
        <span className="underline" style={{ color: link }}>
          A link
        </span>
      </div>
      <div className="mt-3 rounded-md px-3 py-1.5 font-medium" style={{ background: `color-mix(in srgb, ${c} 14%, transparent)`, color: link }}>
        Active nav item
      </div>
      <div className="mt-1 px-3 py-1.5" style={{ opacity: 0.7 }}>
        Inactive nav item
      </div>
    </At>
  );
}

function Appearance({ logo, c, dirty, y }: { logo: boolean; c: string; dirty: boolean; y: number }) {
  return (
    <div className="absolute inset-0" style={{ transform: `translateY(${-y}px)`, transition: 'transform 600ms ease' }}>
      <SettingsPage x={482} w={960} h={870} title="General" sub="Customize the look and feel of your Workspace - logo, brand colors, page background and calendar view." tabs={['Company', 'Appearance', 'Country & Region', 'Business Hours', 'Holidays', 'Workspace Info']} tab="Appearance">
        <Label x={507} y={246} title="Brand / Profile Image" sub="Your logo across the workspace." />
        <At x={787} y={246}>
          <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border" style={{ borderColor: K.line, background: '#fff' }}>
            <Mark size={44} own={logo} />
          </span>
        </At>
        <At x={867} y={250}>
          <span className="flex gap-2">
            <PBtn t="logo">
              <Upload size={14} />
              Replace
            </PBtn>
            <PBtn style={{ color: K.danger }}>Remove</PBtn>
          </span>
          <span className="mt-2 block text-[12px]" style={{ color: K.muted }}>
            SVG, PNG, JPG or GIF
          </span>
        </At>
        <At x={787} y={330} w={260} h={48} className="flex items-center gap-2 rounded-lg border px-3 text-[14px] font-semibold" style={{ borderColor: K.line, background: K.side }}>
          <Mark own={logo} />
          Brightline Studio
        </At>
        <At x={787} y={388} className="text-[12px]" style={{ color: K.muted }}>
          Shown at the top of the sidebar and on sign-in pages
        </At>
        <At x={483} y={424} w={958} h={1} style={{ background: K.line }} />
        <Label x={507} y={449} title="Upload Favicon" sub="The icon shown in the browser tab." />
        <At x={787} y={449} w={300} h={44} className="flex items-center gap-2 rounded-t-lg border px-3 text-[13px]" style={{ borderColor: K.line, background: K.soft }}>
          <Mark size={18} own={logo} />
          Brightline Studio
        </At>
        <At x={483} y={567} w={958} h={1} style={{ background: K.line }} />
        <Label x={507} y={592} title="Brand Color" sub="Used for buttons, links and active items." />
        {PRESETS.map((p, i) => (
          <At key={p} x={787 + i * 36} y={620} t={p === VIOLET ? 'violet' : undefined}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: p, boxShadow: p === c ? `0 0 0 2px #fff, 0 0 0 4px ${p}` : undefined }}>
              {p === c && <Check size={14} strokeWidth={2.6} />}
            </span>
          </At>
        ))}
        <At x={787} y={664} w={184} h={40} className="flex items-center gap-2 rounded-md border px-3 font-mono text-[14px]" style={{ borderColor: '#C7C3BD' }}>
          <span className="h-5 w-5 rounded" style={{ background: c }} />
          {c.toLowerCase()}
        </At>
        <At x={1000} y={664} className="text-[12px] leading-5" style={{ color: K.muted }}>
          {CONTRAST[c].map(([l, v]) => (
            <span key={l} className="flex gap-3">
              <b className="w-10 font-medium" style={{ color: K.fg }}>
                {l}
              </b>
              {v}
            </span>
          ))}
        </At>
        <At x={787} y={724} className="text-[14px] font-medium">
          Preview
        </At>
        <BrandPreview x={787} c={c} />
        <BrandPreview x={1110} dark c={c} />
        <At x={787} y={1014} className="flex items-center gap-3 text-[13px]" style={{ color: K.muted }}>
          <PBtn t="save" primary h={36} style={{ opacity: dirty ? 1 : 0.5 }}>
            Save
          </PBtn>
          <PBtn h={36}>Reset to default</PBtn>
          {dirty && 'Unsaved changes'}
        </At>
      </SettingsPage>
    </div>
  );
}

type BrSt = { logo: boolean; c: string; saved: boolean; y: number; toast: string | null; client: boolean };
const BR: BrSt = { logo: false, c: GREEN, saved: false, y: 0, toast: null, client: false };

export function PortalBrandScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BrSt>({ ...BR, logo: true, c: VIOLET, saved: true, client: true });
  const [cur, setCur] = useCur();
  const set = (p: Partial<BrSt>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      await k.wait(1000);
      await clickOn(k, ref.current, setCur, 'logo');
      await k.wait(500);
      set({ logo: true, toast: 'Logo updated successfully' });
      await k.wait(1500);
      set({ y: 170, toast: null });
      await k.wait(800);
      await clickOn(k, ref.current, setCur, 'violet');
      set({ c: VIOLET });
      await k.wait(1100);
      await clickOn(k, ref.current, setCur, 'save');
      await k.wait(350);
      set({ saved: true, toast: 'Brand color updated successfully' });
      await k.wait(1700);
      setCur(CURSOR_HIDDEN);
      set({ client: true, toast: null });
      await k.wait(4200);
    },
    {
      reset: () => {
        setS(BR);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...BR, logo: true, c: VIOLET, saved: true, client: true }),
      loopDelay: 500,
    },
  );
  const brand = s.saved ? VIOLET : GREEN;
  return (
    <div ref={ref}>
      {s.client ? (
        <Stage shell="client" active="Dashboard" brand={brand} cur={cur}>
          <ClientDash drawn />
        </Stage>
      ) : (
        <Stage shell="settings" crumbs={['Settings', 'Workspace']} brand={brand} logo={s.logo} toast={s.toast} cur={cur}>
          <Appearance logo={s.logo} c={s.c} dirty={s.c !== brand} y={s.y} />
          <SettingsNav active="General" />
        </Stage>
      )}
    </div>
  );
}
