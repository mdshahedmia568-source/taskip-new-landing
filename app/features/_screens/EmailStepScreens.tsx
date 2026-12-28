'use client';

import type { ReactNode } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { EASE, P, pa, SettingsNav, Stage } from './PortalAppParts';
import { CAL, Ico } from './DocAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { MOTION, PLUS } from './ChatAppScreens';
import { Answer, Said, TALK, Taspi } from './ChatStepScreens';
import { ACT_START, ContactPage, type Profile } from './LeadAppScreens';
import { ASK, ASK_H, BOX, CONTACTS, DOWN, EMMA, Folders, Letter, List, LUCAS, MAIL, MAILS, Pane, Rail, READY, ReplyBox, RIGHT, Spinning, type Mail, type Reply } from './EmailAppScreens';

/*
 * The four steps of the Email page, drawn from the live Taskip app (app.taskip.net) at a 1600px wide
 * viewport: the Filter by list with a client's thread, the Email Summary with Taspi and quick replies,
 * Settings > Integrations with its mailbox dialogs, and Assign Tags with the contact's activity.
 * People, addresses and emails are samples.
 */

const ME = 'Noah Kim';
const HOT = '#EEECE8';
const LUCAS_MAIL = (
  <Letter who={LUCAS.who} from={LUCAS.from} to={BOX} at={LUCAS.at} h={206}>
    {READY}
  </Letter>
);

/* ── The filter list ── */

const TAG_LIST: [string, string][] = [
  ['Duplicate', '#FF0000'],
  ['Replied', '#008000'],
  ['OnHold', '#FFFF00'],
  ['Important', '#0000FF'],
  ['spam', 'transparent'],
  ['High', '#FF0000'],
  ['Medium', '#FFFF00'],
  ['Low', '#0000FF'],
  ['Urgent', 'transparent'],
];
const TAG = 'Important';
const TAG_CHIP = { l: TAG, dot: '#0000FF' };

function FilterBy({ from = '', focus, sub, hot, tag }: { from?: string; focus?: boolean; sub?: boolean; hot?: string | null; tag?: boolean }) {
  const rule = (y: number) => <At x={0} y={y} w={238} h={1} style={{ background: K.soft }} />;
  const small = (y: number, l: string, soft?: boolean) => (
    <At x={12} y={y} className={`text-[12px] leading-[18px] ${soft ? '' : 'font-medium'}`} style={soft ? muted : undefined}>
      {l}
    </At>
  );
  const input = (y: number, hint: string, value = '', on = false, t?: string) => (
    <At x={12} y={y} w={214} h={32} t={t} className="flex items-center rounded-md border bg-white px-3 text-[12px] leading-[18px]" style={{ borderColor: on ? P : K.line }}>
      {value}
      {on && <Caret />}
      {!value && <span style={muted}>{hint}</span>}
    </At>
  );
  const date = (y: number) => (
    <At x={12} y={y} w={214} h={32} className="flex items-center gap-2 rounded border px-2 text-[12px] leading-[18px]" style={{ ...line, ...muted, background: K.bg }}>
      <Ico d={CAL} size={14} />
      Pick a date
    </At>
  );
  return (
    <>
      <At x={372} y={125} w={240} h={444} className="z-20 rounded-md border bg-white shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
        <At x={20} y={16} className="text-[14px] leading-5 font-semibold">
          Filter by
        </At>
        {(from || tag) && (
          <At x={172} y={17} className="text-[12px] leading-[18px]" style={muted}>
            Clear all
          </At>
        )}
        {[52, 129, 206, 369].map((y) => (
          <span key={y}>{rule(y)}</span>
        ))}
        {small(63, 'Email address')}
        {input(87, 'Filter by email address...', from, focus, 'by-mail')}
        {small(140, 'Subject')}
        {input(164, 'Filter by subject...')}
        {small(217, 'Date Range')}
        {small(243, 'From Date', true)}
        {date(265)}
        {small(305, 'To Date', true)}
        {date(327)}
        {['Tag', 'Email Alias'].map((l, i) => (
          <At key={l} x={4} y={374 + i * 32} w={230} h={32} t={`by-${l}`} className="flex items-center rounded px-2 text-[14px] leading-5" style={{ background: sub && !i ? HOT : undefined }}>
            <span className="flex-1">{l}</span>
            {tag && !i && (
              <span className="mr-[88px] text-[12px]" style={{ color: P }}>
                1
              </span>
            )}
            <Ico d={RIGHT} />
          </At>
        ))}
      </At>
      {sub && (
        <At x={607} y={500} w={135.8} h={224} className="z-20 overflow-hidden rounded-md border bg-white p-1 text-[14px] leading-5 shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
          {TAG_LIST.map(([l, c]) => (
            <span key={l} data-t={`tag-${l}`} className="flex h-8 items-center gap-2 rounded pl-2" style={{ background: hot === l ? HOT : undefined }}>
              <span className="w-4">{tag && l === TAG && <Check size={16} />}</span>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
              {l}
            </span>
          ))}
        </At>
      )}
    </>
  );
}

/* ── 1. Complete context ── */

const FROM_EMMA: Mail[] = [
  EMMA,
  { who: EMMA.who, from: EMMA.from, at: '4 days ago', subject: 'Text for the services page' },
  { who: EMMA.who, from: EMMA.from, at: '1 week ago', subject: 'Photos from our new office' },
  { who: EMMA.who, from: EMMA.from, at: '2 weeks ago', subject: 'Signed proposal attached' },
  { who: EMMA.who, from: EMMA.from, at: '3 weeks ago', subject: 'We need a new website' },
];
const PAST: { me?: boolean; at: string; h: number; text: string }[] = [
  { at: '6 days ago', h: 164, text: 'Hi Noah,\n\nThe first draft is close. Can we use a bigger photo at the top and shorter text?' },
  { me: true, at: '5 days ago', h: 164, text: 'Hi Emma,\n\nSure. We will change the photo and send the second draft on Thursday.' },
  { me: true, at: '1 day ago', h: 164, text: 'Hi Emma,\n\nThe second draft is ready with the new photo. Please tell us what you think.' },
];

type Ctx = { filter: boolean; focus: boolean; from: string; open: boolean; shown: number[] };
const CTX: Ctx = { filter: false, focus: false, from: '', open: false, shown: [] };

export function EmailContextScreen() {
  const { ref, s, cur } = useFilm<Ctx>(CTX, { ...CTX, from: EMMA.from, open: true }, async ({ k, click }, set) => {
    await k.wait(1100);
    // One client's emails out of the whole inbox.
    await click('filter', { travel: 850 });
    set({ filter: true });
    await k.wait(600);
    await click('by-mail', { travel: 500, dx: -30 });
    set({ focus: true });
    await k.type((from) => set({ from }), EMMA.from, 55);
    await k.wait(900);
    set({ filter: false, focus: false });
    await k.wait(500);
    await click('mail-0', { travel: 700 });
    set({ open: true });
    await k.wait(1500);
    // The earlier messages of the thread are right above the new one.
    await click('past-0', { travel: 800 });
    set({ shown: [0] });
    await k.wait(1700);
    await click('past-1', { travel: 600 });
    set({ shown: [0, 1] });
    await k.wait(3000);
  });
  // The list is filtered once the address is complete.
  const only = s.from === EMMA.from;
  const unread = s.open ? 4 : 5;
  return (
    <div ref={ref}>
      <Stage shell="settings" active="Emails" crumbs={['Emails']} cur={cur}>
        <Rail />
        <Folders unread={unread} />
        <List open={(s.open ? EMMA : LUCAS).subject} read={s.open ? [EMMA.subject] : []} unread={only ? (s.open ? 0 : 1) : unread} total={only ? FROM_EMMA.length : 20} mails={only ? FROM_EMMA : MAILS} chip={only ? { l: EMMA.from } : null} />
        <Pane mail={s.open ? EMMA : LUCAS} full={0}>
          {s.open ? (
            <>
              {PAST.map((p, i) => (
                <Letter key={p.at} who={p.me ? ME : EMMA.who} from={p.me ? BOX : EMMA.from} to={p.me ? EMMA.from : BOX} at={p.at} h={p.h} closed={!s.shown.includes(i)} t={`past-${i}`}>
                  {p.text}
                </Letter>
              ))}
              <Letter who={EMMA.who} from={EMMA.from} to={BOX} at={EMMA.at} h={ASK_H}>
                {ASK}
              </Letter>
            </>
          ) : (
            LUCAS_MAIL
          )}
        </Pane>
        {s.filter && <FilterBy from={s.from} focus={s.focus} />}
      </Stage>
    </div>
  );
}

/* ── 2. Summary, AI reply and quick replies ── */

const HARBOR = MAILS[2];
const MENU = `Hi Noah,

We are adding a breakfast menu and a kids menu. Can we add two more pages to the website?

How much time do you need?

Harbor Coffee`;
const DRAFT = `Hi Emma,

January 12 works for us! We will add the pricing table and send the final invoice this week.

Best,
Noah`;
const QUICK: [string, string][] = [
  ['Request received', 'Hi,\n\nThank you for your email. We got your request and will send you a time and price by tomorrow.\n\nBest,\nNoah'],
  ['Book a call', ''],
  ['Invoice sent', ''],
];
const IDLE: Reply = { focus: false, text: '', nice: false, busy: false, tones: false, tone: 'Professional', hot: null };

type Smart = { mail: 0 | 1; sum: 'loading' | 'ready' | null; ai: 'busy' | 'done' | null; reply: boolean; text: string; sent: number[]; quick: boolean; hot: string | null };
const SMART: Smart = { mail: 0, sum: null, ai: null, reply: false, text: '', sent: [], quick: false, hot: null };

const QuickList = ({ hot }: { hot: string | null }) => (
  <At x={484} y={111} w={288} className="z-10 rounded-md border bg-white text-[14px] leading-5 shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
    <span className="flex h-10 items-center gap-2 border-b px-3" style={{ ...line, ...muted }}>
      <Search size={16} />
      Search quick replies...
    </span>
    <div className="p-1">
      {QUICK.map(([l]) => (
        <span key={l} data-t={`q-${l}`} className="flex h-8 items-center rounded px-2" style={{ background: hot === l ? HOT : undefined }}>
          {l}
        </span>
      ))}
      <span className="mt-1 flex h-8 items-center justify-center gap-2 rounded font-medium" style={{ background: HOT }}>
        <Ico d={PLUS} />
        quick reply
      </span>
    </div>
  </At>
);

export function EmailSmartScreen() {
  const { ref, s, cur } = useFilm<Smart>(SMART, { ...SMART, sum: 'ready', reply: true, text: DRAFT }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1000);
    await click('summary', { travel: 900 });
    set({ sum: 'loading' });
    await k.wait(1300);
    set({ sum: 'ready' });
    await k.wait(2400);
    // Taspi reads the email and suggests a reply.
    await click('draft', { travel: 700 });
    set({ ai: 'busy' });
    await k.wait(1700);
    set({ ai: 'done' });
    await k.wait(2600);
    await click('ai-close', { travel: 700 });
    set({ ai: null });
    await k.wait(400);
    await click('act-Reply', { travel: 700 });
    set({ reply: true });
    await k.wait(700);
    await click('editor', { travel: 600, dx: -200, dy: 15 });
    set({ text: DRAFT });
    await k.wait(1500);
    await click('send', { travel: 700, dx: -20 });
    set({ reply: false, text: '', sent: [0] });
    await k.wait(1500);
    // The next email gets a saved quick reply.
    await click('mail-2', { travel: 800 });
    set({ mail: 1, sum: null });
    await k.wait(1200);
    await click('act-Reply', { travel: 700 });
    set({ reply: true });
    await k.wait(700);
    await click('quick', { travel: 700 });
    set({ quick: true });
    await k.wait(600);
    await choose(t, `q-${QUICK[0][0]}`, () => set({ hot: QUICK[0][0] }));
    set({ quick: false, hot: null, text: QUICK[0][1] });
    await k.wait(1500);
    await click('send', { travel: 700, dx: -20 });
    set({ reply: false, text: '', sent: [0, 1] });
    await k.wait(2600);
  });
  const mail = s.mail ? HARBOR : EMMA;
  const h = s.mail ? 250 : ASK_H;
  const sent = s.sent.includes(s.mail);
  const unread = s.mail ? 3 : 4;
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" active="Emails" crumbs={['Emails']} cur={cur}>
        <Rail />
        <Folders unread={unread} />
        <List open={mail.subject} read={s.mail ? [EMMA.subject, HARBOR.subject] : [EMMA.subject]} unread={unread} />
        <Pane mail={mail} sum={s.sum} full={24 + h + (s.reply ? 13 + 455 : 0) + (sent ? 13 + 210 : 0) + 24}>
          <Letter who={mail.who} from={mail.from} to={BOX} at={mail.at} h={h}>
            {s.mail ? MENU : ASK}
          </Letter>
          {sent && (
            <Letter who={ME} from={BOX} to={mail.from} at="Just now" h={210} fresh>
              {s.mail ? QUICK[0][1] : DRAFT}
            </Letter>
          )}
          {s.reply && <ReplyBox s={{ ...IDLE, text: s.text }} to={mail} extra={s.quick && <QuickList hot={s.hot} />} />}
        </Pane>
        {s.ai && (
          <Taspi
            s={{ ...TALK, open: true, step: 1 }}
            talk={
              <>
                <Said>Draft a reply to this email</Said>
                <Answer busy={s.ai === 'busy'} doing="Thinking...">
                  <span className="whitespace-pre-wrap">{DRAFT}</span>
                </Answer>
              </>
            }
          />
        )}
      </Stage>
    </div>
  );
}

/* ── 3. Connect any inbox ── */

const NOAH_BOX = 'noah@brightline.studio';
const BILLING_BOX = 'brightline.billing@outlook.com';
const PRESETS = ['Gmail', 'Outlook', 'Yahoo', 'Zoho', 'Apple', 'Fastmail', 'Custom'];
const GROUPS = ['All', 'Email inbox', 'Email delivery', 'Payment gateways', 'Accounting', 'Meetings & calendar', 'Messaging & SMS', 'Marketing & CRM', 'Analytics & tracking', 'Automation', 'File storage', 'Support', 'Form protection', 'AI'];
const GEAR = [
  'M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z',
  'M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0',
];
const EDGE = '#C7C3BD';

const Gmail = () => (
  <svg viewBox="52 42 88 66" width={40} height={30}>
    <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
    <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
    <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
    <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
    <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
  </svg>
);

const Badge = ({ children, bad, t }: { children: ReactNode; bad?: boolean; t?: string }) => (
  <span data-t={t} className="flex h-6 items-center rounded-full px-2.5 text-[12px] leading-[18px] font-semibold whitespace-nowrap" style={{ background: bad ? '#EF4444' : P, color: K.onPri }}>
    {children}
  </span>
);

function Integrations({ gmail, imap }: { gmail: number; imap: number }) {
  const heads = (y: number, l: string, sub: string) => (
    <>
      <At x={387} y={y} className="text-[14px] leading-5 font-semibold">
        {l}
      </At>
      <At x={387} y={y + 24} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
        {sub}
      </At>
    </>
  );
  const card = (x: number, name: string, text: string, logo: ReactNode, foot: ReactNode, gear?: boolean) => (
    <At x={x} y={371} w={372.7} h={299} className="rounded-md border bg-white" style={line}>
      <At x={16} y={24} w={40} h={40} className="flex items-center justify-center">
        {logo}
      </At>
      <At x={16} y={80} className="text-[16px] leading-6 font-semibold">
        {name}
      </At>
      {gear && (
        <At x={334.7} y={82} style={muted}>
          <Ico d={GEAR} size={20} />
        </At>
      )}
      <At x={16} y={112} w={338.7} className="text-[14px] leading-5" style={muted}>
        {text}
      </At>
      <At x={0} y={240} w={370.7} h={57} className="flex items-center justify-between border-t px-4" style={line}>
        {foot}
      </At>
    </At>
  );
  const plain = (x: number, name: string) => (
    <At key={name} x={x} y={758} w={372.7} h={247} className="rounded-md border bg-white" style={line}>
      <At x={16} y={24} w={40} h={40} className="flex items-center justify-center" style={muted}>
        <Ico d={MAIL} size={30} sw={1.5} />
      </At>
      <At x={16} y={80} className="text-[16px] leading-6 font-semibold">
        {name}
      </At>
      <At x={16} y={112} w={338.7} className="text-[14px] leading-5" style={muted}>
        Send your workspace&apos;s emails through your own provider.
      </At>
    </At>
  );
  const count = (n: number) => `${n} account${n > 1 ? 's' : ''} connected`;
  return (
    <>
      <At x={362} y={93} className="text-[24px] leading-7 font-semibold">
        Integrations
      </At>
      <At x={362} y={125} className="text-[14px] leading-5" style={muted}>
        Connecting people, technology and the workplace.
      </At>
      <At x={362} y={161} w={1200} h={1} style={{ background: K.line }} />
      <At x={362} y={182} w={1200} h={900} className="rounded-md border bg-white" style={line} />
      <At x={387} y={203} w={1150} className="flex flex-wrap gap-2 text-[14px] leading-5 font-medium">
        {GROUPS.map((g, i) => (
          <span key={g} className="flex h-9 items-center rounded-md border px-3 whitespace-nowrap" style={{ borderColor: i ? EDGE : P, background: i ? '#fff' : P, color: i ? undefined : K.onPri }}>
            {g}
          </span>
        ))}
      </At>
      {heads(315, 'Email inbox', 'Connect the mailbox you send and receive from. Gmail signs in with Google; use IMAP / Webmail for Outlook, Yahoo, Zoho or any other provider.')}
      {card(
        387,
        'Gmail',
        'Connect one or more Gmail accounts via Google OAuth to receive and send emails directly in Brightline Studio.',
        <Gmail />,
        <>
          <Badge>{count(gmail)}</Badge>
          <Badge t="manage">Manage Accounts</Badge>
        </>,
        true,
      )}
      {card(
        775.7,
        'IMAP / Webmail',
        'Connect any email provider using IMAP credentials. Supports Gmail (App Password), Outlook, Yahoo, Zoho, and more. Multiple accounts can be connected.',
        <span style={muted}>
          <Ico d={MAIL} size={40} sw={1.4} />
        </span>,
        <>
          <span data-t="imap" style={muted}>
            <Ico d={GEAR} size={24} />
          </span>
          {imap ? <Badge>{count(imap)}</Badge> : <Badge bad>Not connected</Badge>}
        </>,
      )}
      {heads(702, 'Email delivery', "Send your workspace's emails through your own provider. Set up in Email Provider.")}
      {['SendGrid', 'Mailgun', 'Postmark'].map((n, i) => plain(387 + i * 388.7, n))}
    </>
  );
}

const Dialog = ({ y, h, title, sub, children }: { y: number; h: number; title: string; sub: string; children: ReactNode }) => (
  <>
    <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }} />
    <At x={544} y={y} w={512} h={h} className="z-30 overflow-hidden rounded-lg border bg-white shadow-lg" style={{ ...line, animation: 'svc-pop .2s ease-out', transition: `top .3s ${EASE}, height .3s ${EASE}` }}>
      <X size={16} className="absolute" data-t="close" style={{ right: 16, top: 16, opacity: 0.7 }} />
      <At x={24} y={24} className="text-[20px] leading-5 font-semibold">
        {title}
      </At>
      <At x={24} y={50} w={462} className="text-[14px] leading-5" style={muted}>
        {sub}
      </At>
      {children}
    </At>
  </>
);

/** The connected accounts of a dialog; columns by their left edge. */
function Accounts({ cols, rows }: { cols: [number, number]; rows: string[] }) {
  return (
    <>
      <At x={24} y={106} w={462} h={34} className="border-b text-[10.5px] leading-[33px] font-medium tracking-[.05em] uppercase" style={{ ...line, ...muted }}>
        {['Email', 'Status', 'Action'].map((l, i) => (
          <span key={l} className="absolute" style={{ left: [12, cols[0] + 12, cols[1] + 12][i] }}>
            {l}
          </span>
        ))}
      </At>
      {rows.map((r, i) => (
        <At key={r} x={24} y={140 + i * 48.5} w={462} h={48.5} className={i ? 'border-t' : ''} style={{ ...line, animation: 'svc-fade .35s ease-out' }}>
          <At x={12} y={14} className="text-[14px] leading-5 whitespace-nowrap">
            {r}
          </At>
          <At x={cols[0] + 12} y={15} className="text-[12px] leading-[18px]" style={{ color: '#126E34' }}>
            Active
          </At>
          <At x={cols[1] + 12} y={6} h={36} className="flex items-center rounded-md px-3 text-[14px] leading-5 font-medium" style={{ background: '#EF4444', color: K.onPri }}>
            Disconnect
          </At>
        </At>
      ))}
    </>
  );
}

function GmailDialog({ s }: { s: Conn }) {
  const more = (s.gmail - 1) * 48.5;
  return (
    <Dialog y={326.3 - more / 2} h={303.5 + more} title="Gmail Accounts" sub="Connect as many Gmail accounts as you need - each syncs independently.">
      <Accounts cols={[227.6, 310.6]} rows={[BOX, NOAH_BOX].slice(0, s.gmail)} />
      <At x={24} y={212.5 + more} w={462} h={1} style={{ background: K.line }} />
      <At x={24} y={237.5 + more} h={40} t="connect" className="flex items-center gap-2 rounded-md px-4 text-[14px] leading-5 font-medium whitespace-nowrap" style={{ background: P, color: K.onPri, opacity: s.busy ? 0.6 : 1 }}>
        {s.busy && <Spinning size={16} />}
        Connect Gmail Account
      </At>
    </Dialog>
  );
}

function ImapDialog({ s }: { s: Conn }) {
  const custom = s.preset === 'Custom';
  const up = s.imap ? 144 : 0;
  const label = (x: number, y: number, l: string) => (
    <At x={x} y={y - up} className="text-[14px] leading-[14px] font-medium">
      {l}
    </At>
  );
  const input = (x: number, y: number, w: number, value: string, hint: string, id?: string) => (
    <At x={x} y={y - up} w={w} h={40} t={id} className="flex items-center rounded-md border bg-white px-3 text-[14px] leading-5" style={{ borderColor: id && s.focus === id ? P : EDGE }}>
      {value}
      {id && s.focus === id && <Caret />}
      {!value && <span style={muted}>{hint}</span>}
    </At>
  );
  const fold = (y: number, l: string, open?: boolean) => (
    <At x={24} y={y - up} className="flex items-center gap-1.5 text-[14px] leading-5 whitespace-nowrap" style={muted}>
      <span className="inline-block text-[9px]" style={{ transform: open ? 'rotate(90deg)' : undefined }}>
        ▶
      </span>
      {l}
    </At>
  );
  const h = custom ? 860.4 : 811.5;
  return (
    <Dialog y={(956 - h + up) / 2} h={h - up} title="IMAP / Webmail Connections" sub="Connect email accounts using IMAP credentials. Multiple accounts can be connected.">
      <Accounts cols={[230, 318]} rows={s.imap ? [BILLING_BOX] : []} />
      {!s.imap && (
        <>
          <At x={227} y={166.5} w={56} h={56} className="flex items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
            <Ico d={MAIL} size={26} />
          </At>
          <At x={24} y={234.5} w={462} className="text-center text-[14px] leading-5 font-semibold">
            No IMAP accounts connected.
          </At>
          <At x={181.6} y={270.5} w={146.8} h={36} className="flex items-center justify-center rounded-md border bg-white text-[14px] leading-5 font-medium" style={{ borderColor: EDGE }}>
            Add New Account
          </At>
        </>
      )}
      <At x={24} y={356.5 - up} w={462} h={1} style={{ background: K.line }} />
      <At x={24} y={381.5 - up} className="text-[14px] leading-5 font-medium">
        Add New Account
      </At>
      <At x={24} y={417.5 - up} w={462} className="flex flex-wrap gap-2 text-[12px] leading-[18px]">
        {PRESETS.map((p) => {
          const on = p === s.preset;
          return (
            <span key={p} data-t={`pre-${p}`} className={`flex h-8 items-center rounded-full border px-3 ${on ? 'font-semibold' : ''}`} style={{ borderColor: on ? P : EDGE, background: on ? P : undefined, color: on ? K.onPri : K.muted }}>
              {p}
            </span>
          );
        })}
      </At>
      {label(24, 511, 'Email Address')}
      {input(24, 529.5, 462, s.mail, 'your@email.com', 'mail')}
      {label(24, 591, 'Password')}
      {input(24, 609.5, 462, '•'.repeat(s.pass.length), 'App password', 'pass')}
      {fold(665.5, custom ? 'Server settings' : `Server settings (filled in for ${s.preset})`, custom)}
      {custom ? (
        <>
          {label(24, 707, 'IMAP Host')}
          {input(24, 725.5, 305.3, '', 'imap.example.com')}
          {label(337, 707, 'Port')}
          {input(337, 725.5, 149, '993', '')}
          {label(24, 787, 'Encryption')}
          <At x={24} y={805.5 - up} w={462} h={40} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ borderColor: EDGE }}>
            SSL
            <ChevronDown size={14} />
          </At>
        </>
      ) : (
        <>
          {fold(701.5, 'Sending settings (SMTP) — required to send email from Brightline')}
          <At x={191} y={745.5 - up} w={141.4} h={40} t="test" className="flex items-center justify-center gap-2 rounded-md text-[14px] leading-5 font-medium" style={{ background: K.soft, opacity: s.pass && !s.busy ? 1 : 0.5 }}>
            {s.busy && <Spinning size={14} />}
            {s.tested && <Check size={14} style={{ color: P }} />}
            {s.busy ? 'Testing...' : s.tested ? 'Connected' : 'Test Connection'}
          </At>
          <At x={340.4} y={745.5 - up} w={145.6} h={40} t="save" className="flex items-center justify-center rounded-md text-[14px] leading-5 font-medium" style={{ background: s.tested ? P : K.soft, color: s.tested ? K.onPri : K.muted }}>
            Save Connection
          </At>
        </>
      )}
    </Dialog>
  );
}

const SHARED: Mail[] = [
  EMMA,
  { who: 'Lakeview Hotel', from: 'marketing@lakeviewhotel.com', at: '12 minutes ago', subject: 'Payment sent for INV-0051', to: BILLING_BOX, unread: true },
  { ...LUCAS, to: NOAH_BOX },
  ...MAILS.slice(2, 6),
  { who: 'Cedar & Pine', from: 'hello@cedarandpine.co', at: '8 hours ago', subject: 'Please send a copy of the receipt', to: BILLING_BOX },
  { who: 'Amir Saleh', from: 'amir@salehstudio.com', at: '10 hours ago', subject: 'Friday works for the design review', to: NOAH_BOX },
  ...MAILS.slice(6, 10),
  ...MAILS.slice(11, 13),
  MAILS[14],
  MAILS[15],
];

type Conn = { page: 'settings' | 'emails'; dialog: 'gmail' | 'imap' | null; gmail: number; imap: number; busy: boolean; preset: string; focus: string | null; mail: string; pass: string; tested: boolean; box: string | null; toast: string | null };
const CONN: Conn = { page: 'settings', dialog: null, gmail: 1, imap: 0, busy: false, preset: 'Custom', focus: null, mail: '', pass: '', tested: false, box: null, toast: null };

export function EmailConnectScreen() {
  const { ref, s, cur } = useFilm<Conn>(CONN, { ...CONN, gmail: 2, imap: 1 }, async ({ k, click }, set) => {
    await k.wait(1100);
    // A second Gmail account beside the first.
    await click('manage', { travel: 900 });
    set({ dialog: 'gmail' });
    await k.wait(1000);
    await click('connect', { travel: 600 });
    set({ busy: true });
    await k.wait(1300);
    set({ busy: false, gmail: 2 });
    await k.wait(1500);
    await click('close', { travel: 600 });
    set({ dialog: null });
    await k.wait(500);
    // Then an Outlook inbox over IMAP.
    await click('imap', { travel: 700 });
    set({ dialog: 'imap' });
    await k.wait(1100);
    await click('pre-Outlook', { travel: 650 });
    set({ preset: 'Outlook' });
    await k.wait(600);
    await click('mail', { travel: 500, dx: -120 });
    set({ focus: 'mail' });
    await k.type((mail) => set({ mail }), BILLING_BOX, 38);
    await click('pass', { travel: 400, dx: -120 });
    set({ focus: 'pass' });
    await k.type((pass) => set({ pass }), '************', 45);
    await k.wait(250);
    await click('test', { travel: 550 });
    set({ focus: null, busy: true });
    await k.wait(1200);
    set({ busy: false, tested: true });
    await k.wait(500);
    await click('save', { travel: 450 });
    set({ imap: 1, mail: '', pass: '', tested: false });
    await k.wait(1700);
    await click('close', { travel: 600 });
    set({ dialog: null });
    await k.wait(700);
    // Every account is in the same inbox.
    await click('rail-2', { travel: 900 });
    set({ page: 'emails' });
    await k.wait(1500);
    await click(`box-${BILLING_BOX}`, { travel: 800, dx: -60 });
    set({ box: BILLING_BOX });
    await k.wait(3200);
  });
  const emails = s.page === 'emails';
  return (
    <div ref={ref}>
      <Stage shell="settings" active={emails ? 'Emails' : 'Settings'} crumbs={emails ? ['Emails'] : ['Settings', 'Integrations']} cur={cur}>
        <Rail on={emails ? undefined : 'settings'} />
        {emails ? (
          <>
            <Folders unread={5} boxes={[BOX, NOAH_BOX, BILLING_BOX]} open={s.box} />
            <List open={LUCAS.subject} unread={5} mails={SHARED} />
            <Pane mail={LUCAS} full={0}>
              <Letter who={LUCAS.who} from={LUCAS.from} to={NOAH_BOX} at={LUCAS.at} h={206}>
                {READY}
              </Letter>
            </Pane>
          </>
        ) : (
          <>
            <SettingsNav active="" />
            <Integrations gmail={s.gmail} imap={s.imap} />
          </>
        )}
        {s.dialog === 'gmail' && <GmailDialog s={s} />}
        {s.dialog === 'imap' && <ImapDialog s={s} />}
      </Stage>
    </div>
  );
}

/* ── 4. Labels, filters and the contact's timeline ── */

const TAGGED: Mail[] = [EMMA, MAILS[4], MAILS[8]];

function AssignTags({ open, hot, tag }: { open: boolean; hot: string | null; tag: boolean }) {
  return (
    <>
      <At x={1280} y={121} w={320} h={104} className="z-20 rounded-md border bg-white shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
        <At x={16} y={16} className="text-[14px] leading-5 font-medium">
          Assign Tags
        </At>
        <At x={16} y={48} w={286} h={38} t="select" className="flex items-center justify-between rounded-md border px-3 text-[14px] leading-5 font-medium" style={{ ...line, ...muted }}>
          {tag ? (
            <span className="flex h-6 items-center gap-1.5 rounded-full border px-2 text-[12px]" style={{ ...line, background: K.bg, color: K.fg }}>
              <span className="h-2 w-2 rounded-full" style={{ background: TAG_CHIP.dot }} />
              {TAG}
            </span>
          ) : (
            'Select tags...'
          )}
          <Ico d={DOWN} />
        </At>
      </At>
      {open && (
        <At x={1296} y={212} w={288} h={341} className="z-20 rounded-md border bg-white text-[14px] leading-5 shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
          <span className="flex h-11 items-center gap-2 border-b px-3" style={{ ...line, ...muted }}>
            <Search size={16} />
            Search tags...
          </span>
          <div className="p-1">
            {TAG_LIST.map(([l], i) => (
              <span key={l} data-t={`as-${l}`} className="flex h-8 items-center rounded px-2" style={{ background: (hot ? hot === l : !i) ? HOT : undefined }}>
                {l}
              </span>
            ))}
          </div>
        </At>
      )}
    </>
  );
}

const EMMA_P: Profile = { name: EMMA.who, initials: 'ED', title: 'Marketing Manager', company: 'Northlane', email: EMMA.from, phone: '+1 202 555 0143', location: 'United States', owner: ME, pager: '1 / 12' };
const TODAY = [
  { id: 'reply', kind: 'email' as const, title: `Email sent: Re: ${EMMA.subject}`, by: ME, time: '10:14 AM', ago: 'just now' },
  { id: 'ask', kind: 'email' as const, title: `Email received: ${EMMA.subject}`, by: EMMA.who, time: '10:02 AM', ago: '12 min ago' },
  { id: 'note', kind: 'note' as const, title: 'Note added: Wants to pay the final invoice before launch', by: 'Olivia Reed', time: '09:40 AM', ago: '34 min ago' },
  { id: 'call', kind: 'call' as const, title: 'Call logged · 8 min', by: 'Olivia Reed', time: '09:30 AM', ago: '44 min ago' },
  { id: 'draft', kind: 'email' as const, title: 'Email sent: The second draft is ready', by: ME, time: '08:55 AM', ago: '1 hour ago' },
];
const EARLIER = [
  { id: 'type', kind: 'system' as const, title: 'Contact type changed from Lead to Client', by: ME, time: '03:20 PM', ago: '19 days ago' },
  { id: 'made', kind: 'system' as const, title: 'Contact created', by: 'Olivia Reed', time: '09:16 AM', ago: '19 days ago' },
];
const ALL = TODAY.map((i) => i.id);

type Log = { assign: boolean; list: boolean; hot: string | null; tagged: boolean; filter: boolean; sub: boolean; by: boolean; page: 'emails' | 'contact'; shown: string[]; chip: 'all' | 'email' };
const LOG: Log = { assign: false, list: false, hot: null, tagged: false, filter: false, sub: false, by: false, page: 'emails', shown: ALL.slice(1), chip: 'all' };

export function EmailTimelineScreen() {
  const { ref, s, cur } = useFilm<Log>(LOG, { ...LOG, page: 'contact', shown: ALL }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1000);
    // Label the email.
    await click('tags', { travel: 900 });
    set({ assign: true });
    await k.wait(600);
    await click('select', { travel: 500 });
    set({ list: true });
    await k.wait(500);
    await choose(t, `as-${TAG}`, () => set({ hot: TAG }));
    set({ list: false, hot: null, tagged: true });
    await k.wait(1100);
    set({ assign: false });
    // Then find every email with that label.
    await click('filter', { travel: 900 });
    set({ filter: true });
    await k.wait(600);
    await click('by-Tag', { travel: 600 });
    set({ sub: true });
    await k.wait(500);
    await choose(t, `tag-${TAG}`, () => set({ hot: TAG }));
    set({ by: true, hot: null });
    await k.wait(900);
    set({ filter: false, sub: false });
    await k.wait(1500);
    // The client's record keeps every email on its timeline.
    await click(`rail-${CONTACTS}`, { travel: 900 });
    set({ page: 'contact' });
    await k.wait(1100);
    set({ shown: ALL });
    await k.wait(1900);
    await click('chip-Emails', { travel: 900 });
    set({ chip: 'email' });
    await k.wait(2200);
    await click('chip-All', { travel: 600 });
    set({ chip: 'all' });
    await k.wait(2600);
  });
  const contact = s.page === 'contact';
  return (
    <div ref={ref}>
      <Stage shell="settings" active={contact ? 'Contacts' : 'Emails'} crumbs={[contact ? 'Contacts' : 'Emails']} cur={cur}>
        <Rail on={contact ? CONTACTS : undefined} />
        {contact ? (
          <At x={72} y={73} w={1528} h={883}>
            <ContactPage wrap p={EMMA_P} today={TODAY} earlier={EARLIER} st={{ ...ACT_START, type: 'Client', filter: s.chip, shown: new Set(s.shown) }} />
          </At>
        ) : (
          <>
            <Folders unread={4} />
            <List open={EMMA.subject} read={[EMMA.subject]} unread={s.by ? 1 : 4} total={s.by ? TAGGED.length : 20} mails={s.by ? TAGGED : MAILS} chip={s.by ? TAG_CHIP : null} />
            <Pane mail={EMMA} full={0}>
              <Letter who={EMMA.who} from={EMMA.from} to={BOX} at={EMMA.at} h={ASK_H}>
                {ASK}
              </Letter>
            </Pane>
            {s.assign && <AssignTags open={s.list} hot={s.hot} tag={s.tagged} />}
            {s.filter && <FilterBy sub={s.sub} hot={s.hot} tag={s.by} />}
          </>
        )}
      </Stage>
    </div>
  );
}
