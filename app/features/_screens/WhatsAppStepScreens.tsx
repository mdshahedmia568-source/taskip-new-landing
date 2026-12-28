'use client';

import type { CSSProperties, ReactNode } from 'react';
import { ChevronDown, Ellipsis, Pencil, Phone, Plus, RefreshCw, Send, Sparkles, X } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { CONTACTS, Rail } from './EmailAppScreens';
import { ACT_START, ContactPage, type Profile } from './LeadAppScreens';
import { P, SettingsNav, SettingsPage, Stage } from './PortalAppParts';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { At, K, Wa } from './ServiceAppScreens';
import { MembersPage, ROWS } from './TeamStepScreens';
import { CHATS, Chats, Conversation, Details, Face, HANNAH, HANNAH_TALK, HARBOR, HARBOR_TALK, LEAD, LUCAS, ME, OLIVIA, VIOLET, VIOLET_CARD, WA, WEB, Writer, type Ai, type Chat, type Lead, type Msg, type Status, type Tag } from './WhatsAppScreens';

/*
 * The five "How WhatsApp Works in Taskip" steps, drawn from the live Taskip app (app.taskip.net) at
 * a 1600px wide viewport: connecting a number, the shared inbox and its details panel, Settings →
 * WhatsApp and Settings → Members. People, numbers and messages are samples; the QR code is a drawing
 * that no phone can read.
 */

const NUMBER = '+1 202 555 0100';
const swap = (...changed: Chat[]) => CHATS.map((c) => changed.find((x) => x.who === c.who) ?? c);
const inbox = { shell: 'team' as const, active: 'WhatsApp', open: ['Main menu'], crumbs: ['WhatsApp'] };

/* ── 1. Connect a number, then the shared inbox ── */

const QN = 29;
const QR = (() => {
  const finder = (x: number, y: number) => {
    const m = Math.max(Math.abs(x - 3), Math.abs(y - 3));
    return m === 3 || m <= 1;
  };
  let d = '';
  let r = 7;
  for (let y = 0; y < QN; y++)
    for (let x = 0; x < QN; x++) {
      r = (r * 1103515245 + 12345) % 2147483648;
      const fx = x < 8 ? x : x >= QN - 8 ? QN - 1 - x : -1;
      const fy = y < 8 ? y : y >= QN - 8 ? QN - 1 - y : -1;
      const corner = fx >= 0 && fy >= 0 && !(x >= QN - 8 && y >= QN - 8);
      if (corner ? fx < 7 && fy < 7 && finder(fx, fy) : (r >> 16) % 2) d += `M${x} ${y}h1v1h-1z`;
    }
  return d;
})();

const Title = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center justify-center gap-3">
    <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'rgba(37,212,102,.1)', color: WA }}>
      <Wa size={24} />
    </span>
    <span className="text-[24px] leading-8 font-semibold">{children}</span>
  </div>
);
/** A block in the middle of the page, as each step of the connection is. */
const Middle = ({ w, children }: { w: number; children: ReactNode }) => (
  <At x={288} y={73} w={1312} h={883} className="flex items-center justify-center" style={{ background: K.bg }}>
    <div className="flex flex-col items-center gap-6 text-center" style={{ width: w, animation: 'svc-fade .3s ease-out' }}>
      {children}
    </div>
  </At>
);

function NumberForm({ tel, focus, busy }: { tel: string; focus: boolean; busy: boolean }) {
  return (
    <Middle w={336}>
      <Title>Connect WhatsApp</Title>
      <div className="-mt-2 text-[14px] leading-5" style={muted}>
        Enter the phone number linked to your WhatsApp account.
      </div>
      <div className="w-full text-left">
        <div className="text-[12px] leading-[18px] font-medium">Phone number</div>
        <div data-t="tel" className="mt-1.5 flex h-[42px] items-center gap-2 rounded-xl border px-3 text-[14px]" style={{ borderColor: focus ? WA : K.line }}>
          <Phone size={16} style={muted} />
          <span>
            {tel}
            {focus && <Caret />}
            {!tel && <span style={muted}>+1234567890</span>}
          </span>
        </div>
        <div className="mt-1.5 text-[11px] leading-[16.5px]" style={muted}>
          Include country code, e.g. +1 for USA, +44 for UK
        </div>
      </div>
      <span data-t="continue" className="flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-semibold text-white" style={{ background: WA, opacity: tel && !busy ? 1 : 0.5 }}>
        {busy && <Spinner size={15} />}
        {busy ? 'Setting up…' : 'Continue'}
      </span>
    </Middle>
  );
}

function ScanCode({ ready, left }: { ready: boolean; left: number }) {
  return (
    <Middle w={640}>
      <Title>Scan QR Code</Title>
      <div className="-mt-2 text-[14px] leading-5" style={muted}>
        Connecting{' '}
        <span className="font-medium" style={{ color: K.fg }}>
          {NUMBER}
        </span>
      </div>
      <div className="flex items-start justify-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-64 w-64 flex-col items-center justify-center gap-3 rounded-2xl border-2 text-[12px]" style={{ ...line, ...muted, background: K.soft }}>
            {ready ? (
              <svg width={224} height={224} viewBox={`-1.5 -1.5 ${QN + 3} ${QN + 3}`} className="rounded-lg" style={{ background: '#fff', animation: 'svc-fade .3s ease-out' }} shapeRendering="crispEdges">
                <path d={QR} fill="#1C1917" />
              </svg>
            ) : (
              <>
                <span style={{ color: WA }}>
                  <Spinner size={36} />
                </span>
                Generating QR code…
              </>
            )}
          </div>
          <div className="flex items-center gap-2 text-[14px] leading-5" style={{ ...muted, opacity: ready ? 1 : 0 }}>
            QR expires in
            <span className="font-semibold tabular-nums" style={{ color: '#128C4B' }}>
              {left}s
            </span>
            <RefreshCw size={16} className="ml-1" />
          </div>
        </div>
        <div className="w-80 rounded-xl p-6 text-left text-[14px] leading-5" style={{ ...muted, background: K.soft }}>
          <div className="mb-4 font-medium" style={{ color: K.fg }}>
            How to connect:
          </div>
          {['Open WhatsApp on your phone', 'Go to Settings → Linked Devices', 'Tap Link a Device', 'Scan this QR code'].map((l, i) => (
            <div key={l} className="mt-3 flex gap-2">
              <span>{i + 1}.</span>
              <span style={{ color: K.fg }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex w-full items-center justify-between text-[12px] leading-[18px]" style={muted}>
        <span className="flex items-center gap-1">
          <Pencil size={14} />
          Change number
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: WA }} />
          Waiting for scan…
        </span>
      </div>
    </Middle>
  );
}

const Confirming = () => (
  <Middle w={336}>
    <Title>Confirming Connection</Title>
    <div className="-mt-2 text-[14px] leading-5" style={muted}>
      Waiting for WhatsApp to confirm your connection...
    </div>
    <span className="h-16 w-16 animate-spin rounded-full border-4" style={{ borderColor: 'rgba(37,212,102,.2)', borderTopColor: WA }} />
    <div className="text-[12px] leading-[18px]" style={muted}>
      Setting up your WhatsApp connection...
    </div>
  </Middle>
);

type ConSt = { page: 'number' | 'qr' | 'wait' | 'inbox'; tel: string; focus: boolean; busy: boolean; ready: boolean; left: number; toast: string | null; hannah: boolean; menu: Status | 'open' | null; harborIs: Status; hannahIs: Status };
const CON: ConSt = { page: 'number', tel: '', focus: false, busy: false, ready: false, left: 45, toast: null, hannah: false, menu: null, harborIs: 'Open', hannahIs: 'Open' };

const tagged = (c: Chat, st: Status): Chat => ({ ...c, state: st === 'Open' ? undefined : st });

export function WhatsAppConnectScreen() {
  const { ref, s, cur } = useFilm<ConSt>(CON, { ...CON, page: 'inbox', hannah: true, harborIs: 'Closed', hannahIs: 'Pending' }, async (t, set) => {
    const { k, click } = t;
    await k.wait(900);
    await click('tel', { travel: 800, dx: -60 });
    set({ focus: true });
    await k.type((tel) => set({ tel }), NUMBER, 60);
    await k.wait(300);
    await click('continue', { travel: 500 });
    set({ focus: false, busy: true });
    await k.wait(900);
    set({ page: 'qr', busy: false });
    await k.wait(1000);
    set({ ready: true });
    for (let left = 44; left > 40; left--) {
      await k.wait(1000);
      set({ left });
    }
    // The phone has scanned the code.
    set({ page: 'wait' });
    await k.wait(1500);
    set({ page: 'inbox', toast: 'WhatsApp connected successfully!' });
    await k.wait(2200);
    set({ toast: null });
    // One chat is done, another waits for the client.
    await click('status', { travel: 900 });
    set({ menu: 'open' });
    await k.wait(400);
    await choose(t, 'st-Closed', () => set({ menu: 'Closed' }));
    set({ menu: null, harborIs: 'Closed' });
    await k.wait(1100);
    await click('chat-0', { travel: 900 });
    set({ hannah: true });
    await k.wait(1200);
    await click('status', { travel: 900 });
    set({ menu: 'open' });
    await k.wait(400);
    await choose(t, 'st-Pending', () => set({ menu: 'Pending' }));
    set({ menu: null, hannahIs: 'Pending' });
    await k.wait(3000);
  });
  const harbor = tagged(HARBOR, s.harborIs);
  const hannah = tagged({ ...HANNAH, unread: s.hannah ? 0 : 2 }, s.hannahIs);
  const chat = s.hannah ? hannah : harbor;
  return (
    <div ref={ref}>
      <Stage {...inbox} toast={s.toast} cur={cur}>
        {s.page === 'number' && <NumberForm tel={s.tel} focus={s.focus} busy={s.busy} />}
        {s.page === 'qr' && <ScanCode ready={s.ready} left={s.left} />}
        {s.page === 'wait' && <Confirming />}
        {s.page === 'inbox' && (
          <>
            <Chats list={swap(hannah, harbor)} on={chat.who} />
            <Conversation chat={chat} talk={s.hannah ? HANNAH_TALK : HARBOR_TALK} />
            <Details chat={chat} status={s.hannah ? s.hannahIs : s.harborIs} menu={s.menu} />
          </>
        )}
      </Stage>
    </div>
  );
}

/* ── Panel forms ── */

const field: CSSProperties = { borderColor: K.line, background: K.bg };
const Two = ({ yes, t, off, busy }: { yes: string; t: string; off?: boolean; busy?: boolean }) => (
  <div className="flex gap-2 text-[12px] leading-[18px]">
    <span data-t={t} className="flex h-[31px] flex-1 items-center justify-center gap-1.5 rounded-lg text-white" style={{ background: WA, opacity: off ? 0.5 : 1 }}>
      {busy && <Spinner size={12} />}
      {yes}
    </span>
    <span className="flex h-[31px] flex-1 items-center justify-center rounded-lg border" style={line}>
      Cancel
    </span>
  </div>
);

function Assign({ who, list, hot, busy }: { who: string | null; list: boolean; hot: string | null; busy: boolean }) {
  return (
    <div className="mt-2.5 flex flex-col gap-2">
      <div data-t="find" className="relative flex h-9 items-center justify-between rounded-lg border px-2.5 text-[12px]" style={{ ...field, borderColor: list ? P : K.line }}>
        {who ?? <span style={muted}>Search member...</span>}
        <ChevronDown size={14} style={muted} />
        {list && (
          <div className="absolute top-[38px] right-0 left-0 z-20 rounded-lg border bg-white p-1 shadow-lg" style={{ ...line, animation: 'svc-fade .15s ease-out' }}>
            {[LUCAS, ME, OLIVIA].map((n) => (
              <div key={n} data-t={`m-${n}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ background: n === hot ? '#EEECE8' : undefined }}>
                <Face who={n} size={20} />
                {n}
              </div>
            ))}
          </div>
        )}
      </div>
      <Two yes={busy ? 'Adding…' : 'Add'} t="add" off={!who || busy} busy={busy} />
    </div>
  );
}

const COLORS = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899', '#6B7280'];
const BAKERY: Tag = { l: 'Bakery', c: '#8B5CF6' };

const NewTag = ({ name, color, focus, busy }: { name: string; color: string; focus: boolean; busy: boolean }) => (
  <div className="mt-2.5 flex flex-col gap-2 rounded-lg border p-2" style={line}>
    <div data-t="tag-name" className="flex h-8 items-center rounded border px-2 text-[12px]" style={{ borderColor: focus ? WA : K.line }}>
      {name}
      {focus && <Caret />}
      {!name && <span style={muted}>Tag name</span>}
    </div>
    <div className="flex gap-1.5">
      {COLORS.map((c) => (
        <span key={c} data-t={`c-${c}`} className="h-5 w-5 rounded-full" style={{ background: c, transform: c === color ? 'scale(1.1)' : undefined, boxShadow: c === color ? `0 0 0 2px ${K.bg}, 0 0 0 3.5px ${c}` : undefined, transition: 'transform .15s' }} />
      ))}
    </div>
    <Two yes={busy ? 'Creating…' : 'Create'} t="create" off={!name || busy} busy={busy} />
  </div>
);

type Note = { by: string; at: string; text: string };
const Notes = ({ list, text, focus }: { list: Note[]; text: string; focus: boolean }) => (
  <div className="flex flex-col gap-3">
    {!list.length && (
      <span className="text-[12px] leading-[18px] italic" style={muted}>
        No notes yet
      </span>
    )}
    {list.map((n) => (
      <div key={n.text} className="rounded-lg border p-2.5" style={{ background: 'rgba(245,159,10,.1)', borderColor: 'rgba(245,159,10,.2)', animation: 'svc-in .3s ease-out' }}>
        <div className="flex items-center gap-1.5 text-[10px] leading-[15px]">
          <Face who={n.by} size={20} />
          <span className="font-medium">{n.by}</span>
          <span className="flex-1" style={muted}>
            {n.at}
          </span>
          <X size={14} style={muted} />
        </div>
        <div className="mt-1 text-[12px] leading-[18px]">{n.text}</div>
      </div>
    ))}
    <div className="flex items-end gap-2">
      <div data-t="note" className="min-h-[54px] flex-1 rounded-lg border px-2.5 py-2 text-[12px] leading-[18px]" style={{ borderColor: focus ? WA : K.line }}>
        {text}
        {focus && <Caret />}
        {!text && <span style={muted}>Add an internal note…</span>}
      </div>
      <span data-t="save-note" className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: WA, opacity: text ? 1 : 0.5 }}>
        <Send size={16} />
      </span>
    </div>
  </div>
);

/* ── 2. Assign, tag and leave a note ── */

const NOTE = 'Budget is about $3,000. Wants to launch before March.';
type AsSt = { form: boolean; list: boolean; hot: string | null; who: string | null; busy: boolean; team: string[]; web: boolean; tag: boolean; name: string; color: string; bakery: boolean; notes: boolean; note: string; saved: boolean; focus: 'tag' | 'note' | null };
const AS: AsSt = { form: false, list: false, hot: null, who: null, busy: false, team: [], web: false, tag: false, name: '', color: COLORS[0], bakery: false, notes: false, note: '', saved: false, focus: null };

export function WhatsAppAssignScreen() {
  const { ref, s, cur } = useFilm<AsSt>(AS, { ...AS, team: [LUCAS], web: true, bakery: true, notes: true, saved: true }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1000);
    await click('assign', { travel: 900 });
    set({ form: true });
    await k.wait(500);
    await click('find', { travel: 400 });
    set({ list: true });
    await k.wait(400);
    await choose(t, `m-${LUCAS}`, () => set({ hot: LUCAS }));
    set({ list: false, hot: null, who: LUCAS });
    await k.wait(400);
    await click('add', { travel: 450 });
    set({ busy: true });
    await k.wait(700);
    set({ busy: false, form: false, who: null, team: [LUCAS] });
    await k.wait(1200);
    // A tag the team has, then a new one.
    await click(`tag-${WEB.l}`, { travel: 600 });
    set({ web: true });
    await k.wait(900);
    await click('new-tag', { travel: 500 });
    set({ tag: true });
    await k.wait(400);
    await click('tag-name', { travel: 400, dx: -60 });
    set({ focus: 'tag' });
    await k.type((name) => set({ name }), BAKERY.l, 70);
    await click(`c-${BAKERY.c}`, { travel: 450 });
    set({ color: BAKERY.c, focus: null });
    await k.wait(400);
    await click('create', { travel: 450 });
    set({ busy: true });
    await k.wait(700);
    set({ busy: false, tag: false, bakery: true });
    await k.wait(1200);
    // A note the client never sees.
    await click('notes', { travel: 600 });
    set({ notes: true });
    await k.wait(500);
    await click('note', { travel: 450, dx: -60 });
    set({ focus: 'note' });
    await k.type((note) => set({ note }), NOTE, 34);
    await k.wait(300);
    await click('save-note', { travel: 450 });
    set({ focus: null, note: '', saved: true });
    await k.wait(3000);
  });
  const chat: Chat = { ...HANNAH, unread: 0, team: s.team, tags: [LEAD, ...(s.web ? [WEB] : []), ...(s.bakery ? [BAKERY] : [])] };
  return (
    <div ref={ref}>
      <Stage {...inbox} cur={cur}>
        <Chats list={swap(chat)} on={chat.who} />
        <Conversation chat={chat} talk={HANNAH_TALK} />
        <Details
          chat={chat}
          assign={s.form ? <Assign who={s.who} list={s.list} hot={s.hot} busy={s.busy} /> : undefined}
          tagForm={s.tag ? <NewTag name={s.name} color={s.color} focus={s.focus === 'tag'} busy={s.busy} /> : undefined}
          notes={s.notes && <Notes list={s.saved ? [{ by: ME, at: 'just now', text: NOTE }] : []} text={s.note} focus={s.focus === 'note'} />}
        />
      </Stage>
    </div>
  );
}

/* ── 3. AI summary and AI replies ── */

const ATLAS: Chat = { who: 'Atlas Fitness', tel: '+1 202 555 0162', c: '#DC2626', at: '9:12 AM', last: 'When can you send the quotation?', tags: [LEAD], team: [OLIVIA], unread: 1 };
const ATLAS_TALK: Msg[] = [
  { day: 'Yesterday', text: 'Hi, we have three gyms and need one website for all of them.', at: '2:15 PM' },
  { by: OLIVIA, text: 'Hello! Do you also want members to book classes online?', at: '2:21 PM', seen: true },
  { text: 'Yes, class booking and online payment. Our budget is $8,000.', at: '2:30 PM' },
  { day: 'Today', text: 'When can you send the quotation?', at: '9:12 AM' },
];
const SUMMARY = ['Atlas Fitness has three gyms and wants one website for all of them.', 'They need class booking and online payment. The budget is $8,000.', 'Next step: send the quotation.'];
const ASK = 'Quotation comes tomorrow before noon';
const DRAFT = 'Hello, thank you for the details. We will send you the quotation tomorrow before noon.';
const EXTRA = ' It includes all three gyms.';
type AiSt = { sum: 'open' | 'busy' | 'done' | null; ai: Ai; ask: string; focus: 'ask' | 'msg' | null; tone: string; tones: boolean; hot: string | null; draft: string; sent: boolean; seen: boolean };
const AI: AiSt = { sum: null, ai: null, ask: '', focus: null, tone: 'Friendly', tones: false, hot: null, draft: '', sent: false, seen: false };

const Summary = ({ st }: { st: 'open' | 'busy' | 'done' }) => (
  <div className="flex flex-col gap-3">
    <span data-t="sum" className="flex h-9 items-center justify-center gap-2 rounded-lg text-[14px] font-medium" style={st === 'busy' ? { ...muted, background: K.soft } : { background: VIOLET, color: '#fff' }}>
      {st === 'busy' ? <Spinner size={15} /> : <Sparkles size={16} />}
      {st === 'busy' ? 'Summarizing…' : st === 'done' ? 'Re-summarize' : 'Generate Summary'}
    </span>
    {st === 'busy' && (
      <div className="rounded-lg border p-3 text-[14px] leading-5" style={{ ...VIOLET_CARD, ...muted }}>
        Generating summary…
      </div>
    )}
    {st === 'done' && (
      <div className="flex flex-col gap-2 rounded-lg border p-3 text-[14px] leading-5" style={{ ...VIOLET_CARD, animation: 'svc-fade .4s ease-out' }}>
        {SUMMARY.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    )}
  </div>
);

export function WhatsAppAiScreen() {
  const { ref, s, cur } = useFilm<AiSt>(AI, { ...AI, sum: 'done', tone: 'Professional', sent: true, seen: true }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1000);
    // What the chat is about.
    await click('summary', { travel: 900 });
    set({ sum: 'open' });
    await k.wait(500);
    await click('sum', { travel: 450 });
    set({ sum: 'busy' });
    await k.wait(1400);
    set({ sum: 'done' });
    await k.wait(2600);
    // A reply in the chosen tone.
    await click('ai', { travel: 900 });
    set({ ai: 'open' });
    await k.wait(500);
    await click('ask', { travel: 450, dx: -150 });
    set({ focus: 'ask' });
    await k.type((ask) => set({ ask }), ASK, 34);
    await click('tone', { travel: 450 });
    set({ focus: null, tones: true });
    await k.wait(300);
    await choose(t, 'tone-Professional', () => set({ hot: 'Professional' }));
    set({ tones: false, hot: null, tone: 'Professional' });
    await k.wait(400);
    await click('generate', { travel: 500 });
    set({ ai: 'busy' });
    await k.wait(1300);
    set({ ai: 'done' });
    await k.wait(1700);
    await click('use', { travel: 600 });
    set({ ai: null, draft: DRAFT });
    await k.wait(800);
    // Your own words, then send.
    await click('msg', { travel: 600, dx: 60 });
    set({ focus: 'msg' });
    await k.type((x) => set({ draft: DRAFT + x }), EXTRA, 40);
    await k.wait(500);
    await click('send', { travel: 600 });
    set({ focus: null, draft: '', sent: true });
    await k.wait(1100);
    set({ seen: true });
    await k.wait(3000);
  });
  const reply = DRAFT + EXTRA;
  const chat: Chat = { ...ATLAS, unread: 0, ...(s.sent ? { last: reply, at: '9:20 AM' } : {}) };
  return (
    <div ref={ref}>
      <Stage {...inbox} cur={cur}>
        <Chats list={swap(chat)} on={chat.who} />
        <Conversation
          chat={chat}
          talk={s.sent ? [...ATLAS_TALK, { by: ME, text: reply, at: '9:20 AM', seen: s.seen }] : ATLAS_TALK}
          draft={s.draft}
          typing={s.focus === 'msg'}
          writer={s.ai && <Writer ai={s.ai} ask={s.ask} focus={s.focus === 'ask'} reply={DRAFT} tone={s.tone} tones={s.tones} hot={s.hot} />}
        />
        <Details chat={chat} summary={s.sum && <Summary st={s.sum} />} />
      </Stage>
    </div>
  );
}

/* ── 4. A chat becomes a lead ── */

const LEAD_NOTE: Note = { by: OLIVIA, at: '10:04 AM', text: 'Needs 6 pages and online cake orders.' };
const FILES_TALK: Msg[] = [
  { day: 'Today', text: 'Hi! We need a new website for our bakery.', at: '9:50 AM' },
  { text: 'bread', media: 'photo', at: '9:51 AM' },
  { text: 'voice', media: 'voice', at: '9:53 AM' },
  { by: OLIVIA, text: 'Lovely photos! Can you send your menu too?', at: '9:58 AM', seen: true },
  { text: 'Bakery menu.pdf', media: 'file', at: '10:03 AM' },
];
const HANNAH_P: Profile = { name: HANNAH.who, initials: 'HC', title: 'Bakery owner', company: 'Cole Bakery', email: 'hannah@colebakery.example', phone: HANNAH.tel, location: 'United States', owner: OLIVIA, pager: '1 / 24' };
const by = { by: HANNAH.who };
const LEAD_TODAY = [
  { id: 'made', kind: 'system' as const, title: 'Lead created from WhatsApp', by: ME, time: '10:12 AM', ago: 'just now' },
  { id: 'note', kind: 'note' as const, title: `Note added: ${LEAD_NOTE.text}`, by: OLIVIA, time: '10:04 AM', ago: '8 min ago' },
  { id: 'file', kind: 'whatsapp' as const, title: 'WhatsApp received: 📄 Bakery menu.pdf', ...by, time: '10:03 AM', ago: '9 min ago' },
  { id: 'ask', kind: 'whatsapp' as const, title: 'WhatsApp sent: Lovely photos! Can you send your menu too?', by: OLIVIA, time: '09:58 AM', ago: '14 min ago' },
  { id: 'voice', kind: 'whatsapp' as const, title: 'WhatsApp received: 🎵 Audio', ...by, time: '09:53 AM', ago: '19 min ago' },
  { id: 'photo', kind: 'whatsapp' as const, title: 'WhatsApp received: 📷 Photo', ...by, time: '09:51 AM', ago: '21 min ago' },
  { id: 'hi', kind: 'whatsapp' as const, title: 'WhatsApp received: Hi! We need a new website for our bakery.', ...by, time: '09:50 AM', ago: '22 min ago' },
];
const SHOWN = new Set(LEAD_TODAY.map((i) => i.id));
type LeadSt = { crm: boolean; lead: Lead; page: 'chat' | 'lead'; chip: 'all' | 'whatsapp' };
const LD: LeadSt = { crm: false, lead: null, page: 'chat', chip: 'all' };

export function WhatsAppLeadScreen() {
  const { ref, s, cur } = useFilm<LeadSt>(LD, { crm: true, lead: 'done', page: 'lead', chip: 'all' }, async ({ k, click }, set) => {
    await k.wait(1800);
    await click('crm', { travel: 900 });
    set({ crm: true });
    await k.wait(900);
    await click('lead', { travel: 450 });
    set({ lead: 'busy' });
    await k.wait(1000);
    set({ lead: 'done' });
    await k.wait(1500);
    await click('view', { travel: 500 });
    set({ page: 'lead' });
    await k.wait(2800);
    await click('chip-WhatsApp', { travel: 900 });
    set({ chip: 'whatsapp' });
    await k.wait(2600);
    await click('chip-All', { travel: 700 });
    set({ chip: 'all' });
    await k.wait(2400);
  });
  const chat: Chat = { ...HANNAH, unread: 0, last: '📄 Document', tags: [LEAD, WEB] };
  if (s.page === 'lead')
    return (
      <div ref={ref}>
        <Stage shell="settings" crumbs={['Contacts']} cur={cur}>
          <Rail on={CONTACTS} />
          <At x={72} y={73} w={1528} h={883}>
            <ContactPage wrap p={HANNAH_P} today={LEAD_TODAY} earlier={[]} st={{ ...ACT_START, filter: s.chip, shown: SHOWN }} />
          </At>
        </Stage>
      </div>
    );
  return (
    <div ref={ref}>
      <Stage {...inbox} cur={cur}>
        <Chats list={swap(chat)} on={chat.who} />
        <Conversation chat={chat} talk={FILES_TALK} />
        <Details chat={chat} notes={<Notes list={[LEAD_NOTE]} text="" focus={false} />} crm={s.crm} lead={s.lead} />
      </Stage>
    </div>
  );
}

/* ── 5. The team has access, the phone stays with you ── */

const TABS = ['Email Provider', 'Email Activity', 'Client Emails', 'Team Notifications', 'My Templates', 'WhatsApp'];
const Outline = ({ x, w, children }: { x: number; w: number; children: ReactNode }) => (
  <At x={x} y={246} w={w} h={36} className="flex items-center justify-center gap-1.5 rounded-md border bg-white text-[14px] font-medium" style={{ borderColor: '#C7C3BD' }}>
    {children}
  </At>
);

const Numbers = () => (
  <SettingsPage x={484} w={960} h={338} title="Email & WhatsApp" sub="Manage your WhatsApp numbers and what happens to the chats that come in." tabs={TABS} tab="WhatsApp">
    <At x={509} y={242} className="text-[16px] leading-6 font-semibold">
      WhatsApp numbers
    </At>
    <At x={509} y={268} className="text-[14px] leading-5" style={muted}>
      All numbers share one inbox on the WhatsApp page.
    </At>
    <Outline x={1117} w={176}>
      Change number count
    </Outline>
    <Outline x={1301} w={118}>
      <Plus size={16} />
      Add number
    </Outline>
    <At x={509} y={308} w={910} h={44} className="flex items-center gap-3">
      <Phone size={20} strokeWidth={1.75} style={muted} />
      <div className="flex-1">
        <div className="text-[14px] leading-5 font-medium">Main line</div>
        <div className="text-[12px] leading-[18px]" style={muted}>
          {NUMBER} · Last active 2 minutes ago
        </div>
      </div>
      <span data-t="connected" className="flex h-[22px] items-center rounded-full px-2.5 text-[12px] font-medium" style={{ background: 'rgba(33,196,93,.15)', color: '#126E34' }}>
        Connected
      </span>
      <Ellipsis size={16} className="ml-2" style={muted} />
    </At>
    <At x={509} y={376} w={910} h={1} style={{ background: K.line }} />
    <At x={509} y={397} className="text-[16px] leading-6 font-semibold">
      Automation
    </At>
    <At x={509} y={423} className="text-[14px] leading-5" style={muted}>
      What happens when a contact messages you.
    </At>
    <At x={509} y={459} className="text-[14px] leading-5 font-medium">
      Turn WhatsApp contacts into leads automatically
    </At>
    <At x={509} y={481} w={850} className="text-[12px] leading-[18px]" style={muted}>
      When a WhatsApp contact is fetched or someone messages you for the first time, a lead is created from their name and phone number. Group chats are skipped.
    </At>
    <At x={1375} y={476} w={44} h={24} className="rounded-full" style={{ background: P }}>
      <span className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-white" />
    </At>
  </SettingsPage>
);

const GONE = 'Ethan Cole';
const Confirm = ({ busy }: { busy: boolean }) => (
  <At x={0} y={0} w={1600} h={956} className="z-30 flex items-center justify-center" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }}>
    <div className="w-[448px] rounded-lg bg-white p-6" style={{ boxShadow: '0 20px 25px -5px rgba(0,0,0,.15)', animation: 'svc-in .2s ease-out' }}>
      <div className="text-[18px] leading-7 font-semibold">Deactivate this member?</div>
      <div className="mt-2 text-[14px] leading-5" style={muted}>
        They will lose access to this workspace immediately and no longer appear in member selections. Their existing work stays and you can activate them again anytime.
      </div>
      <div className="mt-6 flex justify-end gap-2 text-[14px] font-medium">
        <span className="flex h-10 items-center rounded-md border px-4" style={{ borderColor: '#C7C3BD' }}>
          Cancel
        </span>
        <span data-t="yes" className="flex h-10 w-[142px] items-center justify-center rounded-md text-white" style={{ background: '#EF4444' }}>
          {busy ? <Spinner size={16} /> : 'Yes, Deactivate'}
        </span>
      </div>
    </div>
  </At>
);

const TEAM_REPLY = 'You are welcome! We will publish it tonight.';
const THANKS = 'Great, thank you Lucas!';
type AcSt = { page: 'numbers' | 'inbox' | 'members'; reply: number; menu: string | null; hot: string | null; ask: boolean; busy: boolean; off: boolean };
const AC: AcSt = { page: 'numbers', reply: 0, menu: null, hot: null, ask: false, busy: false, off: false };

export function WhatsAppAccessScreen() {
  const { ref, s, cur } = useFilm<AcSt>(AC, { ...AC, page: 'inbox', reply: 2, off: true }, async (t, set) => {
    const { k, click, point } = t;
    // One phone scanned the code, once.
    await k.wait(900);
    await point('connected', 1500);
    await click('rail-WhatsApp', { travel: 900 });
    set({ page: 'inbox' });
    // A teammate answers from Taskip.
    await k.wait(1500);
    set({ reply: 1 });
    await k.wait(1800);
    set({ reply: 2 });
    await k.wait(2000);
    // Someone leaves the team.
    set({ page: 'members' });
    await k.wait(1200);
    await click(`act-${GONE}`, { travel: 900 });
    set({ menu: GONE });
    await k.wait(400);
    await choose(t, 'mem-Deactivate', () => set({ hot: 'Deactivate' }));
    set({ menu: null, hot: null, ask: true });
    await k.wait(1500);
    await click('yes', { travel: 600 });
    set({ busy: true });
    await k.wait(800);
    set({ busy: false, ask: false, off: true });
    await k.wait(1900);
    // The number is still connected.
    await click('nav-Email & WhatsApp', { travel: 900 });
    set({ page: 'numbers' });
    await k.wait(500);
    await point('connected', 3000);
  });
  const chat: Chat = { ...HARBOR, ...(s.reply ? { last: s.reply > 1 ? THANKS : TEAM_REPLY, at: s.reply > 1 ? '9:55 AM' : '9:52 AM' } : {}) };
  const talk: Msg[] = [...HARBOR_TALK, ...[{ by: LUCAS, text: TEAM_REPLY, at: '9:52 AM', seen: s.reply > 1 }, { text: THANKS, at: '9:55 AM' }].slice(0, s.reply)];
  const page = s.page;
  return (
    <div ref={ref}>
      <Stage shell="settings" active={page === 'inbox' ? 'WhatsApp' : undefined} crumbs={page === 'inbox' ? ['WhatsApp'] : page === 'numbers' ? ['Settings', 'WhatsApp'] : ['Settings', 'Team & permissions']} cur={cur}>
        {page === 'inbox' && (
          <>
            <Chats list={swap(chat)} on={chat.who} x={73} />
            <Conversation chat={chat} talk={talk} x={433} w={867} />
            <Details chat={chat} />
          </>
        )}
        {page === 'numbers' && <Numbers />}
        {page === 'members' && <MembersPage rows={ROWS.map((r) => (r.name === GONE && s.off ? { ...r, badge: 'inactive' as const } : r))} menu={s.menu} hot={s.hot} />}
        {page !== 'inbox' && <SettingsNav active={page === 'numbers' ? 'Email & WhatsApp' : 'People & Access'} />}
        {s.ask && <Confirm busy={s.busy} />}
      </Stage>
    </div>
  );
}
