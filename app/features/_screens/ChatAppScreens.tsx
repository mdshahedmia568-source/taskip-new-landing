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

export const SEARCH = ['M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'];
const COMPOSE = ['M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4', 'M16 19h6', 'M19 16v6'];
export const PENCIL = COMPOSE.slice(0, 2);
export const PLUS = ['M12 5l0 14', 'M5 12l14 0'];
const THREADS = ['M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10', 'M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2'];
const CLOCK = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'];
export const HASH = ['M5 9l14 0', 'M5 15l14 0', 'M11 4l-4 16', 'M17 4l-4 16'];
const INBOX = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 13h3l3 3h4l3 -3h3'];
const DENSITY = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 14m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z'];
const SOUND = ['M15 8a5 5 0 0 1 0 8', 'M17.7 5a9 9 0 0 1 0 14', 'M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5'];
const INFO = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 9h.01', 'M11 12h1v4h1'];
const MESSAGES = ['M8 9h8', 'M8 13h6', 'M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z'];
const CLIP = ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5'];
export const PIN = ['M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4', 'M9 15l-4.5 4.5', 'M14.5 4l5.5 5.5'];
const SMILE = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0'];
export const REPLY = ['M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1'];
const FORWARD = ['M15 14l4 -4l-4 -4', 'M19 10h-11a4 4 0 1 0 0 8h1'];
const MORE = [5, 12, 19].map((x) => `M${x} 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`);
const FULL = ['M4 8v-2a2 2 0 0 1 2 -2h2', 'M4 16v2a2 2 0 0 0 2 2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M16 20h2a2 2 0 0 0 2 -2v-2'];
const TEXT = ['M3 7v-2h13v2', 'M10 5v14', 'M12 19h-4', 'M15 13v-1h6v1', 'M18 12v7', 'M17 19h2'];
const AT = ['M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M16 12v1.5a2.5 2.5 0 0 0 5 0v-1.5a9 9 0 1 0 -5.5 8.28'];
const MIC = ['M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z', 'M5 10a7 7 0 0 0 14 0', 'M8 21l8 0', 'M12 17l0 4'];
const BELL = ['M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6', 'M9 17v1a3 3 0 0 0 6 0v-1'];
export const SEND = ['M10 14l11 -11', 'M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5'];
export const LOCK = ['M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z', 'M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0', 'M8 11v-4a4 4 0 1 1 8 0v4'];
const COPY = ['M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z', 'M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1'];
const TRASH = ['M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'];
const JOINED = ['M15 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2', 'M21 12h-13l3 -3', 'M11 15l-3 -3'];
const PEOPLE = ['M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2', 'M16 3.13a4 4 0 0 1 0 7.75', 'M21 21v-2a4 4 0 0 0 -3 -3.85'];

/* ── Samples ── */

export const ME = 'Noah Kim';
export const OLIVIA = 'Olivia Reed';
export const LUCAS = 'Lucas Hart';
export const EMMA = 'Emma Davis';
export const NAME = 'Northlane Website';
export const ABOUT = 'Design and build with the Northlane team.';

/** `more` is the extra height of a message that is taller than one line. */
export type Post = { who: string; at: string; text: ReactNode; more?: number };
/** `lock` marks a private project inbox, `dm` a direct message. */
export type Room = { name: string; about: string; people: string[]; online: number; joined: [string, string][]; posts: Post[]; lock?: boolean; dm?: boolean };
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
  G: ['#EEFEEC', '#CEFAC6', '#21970C'],
  D: ['#EEECFE', '#CEC6FA', '#210C97'],
};

export function Face({ who, size, on, ring }: { who: string; size: number; on?: boolean; ring?: boolean }) {
  const [bg, edge, ink] = INK[who[0]];
  const dot = size > 30 ? 10 : 8;
  return (
    <span className="relative flex shrink-0 items-center justify-center rounded-full border font-bold" style={{ fontSize: size < 24 ? 6 : 8, width: size, height: size, background: bg, borderColor: ring ? '#fff' : edge, color: ink }}>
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

export function Rooms({ made, active, draft }: { made: boolean; active: string; draft: boolean }) {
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
      <At key={l} x={92} y={y} t={`room-${l}`} w={268} h={25} className={`flex items-center gap-2 rounded-md px-1.5 text-[14px] ${on ? 'font-semibold shadow-sm' : ''}`} style={{ background: on ? '#fff' : undefined, color: on ? K.fg : 'rgba(49,46,43,.9)', animation: l === NAME ? 'svc-in .35s ease-out' : undefined }}>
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
        <At key={who} x={92} y={y2 + 26 + i * 34} t={`dm-${who}`} w={268} h={28} className={`flex items-center gap-2 rounded-md pl-1.5 text-[14px] leading-[21px] ${who === active ? 'font-semibold shadow-sm' : ''}`} style={{ background: who === active ? '#fff' : undefined, color: who === active ? K.fg : 'rgba(49,46,43,.9)' }}>
          <Face who={who} size={24} on />
          {who === ME ? 'Noah (You)' : who}
        </At>
      ))}
    </>
  );
}

export const MOTION = '@keyframes ch-sheet{from{transform:translateX(100%)}}@keyframes ch-side{from{opacity:0;transform:translateX(24px)}}';

/* ── A conversation ── */

export type Menu = { open: boolean; hot: string | null };

const Quick = ({ t, menu }: { t?: string; menu?: Menu }) => (
  <span className="absolute z-10 flex items-center rounded-lg border bg-white p-0.5 pl-1 shadow-md" style={{ ...line, right: 8, top: -28, height: 34, animation: 'svc-fade .15s ease-out', ...muted }}>
    {['👍', '❤️', '😄'].map((e) => (
      <span key={e} className="mr-0.5 flex h-7 w-7 items-center justify-center text-[16px]">
        {e}
      </span>
    ))}
    <span className="mx-1 h-4 w-px" style={{ background: K.line }} />
    {[SMILE, REPLY, FORWARD, CLOCK, MORE].map((d, i) => (
      <span key={i} data-t={i === 1 ? t : i === 4 && t ? `${t}-more` : undefined} className="relative mr-0.5 flex h-7 w-7 items-center justify-center rounded" style={{ background: i === 4 && menu?.open ? '#EEECE8' : undefined }}>
        <Ico d={d} />
        {!i && <span className="absolute top-0 right-0.5 text-[11px] leading-[11px] font-bold">+</span>}
      </span>
    ))}
    {menu?.open && (
      <span className="absolute rounded-md border bg-white p-1 text-[12px] leading-[18px] shadow-md" style={{ ...line, right: 4, top: 34, width: 160, height: 139, animation: 'svc-pop .15s ease-out' }}>
        {(
          [
            ['Copy Message', COPY],
            ['Pin Message', PIN],
            ['Edit', PENCIL],
            ['Delete', TRASH],
          ] as [string, string[]][]
        ).map(([l, d], i) => (
          <span key={l} data-t={`menu-${l}`} className="flex h-[30px] items-center gap-2 rounded px-2" style={{ marginTop: i === 1 ? 9 : 0, boxShadow: i === 1 ? `0 -5px 0 -4px ${K.soft}` : undefined, background: menu.hot === l ? '#EEECE8' : undefined, color: i === 3 ? K.danger : undefined }}>
            <Ico d={d} />
            {l}
          </span>
        ))}
      </span>
    )}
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

type Bar = { open: boolean; on: string[]; more?: number };

const TOOLS: (string | string[])[][] = [
  ['bold', ['M7 5h6a3.5 3.5 0 0 1 0 7h-6z', 'M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7']],
  ['italic', ['M11 5l6 0', 'M7 19l6 0', 'M14 5l-4 14']],
  ['strike', ['M5 12l14 0', 'M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5']],
  ['underline', ['M7 5v5a5 5 0 0 0 10 0v-5', 'M5 19h14']],
  ['code', ['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M14 4l-4 16']],
  ['link', ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463']],
  ['list', ['M9 6l11 0', 'M9 12l11 0', 'M9 18l11 0', 'M5 6l0 .01', 'M5 12l0 .01', 'M5 18l0 .01']],
  ['numbers', ['M11 6h9', 'M11 12h9', 'M12 18h8', 'M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4', 'M6 10v-6l-2 2']],
  ['text', ['M7 20v-16h5.5a4 4 0 0 1 0 9h-5.5']],
  ['h1', ['M19 18v-8l-2 2', 'M4 6v12', 'M12 6v12', 'M11 18h2', 'M3 18h2', 'M4 12h8', 'M3 6h2', 'M11 6h2']],
  ['h2', ['M17 12a2 2 0 1 1 4 0c0 .591 -.417 1.318 -.816 1.858l-3.184 4.143l4 0', 'M4 6v12', 'M12 6v12', 'M11 18h2', 'M3 18h2', 'M4 12h8', 'M3 6h2', 'M11 6h2']],
  ['h3', ['M19 14a2 2 0 1 0 -2 -2', 'M17 16a2 2 0 1 0 2 -2', 'M4 6v12', 'M12 6v12', 'M11 18h2', 'M3 18h2', 'M4 12h8', 'M3 6h2', 'M11 6h2']],
  ['left', ['M4 6l16 0', 'M4 12l10 0', 'M4 18l14 0']],
  ['center', ['M4 6l16 0', 'M8 12l8 0', 'M6 18l12 0']],
  ['right', ['M4 6l16 0', 'M10 12l10 0', 'M6 18l14 0']],
];
/** Left edge of each formatting icon; the gaps hold the three dividers. */
const TOOL_X = [21, 55, 89, 123, 157, 202, 236, 270, 315, 349, 383, 417, 462, 496, 530];

function Toolbar({ on }: { on: string[] }) {
  return (
    <span className="absolute border-b" style={{ left: 12, right: 12, top: 10, height: 39, borderColor: 'rgba(228,226,221,.6)' }}>
      {TOOLS.map(([l, d], i) => (
        <span key={l as string} data-t={`tool-${l}`} className="absolute flex h-8 w-8 items-center justify-center rounded-lg" style={{ left: TOOL_X[i] - 21, top: 0, background: on.includes(l as string) ? K.soft : undefined, color: on.includes(l as string) ? K.fg : K.muted }}>
          <Ico d={d as string[]} />
        </span>
      ))}
      {[174, 287, 434].map((x) => (
        <span key={x} className="absolute h-4 w-px" style={{ left: x, top: 8, background: K.line }} />
      ))}
    </span>
  );
}

function Composer({ x, y = 817, w, hint, focus, value, t, send, bar }: { x: number; y?: number; w: number; hint: string; focus: boolean; value: ReactNode; t: string; send: string; bar?: Bar }) {
  const wide = w > 500;
  const top = bar?.open ? 49 : 0;
  const grow = top + (bar?.more ?? 0);
  return (
    <At x={x} y={y - grow} w={w} h={111 + grow} t={t} className="rounded-[24px] border bg-white" style={{ borderColor: focus ? pa(30) : 'rgba(228,226,221,.6)', boxShadow: `${focus ? `0 0 0 2px ${pa(12)}, ` : ''}0 8px 20px rgba(0,0,0,.07)`, transition: 'box-shadow .2s' }}>
      {bar?.open && <Toolbar on={bar.on} />}
      <div className="absolute text-[14px] leading-[21px]" style={{ left: 26, right: 50, top: 20 + top }}>
        {value}
        {focus && !bar?.more && <Caret />}
        {!value && <span style={muted}>{hint}</span>}
      </div>
      <span className="absolute" style={{ right: 14, top: 14 + top, ...muted }}>
        <Ico d={FULL} />
      </span>
      <span data-t={`${t}-plus`} className="absolute flex h-8 w-8 items-center justify-center rounded-full" style={{ left: 8, bottom: 8, background: K.soft, ...muted }}>
        <Ico d={PLUS} size={18} />
      </span>
      {[TEXT, SMILE, AT, MIC].map((d, i) => (
        <span key={i} data-t={i === 2 ? `${t}-at` : i ? undefined : `${t}-text`} className="absolute flex h-8 w-8 items-center justify-center rounded-lg" style={{ left: 44 + i * 34, bottom: 8, background: !i && bar?.open ? K.soft : undefined, color: !i && bar?.open ? K.fg : K.muted }}>
          <Ico d={d} size={18} />
        </span>
      ))}
      {wide && (
        <span className="absolute text-[11px] leading-[16.5px] whitespace-nowrap" style={{ right: 60, bottom: 16, ...muted }}>
          Enter to send · Shift+Enter for new line · Max 2 GB per file
        </span>
      )}
      <span data-t={send} className="absolute flex h-9 w-9 items-center justify-center rounded-full shadow-sm" style={{ right: 11, bottom: 7, background: P, color: K.onPri }}>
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

/** What the conversation needs to know; `hover` is the message under the pointer, `on` the open tab. */
export type View = { thread: boolean; hover: number | null; focus: string | null; at?: boolean; hot?: string | null; menu?: Menu; bar?: Bar; tab?: string };

export function Conversation({ r, s, value, children }: { r: Room; s: View; value?: ReactNode; children?: ReactNode }) {
  const tab = s.tab ?? 'Messages';
  const about = r.lock ? LOCK : HASH;
  const right = s.thread ? 1204 : 1588;
  const w = right - 368;
  return (
    <div style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={368} y={85} w={w} h={859} className={`bg-white ${s.thread ? 'rounded-tl-xl' : 'rounded-t-xl'}`} />
      <At x={384} y={r.dm ? 94 : 91} style={muted}>
        {r.dm ? <Face who={r.name} size={36} on /> : <Ico d={about} size={24} />}
      </At>
      <At x={r.dm ? 432 : 414} y={r.dm ? 98 : 96} className="text-[14px] leading-4 font-semibold whitespace-nowrap">
        {r.name}
      </At>
      <At x={r.dm ? 432 : 384} y={r.dm ? 115 : 117} className="text-[11px] leading-[17px] whitespace-nowrap" style={muted}>
        {r.dm ? 'Active now' : r.about}
      </At>
      {!r.dm && (
      <At x={right - (r.lock ? 636 : 592)} y={101} w={400} className="flex items-center justify-end text-[10px] whitespace-nowrap" style={muted}>
        {r.people.map((p, i) => (
          <span key={p} style={{ marginLeft: i ? -8 : 0 }}>
            <Face who={p} size={24} ring />
          </span>
        ))}
        <span className="ml-2">
          {r.people.length} members · {r.online} online
        </span>
      </At>
      )}
      {[INFO, ...(r.lock ? [PLUS] : []), SOUND, DENSITY, SEARCH].map((d, i) => (
        <At key={i} x={right - 40 - i * (r.dm ? 40 : 44)} y={105} t={i ? undefined : 'info'} style={muted}>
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
          <span key={l} data-t={`tab-${l}`} className="flex h-[37px] items-center gap-2 border-b-2 px-4" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? '#008E6D' : K.muted }}>
            <span className={i === 2 ? 'rotate-45' : ''}>
              <Ico d={d} size={14} />
            </span>
            {l}
          </span>
        ))}
      </At>
      {children}
      {tab === 'Messages' && (
      <At x={368} y={178} w={w} h={629}>
        <div className="flex flex-col items-center text-[12px] leading-[18px] font-medium" style={{ height: r.dm ? 128 : 175, paddingTop: r.dm ? 25 : 49, ...muted }}>
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: r.dm ? undefined : K.soft }}>
            {r.dm ? <Face who={r.name} size={40} /> : <Ico d={about} />}
          </span>
          {r.dm ? `This is the beginning of your conversation with ${r.name}` : `You've reached the beginning of #${r.name}`}
        </div>
        <Day>Today</Day>
        <div style={{ height: r.dm ? 16 : 18 }} />
        {r.lock && (
          <div className="flex h-[25.8px] items-start justify-center gap-1.5 text-[11px] leading-[18px]" style={{ color: 'rgba(112,107,102,.6)' }}>
            <span className="pt-[3px]">
              <Ico d={HASH} size={12} />
            </span>
            <span>
              Channel created for the project{' '}
              <span className="font-medium" style={muted}>
                {r.name}
              </span>
            </span>
            <span className="text-[10px]" style={{ opacity: 0.85 }}>
              09:00 AM
            </span>
          </div>
        )}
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
        {!r.dm && <div className="h-3" />}
        {r.posts.map((m, i) => {
          const hover = i === s.hover;
          const picked = hover && s.thread;
          return (
            <div key={m.at} data-t={`post-${i}`} className="relative" style={{ height: 50.3 + (m.more ?? 0), marginBottom: 8, background: picked ? pa(10) : hover ? 'rgba(238,236,232,.3)' : undefined, boxShadow: picked ? `inset 0 0 0 1px ${pa(30)}` : undefined, animation: r.name === NAME ? 'svc-in .35s ease-out' : undefined }}>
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
              {hover && !s.thread && <Quick t="thread" menu={s.menu} />}
            </div>
          );
        })}
      </At>
      )}
      {tab === 'Messages' && <Composer x={384} w={w - 32} hint={`Message ${r.dm ? '' : '#'}${r.name}`} focus={s.focus === 'msg'} value={value} t="msg" send="send" bar={s.bar} />}
      {s.at && <Mentions hot={s.hot ?? null} />}
    </div>
  );
}

export function Thread({ of, s, room, answers }: { of: Post; s: { focus: string | null; reply: string }; room: string; answers: Post[] }) {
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
      <At x={345} y={19} t="thread-close" style={muted}>
        <X size={16} strokeWidth={2} />
      </At>
      <At x={0} y={55} w={383} h={87} className="border-y px-4 pt-4" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
        <span className="absolute top-0 bottom-0 left-0 w-0.5" style={{ background: '#00F4BB' }} />
        {post(of)}
      </At>
      {answers.length ? (
        <At x={0} y={142} w={383} className="px-4 pt-4" style={{ animation: 'svc-in .35s ease-out' }}>
          {answers.map((m) => (
            <div key={m.at} className="mb-4">
              {post(m)}
            </div>
          ))}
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
  hover: number | null;
  thread: boolean;
  reply: string;
  answered: boolean;
};
const START: St = { sheet: false, name: '', about: '', access: 'Members', focus: null, made: false, joined: 1, lead: '', at: false, hot: null, tagged: false, rest: '', posts: 0, hover: null, thread: false, reply: '', answered: false };
const END: St = { ...START, made: true, joined: 4, posts: 2, hover: 1, thread: true, answered: true };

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
    set({ hover: 1 });
    await k.wait(700);
    await click('thread', { travel: 700 });
    set({ thread: true });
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
      <style>{MOTION}</style>
      <Stage shell="settings" crumbs={['Discussions']} cur={cur}>
        <div className="absolute inset-0" style={{ background: K.bg } as CSSProperties}>
          <Rooms made={s.made} active={room.name} draft={!!s.lead} />
          <Conversation key={room.name} r={room} s={s} value={draft(s)} />
          {s.thread && <Thread of={POSTS[1]} s={s} room={NAME} answers={s.answered ? [{ who: ME, at: '10:19 AM', text: ANSWER }] : []} />}
        </div>
        {s.sheet && <NewChannel s={s} />}
      </Stage>
    </div>
  );
}
