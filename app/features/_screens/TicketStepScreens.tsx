'use client';

import type { ReactNode } from 'react';
import { Copy } from 'lucide-react';
import { At, K } from './ServiceAppScreens';
import { Label, P, SettingsNav, Stage } from './PortalAppParts';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { CHECKOUT, DESK, FIRST, LIST, ROWS, SUBJECT, TicketList, TicketPage, type Desk, type ListView, type Log, type Msg, type Status, type Ticket } from './TicketAppScreens';

/*
 * The five Support Tickets steps, drawn from the live Taskip app (app.taskip.net) at a 1600px wide
 * viewport: the Tickets list with its Filters and Fields, a ticket's thread, notes, files and
 * activity, and Settings → Support. People, tickets and messages are samples.
 */

/* ── Settings → Support ── */

const TABS = {
  'Support Email': 'Emails sent to this address become support tickets.',
  'Support Tags': 'Tags used to sort support tickets.',
  'Support Auto Reply': 'Reply automatically when a new ticket arrives.',
  'Time Tracking': '',
  'Reply Notification': 'Choose who receives reply notifications',
  SLA: '',
};
type Tab = 'Support Email' | 'Support Auto Reply' | 'Reply Notification';
const WHO: [string, string][] = [
  ['Assignees Only', 'Send notifications only to ticket assignees'],
  ['All Participants', 'Send notifications to all participants'],
  ['All Team Members', 'Send notifications to all team members'],
];

function SupportSettings({ tab, auto, notify }: { tab: Tab; auto?: boolean; notify?: string }) {
  const card = (h: number, body: ReactNode) => (
    <At x={484} y={303} w={960} h={h} className="rounded-md border bg-white" style={line}>
      {body}
    </At>
  );
  const small = 'text-[12px] leading-[18px]';
  return (
    <div className="absolute inset-0" style={{ background: K.bg }}>
      <SettingsNav active="Support" />
      <At x={484} y={93} className="text-[24px] leading-7 font-semibold">
        Support
      </At>
      <At x={484} y={125} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
        {TABS[tab]}
      </At>
      <At x={484} y={161} w={960} h={40} className="flex gap-1 border-b text-[14px]" style={line}>
        {Object.keys(TABS).map((l) => (
          <span key={l} data-t={`set-${l}`} className="flex h-10 items-center border-b-2 px-3" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? K.fg : K.muted, fontWeight: l === tab ? 600 : 400 }}>
            {l}
          </span>
        ))}
      </At>
      <At x={484} y={221} w={960} h={62} className="flex items-center rounded-md border px-4 text-[14px]" style={{ borderColor: 'rgba(0,179,137,.3)', background: K.pri10 }}>
        <span className="mr-3 h-2 w-2 rounded-full" style={{ background: P }} />
        <span className="mr-1 font-medium">Support is on for everyone.</span>
        <span className="flex-1" style={muted}>
          Turn modules on or off in one place.
        </span>
        <span className="flex h-9 items-center rounded-md border bg-white px-4 font-medium" style={{ borderColor: '#C7C3BD' }}>
          Open Modules &amp; Menu
        </span>
      </At>
      {tab === 'Support Email' &&
        card(
          284,
          <>
            <Label x={24} y={20} title="Support Email" sub="Emails sent to this address become support tickets." />
            <At x={304} y={21} className="text-[14px] leading-[17px] font-medium">
              Support Email
            </At>
            <At x={304} y={46} w={630} h={40} className="flex items-center rounded-md border pl-3 text-[14px]" style={{ borderColor: '#C7C3BD', background: K.soft }}>
              <span className="flex-1">support@brightline.taskip.email</span>
              <span data-t="copy" className="flex h-full w-[41px] items-center justify-center border-l" style={line}>
                <Copy size={16} strokeWidth={2} />
              </span>
            </At>
            <At x={304} y={106} w={630} className="flex flex-col gap-2 text-[14px] leading-5" style={muted}>
              <div>Any email sent to this address will be automatically converted into a support ticket in your Taskip workspace. This allows us to handle your inquiries efficiently and track them properly within the platform.</div>
              <div data-t="replies">Sending an email here creates a new ticket instantly. Replies to ticket notification emails will also be added to the existing ticket automatically, keeping everything organized in one place.</div>
              <div>This feature ensures faster responses and better management of your support requests. Feel free to use this email for any questions, issues, or feedback!</div>
            </At>
          </>,
        )}
      {tab === 'Support Auto Reply' &&
        card(
          110,
          <>
            <Label x={24} y={20} title="Status" sub="Reply automatically when a new ticket arrives." />
            <At x={304} y={20}>
              <span className="block text-[14px] leading-5 font-medium">Enable Auto Reply</span>
              <span className={`mt-0.5 block ${small}`} style={muted}>
                Set an automatic reply for incoming tickets
              </span>
            </At>
            <At x={890} y={28} w={44} h={24} t="auto" className="rounded-full transition-colors duration-200" style={{ background: auto ? P : '#C7C3BD' }}>
              <span className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200" style={{ transform: auto ? 'translateX(20px)' : undefined }} />
            </At>
          </>,
        )}
      {tab === 'Reply Notification' &&
        card(
          228,
          <>
            <Label x={24} y={20} title="Reply notifications" sub="Who is emailed when a ticket gets a reply." />
            {WHO.map(([l, d], i) => (
              <At key={l} x={304} y={i * 73 + 3} w={630} h={73} t={`n-${l}`} className={i ? 'border-t' : ''} style={line}>
                <span className="absolute left-0 flex h-4 w-4 items-center justify-center rounded-full border-2" style={{ top: 19, borderColor: l === notify ? P : K.line }}>
                  {l === notify && <span className="h-2 w-2 rounded-full" style={{ background: P }} />}
                </span>
                <span className="absolute left-7 whitespace-nowrap" style={{ top: 17 }}>
                  <span className="block text-[14px] leading-5 font-medium">{l}</span>
                  <span className={`mt-0.5 block ${small}`} style={muted}>
                    {d}
                  </span>
                </span>
              </At>
            ))}
          </>,
        )}
    </div>
  );
}

/* ── 1 · Every ticket at a glance ── */

type Glance = { v: ListView; made: boolean };
const GLANCE: Glance = { v: LIST, made: false };

export function TicketListScreen() {
  const { ref, s, cur } = useFilm<Glance>(GLANCE, { v: { ...LIST, sla: false }, made: true }, async (t, set) => {
    const { k, click, point } = t;
    let v = LIST;
    const view = (p: Partial<ListView>) => set({ v: (v = { ...v, ...p }) });
    // The counts, then a new ticket from a client.
    await k.wait(1200);
    await point('stat-Total Tickets', 900);
    await point('stat-Pending', 700);
    await point('stat-Solved', 700);
    await point('stat-Non Replied', 900);
    set({ made: true });
    await k.wait(1500);
    await point('row', 1700);
    // Only the urgent work.
    await click('filters', { travel: 800 });
    view({ panel: 'filters' });
    await k.wait(900);
    await click('f-prio', { travel: 550 });
    view({ pick: true });
    await k.wait(600);
    await choose(t, 'f-High', () => view({ hot: 'High' }));
    view({ pick: false, hot: null, prio: 'High' });
    await k.wait(2000);
    await click('f-clear', { travel: 650 });
    view({ prio: null });
    await k.wait(1000);
    // The columns the team wants to see.
    await click('fields', { travel: 700 });
    view({ panel: 'fields' });
    await k.wait(900);
    await click('col-SLA', { travel: 600 });
    view({ sla: false });
    await k.wait(1000);
    await click('fields', { travel: 700 });
    view({ panel: null });
    await k.wait(2200);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Tickets']} cur={cur}>
        <TicketList rows={s.made ? [CHECKOUT, ...ROWS] : ROWS} fresh={s.made && !s.v.panel && !s.v.prio && s.v.sla} v={s.v} />
      </Stage>
    </div>
  );
}

/* ── 2 · Replies by email land in the ticket ── */

const NOAH = 'Noah Kim';
const EMMA = 'Emma Davis';
const msg = (who: string, at: string, text: string, ago = '1 second ago'): Msg => ({ who, at, text, ago });
const old = (m: Msg, ago = '1 minute ago'): Msg => ({ ...m, ago });
const FIXED = msg(NOAH, '10:21AM', 'Hi Emma, this is fixed now. Can you try it again on your phone?');
const WORKS = msg(EMMA, '10:26AM', 'Just tried it and Pay now works. Thank you!');
const LOGS = {
  made: { at: '10:12 AM', what: 'Created', by: EMMA },
  note: { at: '10:18 AM', what: 'Note updated', by: NOAH },
  reply: { at: '10:21 AM', what: 'Reply added', by: NOAH },
  back: { at: '10:26 AM', what: 'Reply added', by: EMMA },
} satisfies Record<string, Log>;

type Mail = Desk & { page: 'settings' | 'ticket'; set: Tab; notify: string; status: Status };
const MAIL: Mail = { ...DESK, page: 'settings', set: 'Support Email', notify: 'Assignees Only', status: 'In Progress', msgs: [old(FIRST, '9 minutes ago')], log: [LOGS.made] };

export function TicketEmailScreen() {
  const end: Mail = { ...MAIL, page: 'ticket', notify: 'All Participants', status: 'Replied', tab: 'activity', msgs: [old(FIRST, '14 minutes ago'), old(FIXED, '5 minutes ago'), WORKS], log: [LOGS.back, LOGS.reply, LOGS.made] };
  const { ref, s, cur } = useFilm<Mail>(MAIL, end, async (t, set) => {
    const { k, click, point } = t;
    // Email replies go to the ticket; choose who hears about them.
    await k.wait(1200);
    await point('replies', 2300);
    await click('set-Reply Notification', { travel: 800 });
    set({ set: 'Reply Notification' });
    await k.wait(1100);
    await click('n-All Participants', { travel: 700, dx: -200 });
    set({ notify: 'All Participants' });
    await k.wait(1400);
    // The agent answers in the ticket.
    set({ page: 'ticket' });
    await k.wait(1400);
    await click('reply', { travel: 800, dy: 30 });
    set({ focus: 'reply' });
    await k.type((reply) => set({ reply }), FIXED.text, 30);
    set({ focus: null });
    await k.wait(400);
    await click('send', { travel: 700 });
    set({ reply: '', status: 'Replied', msgs: [old(FIRST, '9 minutes ago'), FIXED], log: [LOGS.reply, LOGS.made] });
    await k.wait(1400);
    await click('tab-activity', { travel: 900 });
    set({ tab: 'activity' });
    await k.wait(1800);
    // The client's email reply joins the same thread.
    set({ msgs: end.msgs, log: end.log });
    await k.wait(4200);
  });
  const settings = s.page === 'settings';
  return (
    <div ref={ref}>
      <Stage shell={settings ? 'settings' : 'team'} crumbs={settings ? ['Settings'] : ['Tickets', SUBJECT]} cur={cur}>
        {settings ? <SupportSettings tab={s.set} notify={s.notify} /> : <TicketPage t={{ ...CHECKOUT, status: s.status }} s={s} />}
      </Stage>
    </div>
  );
}

/* ── 3 · Replies, private notes and files ── */

const ASK = 'Tell Emma the fix is live and ask her to try again';
const DRAFT = msg(NOAH, '10:21AM', 'Hi Emma, thanks for the screenshot. The fix is live now. Could you please try the Pay now button again?');
const NOTE = 'Old script on iOS. Watch it for a day.';
const SHOWN: Msg = { ...FIRST, ago: '9 minutes ago', shot: true };
const TALK: Desk = { ...DESK, msgs: [SHOWN], files: ['checkout.png'] };

export function TicketTalkScreen() {
  const { ref, s, cur } = useFilm<Desk>(TALK, { ...TALK, msgs: [SHOWN, DRAFT], notes: [NOTE] }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1600);
    // Ask the AI for a draft, or write the answer yourself.
    await click('ai', { travel: 850 });
    set({ menu: 'ai' });
    await k.wait(800);
    await k.type((ask) => set({ ask }), ASK, 36);
    await k.wait(400);
    await point('generate', 1300);
    set({ menu: null, ask: '' });
    await click('reply', { travel: 700, dy: 30 });
    set({ focus: 'reply' });
    await k.type((reply) => set({ reply }), DRAFT.text, 24);
    set({ focus: null });
    await k.wait(500);
    await click('send', { travel: 700 });
    set({ reply: '', msgs: [SHOWN, DRAFT] });
    await k.wait(1700);
    // A note the client never sees.
    await click('note', { travel: 850 });
    set({ focus: 'note' });
    await k.type((note) => set({ note }), NOTE, 40);
    set({ focus: null });
    await k.wait(300);
    await click('addNote', { travel: 450 });
    set({ note: '', notes: [NOTE] });
    await k.wait(2000);
    await click('tab-files', { travel: 700 });
    set({ tab: 'files' });
    await k.wait(2400);
    await click('tab-notes', { travel: 600 });
    set({ tab: 'notes' });
    await k.wait(1500);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Tickets', SUBJECT]} cur={cur}>
        <TicketPage t={{ ...CHECKOUT, status: 'In Progress' }} s={s} />
      </Stage>
    </div>
  );
}

/* ── 4 · To resolution ── */

type Track = Desk & { page: 'list' | 'ticket'; status: Status };
const DONE = msg(NOAH, '10:31AM', 'Great, I am closing this ticket. Just reply here if you need anything else.');
const THREAD = [old(FIRST, '19 minutes ago'), old(FIXED, '10 minutes ago'), old(WORKS, '5 minutes ago')];
const PAST: Log[] = [LOGS.back, LOGS.reply, LOGS.note, LOGS.made];
const TRACK: Track = { ...DESK, page: 'list', status: 'Open', msgs: THREAD, log: PAST, notes: [NOTE], noted: '13 minutes ago' };

export function TicketTrackScreen() {
  const end: Track = { ...TRACK, page: 'ticket', tab: 'activity', status: 'Closed', msgs: [...THREAD, DONE], log: [{ at: '10:31 AM', what: 'Reply added', by: NOAH }, ...PAST] };
  const { ref, s, cur } = useFilm<Track>(TRACK, end, async (t, set) => {
    const { k, click } = t;
    await k.wait(1300);
    await click('row', { travel: 850 });
    set({ page: 'ticket' });
    await k.wait(1300);
    await click('setStatus', { travel: 800 });
    set({ menu: 'setStatus' });
    await k.wait(700);
    await click('st-In Progress', { travel: 500 });
    set({ menu: null, status: 'In Progress' });
    await k.wait(900);
    // Everything that happened, with the time.
    await click('tab-activity', { travel: 650 });
    set({ tab: 'activity' });
    await k.wait(2600);
    await click('reply', { travel: 850, dy: 30 });
    set({ focus: 'reply' });
    await k.type((reply) => set({ reply }), DONE.text, 28);
    set({ focus: null });
    await k.wait(400);
    await click('more', { travel: 700 });
    set({ menu: 'send' });
    await k.wait(600);
    await choose(t, 's-Send and Close', () => set({ hot: 'Send and Close' }));
    set({ menu: null, hot: null, reply: '', status: 'Closed', msgs: end.msgs, log: end.log });
    await k.wait(3000);
    await click('back', { travel: 950 });
    set({ page: 'list' });
    await k.wait(2600);
  });
  const mine: Ticket = { ...CHECKOUT, status: s.status, n: s.msgs.length, made: '19 minutes ago', last: s.msgs.length > 3 ? '1 second ago' : '5 minutes ago' };
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={s.page === 'list' ? ['Tickets'] : ['Tickets', SUBJECT]} cur={cur}>
        {s.page === 'list' ? <TicketList rows={[mine, ...ROWS]} /> : <TicketPage t={mine} s={s} />}
      </Stage>
    </div>
  );
}

/* ── 5 · An email becomes a ticket ── */

const SOFIA = 'Sofia Rossi';
const ASKED = msg(SOFIA, '11:04AM', 'Hello, the brand guide link in your last email does not open for me.');
const MORE = msg(SOFIA, '11:06AM', 'It opens on my laptop, but not on my phone.');
const GUIDE: Ticket = { ...CHECKOUT, no: '#0016', subject: 'Brand guide link not opening', who: SOFIA, mail: 'sofia@lumen.example', agent: 'Olivia Reed', prio: 'Medium' };
type Intake = Desk & { page: 'settings' | 'list' | 'ticket'; set: Tab; auto: boolean; made: boolean };
const INTAKE: Intake = { ...DESK, page: 'settings', set: 'Support Email', auto: false, made: false, msgs: [ASKED] };

export function TicketIntakeScreen() {
  const { ref, s, cur } = useFilm<Intake>(INTAKE, { ...INTAKE, page: 'ticket', auto: true, made: true, msgs: [old(ASKED, '2 minutes ago'), MORE] }, async (t, set) => {
    const { k, click, point } = t;
    // One address for clients, and an answer the moment they write.
    await k.wait(1300);
    await click('copy', { travel: 900 });
    await k.wait(1500);
    await click('set-Support Auto Reply', { travel: 800 });
    set({ set: 'Support Auto Reply' });
    await k.wait(1000);
    await click('auto', { travel: 700 });
    set({ auto: true });
    await k.wait(1300);
    // A client's email arrives as a ticket.
    set({ page: 'list' });
    await k.wait(1500);
    set({ made: true });
    await k.wait(1500);
    await point('row', 800);
    await click('row', { travel: 200 });
    set({ page: 'ticket' });
    await k.wait(2200);
    // Their next email joins it.
    set({ msgs: [old(ASKED, '2 minutes ago'), MORE] });
    await k.wait(3600);
  });
  const settings = s.page === 'settings';
  return (
    <div ref={ref}>
      <Stage shell={settings ? 'settings' : 'team'} crumbs={settings ? ['Settings'] : s.page === 'list' ? ['Tickets'] : ['Tickets', GUIDE.subject]} cur={cur}>
        {settings && <SupportSettings tab={s.set} auto={s.auto} />}
        {s.page === 'list' && <TicketList rows={s.made ? [GUIDE, ...ROWS] : ROWS} fresh />}
        {s.page === 'ticket' && <TicketPage t={GUIDE} s={s} />}
      </Stage>
    </div>
  );
}
