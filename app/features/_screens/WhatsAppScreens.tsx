'use client';

import { type CSSProperties, type ReactNode } from 'react';
import { Check, CheckCheck, ChevronDown, ChevronUp, EllipsisVertical, ExternalLink, FileText, Play, Image as Picture, Maximize2, MessageCircle, Mic, Music, PanelRight, Plus, RefreshCw, Search, Send, Smile, Sparkles, UserPlus, Video, X } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { Stage } from './PortalAppParts';
import { line, muted } from './ProfitAppScreens';
import { useFilm } from './ProfitStepScreens';

/*
 * WhatsApp hero, drawn from the live Taskip app (app.taskip.net): the shared inbox with its chats,
 * the open conversation with the AI Write card, and the details panel with tags and CRM.
 * People, numbers and messages are samples.
 */

export const WA = '#25D366';
const OUT = '#D9FDD3';
const BAR = '#F0F2F5';
const WALL = '#EFEAE2';
const ACCENT = '#EEECE8';
export const VIOLET = '#8B5CF6';
const VIOLET_INK = '#6D28D9';
export const VIOLET_CARD: CSSProperties = { background: 'rgba(245,243,255,.6)', borderColor: '#EDE9FE' };
export const OLIVIA = 'Olivia Reed';
export const LUCAS = 'Lucas Hart';
export const ME = 'Noah Kim';

/* ── Samples ── */

export type Tag = { l: string; c: string };
export const LEAD: Tag = { l: 'New lead', c: '#3B82F6' };
export const WEB: Tag = { l: 'Website', c: '#EC4899' };
export const ACTIVE: Tag = { l: 'Active project', c: '#22C55E' };
const SUPPORT: Tag = { l: 'Support', c: '#F97316' };
const TAGS = [LEAD, WEB, ACTIVE, SUPPORT, { l: 'Invoice', c: '#EF4444' }, { l: 'Follow up', c: '#6B7280' }];

export type Msg = { by?: string; text: string; at: string; day?: string; seen?: boolean; media?: 'photo' | 'voice' | 'file' };
export type Chat = { who: string; tel: string; c: string; at: string; last: string; tags?: Tag[]; team?: string[]; unread?: number; state?: 'Pending' | 'Closed' };
export const HANNAH: Chat = { who: 'Hannah Cole', tel: '+1 202 555 0148', c: '#7C3AED', at: '10:03 AM', last: 'Can we talk on Friday?', tags: [LEAD], team: [OLIVIA], unread: 2 };
export const HARBOR: Chat = { who: 'Harbor Coffee', tel: '+1 202 555 0117', c: '#B45309', at: '9:48 AM', last: 'Thanks, the menu looks great!', tags: [ACTIVE], team: [LUCAS] };
export const CHATS: Chat[] = [
  HANNAH,
  HARBOR,
  { who: 'Emma Davis', tel: '', c: '#0D9488', at: '9:20 AM', last: 'We are ready for the launch', tags: [ACTIVE, WEB], team: [OLIVIA, LUCAS] },
  { who: 'Theo Marsh', tel: '', c: '#2563EB', at: '8:55 AM', last: '📄 Document', team: [ME], unread: 1 },
  { who: 'Atlas Fitness', tel: '', c: '#DC2626', at: 'Yesterday', last: 'When can you send the quotation?', tags: [LEAD], team: [OLIVIA], state: 'Pending' },
  { who: 'Lakeview Hotel', tel: '', c: '#0891B2', at: 'Yesterday', last: 'The booking form works now', tags: [SUPPORT], team: [LUCAS] },
  { who: 'Nina Walsh', tel: '', c: '#DB2777', at: 'Yesterday', last: '📷 Photo', team: [ME] },
  { who: 'Amir Saleh', tel: '', c: '#4F46E5', at: 'Monday', last: 'Great work, thank you!', team: [OLIVIA], state: 'Closed' },
  { who: 'Tessa Grant', tel: '', c: '#65A30D', at: 'Monday', last: 'I will check it tonight', tags: [WEB], team: [LUCAS] },
  { who: 'Luna Travel', tel: '', c: '#EA580C', at: 'Sunday', last: 'Do you also build booking sites?', tags: [LEAD] },
];
export const HARBOR_TALK: Msg[] = [
  { day: 'Today', text: 'Good morning! Is the new menu page ready?', at: '9:31 AM' },
  { by: LUCAS, text: 'Good morning! Yes, it is on the test site now. Please check it on your phone too.', at: '9:40 AM', seen: true },
  { text: 'Thanks, the menu looks great!', at: '9:48 AM' },
];
export const HANNAH_TALK: Msg[] = [
  { day: 'Yesterday', text: 'Hi! We need a new website for our bakery. Can you help?', at: '4:42 PM' },
  { by: OLIVIA, text: 'Hi Hannah! Yes, we can. Do you have a logo and some photos ready?', at: '4:50 PM', seen: true },
  { day: 'Today', text: 'Yes, everything is ready', at: '10:02 AM' },
  { text: 'Can we talk on Friday?', at: '10:03 AM' },
];
const ASK = 'Friday 3 PM works, ask how many pages';
const REPLY = 'Hi Hannah! Friday at 3 PM works for us. How many pages do you need on the new website?';
const ANSWER = 'Perfect! We need 6 pages. See you on Friday';

/* ── Small pieces ── */

const initials = (n: string) =>
  n
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

const FACE: Record<string, string> = { [OLIVIA]: '#0D9488', [LUCAS]: '#4F46E5', [ME]: '#B45309' };
export const Face = ({ who, c, size }: { who: string; c?: string; size: number }) => (
  <span className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white" style={{ width: size, height: size, fontSize: size < 20 ? 7 : size * 0.31, background: c ?? FACE[who] }}>
    {initials(who)}
  </span>
);

const Round = ({ children, on, t }: { children: ReactNode; on?: boolean; t?: string }) => (
  <span data-t={t} className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: on ? ACCENT : undefined, color: on ? K.fg : K.muted }}>
    {children}
  </span>
);

/* ── Chats ── */

const STATE = { Pending: ['rgba(245,159,10,.2)', '#9B5208'], Closed: [K.soft, K.muted] };

export function Chats({ list, on: open, x = 288 }: { list: Chat[]; on: string; x?: number }) {
  return (
    <At x={x} y={73} w={360} h={883} className="overflow-hidden border-r" style={{ ...line, background: K.bg }}>
      <div className="relative border-b p-4" style={{ ...line, height: 129 }}>
        <div className="text-[24px] leading-8 font-semibold">Chats</div>
        <div className="mt-0.5 flex items-center gap-1.5 text-[12px] leading-[18px]" style={muted}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#21C45D' }} />
          Brightline Studio · +1 202 555 0100
        </div>
        <EllipsisVertical size={20} className="absolute" style={{ ...muted, right: 24, top: 32 }} />
        <div className="absolute flex h-9 items-center gap-2.5 rounded-lg px-3 text-[14px]" style={{ ...muted, left: 16, right: 16, top: 77, background: K.soft }}>
          <Search size={16} />
          Search conversations...
        </div>
      </div>
      {list.map((c, i) => {
        const { unread, tags, last } = c;
        const on = c.who === open;
        return (
          <div key={c.who} data-t={`chat-${i}`} className="relative flex items-center gap-3 border-b p-3" style={{ ...line, background: on ? 'rgba(37,211,102,.08)' : undefined }}>
            {on && <span className="absolute top-0 bottom-0 left-0 w-0.5" style={{ background: WA }} />}
            <Face who={c.who} c={c.c} size={48} />
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-center justify-between">
                <span className={`truncate text-[14px] leading-[19px] ${unread ? 'font-semibold' : 'font-medium'}`}>{c.who}</span>
                <span className="ml-2 shrink-0 text-[11px] leading-[16px]" style={{ color: unread ? '#128C4B' : K.muted }}>
                  {c.at}
                </span>
              </div>
              {!!tags?.length && (
                <div className="mb-1 flex gap-1">
                  {tags.map((g) => (
                    <span key={g.l} className="rounded-full px-1.5 py-0.5 text-[10px] leading-none font-medium text-white" style={{ background: g.c }}>
                      {g.l}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex h-[18px] items-center justify-between gap-2">
                <span className={`min-w-0 flex-1 truncate text-[12px] leading-[18px] ${unread ? 'font-medium' : ''}`} style={unread ? undefined : muted}>
                  {last}
                </span>
                {c.state && (
                  <span className="rounded-full px-1.5 text-[10px] leading-[17px] font-medium" style={{ background: STATE[c.state][0], color: STATE[c.state][1] }}>
                    {c.state}
                  </span>
                )}
                {!!unread && (
                  <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full text-[10px] font-medium text-white" style={{ background: WA }}>
                    {unread}
                  </span>
                )}
                <span className="flex -space-x-1.5">
                  {c.team?.map((n) => (
                    <Face key={n} who={n} size={16} />
                  ))}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </At>
  );
}

/* ── The conversation ── */

/** A photo, a voice message or a file inside a message. */
function Media({ m }: { m: Msg }) {
  if (m.media === 'photo')
    return (
      <span className="relative block h-[130px] w-[230px] overflow-hidden rounded-md" style={{ background: 'linear-gradient(160deg,#FDE7C8,#E8A868)' }}>
        <span className="absolute rounded-full" style={{ left: 28, top: 62, width: 82, height: 44, background: '#B96A2C' }} />
        <span className="absolute rounded-full" style={{ left: 92, top: 48, width: 96, height: 56, background: '#D08740' }} />
        {[112, 134, 156].map((x) => (
          <span key={x} className="absolute rounded-full" style={{ left: x, top: 58, width: 5, height: 24, background: '#F6D3A4', transform: 'rotate(24deg)' }} />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-7" style={{ background: 'rgba(120,63,20,.35)' }} />
      </span>
    );
  if (m.media === 'voice')
    return (
      <span className="flex w-[230px] items-center gap-2.5 py-1">
        <span className="flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ background: WA }}>
          <Play size={15} fill="currentColor" />
        </span>
        <span className="flex h-6 flex-1 items-center gap-[3px]">
          {Array.from({ length: 26 }, (_, i) => (
            <span key={i} className="w-[3px] rounded-full" style={{ height: 5 + ((i * 7 + (i % 4) * 5) % 17), background: '#A8A29A' }} />
          ))}
        </span>
        <span className="text-[11px]" style={muted}>
          0:24
        </span>
      </span>
    );
  return (
    <span className="flex min-w-[220px] items-center gap-3 rounded-lg p-2" style={{ background: K.soft }}>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ ...muted, background: K.bg }}>
        <FileText size={20} />
      </span>
      <span>
        <span className="block text-[14px] leading-5 font-medium">{m.text}</span>
        <span className="block text-[12px] leading-[18px]" style={muted}>
          PDF · 420 KB
        </span>
      </span>
    </span>
  );
}

function Bubble({ m, chat }: { m: Msg; chat: Chat }) {
  const out = !!m.by;
  return (
    <>
      {m.day && (
        <div className="my-3 flex justify-center">
          <span className="rounded-full border px-3 py-0.5 text-[11px] leading-[17px] shadow-sm" style={{ ...line, ...muted, background: 'rgba(249,248,246,.8)' }}>
            {m.day}
          </span>
        </div>
      )}
      <div className={`mb-2 flex items-end gap-2 ${out ? 'justify-end' : ''}`} style={{ animation: 'svc-in .3s ease-out' }}>
        {!out && <Face who={chat.who} c={chat.c} size={28} />}
        <div className="max-w-[70%]">
          <div className="rounded-lg px-3 py-2 shadow-sm" style={{ background: out ? OUT : K.bg }}>
            {m.media ? <Media m={m} /> : <div className="text-[14px] leading-5">{m.text}</div>}
            <div className="mt-1 flex items-center justify-end gap-1 text-[10px] leading-[14px]" style={muted}>
              {m.at}
              {out && (m.seen ? <CheckCheck size={14} style={{ color: '#53BDEB' }} /> : <Check size={14} />)}
            </div>
          </div>
          {m.by && (
            <div className="mt-1 flex items-center justify-end gap-1 text-[10px] leading-4" style={muted}>
              <Face who={m.by} size={16} />
              {m.by}
            </div>
          )}
        </div>
        {m.by && <Face who={m.by} size={28} />}
      </div>
    </>
  );
}

export type Ai = 'open' | 'busy' | 'done' | null;
export const TONES = ['Friendly', 'Professional', 'Casual', 'Formal', 'Concise'];

/** The AI Write card over the message box. `tones` opens the tone list, `hot` is the lit option. */
export function Writer({ ai, ask, focus, reply, tone = 'Friendly', tones, hot }: { ai: Ai; ask: string; focus: boolean; reply: string; tone?: string; tones?: boolean; hot?: string | null }) {
  const ready = ask.length > 0 && ai !== 'busy';
  return (
    <div className="mb-2 rounded-xl border shadow-lg" style={{ ...line, background: K.bg, animation: 'svc-in .25s ease-out' }}>
      <div className="flex items-center gap-1.5 rounded-t-xl border-b px-3 py-2 text-[12px] leading-[18px] font-semibold" style={{ ...line, color: VIOLET_INK, background: 'linear-gradient(to right,#F5F3FF,#EEF2FF)' }}>
        <Sparkles size={16} style={{ color: VIOLET }} />
        <span className="flex-1">AI Write</span>
        <X size={16} style={muted} />
      </div>
      <div className="flex flex-col gap-2.5 p-3">
        <div data-t="ask" className="h-[58px] rounded-lg border px-3 py-2 text-[14px] leading-5" style={{ borderColor: focus ? '#A78BFA' : K.line }}>
          {ask}
          {focus && <Caret />}
          {!ask && <span style={muted}>What do you want to say? (⌘↵ to generate)</span>}
        </div>
        <div className="flex items-center gap-2 text-[12px] leading-[18px]">
          <span data-t="tone" className="relative flex h-[31px] items-center gap-2 rounded-lg border px-2" style={{ ...line, ...muted }}>
            {tone}
            <ChevronDown size={12} />
            {tones && (
              <span className="absolute bottom-[33px] left-0 z-10 w-[116px] border bg-white py-0.5" style={{ borderColor: '#C7C3BD', color: K.fg, boxShadow: '0 4px 10px rgba(0,0,0,.12)' }}>
                {TONES.map((l) => (
                  <span key={l} data-t={`tone-${l}`} className="block px-2 leading-[22px]" style={l === (hot ?? tone) ? { background: '#1967D2', color: '#fff' } : undefined}>
                    {l}
                  </span>
                ))}
              </span>
            )}
          </span>
          <span data-t="generate" className="flex h-[31px] flex-1 items-center justify-center gap-1.5 rounded-lg font-medium" style={{ background: ready ? VIOLET : K.soft, color: ready ? '#fff' : K.muted }}>
            {ai === 'busy' ? <Spinner size={13} /> : <Sparkles size={14} />}
            {ai === 'busy' ? 'Generating…' : ai === 'done' ? 'Regenerate' : 'Generate'}
          </span>
        </div>
        {ai === 'done' && (
          <div style={{ animation: 'svc-in .3s ease-out' }}>
            <div className="rounded-lg border px-3 py-2.5 text-[14px] leading-5" style={VIOLET_CARD}>
              {reply}
            </div>
            <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[12px] leading-[18px]">
              <span className="flex items-center gap-1 px-2 py-1" style={muted}>
                <RefreshCw size={12} />
                Redo
              </span>
              <span data-t="use" className="flex items-center gap-1 rounded-lg px-3 py-1 font-medium text-white" style={{ background: WA }}>
                <Check size={12} />
                Use this
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Conversation({ chat, talk, draft = '', typing, writer, x = 648, w = 652 }: { chat: Chat; talk: Msg[]; draft?: string; typing?: boolean; writer?: ReactNode; x?: number; w?: number }) {
  const tool = (I: typeof Mic, on?: boolean) => (
    <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: on ? WA : K.bg, color: on ? '#fff' : K.muted }}>
      <I size={16} />
    </span>
  );
  return (
    <At x={x} y={73} w={w} h={883} className="flex flex-col">
      <div className="flex h-[66px] shrink-0 items-center gap-3 border-b px-4" style={{ ...line, background: BAR }}>
        <Face who={chat.who} c={chat.c} size={40} />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] leading-5 font-medium">{chat.who}</div>
          <div className="text-[12px] leading-[18px]" style={muted}>
            {chat.tel}
          </div>
        </div>
        <div className="flex gap-1">
          <Round>
            <RefreshCw size={18} />
          </Round>
          <Round>
            <Search size={18} />
          </Round>
          <Round on>
            <PanelRight size={18} />
          </Round>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-4 pt-4 pb-2" style={{ background: WALL }}>
        <div key={chat.who} className="shrink-0">
          {talk.map((m) => (
            <Bubble key={m.text} m={m} chat={chat} />
          ))}
        </div>
      </div>
      <div className="shrink-0 px-4 pt-2 pb-3" style={{ background: BAR }}>
        {writer}
        <div className="mb-2 flex items-center gap-1">
          <span data-t="ai" className="flex h-7 w-7 items-center justify-center rounded-full border" style={{ borderColor: '#DDD6FE', background: writer ? VIOLET : K.bg, color: writer ? '#fff' : VIOLET }}>
            <Sparkles size={16} />
          </span>
          {tool(MessageCircle, true)}
          {tool(Picture)}
          {tool(FileText)}
          {tool(Video)}
          {tool(Music)}
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1 rounded-lg px-3 py-2" style={{ background: K.bg }}>
            <div data-t="msg" className="min-h-[24px] text-[14px] leading-5">
              {draft}
              {typing && <Caret />}
              {!draft && <span style={muted}>Type a message</span>}
            </div>
            <div className="mt-1 flex h-6 items-center justify-between" style={muted}>
              <span className="flex items-center gap-3">
                <Smile size={16} />
                {draft && <Sparkles size={16} style={{ color: VIOLET }} />}
              </span>
              <Maximize2 size={13} />
            </div>
          </div>
          <span data-t="send" className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: draft ? WA : undefined, color: draft ? '#fff' : K.muted }}>
            {draft ? <Send size={20} /> : <Mic size={24} />}
          </span>
        </div>
      </div>
    </At>
  );
}

/* ── Details ── */

const Section = ({ title, open, t, children }: { title: string; open?: boolean; t?: string; children?: ReactNode }) => (
  <div className="border-b" style={line}>
    <div data-t={t} className="flex h-[43px] items-center justify-between px-4 text-[12px] font-semibold tracking-[.025em] uppercase" style={muted}>
      {title}
      {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
    </div>
    {open && (
      <div className="px-4 pb-4" style={{ animation: 'svc-fade .25s ease-out' }}>
        {children}
      </div>
    )}
  </div>
);

export type Status = 'Open' | 'Pending' | 'Closed';
const STATUS: Record<Status, CSSProperties> = {
  Open: { background: 'rgba(33,196,93,.2)', color: '#126E34' },
  Pending: { background: 'rgba(245,159,10,.2)', color: '#9B5208' },
  Closed: { background: K.soft, color: K.muted },
};
export type Lead = 'busy' | 'done' | null;

/** The right panel. `assign`, `tagForm`, `notes` and `summary` are the open forms and sections. */
export function Details({
  chat,
  status = 'Open',
  menu,
  assign,
  tagForm,
  notes,
  crm,
  lead = null,
  summary,
}: {
  chat: Chat;
  status?: Status;
  /** The lit option when the status list is open. */
  menu?: Status | 'open' | null;
  assign?: ReactNode;
  tagForm?: ReactNode;
  notes?: ReactNode;
  crm?: boolean;
  lead?: Lead;
  summary?: ReactNode;
}) {
  const has = chat.tags ?? [];
  const team = chat.team ?? [];
  const add = (I: typeof Mic, l: string, t: string) => (
    <span data-t={t} className="mt-2.5 flex items-center gap-1.5 text-[12px] leading-[18px]" style={{ color: '#128C4B' }}>
      <I size={14} />
      {l}
    </span>
  );
  return (
    <At x={1300} y={73} w={300} h={883} className="border-l" style={{ ...line, background: K.bg }}>
      <div className="border-b px-4 py-4" style={line}>
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[14px] font-semibold">{chat.who}</span>
          <span className="relative">
            <span data-t="status" className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] leading-[18px] font-medium" style={STATUS[status]}>
              {status}
              <ChevronDown size={12} />
            </span>
            {menu && (
              <span className="absolute top-[30px] right-0 z-20 block w-[120px] rounded-lg border py-1 shadow-lg" style={{ ...line, background: K.bg, animation: 'svc-fade .15s ease-out' }}>
                {(Object.keys(STATUS) as Status[]).map((l) => (
                  <span key={l} data-t={`st-${l}`} className="block px-3 py-1.5 text-[12px] leading-[18px] font-medium" style={{ background: l === menu ? ACCENT : undefined }}>
                    <span className="rounded-full px-2 py-0.5" style={STATUS[l]}>
                      {l}
                    </span>
                  </span>
                ))}
              </span>
            )}
          </span>
        </div>
        <div className="text-[12px] leading-[18px]" style={muted}>
          {chat.tel}
        </div>
      </div>
      <Section title="Assignees" open>
        <div className="flex flex-col gap-2">
          {!team.length && (
            <span className="text-[12px] leading-[18px] italic" style={muted}>
              No assignees yet
            </span>
          )}
          {team.map((who) => (
            <div key={who} className="flex items-center gap-2" style={{ animation: 'svc-fade .3s ease-out' }}>
              <Face who={who} size={28} />
              <div className="flex-1">
                <div className="text-[12px] leading-[18px] font-medium">{who}</div>
                <div className="text-[10px] leading-[15px]" style={muted}>
                  {who.split(' ')[0].toLowerCase()}@brightline.studio
                </div>
              </div>
              <X size={14} style={muted} />
            </div>
          ))}
        </div>
        {assign ?? add(UserPlus, 'Add Assignee', 'assign')}
      </Section>
      <Section title="Tags" open>
        <div className="flex flex-wrap gap-1.5">
          {!has.length && (
            <span className="text-[12px] leading-[18px] italic" style={muted}>
              No tags
            </span>
          )}
          {has.map((g) => (
            <span key={g.l} className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] leading-[17px] font-medium text-white" style={{ background: g.c, animation: 'svc-pop .2s ease-out' }}>
              {g.l}
              <X size={10} />
            </span>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5 border-t pt-1.5" style={line}>
          {TAGS.filter((g) => !has.some((h) => h.l === g.l)).map((g) => (
            <span key={g.l} data-t={`tag-${g.l}`} className="flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 text-[11px] leading-[17px] font-medium" style={{ borderColor: g.c, color: g.c }}>
              <Plus size={10} />
              {g.l}
            </span>
          ))}
        </div>
        {tagForm ?? add(Plus, 'New Tag', 'new-tag')}
      </Section>
      <Section title="Notes" open={!!notes} t="notes">
        {notes}
      </Section>
      <Section title="CRM" open={crm} t="crm">
        {lead === 'done' ? (
          <div className="mb-2 flex h-[34px] items-center justify-between text-[12px]" style={{ ...muted, animation: 'svc-fade .3s ease-out' }}>
            Lead created
            <span data-t="view" className="flex items-center gap-1" style={{ color: '#175DCF' }}>
              View Lead
              <ExternalLink size={12} />
            </span>
          </div>
        ) : (
          <span data-t="lead" className="mb-2 flex h-[34px] items-center justify-center gap-2 rounded-lg border text-[12px]" style={{ borderColor: WA, color: lead ? '#fff' : '#128C4B', background: lead ? WA : undefined }}>
            {lead ? <Spinner size={13} /> : <UserPlus size={14} />}
            Convert to Lead
          </span>
        )}
        <span className="flex h-[34px] items-center justify-center gap-2 rounded-lg border text-[12px]" style={{ borderColor: 'rgba(60,131,246,.6)', color: K.info }}>
          <UserPlus size={14} />
          Convert to Contact
        </span>
      </Section>
      <Section title="✨ AI Summary" open={!!summary} t="summary">
        {summary}
      </Section>
    </At>
  );
}

/* ── The film ── */

type St = { open: boolean; ai: Ai; focus: string | null; ask: string; draft: string; sent: boolean; answered: boolean; tagged: boolean; crm: boolean; lead: Lead };
const START: St = { open: false, ai: null, focus: null, ask: '', draft: '', sent: false, answered: false, tagged: false, crm: false, lead: null };
const END: St = { ...START, open: true, sent: true, answered: true, tagged: true, crm: true, lead: 'done' };

export function WhatsAppHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async ({ k, click }, set) => {
    await k.wait(1100);
    // A new chat from the shared inbox.
    await click('chat-0', { travel: 900 });
    set({ open: true });
    await k.wait(1500);
    // AI writes the reply.
    await click('ai', { travel: 850 });
    set({ ai: 'open' });
    await k.wait(600);
    await click('ask', { travel: 500, dx: -150 });
    set({ focus: 'ask' });
    await k.type((ask) => set({ ask }), ASK, 36);
    await k.wait(300);
    await click('generate', { travel: 500 });
    set({ focus: null, ai: 'busy' });
    await k.wait(1300);
    set({ ai: 'done' });
    await k.wait(1700);
    await click('use', { travel: 600 });
    set({ ai: null, ask: '', draft: REPLY });
    await k.wait(1200);
    await click('send', { travel: 650 });
    set({ draft: '', sent: true });
    await k.wait(1800);
    set({ answered: true });
    await k.wait(1500);
    // The chat gets a tag and becomes a lead.
    await click(`tag-${WEB.l}`, { travel: 850 });
    set({ tagged: true });
    await k.wait(900);
    await click('crm', { travel: 600 });
    set({ crm: true });
    await k.wait(700);
    await click('lead', { travel: 500 });
    set({ lead: 'busy' });
    await k.wait(1000);
    set({ lead: 'done' });
    await k.wait(3000);
  });
  const hannah: Chat = {
    ...HANNAH,
    ...(s.open ? { unread: 0 } : {}),
    ...(s.sent ? { last: REPLY, at: '10:06 AM' } : {}),
    ...(s.answered ? { last: ANSWER, at: '10:08 AM' } : {}),
    tags: s.tagged ? [LEAD, WEB] : [LEAD],
  };
  const chat = s.open ? hannah : HARBOR;
  const talk: Msg[] = s.open ? [...HANNAH_TALK, ...(s.sent ? [{ by: ME, text: REPLY, at: '10:06 AM', seen: s.answered }] : []), ...(s.answered ? [{ text: ANSWER, at: '10:08 AM' }] : [])] : HARBOR_TALK;
  return (
    <div ref={ref}>
      <Stage shell="team" active="WhatsApp" open={['Main menu']} crumbs={['WhatsApp']} cur={cur}>
        <Chats list={CHATS.map((c) => (c === HANNAH ? hannah : c))} on={chat.who} />
        <Conversation chat={chat} talk={talk} draft={s.draft} writer={s.ai && <Writer ai={s.ai} ask={s.ask} focus={s.focus === 'ask'} reply={REPLY} />} />
        <Details chat={chat} crm={s.crm} lead={s.lead} />
      </Stage>
    </div>
  );
}
