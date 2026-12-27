'use client';

import type { CSSProperties, ReactNode } from 'react';
import { AlignCenter, AlignLeft, AlignRight, Bold, Code, Heading1, Heading2, Heading3, Italic, Link, List, ListOrdered, Maximize, Paperclip, Pilcrow, Smile, Strikethrough, Underline, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, K, type IconT } from './ServiceAppScreens';
import { EASE, P, pa, Stage } from './PortalAppParts';
import { POP } from './ProjectAppScreens';
import { Ico } from './DocAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';

/*
 * Discussion hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * Discussions page, its Create A New Channel sheet, the mention list, a message's quick actions and
 * the Thread panel. People, channels and messages are samples.
 */

/* ── Icons the app uses ── */

const SEARCH = ['M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'];
const COMPOSE = ['M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4', 'M16 19h6', 'M19 16v6'];
const PENCIL = COMPOSE.slice(0, 2);
const PLUS = ['M12 5l0 14', 'M5 12l14 0'];
const THREADS = ['M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10', 'M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2'];
const CLOCK = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'];
const HASH = ['M5 9l14 0', 'M5 15l14 0', 'M11 4l-4 16', 'M17 4l-4 16'];
const INBOX = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 13h3l3 3h4l3 -3h3'];
const DENSITY = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 14m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z'];
const SOUND = ['M15 8a5 5 0 0 1 0 8', 'M17.7 5a9 9 0 0 1 0 14', 'M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5'];
const INFO = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 9h.01', 'M11 12h1v4h1'];
const MESSAGES = ['M8 9h8', 'M8 13h6', 'M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z'];
const CLIP = ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5'];
const PIN = ['M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4', 'M9 15l-4.5 4.5', 'M14.5 4l5.5 5.5'];
const SMILE = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0'];
const REPLY = ['M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1'];
const FORWARD = ['M15 14l4 -4l-4 -4', 'M19 10h-11a4 4 0 1 0 0 8h1'];
const MORE = [5, 12, 19].map((x) => `M${x} 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`);
const FULL = ['M4 8v-2a2 2 0 0 1 2 -2h2', 'M4 16v2a2 2 0 0 0 2 2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M16 20h2a2 2 0 0 0 2 -2v-2'];
const TEXT = ['M3 7v-2h13v2', 'M10 5v14', 'M12 19h-4', 'M15 13v-1h6v1', 'M18 12v7', 'M17 19h2'];
const AT = ['M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M16 12v1.5a2.5 2.5 0 0 0 5 0v-1.5a9 9 0 1 0 -5.5 8.28'];
const MIC = ['M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z', 'M5 10a7 7 0 0 0 14 0', 'M8 21l8 0', 'M12 17l0 4'];
const BELL = ['M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6', 'M9 17v1a3 3 0 0 0 6 0v-1'];
const SEND = ['M10 14l11 -11', 'M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5'];
const JOINED = ['M15 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2', 'M21 12h-13l3 -3', 'M11 15l-3 -3'];
const PEOPLE = ['M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2', 'M16 3.13a4 4 0 0 1 0 7.75', 'M21 21v-2a4 4 0 0 0 -3 -3.85'];

/* ── Samples ── */

const ME = 'Noah Kim';
const OLIVIA = 'Olivia Reed';
const LUCAS = 'Lucas Hart';
const EMMA = 'Emma Davis';
const NAME = 'Northlane Website';
const ABOUT = 'Design and build with the Northlane team.';

type Post = { who: string; at: string; text: ReactNode };
type Room = { name: string; about: string; people: string[]; online: number; joined: [string, string][]; posts: Post[] };
const GENERAL: Room = {
  name: 'General',
  about: 'No description set for this channel.',
  people: [ME, OLIVIA, LUCAS],
  online: 3,
  joined: [
    [ME, '09:01 AM'],
    [OLIVIA, '09:02 AM'],
    [LUCAS, '09:02 AM'],
  ],
  posts: [
    { who: LUCAS, at: '09:40 AM', text: 'Good morning! The Northlane build is on the test site.' },
    { who: OLIVIA, at: '09:44 AM', text: 'Great, I will check the pages before lunch.' },
  ],
};

/* ── Small pieces ── */

const INK: Record<string, [string, string, string]> = {
  N: ['#ECFEFA', '#C6FAEE', '#0C9777'],
  O: ['#FFF7ED', '#FFEDD5', '#9A5B13'],
  L: ['#F0FDF4', '#DCFCE7', '#15803D'],
  E: ['#FEFCE8', '#FEF9C3', '#8A6410'],
};

function Face({ who, size, on, ring }: { who: string; size: number; on?: boolean; ring?: boolean }) {
  const [bg, edge, ink] = INK[who[0]];
  const dot = size > 30 ? 10 : 8;
  return (
    <span className="relative flex shrink-0 items-center justify-center rounded-full border text-[8px] font-bold" style={{ width: size, height: size, background: bg, borderColor: ring ? '#fff' : edge, color: ink }}>
      {who[0]}
      {on && <span className="absolute -right-px -bottom-px rounded-full" style={{ width: dot, height: dot, background: '#21C45D', border: `${size > 30 ? 2 : 1}px solid ${size > 30 ? '#fff' : K.bg}` }} />}
    </span>
  );
}

const Mention = ({ who }: { who: string }) => (
  <span className="rounded-md px-1 py-0.5 font-medium" style={{ color: '#3C83F6', background: 'rgba(60,131,246,.15)' }}>
    @{who}
  </span>
);

const Radio = ({ on, edge }: { on?: boolean; edge?: boolean }) => (
  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: on && edge ? P : K.line }}>
    {on && <span className="h-2.5 w-2.5 rounded-full" style={{ background: P }} />}
  </span>
);

/* ── The list of conversations ── */

function Rooms({ made, active, draft }: { made: boolean; active: string; draft: boolean }) {
  const channels = ['General', ...(made ? [NAME] : []), 'Design team'];
  const inboxes = ['Website Redesign', 'Brand Identity'];
  const y1 = 267 + channels.length * 31 + 6;
  const y2 = y1 + 26 + inboxes.length * 31 + 6;
  const head = (y: number, l: string, n?: number) => (
    <At x={92} y={y} w={260} className="flex justify-between text-[12px] leading-[18px] tracking-[.02em]">
      {l}
      <span className="text-[10px] font-semibold" style={muted}>
        {n}
      </span>
    </At>
  );
  const row = (y: number, l: string, d: string[], ink: string) => {
    const on = l === active;
    return (
      <At key={l} x={92} y={y} w={268} h={25} className={`flex items-center gap-2 rounded-md px-1.5 text-[14px] ${on ? 'font-semibold shadow-sm' : ''}`} style={{ background: on ? '#fff' : undefined, color: on ? K.fg : 'rgba(49,46,43,.9)', animation: l === NAME ? 'svc-in .35s ease-out' : undefined }}>
        <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: on ? pa(10) : undefined, color: on ? P : ink }}>
          <Ico d={d} size={14} />
        </span>
        <span className="flex-1">{l}</span>
        {on && draft && (
          <span style={{ color: K.warn }}>
            <Ico d={PENCIL} size={12} />
          </span>
        )}
      </At>
    );
  };
  return (
    <>
      <At x={84} y={88} className="text-[16px] leading-6 font-semibold">
        Discussion
      </At>
      {[SEARCH, COMPOSE, PLUS].map((d, i) => (
        <At key={i} x={280 + i * 28} y={92} t={i === 2 ? 'add' : undefined} style={muted}>
          <Ico d={d} />
        </At>
      ))}
      <At x={74} y={127} w={290} h={1} style={{ background: K.line }} />
      {(
        [
          ['All', 80, 30],
          ['Unread', 118, 47],
          ['Channels', 172, 58],
          ['DMs', 238, 32],
        ] as [string, number, number][]
      ).map(([l, x, w], i) => (
        <At key={l} x={x} y={133} w={w} h={24} className="flex items-center justify-center rounded-md text-[11px] font-semibold" style={i ? muted : { background: P, color: K.onPri }}>
          {l}
        </At>
      ))}
      <At x={74} y={161} w={290} h={1} style={{ background: K.line }} />
      {(
        [
          ['Threads', THREADS],
          ['Later', CLOCK],
        ] as [string, string[]][]
      ).map(([l, d], i) => (
        <At key={l} x={88} y={170 + i * 31} className="flex items-center gap-2 text-[14px] leading-[21px]" style={muted}>
          <Ico d={d} />
          {l}
        </At>
      ))}
      <At x={84} y={232} w={272} h={1} style={{ background: K.line }} />
      {head(241, 'Channels', channels.length)}
      {channels.map((l, i) => row(267 + i * 31, l, HASH, K.muted))}
      {head(y1, 'Project Inboxes', inboxes.length)}
      {inboxes.map((l, i) => row(y1 + 26 + i * 31, l, INBOX, K.warn))}
      {head(y2, 'Direct Messages', 4)}
      {[OLIVIA, LUCAS, EMMA, ME].map((who, i) => (
        <At key={who} x={98} y={y2 + 28 + i * 34} className="flex items-center gap-2 text-[14px] leading-[21px]" style={{ color: 'rgba(49,46,43,.9)' }}>
          <Face who={who} size={24} on />
          {who === ME ? 'Noah (You)' : who}
        </At>
      ))}
    </>
  );
}

/* ── A conversation ── */

const Quick = ({ t }: { t?: string }) => (
  <span className="absolute z-10 flex items-center rounded-lg border bg-white p-0.5 pl-1 shadow-md" style={{ ...line, right: 8, top: -28, height: 34, animation: 'svc-fade .15s ease-out', ...muted }}>
    {['👍', '❤️', '😄'].map((e) => (
      <span key={e} className="mr-0.5 flex h-7 w-7 items-center justify-center text-[16px]">
        {e}
      </span>
    ))}
    <span className="mx-1 h-4 w-px" style={{ background: K.line }} />
    {[SMILE, REPLY, FORWARD, CLOCK, MORE].map((d, i) => (
      <span key={i} data-t={i === 1 ? t : undefined} className="relative mr-0.5 flex h-7 w-7 items-center justify-center">
        <Ico d={d} />
        {!i && <span className="absolute top-0 right-0.5 text-[11px] leading-[11px] font-bold">+</span>}
      </span>
    ))}
  </span>
);

const Day = ({ children }: { children: string }) => (
  <div className="flex items-center gap-3">
    <span className="h-px flex-1" style={{ background: K.line }} />
    <span className="rounded-full border px-3 text-[10px] leading-[23px] font-semibold tracking-[.08em] uppercase" style={{ ...line, background: K.soft, ...muted }}>
      {children}
    </span>
    <span className="h-px flex-1" style={{ background: K.line }} />
  </div>
);

function Composer({ x, y = 817, w, hint, focus, value, t, send }: { x: number; y?: number; w: number; hint: string; focus: boolean; value: ReactNode; t: string; send: string }) {
  const wide = w > 500;
  return (
    <At x={x} y={y} w={w} h={111} t={t} className="rounded-[24px] border bg-white" style={{ borderColor: focus ? pa(30) : 'rgba(228,226,221,.6)', boxShadow: `${focus ? `0 0 0 2px ${pa(12)}, ` : ''}0 8px 20px rgba(0,0,0,.07)`, transition: 'box-shadow .2s' }}>
      <div className="absolute text-[14px] leading-[21px]" style={{ left: 26, right: 50, top: 20 }}>
        {value}
        {focus && <Caret />}
        {!value && <span style={muted}>{hint}</span>}
      </div>
      <span className="absolute" style={{ right: 14, top: 14, ...muted }}>
        <Ico d={FULL} />
      </span>
      <span className="absolute flex h-8 w-8 items-center justify-center rounded-full" style={{ left: 8, top: 69, background: K.soft, ...muted }}>
        <Ico d={PLUS} size={18} />
      </span>
      {[TEXT, SMILE, AT, MIC].map((d, i) => (
        <span key={i} data-t={i === 2 ? `${t}-at` : undefined} className="absolute" style={{ left: 51 + i * 34, top: 76, ...muted }}>
          <Ico d={d} size={18} />
        </span>
      ))}
      {wide && (
        <span className="absolute text-[11px] leading-[16.5px] whitespace-nowrap" style={{ right: 60, top: 77, ...muted }}>
          Enter to send · Shift+Enter for new line · Max 2 GB per file
        </span>
      )}
      <span data-t={send} className="absolute flex h-9 w-9 items-center justify-center rounded-full shadow-sm" style={{ right: 11, top: 66, background: P, color: K.onPri }}>
        <Ico d={SEND} />
      </span>
    </At>
  );
}

function Mentions({ hot }: { hot: string | null }) {
  const names: [string, string][] = [
    [OLIVIA, 'Admin'],
    [LUCAS, 'Member'],
    [ME, 'Admin'],
  ];
  const top = 832 - 52 - names.length * 47;
  return (
    <At x={411} y={top} w={280} className="z-20 overflow-hidden rounded-lg border" style={{ ...POP, background: K.bg }}>
      {[['everyone', 'Notify everyone in this conversation'], ...names].map(([l, sub], i) => (
        <span key={l} data-t={`at-${l}`} className="flex items-center gap-2 px-2" style={{ height: 47, background: l === (hot ?? 'everyone') ? '#EEECE8' : undefined }}>
          {i ? (
            <Face who={l} size={24} on />
          ) : (
            <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
              <Ico d={PEOPLE} size={14} />
            </span>
          )}
          <span>
            <span className="block text-[12px] leading-[18px] font-medium">{l}</span>
            <span className="block text-[10px] leading-[15px]" style={muted}>
              {sub}
            </span>
          </span>
        </span>
      ))}
    </At>
  );
}

function Conversation({ r, s }: { r: Room; s: St }) {
  const right = s.thread ? 1204 : 1588;
  const w = right - 368;
  return (
    <div style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={368} y={85} w={w} h={859} className={`bg-white ${s.thread ? 'rounded-tl-xl' : 'rounded-t-xl'}`} />
      <At x={384} y={91} style={muted}>
        <Ico d={HASH} size={24} />
      </At>
      <At x={414} y={96} className="text-[14px] leading-4 font-semibold whitespace-nowrap">
        {r.name}
      </At>
      <At x={384} y={117} className="text-[11px] leading-[17px] whitespace-nowrap" style={muted}>
        {r.about}
      </At>
      <At x={right - 592} y={101} w={400} className="flex items-center justify-end text-[10px] whitespace-nowrap" style={muted}>
        {r.people.map((p, i) => (
          <span key={p} style={{ marginLeft: i ? -8 : 0 }}>
            <Face who={p} size={24} ring />
          </span>
        ))}
        <span className="ml-2">
          {r.people.length} members · {r.online} online
        </span>
      </At>
      {[SEARCH, DENSITY, SOUND, INFO].map((d, i) => (
        <At key={i} x={right - 172 + i * 44} y={105} style={muted}>
          <Ico d={d} />
        </At>
      ))}
      <At x={368} y={141} w={w} h={37} className="flex border-b text-[12px] font-semibold" style={line}>
        {(
          [
            ['Messages', MESSAGES],
            ['Files', CLIP],
            ['Pins', PIN],
          ] as [string, string[]][]
        ).map(([l, d], i) => (
          <span key={l} className="flex h-[37px] items-center gap-2 border-b-2 px-4" style={{ borderColor: i ? 'transparent' : P, color: i ? K.muted : '#008E6D' }}>
            <span className={i === 2 ? 'rotate-45' : ''}>
              <Ico d={d} size={14} />
            </span>
            {l}
          </span>
        ))}
      </At>
      <At x={368} y={178} w={w} h={629}>
        <div className="flex flex-col items-center text-[12px] leading-[18px] font-medium" style={{ height: 150, paddingTop: 36, ...muted }}>
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: K.soft }}>
            <Ico d={HASH} />
          </span>
          You&apos;ve reached the beginning of #{r.name}
        </div>
        <Day>Today</Day>
        <div className="h-[18px]" />
        {r.joined.map(([who, at]) => (
          <div key={who} className="flex h-[25.8px] items-start justify-center gap-1.5 text-[11px] leading-[18px]" style={{ color: 'rgba(112,107,102,.6)', animation: r.name === NAME ? 'svc-in .35s ease-out' : undefined }}>
            <span className="pt-[3px]">
              <Ico d={JOINED} size={12} />
            </span>
            <span>
              <span className="font-medium" style={muted}>
                {who}
              </span>{' '}
              joined the channel
            </span>
            <span className="text-[10px]" style={{ opacity: 0.85 }}>
              {at}
            </span>
          </div>
        ))}
        <div className="h-3" />
        {r.posts.map((m, i) => {
          const last = i === r.posts.length - 1;
          const picked = last && s.thread;
          return (
            <div key={m.at} data-t={`post-${i}`} className="relative" style={{ height: 50.3, marginBottom: 8, background: picked ? pa(10) : last && s.hover ? 'rgba(238,236,232,.3)' : undefined, boxShadow: picked ? `inset 0 0 0 1px ${pa(30)}` : undefined, animation: r.name === NAME ? 'svc-in .35s ease-out' : undefined }}>
              <span className="absolute" style={{ left: 16, top: 6 }}>
                <Face who={m.who} size={36} />
              </span>
              <span className="absolute flex items-center gap-2 text-[14px] leading-[19px] font-semibold whitespace-nowrap" style={{ left: 64, top: 4 }}>
                {m.who}
                <span className="text-[10px] font-normal" style={muted}>
                  {m.at}
                </span>
              </span>
              <span className="absolute text-[14px] leading-[21px] whitespace-nowrap" style={{ left: 64, top: 25 }}>
                {m.text}
              </span>
              {last && s.hover && <Quick t="thread" />}
            </div>
          );
        })}
      </At>
      <Composer x={384} w={w - 32} hint={`Message #${r.name}`} focus={s.focus === 'msg'} value={draft(s)} t="msg" send="send" />
      {s.at && <Mentions hot={s.hot} />}
    </div>
  );
}

function Thread({ of, s, room }: { of: Post; s: St; room: string }) {
  const post = (m: Post) => (
    <>
      <div className="flex items-center gap-2 text-[12px] leading-6 font-semibold">
        <Face who={m.who} size={24} />
        {m.who}
        <span className="text-[10px] font-normal" style={muted}>
          {m.at}
        </span>
      </div>
      <div className="mt-2 pl-8 text-[14px] leading-[21px]">{m.text}</div>
    </>
  );
  return (
    <At x={1204} y={85} w={384} h={859} className="rounded-tr-xl border-l bg-white" style={{ ...line, animation: `ch-side .3s ${EASE}` }}>
      <At x={16} y={19} style={{ color: '#008E6D' }}>
        <Ico d={REPLY} />
      </At>
      <At x={40} y={10} className="text-[14px] leading-5 font-semibold">
        Thread
      </At>
      <At x={40} y={30} className="text-[11px] leading-[14px] whitespace-nowrap" style={muted}>
        in {room}
      </At>
      <At x={315} y={19} style={muted}>
        <Ico d={BELL} />
      </At>
      <X size={16} strokeWidth={2} className="absolute" style={{ left: 345, top: 19, ...muted }} />
      <At x={0} y={55} w={383} h={87} className="border-y px-4 pt-4" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
        <span className="absolute top-0 bottom-0 left-0 w-0.5" style={{ background: '#00F4BB' }} />
        {post(of)}
      </At>
      {s.answered ? (
        <At x={0} y={142} w={383} className="px-4 pt-4" style={{ animation: 'svc-in .35s ease-out' }}>
          {post({ who: ME, at: '10:19 AM', text: ANSWER })}
        </At>
      ) : (
        <At x={0} y={167} w={383} className="flex flex-col items-center gap-2 text-[13px] leading-[19.5px] font-semibold">
          <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
            <Ico d={REPLY} size={20} />
          </span>
          No replies yet. Start the conversation
        </At>
      )}
      <Composer x={16} y={732} w={351} hint="Reply in thread" focus={s.focus === 'reply'} value={s.reply} t="reply" send="reply-send" />
    </At>
  );
}

/* ── Create A New Channel ── */

const EDITOR: (IconT | null)[][] = [
  [Pilcrow, Heading1, Heading2, Heading3, null, Bold, Italic, Underline, Strikethrough, null, List, ListOrdered, Code, null, AlignLeft, AlignCenter, AlignRight, null],
  [Link, Smile, Paperclip, null, Maximize],
];

function NewChannel({ s }: { s: St }) {
  const label = (y: number, l: string, w = 'font-medium') => (
    <At x={24} y={y} className={`text-[14px] leading-5 whitespace-nowrap ${w}`}>
      {l}
    </At>
  );
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .3s ease-out' }} />
      <At x={1050} y={0} w={550} h={956} className="z-30 border-l" style={{ ...line, background: K.bg, animation: `ch-sheet .4s ${EASE}` }}>
        <X size={16} strokeWidth={2} className="absolute" style={{ left: 517, top: 16 }} />
        <At x={24} y={24} w={501} h={73} className="border-b" style={line}>
          <div className="text-[20px] leading-7 font-semibold">Create A New Channel</div>
          <div className="mt-2 text-[14px] leading-5" style={muted}>
            Organize conversations by topic, team, or project in one place.
          </div>
        </At>
        {label(137, 'Channel Name')}
        <At x={24} y={165} w={501} h={40} t="name" className="flex items-center rounded-md border bg-white px-3 text-[14px] shadow-sm" style={line}>
          {s.name || (s.focus !== 'name' && <span style={muted}>E.g: Website Design</span>)}
          {s.focus === 'name' && <Caret />}
        </At>
        {label(229, 'Description')}
        <At x={24} y={257} w={501} h={248} t="about" className="rounded-md border" style={line}>
          <div className="relative border-b" style={{ ...line, height: 75, background: K.soft }}>
            {EDITOR.map((icons, r) => (
              <span key={r} className="absolute flex h-7 items-center" style={{ left: 8, top: 8 + r * 30, ...muted }}>
                {icons.map((I, i) =>
                  I ? (
                    <span key={i} className="mr-0.5 flex h-7 w-7 items-center justify-center">
                      <I size={16} strokeWidth={2} />
                    </span>
                  ) : (
                    <span key={i} className="mr-1 ml-0.5 h-6 w-px" style={{ background: K.line }} />
                  ),
                )}
              </span>
            ))}
          </div>
          <div className="px-3 pt-3 text-[14px] leading-5">
            {s.about || (s.focus !== 'about' && <span style={muted}>A few words about Channel</span>)}
            {s.focus === 'about' && <Caret />}
          </div>
          <span className="absolute text-[10px]" style={{ left: 12, bottom: 4, ...muted }}>
            Enter to send · Shift+Enter for new line
          </span>
          <span className="absolute h-1 w-12 rounded-full" style={{ left: 226, bottom: 2, background: K.line }} />
        </At>
        {label(537, 'Channel Visibility', 'font-semibold')}
        {['Public - anyone in this channel', 'Private- Only Specific people can only be viewed or joined by invitation'].map((l, i) => (
          <At key={l} x={24} y={569 + i * 32} className="flex items-center gap-2 text-[14px] leading-5 whitespace-nowrap">
            <Radio on={!i} edge />
            {l}
          </At>
        ))}
        <At x={24} y={645} w={501} h={134} className="rounded-xl border" style={{ borderColor: 'rgba(228,226,221,.6)', background: 'rgba(242,241,237,.5)' }}>
          <At x={14} y={14} className="text-[12px] leading-[18px] font-semibold whitespace-nowrap">
            Who can access this public channel?
          </At>
          {['Members', 'Clients', 'Everyone'].map((l, i) => (
            <At key={l} x={14} y={48 + i * 26} t={`who-${l}`} className="flex items-center gap-2 text-[12px] leading-[18px]" style={muted}>
              <Radio on={l === s.access} />
              {l}
            </At>
          ))}
        </At>
        <At x={24} y={875} w={501} h={57} className="flex items-end justify-end gap-3 border-t text-[14px] font-medium" style={line}>
          <span className="flex h-10 items-center rounded-md border bg-white px-4" style={line}>
            Cancel
          </span>
          <span data-t="create" className="flex h-10 items-center rounded-lg px-5 shadow-sm" style={{ background: P, color: K.onPri }}>
            Create Channel
          </span>
        </At>
      </At>
    </>
  );
}

/* ── The film ── */

const LEAD = 'Hi Emma! The new homepage is ready. ';
const REST = ' will walk you through it today.';
const LOVE = 'Looks great! Can the button be a bit bigger?';
const ANSWER = 'Sure, I am updating it now.';
const POSTS: Post[] = [
  {
    who: ME,
    at: '10:12 AM',
    text: (
      <>
        {LEAD}
        <Mention who={OLIVIA} />
        {REST}
      </>
    ),
  },
  { who: EMMA, at: '10:16 AM', text: LOVE },
];

type St = {
  sheet: boolean;
  name: string;
  about: string;
  access: string;
  focus: 'name' | 'about' | 'msg' | 'reply' | null;
  made: boolean;
  joined: number;
  lead: string;
  at: boolean;
  hot: string | null;
  tagged: boolean;
  rest: string;
  posts: number;
  hover: boolean;
  thread: boolean;
  reply: string;
  answered: boolean;
};
const START: St = { sheet: false, name: '', about: '', access: 'Members', focus: null, made: false, joined: 1, lead: '', at: false, hot: null, tagged: false, rest: '', posts: 0, hover: false, thread: false, reply: '', answered: false };
const END: St = { ...START, made: true, joined: 4, posts: 2, thread: true, answered: true };

/** What is in the message box, or nothing. */
function draft(s: St): ReactNode {
  if (!s.lead) return null;
  return (
    <>
      <span className="whitespace-pre">{s.lead}</span>
      {s.at && '@'}
      {s.tagged && <Mention who={OLIVIA} />}
      <span className="whitespace-pre">{s.rest}</span>
    </>
  );
}

export function ChatHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1300);
    // A channel the client can join too.
    await click('add', { travel: 900 });
    set({ sheet: true });
    await k.wait(900);
    await click('name', { travel: 650, dx: -120 });
    set({ focus: 'name' });
    await k.type((name) => set({ name }), NAME, 42);
    await k.wait(250);
    await click('about', { travel: 550, dx: -120 });
    set({ focus: 'about' });
    await k.type((about) => set({ about }), ABOUT, 26);
    set({ focus: null });
    await k.wait(250);
    await click('who-Everyone', { travel: 650 });
    set({ access: 'Everyone' });
    await k.wait(700);
    await click('create', { travel: 700 });
    set({ sheet: false, made: true });
    await k.wait(900);
    for (const joined of [2, 3, 4]) {
      set({ joined });
      await k.wait(450);
    }
    await k.wait(500);
    // A message, with a mention.
    await click('msg', { travel: 700, dx: -300, dy: -20 });
    set({ focus: 'msg' });
    await k.type((lead) => set({ lead }), LEAD, 30);
    await k.wait(200);
    await click('msg-at', { travel: 600 });
    set({ at: true });
    await k.wait(700);
    await choose(t, `at-${OLIVIA}`, () => set({ hot: OLIVIA }));
    set({ at: false, hot: null, tagged: true });
    await k.wait(300);
    await k.type((rest) => set({ rest }), REST, 30);
    await k.wait(400);
    await click('send', { travel: 750 });
    set({ focus: null, lead: '', tagged: false, rest: '', posts: 1 });
    await k.wait(1500);
    set({ posts: 2 });
    await k.wait(1500);
    // The answer stays with the question, in a thread.
    await point('post-1', 500);
    set({ hover: true });
    await k.wait(700);
    await click('thread', { travel: 700 });
    set({ hover: false, thread: true });
    await k.wait(900);
    await click('reply', { travel: 700, dx: -60, dy: -20 });
    set({ focus: 'reply' });
    await k.type((reply) => set({ reply }), ANSWER, 36);
    await k.wait(300);
    await click('reply-send', { travel: 500 });
    set({ focus: null, reply: '', answered: true });
    await k.wait(3400);
  });
  const joined: Room['joined'] = [
    [ME, '10:08 AM'],
    [OLIVIA, '10:09 AM'],
    [LUCAS, '10:09 AM'],
    [EMMA, '10:10 AM'],
  ];
  const mine = joined.slice(0, s.joined);
  const room: Room = s.made ? { name: NAME, about: ABOUT, people: mine.map(([w]) => w), online: mine.length, joined: mine, posts: POSTS.slice(0, s.posts) } : GENERAL;
  return (
    <div ref={ref}>
      <style>{'@keyframes ch-sheet{from{transform:translateX(100%)}}@keyframes ch-side{from{opacity:0;transform:translateX(24px)}}'}</style>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <div className="absolute inset-0" style={{ background: K.bg } as CSSProperties}>
          <Rooms made={s.made} active={room.name} draft={!!s.lead} />
          <Conversation key={room.name} r={room} s={s} />
          {s.thread && <Thread of={POSTS[1]} s={s} room={NAME} />}
        </div>
        {s.sheet && <NewChannel s={s} />}
      </Stage>
    </div>
  );
}
