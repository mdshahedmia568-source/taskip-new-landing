'use client';

import type { ReactNode } from 'react';
import { Check, Search, X } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { EASE, P, pa, Stage } from './PortalAppParts';
import { Ico } from './DocAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { ABOUT, Conversation, EMMA, Face, HASH, LOCK, LUCAS, ME, MOTION, NAME, OLIVIA, Rooms, SEARCH, SEND, Thread, type Post, type Room, type View } from './ChatAppScreens';

/*
 * The four steps of the Discussion page, drawn from the live Taskip app (app.taskip.net) at a 1600px
 * wide viewport: the message box with its formatting bar, a project inbox with its message menu, the
 * Taspi panel, and the channel info sheet with Add People. People, channels and messages are samples.
 */

const PROJECT = 'Website Redesign';
const NO_ABOUT = 'No description set for this channel.';
const IDLE: View = { thread: false, hover: null, focus: null };

const CLIP = ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5'];
const PHOTO = ['M15 8h.01', 'M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z', 'M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5', 'M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3'];
const BRAIN = ['M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8', 'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8', 'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5', 'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0', 'M6.5 16a3.5 3.5 0 0 1 0 -7h.5', 'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10'];
const BOLT = ['M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11'];
const ENDLESS = ['M9.828 9.172a4 4 0 1 0 0 5.656a10 10 0 0 0 2.172 -2.828a10 10 0 0 1 2.172 -2.828a4 4 0 1 1 0 5.656a10 10 0 0 1 -2.172 -2.828a10 10 0 0 0 -2.172 -2.828'];
const HISTORY = ['M12 8l0 4l2 2', 'M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5'];
const CLOSE = ['M18 6l-12 12', 'M6 6l12 12'];
const WHATSAPP = ['M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9', 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1'];
const TICK = ['M9 11l3 3l8 -8', 'M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9'];
const BILL = ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 7l1 0', 'M9 13l6 0', 'M13 17l2 0'];
const BARS = ['M3 12m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M9 8m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M15 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M4 20l14 0'];
const MUTE = ['M9.346 5.353c.21 -.129 .428 -.246 .654 -.353a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3m-1 3h-13a4 4 0 0 0 2 -3v-3a6.996 6.996 0 0 1 1.273 -3.707', 'M9 17v1a3 3 0 0 0 6 0v-1', 'M3 3l18 18'];
const PERSON = 'M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0';
const USER_PLUS = [PERSON, 'M16 19h6', 'M19 16v6', 'M6 21v-2a4 4 0 0 1 4 -4h4'];
const USER_MINUS = [PERSON, 'M6 21v-2a4 4 0 0 1 4 -4h4c.348 0 .686 .045 1.009 .128', 'M16 19h6'];

function App({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0" style={{ background: K.bg }}>
      <Rooms made active={active} draft={false} />
      {children}
    </div>
  );
}

/* ── 1. Rich discussions ── */

const HOW = 'Paste this in your site header:';
const SNIPPET = '<script src="/northlane-chat.js"></script>';

const Snippet = ({ code, caret }: { code: string; caret?: boolean }) => (
  <span className="mt-2 flex h-12 items-center rounded-lg px-4 font-mono text-[12.8px] whitespace-pre" style={{ background: '#102C57', color: '#68D2E8' }}>
    {code}
    {caret && <Caret />}
  </span>
);

function Attach({ hot }: { hot: string | null }) {
  return (
    <At x={393} y={761} w={288} h={122} className="z-20 rounded-2xl border bg-white p-2 shadow-lg" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
      {(
        [
          ['Upload files', 'Any file, up to 2 GB each', CLIP],
          ['Photos and videos', 'Opens the picker on media only', PHOTO],
        ] as [string, string, string[]][]
      ).map(([l, sub, d]) => (
        <span key={l} data-t={`attach-${l}`} className="flex h-[53px] items-center gap-3 rounded-xl px-2" style={{ background: hot === l ? '#EEECE8' : undefined }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: K.soft, ...muted }}>
            <Ico d={d} size={18} />
          </span>
          <span>
            <span className="block text-[14px] leading-5 font-medium">{l}</span>
            <span className="block text-[12px] leading-[18px]" style={muted}>
              {sub}
            </span>
          </span>
        </span>
      ))}
    </At>
  );
}

type Rich = { bar: boolean; on: string[]; bold: string; code: string | null; attach: boolean; hot: string | null; focus: string | null; posts: number };
const RICH: Rich = { bar: false, on: ['text'], bold: '', code: null, attach: false, hot: null, focus: null, posts: 2 };
const RICH_POSTS: Post[] = [
  { who: LUCAS, at: '10:02 AM', text: 'Hi Emma! The chat box for your site is ready.' },
  { who: EMMA, at: '10:06 AM', text: 'Great! How do I add it?' },
  {
    who: ME,
    at: '10:08 AM',
    more: 56,
    text: (
      <span className="block" style={{ width: 1130 }}>
        <b>{HOW}</b>
        <Snippet code={SNIPPET} />
      </span>
    ),
  },
  { who: EMMA, at: '10:15 AM', text: 'Added it, and it works. Thank you!' },
];

export function ChatRichScreen() {
  const { ref, s, cur } = useFilm<Rich>(RICH, { ...RICH, bar: true, posts: 4 }, async ({ k, click, point }, set) => {
    await k.wait(1200);
    await click('msg-text', { travel: 900 });
    set({ bar: true, focus: 'msg' });
    await k.wait(700);
    await click('tool-bold', { travel: 600 });
    set({ on: ['bold', 'text'] });
    await k.wait(250);
    await k.type((bold) => set({ bold }), HOW, 34);
    await k.wait(300);
    await click('tool-code', { travel: 600 });
    set({ on: ['code'], code: '' });
    await k.wait(300);
    await k.type((code) => set({ code }), SNIPPET, 28);
    await k.wait(500);
    // Files, photos and videos go in the same box.
    await click('msg-plus', { travel: 700 });
    set({ attach: true });
    await k.wait(500);
    await point('attach-Upload files', 700);
    set({ hot: 'Upload files' });
    await k.wait(500);
    await point('attach-Photos and videos', 500);
    set({ hot: 'Photos and videos' });
    await k.wait(800);
    await click('msg-plus', { travel: 500 });
    set({ attach: false, hot: null });
    await k.wait(300);
    await click('send', { travel: 900 });
    set({ bold: '', code: null, on: ['text'], focus: null, posts: 3 });
    await k.wait(1700);
    set({ posts: 4 });
    await k.wait(3000);
  });
  const room: Room = { name: NAME, about: ABOUT, people: [ME, OLIVIA, LUCAS, EMMA], online: 4, joined: [[LUCAS, '09:09 AM'], [EMMA, '09:10 AM']], posts: RICH_POSTS.slice(0, s.posts) };
  const value = s.bold ? (
    <>
      <b>{s.bold}</b>
      {s.code !== null && <Snippet code={s.code} caret={s.focus === 'msg'} />}
    </>
  ) : null;
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <App active={NAME}>
          <Conversation r={room} s={{ ...IDLE, focus: s.focus, bar: { open: s.bar, on: s.on, more: s.code === null ? 0 : 79 } }} value={value} />
          {s.attach && <Attach hot={s.hot} />}
        </App>
      </Stage>
    </div>
  );
}

/* ── 2. Every conversation organized ── */

const LAUNCH: Post = { who: ME, at: '09:20 AM', text: 'The launch is set for Friday at 10 AM.' };
const INBOX: Room = {
  name: PROJECT,
  about: NO_ABOUT,
  lock: true,
  people: [ME, OLIVIA, EMMA],
  online: 3,
  joined: [
    [OLIVIA, '09:04 AM'],
    [EMMA, '09:10 AM'],
  ],
  posts: [LAUNCH, { who: OLIVIA, at: '09:32 AM', text: 'The last pages are in review now.' }],
};
const PRIVATE_NOTE = 'Hi Emma! Can we talk for 10 minutes today?';

type Tidy = { room: string; thread: boolean; hover: number | null; menu: boolean; hot: string | null; tab: string; focus: string | null; text: string; sent: number };
const TIDY: Tidy = { room: PROJECT, thread: false, hover: null, menu: false, hot: null, tab: 'Messages', focus: null, text: '', sent: 0 };

export function ChatTidyScreen() {
  const { ref, s, cur } = useFilm<Tidy>(TIDY, { ...TIDY, room: EMMA, sent: 2 }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1300);
    // The answers to a message stay in its thread.
    await point('post-0', 800);
    set({ hover: 0 });
    await k.wait(500);
    await click('thread', { travel: 700 });
    set({ thread: true });
    await k.wait(2200);
    await click('thread-close', { travel: 700 });
    set({ thread: false, hover: null });
    await k.wait(400);
    // Pin what everyone needs to find again.
    await point('post-0', 700);
    set({ hover: 0 });
    await k.wait(400);
    await click('thread-more', { travel: 700 });
    set({ menu: true });
    await k.wait(500);
    await choose(t, 'menu-Pin Message', () => set({ hot: 'Pin Message' }));
    set({ menu: false, hot: null, hover: null });
    await k.wait(600);
    await click('tab-Pins', { travel: 800 });
    set({ tab: 'Pins' });
    await k.wait(2000);
    // A private word with one person.
    await click(`dm-${EMMA}`, { travel: 800 });
    set({ room: EMMA, tab: 'Messages' });
    await k.wait(800);
    await click('msg', { travel: 700, dx: -300, dy: -20 });
    set({ focus: 'msg' });
    await k.type((text) => set({ text }), PRIVATE_NOTE, 30);
    await k.wait(300);
    await click('send', { travel: 800 });
    set({ focus: null, text: '', sent: 1 });
    await k.wait(1400);
    set({ sent: 2 });
    await k.wait(3000);
  });
  const dm: Room = {
    name: EMMA,
    about: '',
    dm: true,
    people: [ME, EMMA],
    online: 2,
    joined: [],
    posts: [
      { who: ME, at: '10:24 AM', text: PRIVATE_NOTE },
      { who: EMMA, at: '10:26 AM', text: 'Yes, 3 PM is good for me.' },
    ].slice(0, s.sent),
  };
  const room = s.room === EMMA ? dm : INBOX;
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <App active={room.name}>
          <Conversation key={room.name} r={room} s={{ thread: s.thread, hover: s.hover, focus: s.focus, tab: s.tab, menu: { open: s.menu, hot: s.hot } }} value={s.text}>
            {s.tab === 'Pins' && (
              <At x={368} y={194} w={1220} h={50} style={{ animation: 'svc-in .3s ease-out' }}>
                <At x={16} y={6}>
                  <Face who={ME} size={36} />
                </At>
                <At x={64} y={4} className="text-[14px] leading-[19px] font-semibold whitespace-nowrap">
                  {ME}
                  <span className="ml-2 text-[10px] font-normal" style={muted}>
                    {LAUNCH.at}
                  </span>
                </At>
                <At x={64} y={25} className="text-[14px] leading-[21px] whitespace-nowrap">
                  {LAUNCH.text}
                </At>
              </At>
            )}
          </Conversation>
          {s.thread && <Thread of={LAUNCH} s={{ focus: null, reply: '' }} room={PROJECT} answers={[{ who: EMMA, at: '09:26 AM', text: 'Friday works for us.' }, { who: OLIVIA, at: '09:28 AM', text: 'I will test the forms on Thursday.' }]} />}
        </App>
      </Stage>
    </div>
  );
}

/* ── 3. Taspi ── */

const AI_POSTS: Post[] = [
  { who: OLIVIA, at: '09:12 AM', text: 'The new homepage is on the test site.' },
  { who: EMMA, at: '09:30 AM', text: 'We love it. The homepage is approved!' },
  { who: LUCAS, at: '09:41 AM', text: 'We still need your logo file for the footer.' },
  { who: EMMA, at: '10:05 AM', text: 'Can we go live on Friday at 10 AM?' },
];
const ASK_1 = 'Summarize Northlane Website and write a reply to Emma';
const SUM = ['The homepage is approved.', 'Emma wants to go live on Friday at 10 AM.', 'We still need the logo file.'];
const REPLY_1 = 'Friday at 10 AM works for us. Please send the logo file before that so we can finish the footer.';
const ASK_2 = 'Make it shorter and more friendly';
const REPLY_2 = 'Friday at 10 AM is perfect! Could you send us the logo before then?';

export type Talk = { open: boolean; typed: string; focus: string | null; step: number; draft: string; sent: boolean };
export const TALK: Talk = { open: false, typed: '', focus: null, step: 0, draft: '', sent: false };

const SUGGEST: [string, string[], string, string][] = [
  ['Send WhatsApp', WHATSAPP, '#DCFCE7', '#16A34A'],
  ['Add team member', TICK, '#DBEAFE', '#2563EB'],
  ['Show unpaid invoices', BILL, '#EDE9FE', '#7C3AED'],
  ['Pipeline report', BARS, '#E0E7FF', '#4F46E5'],
];

export function Said({ children }: { children: string }) {
  return (
    <div className="flex justify-end" style={{ animation: 'svc-in .3s ease-out' }}>
      <p className="max-w-[290px] rounded-2xl rounded-br-md px-3.5 py-2 text-[13px] leading-[19.5px]" style={{ background: '#3B82F6', color: '#fff' }}>
        {children}
      </p>
    </div>
  );
}

export function Answer({ busy, doing, children }: { busy: boolean; doing: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2" style={{ animation: 'svc-in .3s ease-out' }}>
      <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
        <Ico d={BRAIN} size={14} />
      </span>
      <div className="max-w-[330px] rounded-2xl px-3.5 py-2.5 text-[13px] leading-[19.5px]" style={{ background: K.soft }}>
        {busy ? (
          <span className="flex items-center gap-1.5 text-[11.5px]" style={muted}>
            <Spinner size={11} className="text-[#2563EB]" /> {doing}
          </span>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

/** `talk` replaces the messages, for another page's question. */
export function Taspi({ s, talk }: { s: Talk; talk?: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.2)', animation: 'svc-fade .25s ease-out' }} />
      <At x={1180} y={0} w={420} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, animation: `ch-sheet .4s ${EASE}` }}>
        <At x={0} y={0} w={419} h={70} className="border-b" style={line}>
          <At x={16} y={18} w={32} h={32} className="flex items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
            <Ico d={BRAIN} />
          </At>
          <At x={60} y={16} className="text-[14px] leading-5 font-semibold">
            Taspi
          </At>
          <At x={60} y={36} className="flex items-center gap-1 text-[11px] leading-[16.5px] whitespace-nowrap" style={muted}>
            AI Agent ·
            <span className="flex items-center" style={{ color: K.info }}>
              <Ico d={BOLT} size={12} />
              <b style={{ color: K.fg }}>12/</b>
              <Ico d={ENDLESS} size={14} />
            </span>
          </At>
          <At x={343} y={26} style={muted}>
            <Ico d={HISTORY} />
          </At>
          <At x={379} y={26} t="ai-close" style={muted}>
            <Ico d={CLOSE} />
          </At>
        </At>
        {!s.step && (
          <>
            <At x={182} y={307} w={56} h={56} className="flex items-center justify-center rounded-full" style={{ background: K.infoBg, color: K.info }}>
              <Ico d={BRAIN} size={28} />
              <span className="absolute h-3.5 w-3.5 rounded-full border-2" style={{ right: 0, bottom: 0, background: '#21C45D', borderColor: K.bg }} />
            </At>
            <At x={41} y={379} w={339} className="text-center text-[14px] leading-[19px] font-semibold">
              Morning, Noah! What are we working on?
            </At>
            <At x={41} y={404} w={339} className="text-center text-[11.5px] leading-[18.7px]" style={muted}>
              I can handle invoices, tasks, leads, tickets, reports &amp; more — just ask.
            </At>
            {SUGGEST.map(([l, d, bg, ink], i) => (
              <At key={l} x={41 + (i % 2) * 173.5} y={462 + (i >> 1) * 58} w={165.5} h={50} className="flex items-center gap-2.5 rounded-xl border px-3 text-[11px] leading-[13.75px] font-medium shadow-sm" style={{ ...line, ...muted }}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: bg, color: ink }}>
                  <Ico d={d} size={14} />
                </span>
                {l}
              </At>
            ))}
          </>
        )}
        {!!s.step && (
          <div className="absolute flex flex-col gap-4" style={{ left: 16, right: 16, bottom: 165 }}>
            {talk ?? (
              <>
                <Said>{ASK_1}</Said>
                <Answer busy={s.step === 1} doing="Reading the channel…">
                  {SUM.map((l) => (
                    <span key={l} className="flex gap-2">
                      <span>•</span>
                      {l}
                    </span>
                  ))}
                  <span className="mt-2 block font-semibold">Reply to Emma</span>
                  {REPLY_1}
                </Answer>
                {s.step > 2 && <Said>{ASK_2}</Said>}
                {s.step > 2 && <Answer busy={s.step === 3} doing="Rewriting the reply…">{REPLY_2}</Answer>}
              </>
            )}
          </div>
        )}
        <At x={0} y={807} w={419} h={149} className="border-t" style={line}>
          <At x={193} y={7} w={32} h={4} className="rounded-full" style={{ background: K.soft }} />
          <At x={16} y={17} w={387} h={120} t="ask" className="rounded-xl border" style={{ ...line, background: K.soft }}>
            <div className="absolute text-[13px] leading-[19.5px]" style={{ left: 12, right: 12, top: 10 }}>
              {s.typed}
              {s.focus === 'ask' && <Caret />}
              {!s.typed && <span style={muted}>Ask anything…</span>}
            </div>
            <At x={12} y={86} className="text-[10px] leading-[15px]" style={muted}>
              Shift+Enter for newline
            </At>
            <At x={341} y={78} w={32} h={32} t="ask-send" className="flex items-center justify-center rounded-lg" style={{ background: '#3C83F6', color: '#fff', opacity: s.typed ? 1 : 0.4 }}>
              <Ico d={SEND} size={14} />
            </At>
          </At>
        </At>
      </At>
    </>
  );
}

export function ChatTaspiScreen() {
  const { ref, s, cur } = useFilm<Talk>(TALK, { ...TALK, open: true, step: 4 }, async ({ k, click }, set) => {
    await k.wait(1400);
    await click('taspi', { travel: 900 });
    set({ open: true });
    await k.wait(1000);
    await click('ask', { travel: 700, dx: -80, dy: -30 });
    set({ focus: 'ask' });
    await k.type((typed) => set({ typed }), ASK_1, 32);
    await k.wait(250);
    await click('ask-send', { travel: 550 });
    set({ typed: '', step: 1 });
    await k.wait(1500);
    set({ step: 2 });
    await k.wait(2800);
    await k.type((typed) => set({ typed }), ASK_2, 36);
    await k.wait(250);
    await click('ask-send', { travel: 100 });
    set({ typed: '', step: 3 });
    await k.wait(1200);
    set({ step: 4 });
    await k.wait(2000);
    await click('ai-close', { travel: 800 });
    set({ open: false, focus: null });
    await k.wait(500);
    // The better reply goes into the channel.
    await click('msg', { travel: 700, dx: -300, dy: -20 });
    set({ focus: 'msg' });
    await k.wait(400);
    set({ draft: REPLY_2 });
    await k.wait(900);
    await click('send', { travel: 800 });
    set({ focus: null, draft: '', sent: true });
    await k.wait(3000);
  });
  const room: Room = { name: NAME, about: ABOUT, people: [ME, OLIVIA, LUCAS, EMMA], online: 4, joined: [[EMMA, '09:10 AM']], posts: s.sent ? [...AI_POSTS, { who: ME, at: '10:09 AM', text: REPLY_2 }] : AI_POSTS };
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <App active={NAME}>
          <Conversation r={room} s={{ ...IDLE, focus: s.focus }} value={s.draft} />
        </App>
        <At x={1363} y={18} w={36} h={36} t="taspi" />
        {s.open && <Taspi s={s} />}
      </Stage>
    </div>
  );
}

/* ── 4. Channel control ── */

const PEOPLE: [string, 'Member' | 'Client' | 'Admin'][] = [
  [LUCAS, 'Member'],
  [EMMA, 'Client'],
  ['Grace Miller', 'Client'],
  ['Daniel Price', 'Member'],
];
const BADGE = {
  Member: { background: K.soft, color: K.muted },
  Client: { background: K.warnBg, color: K.warn },
  Admin: { background: 'rgba(239,68,68,.2)', color: K.danger },
};

type Ctrl = { room: string; info: boolean; tab: string; add: boolean; who: string; hot: string | null; picked: boolean; added: boolean };
const CTRL: Ctrl = { room: 'General', info: false, tab: 'About Channel', add: false, who: 'All', hot: null, picked: false, added: false };

function Info({ r, s }: { r: Room; s: Ctrl }) {
  const roles: [string, string][] = [
    [ME, 'Admin'],
    [OLIVIA, 'Admin'],
    ...(r.lock ? [] : ([[LUCAS, 'Member']] as [string, string][])),
    ...(s.added ? ([[EMMA, 'Client']] as [string, string][]) : []),
  ];
  const facts: [string, ReactNode, number, number][] = [
    ['Title', <span key="t" className="font-medium" style={{ color: K.fg }}>{r.name}</span>, 0, 72],
    [
      'Type',
      <span key="y" className="flex items-center gap-1.5">
        <Ico d={r.lock ? LOCK : HASH} size={14} />
        {r.lock ? 'Private — only invited members can see and join' : 'Public — anyone in the workspace can join'}
      </span>,
      72,
      72,
    ],
    ['Description', r.about, 144, 73.5],
    ['Created By', `${ME} on December 1, 2026`, 217.5, 70],
  ];
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .3s ease-out' }} />
      <At x={1040} y={0} w={560} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, animation: `ch-sheet .4s ${EASE}` }}>
        <At x={527} y={16} t="info-close">
          <X size={16} strokeWidth={2} />
        </At>
        <At x={24} y={24} className="flex items-center gap-1.5 text-[14px] leading-5 font-semibold whitespace-nowrap">
          <span style={muted}>
            <Ico d={r.lock ? LOCK : HASH} size={14} />
          </span>
          {r.name}
          {r.lock && (
            <span className="rounded-full px-2 text-[9.5px] leading-[18px] font-bold tracking-[.04em] uppercase" style={{ background: K.soft, ...muted }}>
              Private
            </span>
          )}
        </At>
        <At x={24} y={48} className="text-[11px] leading-[16.5px]" style={muted}>
          Manage settings, members, and info for this channel.
        </At>
        <At x={24} y={104.5} w={511} h={29} className="flex border-b text-[12px] font-semibold" style={line}>
          {['About Channel', 'Members'].map((l) => (
            <span key={l} data-t={`info-${l}`} className="flex h-7 items-center gap-1.5 border-b-2 px-3" style={{ borderColor: l === s.tab ? P : 'transparent', color: l === s.tab ? P : K.muted }}>
              {l}
              {l === 'Members' && (
                <span className="rounded-full border px-[7px] text-[10px] leading-[22px]" style={{ ...line, background: K.soft, ...muted }}>
                  {roles.length}
                </span>
              )}
            </span>
          ))}
        </At>
        {s.tab === 'About Channel' ? (
          <At x={24} y={157.5} w={511} h={357.5} className="rounded-lg border" style={{ ...line, background: 'rgba(242,241,237,.5)' }}>
            {facts.map(([l, v, y, h]) => (
              <At key={l} x={0} y={y} w={509} h={h} className="border-b px-4 pt-4 text-[12px] leading-[18px]" style={{ ...line, ...muted }}>
                <span className="mb-1.5 block text-[10px] leading-[15px] font-bold tracking-[.05em] uppercase">{l}</span>
                {v}
              </At>
            ))}
            <At x={16} y={309} style={muted}>
              <Ico d={MUTE} size={24} />
            </At>
            <At x={52} y={303} className="text-[12px] leading-[18px] font-medium whitespace-nowrap">
              Mute Notifications
              <span className="mt-0.5 block text-[10px] leading-[15px] font-normal" style={muted}>
                Silence notifications from this channel — mentions still notify you
              </span>
            </At>
            <At x={462} y={311} className="rounded px-2 text-[10px] leading-[19px] font-semibold" style={{ background: K.soft, ...muted }}>
              Off
            </At>
          </At>
        ) : (
          <>
            <At x={24} y={157.5} w={r.lock ? 463 : 511} h={40} className="flex items-center gap-2 rounded-md border bg-white px-3 text-[12px] shadow-sm" style={{ ...line, ...muted }}>
              <Ico d={SEARCH} />
              Find Member
            </At>
            {r.lock && (
              <At x={495} y={157.5} w={40} h={40} t="add-people" className="flex items-center justify-center rounded-md border bg-white" style={{ ...line, ...muted }}>
                <Ico d={USER_PLUS} />
              </At>
            )}
            {roles.map(([who, role], i) => (
              <At key={who} x={24} y={213.5 + i * 56.5} w={511} h={44.5} className={i < roles.length - 1 ? 'border-b' : ''} style={{ ...line, animation: who === EMMA ? 'svc-in .35s ease-out' : undefined }}>
                <At x={0} y={8}>
                  <Face who={who} size={28} on />
                </At>
                <At x={38} y={6} className="text-[12px] leading-[18px] font-semibold whitespace-nowrap">
                  {who}
                  <span className="block text-[9px] leading-[13.5px] font-normal tracking-[.05em] uppercase" style={muted}>
                    {role}
                  </span>
                </At>
                {r.lock && who !== ME && (
                  <At x={483} y={8} w={28} h={28} className="flex items-center justify-center rounded-lg border shadow-sm" style={{ ...line, ...muted }}>
                    <Ico d={USER_MINUS} />
                  </At>
                )}
              </At>
            ))}
          </>
        )}
      </At>
    </>
  );
}

function AddPeople({ s, room }: { s: Ctrl; room: string }) {
  const list = PEOPLE.filter(([, role]) => s.who === 'All' || role === (s.who === 'Clients' ? 'Client' : 'Member'));
  const more = s.picked ? 68.5 : 0;
  return (
    <>
      <div className="absolute inset-0 z-40" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }} />
      <At x={535} y={189.5 - more / 2} w={530} h={577 + more} className="z-40 rounded-lg border shadow-xl" style={{ ...line, background: K.bg, animation: 'svc-pop .2s ease-out' }}>
        <X size={16} strokeWidth={2} className="absolute" style={{ left: 496, top: 16 }} />
        <At x={24} y={22} className="text-[14px] leading-[18px] font-semibold whitespace-nowrap">
          Add People to #{room}
        </At>
        <At x={24} y={48} className="text-[11px] leading-[16.5px] whitespace-nowrap" style={muted}>
          Select members from the workspace to add them to this channel.
        </At>
        {s.picked && (
          <At x={24} y={88.5} w={480} h={44.5} className="flex items-center rounded-lg border px-2" style={{ ...line, background: K.soft }}>
            <span className="flex h-[26px] items-center gap-1.5 rounded-full border px-1.5 text-[11px] font-medium shadow-sm" style={{ ...line, background: K.bg, animation: 'svc-pop .2s ease-out' }}>
              <Face who={EMMA} size={16} />
              {EMMA}
              <span style={muted}>
                <Ico d={CLOSE} size={12} />
              </span>
            </span>
          </At>
        )}
        <At x={24} y={88.5 + more} className="text-[12px] leading-[18px] font-semibold">
          Select Members
        </At>
        <At x={24} y={114.5 + more} w={480} h={372.5} className="overflow-hidden rounded-lg border" style={line}>
          <At x={12} y={10} className="flex gap-1.5 text-[11px] leading-[24.5px] font-semibold">
            {['All', 'Members', 'Clients'].map((l) => (
              <span key={l} data-t={`who-${l}`} className="rounded-full px-3" style={l === s.who ? { background: P, color: K.onPri } : { background: K.soft, ...muted }}>
                {l}
              </span>
            ))}
          </At>
          <At x={0} y={35} w={478} h={336} className="rounded-md bg-white">
            <At x={12} y={0} h={36} className="flex items-center gap-2 text-[12px]" style={muted}>
              <Search size={16} strokeWidth={2} />
              Search people...
            </At>
            {list.map(([who, role], i) => (
              <At key={who} x={4} y={40 + i * 36} w={466} h={36} t={`pick-${who}`} className="flex items-center gap-2.5 rounded-md px-3 text-[12px] font-medium" style={{ background: who === (s.hot ?? list[0][0]) || (s.picked && who === EMMA) ? '#EEECE8' : undefined }}>
                <Face who={who} size={20} />
                <span className="flex items-center gap-1.5">
                  {who}
                  <span className="rounded-full px-1.5 text-[8px] leading-[14px]" style={BADGE[role]}>
                    {role}
                  </span>
                </span>
                {s.picked && who === EMMA && <Check size={16} strokeWidth={2} className="ml-auto" style={{ color: P }} />}
              </At>
            ))}
          </At>
        </At>
        <At x={24} y={511 + more} w={235} h={40} className="flex items-center justify-center rounded-md border bg-white text-[12px] font-medium" style={line}>
          Cancel
        </At>
        <At x={271} y={511 + more} w={233} h={40} t="add-go" className="flex items-center justify-center rounded-md text-[12px] font-medium" style={{ background: s.picked ? P : pa(50), color: K.onPri }}>
          {s.picked ? 'Add 1 Person' : 'Add'}
        </At>
      </At>
    </>
  );
}

export function ChatControlScreen() {
  const { ref, s, cur } = useFilm<Ctrl>(CTRL, { ...CTRL, room: PROJECT, info: true, tab: 'Members', added: true }, async (t, set) => {
    const { k, click } = t;
    await k.wait(1200);
    // A public channel.
    await click('info', { travel: 900 });
    set({ info: true });
    await k.wait(2000);
    await click('info-close', { travel: 600 });
    set({ info: false });
    await k.wait(400);
    // A private one, for invited people only.
    await click(`room-${PROJECT}`, { travel: 900 });
    set({ room: PROJECT });
    await k.wait(800);
    await click('info', { travel: 900 });
    set({ info: true });
    await k.wait(2000);
    await click('info-Members', { travel: 700 });
    set({ tab: 'Members' });
    await k.wait(900);
    await click('add-people', { travel: 800 });
    set({ add: true });
    await k.wait(900);
    await click('who-Clients', { travel: 700 });
    set({ who: 'Clients' });
    await k.wait(600);
    await choose(t, `pick-${EMMA}`, () => set({ hot: EMMA }));
    set({ picked: true });
    await k.wait(800);
    await click('add-go', { travel: 700 });
    set({ add: false, added: true });
    await k.wait(3200);
  });
  const room: Room =
    s.room === PROJECT
      ? { ...INBOX, people: s.added ? [ME, OLIVIA, EMMA] : [ME, OLIVIA], online: s.added ? 3 : 2, joined: [[OLIVIA, '09:04 AM']] }
      : {
          name: 'General',
          about: NO_ABOUT,
          people: [ME, OLIVIA, LUCAS],
          online: 3,
          joined: [
            [OLIVIA, '09:02 AM'],
            [LUCAS, '09:02 AM'],
          ],
          posts: [{ who: OLIVIA, at: '09:44 AM', text: 'Good morning! The team call is at 11 AM.' }],
        };
  return (
    <div ref={ref}>
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <App active={room.name}>
          <Conversation key={room.name} r={room} s={IDLE} />
        </App>
        {s.info && <Info r={room} s={s} />}
        {s.add && <AddPeople s={s} room={PROJECT} />}
      </Stage>
    </div>
  );
}
