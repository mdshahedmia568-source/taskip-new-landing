'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Bold, Check, Code, Expand, Italic, Link, List, ListOrdered, Paperclip, Plus, Smile, Strikethrough, TextAlignCenter, TextAlignEnd, TextAlignStart, Underline } from 'lucide-react';
import { Caret, at } from '../../(homepage)/_mockups/kit';
import { At, K, type IconT } from './ServiceAppScreens';
import { P, SettingsNav, Stage, pa, scrolled } from './PortalAppParts';
import { line, muted, white } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { Label, Switch } from './FormAppScreens';
import { BOOKED, Bookings, Types, type Booking } from './BookingAppScreens';
import { ACCENT, ASKS, BookingDetails, BookingPage, Confirmed, EDIT0, FormsTab, LONDON, MOVE, ModernPage, PUB, Reschedule, RowMenu, type Edit, type Move, type Pub } from './BookingStepParts';

/*
 * The five "How Meeting Scheduler Works in Taskip" steps: a client books from the shared link,
 * the same page in another time zone, reminders and rescheduling, the booking form and its
 * answers, and the page's layout and color. Same screens as the live app; names, answers and
 * addresses are samples.
 */

/** Fills one field of the public form. */
type Fill = (i: number, text: string, ms?: number) => Promise<void>;

/* ── 1. Clients book from one link ── */

const ELLA = ['Ella', 'Brooks', 'ella@northlane.example', '+1 555 0142'];
type Share = Pub & { page: 'types' | 'book' | 'done'; copied: boolean; toast: string | null };
const SHARE0: Share = { ...PUB, page: 'types', copied: false, toast: null };

export function BookingShareScreen() {
  const { ref, s, cur } = useFilm<Share>(SHARE0, { ...SHARE0, page: 'done', day: 29, slot: 630, vals: ELLA }, async ({ k, click }, set) => {
    let vals: string[] = [];
    const fill: Fill = async (i, text, ms = 45) => {
      await click(`f-${i}`, { travel: 380 });
      set({ focus: i });
      const old = vals;
      await k.type((v) => set({ vals: [...old, v] }), text, ms);
      vals = [...old, text];
    };
    await k.wait(1400);
    await click('copy', { travel: 900 });
    set({ copied: true });
    await k.wait(1500);
    // The client opens it: only free times are offered.
    set({ page: 'book', copied: false });
    await k.wait(1400);
    await click('d-28', { travel: 800 });
    set({ day: 28 });
    await k.wait(1100);
    await click('d-29', { travel: 500 });
    set({ day: 29 });
    await k.wait(900);
    await click('s-630', { travel: 700 });
    set({ slot: 630 });
    await k.wait(700);
    await click('next', { travel: 600 });
    set({ step: 'form' });
    await k.wait(1000);
    for (const [i, v] of ELLA.entries()) await fill(i, v);
    set({ focus: null });
    await k.wait(400);
    await click('book', { travel: 600 });
    await k.wait(500);
    set({ page: 'done', toast: 'Meeting booked successfully' });
    await k.wait(2600);
    set({ toast: null });
    await k.wait(1800);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'types' ? 'team' : 'bare'} crumbs={['Meeting types']} toast={s.toast} cur={cur}>
        {s.page === 'types' && <Types made={false} copied={s.copied} />}
        {s.page === 'book' && <BookingPage s={s} />}
        {s.page === 'done' && <Confirmed s={s} />}
      </Stage>
    </div>
  );
}

/* ── 2. Everyone sees their own time ── */

const OLIVER = ['Oliver', 'Grant', 'oliver@harbourco.example', '+44 20 7946 0182'];
const FROM_LONDON: Booking = { day: 'Wed, Dec 30, 2026', at: '03:30 pm - 04:00 pm', utc: '03:30 PM - 04:00 PM', zone: 'Europe/London', title: 'Website Review', who: 'Oliver Grant', host: 'Noah Kim', mins: 30 };
type Zones = Pub & { page: 'book' | 'bookings' | 'types'; toast: string | null };
const ZONES0: Zones = { ...PUB, page: 'book', toast: null };

export function BookingZonesScreen() {
  const { ref, s, cur } = useFilm<Zones>(ZONES0, { ...ZONES0, zone: LONDON, day: 30, slot: 630, step: 'form', vals: OLIVER }, async ({ k, click }, set) => {
    // The page opens in the visitor's own zone.
    await k.wait(1300);
    await click('d-30', { travel: 800 });
    set({ day: 30 });
    await k.wait(1500);
    await click('zone', { travel: 800 });
    set({ zones: true });
    await k.wait(700);
    await k.type((find) => set({ find }), 'london', 85);
    await k.wait(500);
    await click('z-hit', { travel: 450 });
    set({ zones: false, find: '', zone: LONDON });
    await k.wait(1700);
    await click('s-630', { travel: 850 });
    set({ slot: 630 });
    await k.wait(700);
    await click('next', { travel: 600 });
    set({ step: 'form' });
    await k.wait(1800);
    for (let i = 0; i < OLIVER.length; i++) {
      set({ vals: OLIVER.slice(0, i + 1) });
      await k.wait(350);
    }
    await click('book', { travel: 700 });
    await k.wait(500);
    // The host's list keeps both times.
    set({ page: 'bookings' });
    await k.wait(3400);
    await click('bk-Meeting types', { travel: 850 });
    set({ page: 'types' });
    await k.wait(2200);
  });
  return (
    <div ref={ref}>
      <Stage shell={s.page === 'book' ? 'bare' : 'team'} crumbs={[s.page === 'types' ? 'Meeting types' : 'Booking']} toast={s.toast} cur={cur}>
        {s.page === 'book' && <BookingPage s={s} />}
        {s.page === 'bookings' && <Bookings rows={[BOOKED[0], BOOKED[1], FROM_LONDON]} />}
        {s.page === 'types' && <Types made={false} copied={false} />}
      </Stage>
    </div>
  );
}

/* ── Settings → Meetings ── */

/** Title, tabs and the module's note, above the white card. */
function MeetingSettings({ tab, h, y = 0, children }: { tab: 'Templates' | 'Reminders'; h: number; y?: number; children: ReactNode }) {
  const tabs: [string, number, number][] = [
    ['Integrations', 484, 102.4],
    ['Templates', 590.4, 94.3],
    ['Reminders', 688.6, 94.3],
  ];
  return (
    <>
      <div className="absolute inset-0" style={scrolled(y)}>
        <At x={484} y={93} className="text-[24px] leading-7 font-semibold">
          Meetings
        </At>
        <At x={484} y={125} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
          {tab === 'Templates' ? 'Customize the booking page layout and accent color' : 'Configure automatic reminder emails for your invitees.'}
        </At>
        <At x={484} y={200} w={960} h={1} style={{ background: K.line }} />
        {tabs.map(([l, x, w]) => (
          <At key={l} x={x} y={161} w={w} h={40} className="flex items-center justify-center border-b-2 text-[14px]" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? K.fg : K.muted, fontWeight: l === tab ? 600 : 400 }}>
            {l}
          </At>
        ))}
        <At x={484} y={221} w={960} h={62} className="flex items-center rounded-md border pr-4 pl-4 text-[14px]" style={{ background: pa(10), borderColor: pa(30) }}>
          <span className="mr-3 h-2 w-2 rounded-full" style={{ background: P }} />
          <span className="flex-1" style={muted}>
            <span className="font-medium" style={{ color: K.fg }}>
              Meetings is on for everyone.
            </span>{' '}
            Turn modules on or off in one place.
          </span>
          <span className="flex h-9 items-center rounded-md border bg-white px-3 font-medium" style={{ borderColor: '#C7C3BD' }}>
            Open Modules &amp; Menu
          </span>
        </At>
        <At x={484} y={303} w={960} h={h} className="rounded-md border bg-white" style={{ ...line, transition: 'height .25s' }} />
        {children}
      </div>
      <SettingsNav active="Meetings" />
    </>
  );
}

const Head = ({ y, title, sub, rule }: { y: number; title: string; sub: string; rule?: boolean }) => (
  <>
    {rule && <At x={485} y={y - 25} w={958} h={1} style={{ background: K.line }} />}
    <At x={509} y={y} w={240}>
      <div className="text-[16px] leading-6 font-semibold">{title}</div>
      <div className="mt-1 text-[14px] leading-5" style={muted}>
        {sub}
      </div>
    </At>
  </>
);

/* ── 3. Reminders and rescheduling ── */

const TIMES: [string, number, number, number][] = [
  ['5 min', 787, 471, 57.3],
  ['10 min', 852.3, 471, 62.8],
  ['15 min', 923.2, 471, 62.3],
  ['20 min', 993.5, 471, 65.3],
  ['25 min', 1066.8, 471, 64.7],
  ['30 min', 1139.5, 471, 65.4],
  ['45 min', 1212.9, 471, 65.2],
  ['1 hr', 1286.1, 471, 46],
  ['1.5 hr', 1340.1, 471, 56.8],
  ['2 hr', 787, 511, 48.5],
];
const TAGS: [string, string, number, number, number][] = [
  ['full_name', "Invitee's full name", 804, 0, 227.6],
  ['first_name', 'First name', 1039.6, 0, 238.9],
  ['last_name', 'Last name', 804, 1, 230.1],
  ['email', 'Email address', 1042.1, 1, 179.2],
  ['meeting_title', 'Calendar title', 804, 2, 226.3],
  ['meeting_info', 'Date, time & duration', 1038.3, 2, 263.2],
  ['reminder_time', 'Minutes before start', 804, 3, 265.6],
  ['meeting_link', 'Join URL', 1077.6, 3, 195.4],
  ['workspace_name', 'Workspace name', 804, 4, 256.6],
];
const tag = (t: string) => `{{${t}}}`;
const Lines: IconT = ({ size = 16 }) => <span style={{ fontSize: size - 2 }}>P</span>;
const heading = (n: number): IconT => {
  const H: IconT = () => <span className="text-[12px] font-semibold">H{n}</span>;
  return H;
};
const TOOLS: IconT[] = [Lines, heading(1), heading(2), heading(3), Bold, Italic, Underline, Strikethrough, List, ListOrdered, Code, TextAlignStart, TextAlignCenter, TextAlignEnd, Link, Smile, Paperclip];

type Remind = { on: boolean; times: string[]; name: string; typing: boolean; y: number; page: 'settings' | 'bookings'; menu: boolean; hot: string | null; move: Move | null; moved: boolean; toast: string | null };

function Reminders({ s }: { s: Remind }) {
  return (
    <MeetingSettings tab="Reminders" h={s.on ? 1168 : 114} y={s.y}>
      <Head y={324} title="Status" sub="Email people before their meeting starts." />
      <At x={789} y={324} className="text-[14px] leading-5 font-medium whitespace-nowrap">
        Enable Meeting Reminders
      </At>
      <At x={789} y={346} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
        Send automatic reminder emails before meetings
      </At>
      <At x={1375} y={332} w={44} h={24} t="enable">
        <Switch x={0} y={0} on={s.on} />
      </At>
      {s.on && (
        <div style={{ animation: 'svc-fade .3s ease-out' }}>
          <Head y={441} rule title="Timing" sub="How long before a meeting to send." />
          <Head y={592} rule title="Email content" sub="What the reminder email says." />
          {/* The long page is 2px narrower for its scrollbar. */}
          <At x={2} y={0} w={1500}>
            <Label x={787} y={446}>When to send reminders</Label>
            {TIMES.map(([l, x, y, w]) => {
              const on = s.times.includes(l);
              return (
                <At key={l} x={x} y={y} w={w} h={32} t={`t-${l}`} className="flex items-center justify-center rounded-md border text-[12px] font-medium whitespace-nowrap transition-colors" style={{ borderColor: on ? P : K.line, background: on ? P : '#fff', color: on ? K.onPri : K.muted }}>
                  {l}
                </At>
              );
            })}
            <At x={787} y={592} w={630} h={42} className="flex gap-2 rounded-md p-1 text-[14px] font-medium" style={{ background: K.soft }}>
              <span className="flex flex-1 items-center justify-center" style={muted}>
                Use Template
              </span>
              <span className="flex flex-1 items-center justify-center gap-2 rounded bg-white shadow-sm">
                Custom Content
                <span className="rounded px-1.5 text-[10px] leading-4 font-semibold" style={{ background: 'rgba(245,159,10,.2)', color: '#9B5208' }}>
                  Draft
                </span>
              </span>
            </At>
            <At x={787} y={650} w={630} h={460} className="rounded-md border bg-white" style={line} />
            <At x={804} y={667} className="text-[12px] leading-[18px] font-semibold" style={muted}>
              Custom content
            </At>
            <At x={804} y={697} className="text-[12px] leading-[18px] font-medium" style={muted}>
              Subject
            </At>
            <At x={804} y={719} w={596} h={40} className="flex items-center rounded-md border px-3 text-[14px]" style={white}>
              Reminder: {tag('meeting_title')} starts in {tag('reminder_time')} minutes
            </At>
            <At x={804} y={771} className="text-[12px] leading-[18px] font-medium" style={muted}>
              Message
            </At>
            <At x={804} y={793} w={596} h={300} className="overflow-hidden rounded-md border" style={{ ...line, background: K.bg }}>
              <At x={0} y={0} w={594} h={75} className="border-b" style={{ ...line, background: K.soft }}>
                {TOOLS.map((I, i) => (
                  <At key={i} x={16 + i * 32.5} y={14} w={16} h={16} className="flex items-center justify-center">
                    <I size={16} strokeWidth={2} />
                  </At>
                ))}
                <At x={24} y={45}>
                  <Expand size={16} strokeWidth={2} />
                </At>
              </At>
              <At x={12} y={87} w={566} t="message" className="text-[14px] leading-[21px]">
                <div>
                  Hi {s.name}
                  <Caret on={s.typing} />,
                </div>
                <div className="mt-2">
                  Your meeting {tag('meeting_title')} starts in {tag('reminder_time')} minutes.
                </div>
                <div>{tag('meeting_info')}</div>
                <div className="mt-2">Join here: {tag('meeting_link')}</div>
                <div className="mt-2">See you soon,</div>
                <div>{tag('workspace_name')}</div>
              </At>
              <At x={14} y={279} className="text-[10px] leading-[15px] whitespace-nowrap" style={muted}>
                Enter to send · Shift+Enter for new line
              </At>
            </At>
            <At x={787} y={1126} w={630} h={256} className="rounded-md border" style={{ ...line, background: K.soft }} />
            <At x={804} y={1143} w={596} className="flex justify-between text-[12px] leading-[18px]" style={muted}>
              <span className="font-semibold">Available placeholders</span>
              Click to copy
            </At>
            {TAGS.map(([t, l, x, r, w]) => (
              <At key={t} x={x} y={1173 + r * 40} w={w} h={32} t={`tag-${t}`} className="flex items-center justify-center gap-2 rounded-md border text-[12px] whitespace-nowrap" style={{ ...white, ...muted }}>
                <span className="font-mono">{tag(t)}</span>
                <span className="border-l pl-2" style={line}>
                  {l}
                </span>
              </At>
            ))}
            <At x={483} y={1406} w={958} h={65} className="flex items-center justify-end gap-4 rounded-b-md border-t bg-white pr-6 text-[12px]" style={{ ...line, ...muted }}>
              Unsaved changes
              <span data-t="save" className="flex h-10 w-32 items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
                Save Changes
              </span>
            </At>
          </At>
        </div>
      )}
    </MeetingSettings>
  );
}

const MOVED: Booking[] = [BOOKED[1], { ...BOOKED[0], day: 'Wed, Dec 30, 2026', at: '11:00 am - 11:30 am', utc: '04:00 PM - 04:30 PM' }, BOOKED[2]];
const REMIND0: Remind = { on: false, times: [], name: '', typing: false, y: 0, page: 'settings', menu: false, hot: null, move: null, moved: false, toast: null };

export function BookingRemindScreen() {
  const { ref, s, cur } = useFilm<Remind>(REMIND0, { ...REMIND0, on: true, times: ['15 min', '1 hr'], name: tag('first_name') }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1100);
    await click('enable', { travel: 900 });
    set({ on: true });
    await k.wait(1000);
    // Two reminders: an hour before, then 15 minutes before.
    await click('t-1 hr', { travel: 650 });
    set({ times: ['1 hr'] });
    await k.wait(450);
    await click('t-15 min', { travel: 600 });
    set({ times: ['1 hr', '15 min'] });
    await k.wait(900);
    set({ y: 536 });
    await k.wait(1200);
    // A placeholder goes into the message.
    await click('tag-first_name', { travel: 750 });
    set({ toast: `${tag('first_name')} copied` });
    await k.wait(900);
    await click('message', { travel: 700, dx: -255, dy: -66 });
    set({ typing: true });
    await k.wait(500);
    set({ name: tag('first_name') });
    await k.wait(1000);
    set({ typing: false, toast: null });
    await click('save', { travel: 750 });
    set({ toast: 'Reminder settings updated successfully' });
    await k.wait(2200);
    // Moving a meeting takes a new day and time.
    set({ page: 'bookings', toast: null });
    await k.wait(1300);
    await click('dots-0', { travel: 850 });
    set({ menu: true });
    await k.wait(500);
    await choose(t, 'r-Reschedule', () => set({ hot: 'Reschedule' }));
    set({ menu: false, hot: null, move: MOVE });
    await k.wait(900);
    await click('m-day', { travel: 650 });
    set({ move: { ...MOVE, menu: 'day' } });
    await k.wait(600);
    await choose(t, 'm-30', () => set({ move: { ...MOVE, menu: 'day', hot: 30 } }));
    set({ move: { ...MOVE, day: 30 } });
    await k.wait(600);
    await click('m-slot', { travel: 550 });
    set({ move: { ...MOVE, day: 30, menu: 'slot' } });
    await k.wait(500);
    await choose(t, 'm-660', () => set({ move: { ...MOVE, day: 30, menu: 'slot', hot: 660 } }));
    set({ move: { ...MOVE, day: 30, slot: 660 } });
    await k.wait(700);
    await click('m-save', { travel: 600 });
    await k.wait(300);
    set({ move: null, moved: true, toast: 'Meeting rescheduled successfully' });
    await k.wait(3000);
  });
  const settings = s.page === 'settings';
  return (
    <div ref={ref}>
      <Stage shell={settings ? 'settings' : 'team'} crumbs={[settings ? 'Settings' : 'Booking']} toast={s.toast} cur={cur}>
        {settings ? <Reminders s={s} /> : <Bookings rows={s.moved ? MOVED : BOOKED} />}
        {s.menu && <RowMenu hot={s.hot} />}
        {s.move && <Reschedule s={s.move} />}
      </Stage>
    </div>
  );
}

/* ── 4. Questions before the meeting ── */

const ASK = 'What would you like to discuss?';
const QUESTIONS: Pub['asks'] = [...ASKS, [ASK, 'enter text', false]];
const ANSWERS = [...ELLA, 'New homepage and faster checkout'];
const GUEST = 'marcus@northlane.example';
const FILLED: Pub = { ...PUB, asks: QUESTIONS, day: 29, slot: 630, step: 'form', vals: ANSWERS, guest: true, guests: [GUEST] };
type Forms = Edit & { page: 'edit' | 'book' | 'done' | 'details'; pub: Pub; toast: string | null };
const FORMS0: Forms = { ...EDIT0, page: 'edit', pub: { ...FILLED, vals: [], guest: false, guests: [] }, toast: null };

export function BookingFormScreen() {
  const { ref, s, cur } = useFilm<Forms>(FORMS0, { ...FORMS0, page: 'details', pub: FILLED }, async ({ k, click, el, setCur }, set) => {
    const point = async (id: string, wait: number, dx = 0, dy = 0) => {
      const p = at(el, id, dx, dy);
      setCur({ ...p, down: false, shown: true });
      await k.wait(wait);
      return p;
    };
    await k.wait(1100);
    // Drag Phone under Email.
    const a = await point('grip-Phone', 850);
    setCur({ ...a, down: true, shown: true });
    set({ drag: { ...a, over: false } });
    await k.wait(200);
    const b = { x: 830, y: 575 };
    setCur({ ...b, down: true, shown: true });
    set({ drag: { ...b, over: false } });
    await k.wait(420);
    set({ drag: { ...b, over: true } });
    await k.wait(800);
    setCur({ ...b, down: false, shown: true });
    const fields: Edit['fields'] = [...EDIT0.fields, { k: 'Phone' }];
    set({ drag: null, fields });
    await k.wait(700);
    // Click to add a question of your own.
    await click('el-Multiple Line Text', { travel: 800 });
    set({ hot: 'Multiple Line Text', fields: [...fields, { k: 'Multiple Line Text' }] });
    await k.wait(800);
    await point('box-Multiple Line Text', 650, 0, -40);
    set({ hot: null, tools: 'Multiple Line Text' });
    await k.wait(300);
    await click('gear', { travel: 450 });
    set({ set: { label: 'Multiple Line Text', on: false, required: true } });
    await k.wait(700);
    await click('f-label', { travel: 700 });
    set({ tools: null, set: { label: '', on: true, required: true } });
    await k.type((label) => set({ set: { label, on: true, required: true } }), ASK, 38);
    await k.wait(300);
    await click('required', { travel: 550 });
    set({ set: { label: ASK, on: false, required: false } });
    await k.wait(600);
    set({ scroll: 60 });
    await k.wait(800);
    await click('f-submit', { travel: 550 });
    set({ set: null, scroll: 0, fields: [...fields, { k: 'Multiple Line Text', label: ASK, optional: true }], toast: 'Settings Changed' });
    await k.wait(1100);
    set({ scroll: 160 });
    await k.wait(850);
    await click('save-form', { travel: 550 });
    set({ toast: 'Form saved successfully' });
    await k.wait(1900);
    // The client answers and brings a colleague.
    let pub = FORMS0.pub;
    const put = (p: Partial<Pub>) => {
      pub = { ...pub, ...p };
      set({ pub });
    };
    set({ page: 'book', toast: null });
    await k.wait(1100);
    for (let i = 0; i < 4; i++) {
      put({ vals: ANSWERS.slice(0, i + 1) });
      await k.wait(280);
    }
    await click('f-4', { travel: 600 });
    put({ focus: 4 });
    await k.type((v) => put({ vals: [...ELLA, v] }), ANSWERS[4], 38);
    put({ focus: null });
    await k.wait(400);
    await click('add-guest', { travel: 500 });
    put({ guest: true });
    await k.wait(400);
    await click('guest', { travel: 400 });
    put({ focus: 'guest' });
    await k.type((draft) => put({ draft }), GUEST, 38);
    await k.wait(250);
    put({ draft: '', guests: [GUEST], focus: null });
    await k.wait(600);
    await click('book', { travel: 600 });
    await k.wait(400);
    set({ page: 'done', toast: 'Meeting booked successfully' });
    await k.wait(2300);
    // Everything is on the booking.
    set({ page: 'details', toast: null });
    await k.wait(3600);
  });
  const edit = s.page === 'edit';
  return (
    <div ref={ref}>
      <Stage shell={edit || s.page === 'details' ? 'team' : 'bare'} crumbs={['Booking']} toast={s.toast} cur={cur}>
        {edit && <FormsTab s={s} />}
        {s.page === 'book' && <BookingPage s={s.pub} />}
        {s.page === 'done' && <Confirmed s={s.pub} />}
        {s.page === 'details' && <BookingDetails s={s.pub} />}
      </Stage>
    </div>
  );
}

/* ── 5. The page's layout and color ── */

const bar = (w: number | string, h: number, bg: string = K.soft): CSSProperties => ({ width: w, height: h, borderRadius: 4, background: bg });
const Tick = ({ c }: { c: string }) => (
  <span className="flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ background: c }}>
    <Check size={16} strokeWidth={3} />
  </span>
);
/** The little drawings on the three layout cards. */
const PREVIEW: ((c: string) => ReactNode)[] = [
  (c) => (
    <div className="flex h-full flex-col overflow-hidden rounded-lg" style={{ background: K.bg }}>
      <div className="h-2" style={{ background: c }} />
      <div className="flex flex-1 gap-2 p-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <div style={bar(64, 8)} />
          <div className="mt-1 grid grid-cols-7 gap-0.5">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} className="aspect-square rounded-sm" style={{ background: i === 10 ? c : '#F3F4F6' }} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div style={bar(48, 8)} />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-4 rounded-md border" style={{ borderColor: i === 1 ? c : '#E5E7EB' }} />
          ))}
          <div className="mt-auto h-4 rounded-md" style={{ background: c }} />
        </div>
      </div>
    </div>
  ),
  (c) => (
    <div className="flex h-full overflow-hidden rounded-lg" style={{ background: K.bg }}>
      <div className="flex w-[42%] flex-col items-center justify-center gap-1 p-2" style={{ background: `${c}18` }}>
        <Tick c={c} />
        <div className="mt-1" style={bar(40, 6, K.line)} />
        <div style={bar(32, 4)} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-l-4 p-3" style={{ borderColor: c }}>
        <div style={bar(56, 8, K.line)} />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="h-4 w-4 shrink-0 rounded-md" style={{ background: `${c}18` }} />
            <span className="flex-1" style={{ ...bar('auto', 6) }} />
          </div>
        ))}
        <div className="mt-auto h-4 rounded-md" style={{ background: `${c}30` }} />
      </div>
    </div>
  ),
  (c) => (
    <div className="flex h-full flex-col items-center justify-center gap-2 rounded-lg p-3" style={{ background: '#EEF2FF' }}>
      <Tick c={c} />
      <div className="flex w-full gap-2 rounded-lg p-2 shadow-sm" style={{ background: K.bg }}>
        <div className="flex flex-1 flex-col gap-1">
          <div style={bar(40, 6, K.line)} />
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="h-3 w-3 shrink-0 rounded" style={{ background: '#F3F4F6' }} />
              <span className="flex-1" style={bar('auto', 6)} />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-end gap-1">
          <span className="h-4 w-12 rounded-lg" style={{ background: `${c}30` }} />
          <span className="h-4 w-12 rounded-lg border" style={{ borderColor: '#FECACA', background: '#FFF1F2' }} />
        </div>
      </div>
    </div>
  ),
];
const LAYOUTS = [
  ['Classic', 'Clean two-column layout with calendar on the left.'],
  ['Modern', 'Bold left confirmation panel with accent color gradient.'],
  ['Minimal', 'Centered card layout with subtle background.'],
];
const COLORS = ['#00A97F', '#2563EB', '#F26B4E', '#3B9797', '#8B5CF6', '#F59E0B', '#EC4899', '#64748B'];
const PURPLE = COLORS[4];

type Brand = Pub & { page: 'settings' | 'book'; layout: number; color: string; dirty: boolean; toast: string | null };
const BRAND0: Brand = { ...PUB, page: 'settings', layout: 0, color: ACCENT, dirty: false, toast: null };

function Templates({ s }: { s: Brand }) {
  const c = s.color;
  return (
    <MeetingSettings tab="Templates" h={s.dirty ? 443 : 378.5}>
      <Head y={324} title="Booking page layout" sub="The layout clients see when they book." />
      {LAYOUTS.map(([n, d], i) => {
        const on = i === s.layout;
        return (
          <At key={n} x={789 + i * 215.35} y={324} w={199.3} h={235.5} t={`l-${n}`} className="overflow-hidden rounded-md border-2" style={{ borderColor: on ? c : '#C7C3BD', boxShadow: on ? `0 0 0 3px ${c}25` : undefined, transition: 'border-color .2s, box-shadow .2s' }}>
            <div className="h-[140px] p-2" style={{ background: K.soft }}>
              {PREVIEW[i](c)}
            </div>
            <At x={0} y={140} w={195.3} h={92} className="bg-white">
              <At x={12} y={10} className="text-[14px] leading-5 font-semibold">
                {n}
              </At>
              <At x={12} y={32} w={139.3} className="text-[12px] leading-[16.5px]" style={muted}>
                {d}
              </At>
              <At x={163} y={12} w={20} h={20} className="flex items-center justify-center rounded-full border-2 text-white" style={{ borderColor: on ? c : '#C7C3BD', background: on ? c : '#fff' }}>
                {on && <Check size={12} strokeWidth={3} />}
              </At>
            </At>
          </At>
        );
      })}
      <Head y={608.5} rule title="Accent Color" sub="Used for buttons and highlights." />
      {COLORS.map((x, i) => (
        <At key={x} x={789 + i * 36} y={610.5} w={28} h={28} t={`c-${x}`} className="flex items-center justify-center rounded-full text-white" style={{ background: x, border: x === c ? `2px solid ${K.fg}` : undefined, boxShadow: x === c ? `0 0 0 2px ${x}40` : undefined }}>
          {x === c && <Check size={12} strokeWidth={3} />}
        </At>
      ))}
      <At x={1077} y={610.5} w={28} h={28} className="flex items-center justify-center rounded-full border border-dashed" style={{ borderColor: '#C7C3BD', ...muted }}>
        <Plus size={14} strokeWidth={2} />
      </At>
      <At x={1322.8} y={608.5} w={96.2} h={32} className="flex items-center justify-center gap-2 rounded-md border font-mono text-[12px]" style={{ ...white, ...muted }}>
        <span className="h-4 w-4 rounded-full" style={{ background: c }} />
        {c}
      </At>
      {s.dirty && (
        <At x={485} y={680.5} w={958} h={65} className="flex items-center justify-end gap-3 border-t pr-6 text-[12px]" style={{ ...line, ...muted, animation: 'svc-in .2s ease-out' }}>
          Unsaved changes
          <span className="ml-1 flex h-10 w-[85.1px] items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={{ borderColor: '#C7C3BD', color: K.fg }}>
            Discard
          </span>
          <span data-t="save" className="flex h-10 w-32 items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
            Save Changes
          </span>
        </At>
      )}
    </MeetingSettings>
  );
}

export function BookingBrandScreen() {
  const { ref, s, cur } = useFilm<Brand>(BRAND0, { ...BRAND0, page: 'book', layout: 1, color: PURPLE, day: 29, slot: 660 }, async ({ k, click }, set) => {
    await k.wait(1400);
    await click('l-Minimal', { travel: 850 });
    set({ layout: 2, dirty: true });
    await k.wait(900);
    await click('l-Modern', { travel: 600 });
    set({ layout: 1 });
    await k.wait(1000);
    // The three previews follow the color.
    await click(`c-${COLORS[1]}`, { travel: 700 });
    set({ color: COLORS[1] });
    await k.wait(900);
    await click(`c-${PURPLE}`, { travel: 450 });
    set({ color: PURPLE });
    await k.wait(1300);
    await click('save', { travel: 800 });
    set({ dirty: false, toast: 'Meeting customisation updated' });
    await k.wait(2000);
    // The page clients get.
    set({ page: 'book', toast: null });
    await k.wait(1500);
    await click('d-29', { travel: 800 });
    set({ day: 29 });
    await k.wait(900);
    await click('s-660', { travel: 650 });
    set({ slot: 660 });
    await k.wait(3200);
  });
  const settings = s.page === 'settings';
  return (
    <div ref={ref}>
      <Stage shell={settings ? 'settings' : 'bare'} crumbs={['Settings']} toast={s.toast} cur={cur}>
        {settings ? <Templates s={s} /> : <ModernPage s={s} accent={s.color} />}
      </Stage>
    </div>
  );
}
