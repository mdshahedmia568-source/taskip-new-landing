'use client';

import type { CSSProperties, ReactNode } from 'react';
import {
  Activity,
  Bold,
  CalendarDays,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Code,
  Ellipsis,
  Expand,
  Eye,
  FileText,
  Flag,
  Folder,
  GitFork,
  Images,
  Italic,
  Link,
  ListTree,
  LockOpen,
  Maximize,
  MessageCircle,
  Paperclip,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  Repeat2,
  Search,
  Send,
  Smile,
  Sparkles,
  SquareCheckBig,
  SquarePen,
  Strikethrough,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, Cover, INPUT_SHADOW, K, type IconT } from './ServiceAppScreens';
import { Avatar, P, pa } from './PortalAppParts';
import { FLAG, Overlay, POP, PrioFlag, TaskId, type Prio } from './ProjectAppScreens';

/*
 * The task window of the live Taskip app (app.taskip.net), at the page coordinates it opens at
 * in a 1600px wide viewport. Filled lists (subtasks, dependencies, comments) follow the app's
 * own markup for those rows.
 */

export type DlgTab = 'Description' | 'Subtasks' | 'Dependencies' | 'Emails' | 'Custom fields' | 'Attachments' | 'History';
const TABS: [DlgTab, number, number][] = [
  ['Description', 217, 101],
  ['Subtasks', 321, 86],
  ['Dependencies', 411, 120],
  ['Emails', 535, 67],
  ['Custom fields', 607, 116],
  ['Attachments', 727, 109],
  ['History', 840, 72],
];

export type Sub = { t: string; done: boolean };
export type Comment = { who: string; at: string; body: ReactNode };
export type Event = { kind: 'edit' | 'user' | 'new' | 'file' | 'move'; text: string; who: string; when: string; group: string };
/** The timer's own menu: what is tracked so far, and logging time by hand. */
export type Track = { open: boolean; total: string; dur: string; note: string; focus: 'dur' | 'note' | null; logs: { t: string; at: string; dur: string; who: string }[] };
export type Dlg = {
  track?: Track;
  tab: DlgTab;
  prio: Prio;
  prioMenu: boolean;
  /** Tracked seconds while the timer runs; null when it is stopped. */
  sec: number | null;
  subs: Sub[];
  draft: string | null;
  dep: 'none' | 'form' | 'pick' | 'picked' | 'added';
  comments: Comment[];
  text: ReactNode;
  focus: boolean;
  mention: boolean;
  file: 'none' | 'busy' | 'done';
};
export const DLG: Dlg = { tab: 'Description', prio: 'Medium', prioMenu: false, sec: null, subs: [], draft: null, dep: 'none', comments: [], text: null, focus: false, mention: false, file: 'none' };

const INK: Record<Prio, string> = { Urgent: '#B42318', High: K.warn, Medium: K.info, Low: K.ok };
const muted: CSSProperties = { color: K.muted };
const tick = (on: boolean, size = 16) => (
  <span className="flex shrink-0 items-center justify-center rounded border" style={{ width: size, height: size, borderColor: on ? P : K.line, background: on ? P : K.bg, color: K.onPri }}>
    {on && <Check size={size - 3} strokeWidth={2.4} />}
  </span>
);
export const Mention = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-md px-1.5 py-0.5 leading-[18px] font-medium" style={{ background: 'rgba(60,131,246,.15)', color: '#3C83F6' }}>
    @{children}
  </span>
);
const Round = ({ x, y, I }: { x: number; y: number; I: IconT }) => (
  <At x={x} y={y} w={56} h={56} className="flex items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
    <I size={26} strokeWidth={1.6} />
  </At>
);
/** A field chip in the task's details box. */
function Chip({ children, w, t, style }: { children: ReactNode; w?: number; t?: string; style?: CSSProperties }) {
  return (
    <span data-t={t} className="flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12px] whitespace-nowrap" style={{ borderColor: K.line, width: w, ...style }}>
      {children}
    </span>
  );
}

const clock = (n: number) => [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60].map((v) => String(v).padStart(2, '0')).join(':');

function Subtasks({ d }: { d: Dlg }) {
  const done = d.subs.filter((s) => s.done).length;
  const any = d.subs.length > 0 || d.draft !== null;
  const total = d.subs.length + (d.draft === null ? 0 : 1);
  return (
    <>
      <At x={217} y={358} className="flex items-center gap-2.5 text-[14px] leading-5 font-medium">
        <ListTree size={16} strokeWidth={1.75} style={muted} />
        Subtasks
        {any && (
          <>
            <span className="h-1.5 w-20 overflow-hidden rounded-full" style={{ background: K.soft }}>
              <span className="block h-full rounded-full" style={{ width: `${(done / total) * 100}%`, background: P, transition: 'width 300ms' }} />
            </span>
            <span className="text-[12px] font-normal" style={muted}>
              {done}/{total}
            </span>
          </>
        )}
      </At>
      {any && (
        <At x={714} y={354} w={135} h={30} className="flex items-center gap-1 rounded-md p-0.5 text-[12px]" style={{ background: K.soft }}>
          {['All', 'Open', 'Done'].map((l, i) => (
            <span key={l} className="flex h-[26px] items-center rounded px-2" style={i ? muted : { background: K.bg, boxShadow: INPUT_SHADOW }}>
              {l}
            </span>
          ))}
        </At>
      )}
      <At x={857} y={355} w={114} h={28} t="sub-add" className="flex items-center gap-1 rounded-md border bg-white px-2.5 text-[12px] font-medium whitespace-nowrap" style={{ borderColor: K.line, opacity: d.draft === null ? 1 : 0.5 }}>
        <Plus size={16} strokeWidth={1.75} />
        Add subtask
      </At>
      {any ? (
        <At x={217} y={396} w={754} className="overflow-hidden rounded-md border text-[14px] leading-[19px]" style={{ borderColor: K.line }}>
          {d.subs.map((s, i) => (
            <div key={s.t} className="flex items-center gap-2.5 py-2.5 pr-3 pl-[38px]" style={{ borderTop: i ? `1px solid ${K.line}` : undefined, color: s.done ? K.muted : K.fg, animation: 'svc-fade .25s ease-out' }}>
              <span data-t={`sub-${i}`}>{tick(s.done)}</span>
              <span className={s.done ? 'line-through' : undefined}>{s.t}</span>
              <span className="ml-auto opacity-60">
                <Avatar name="Olivia Reed" size={20} />
              </span>
            </div>
          ))}
          {d.draft !== null && (
            <div className="flex h-[52px] items-center gap-2 pr-3 pl-[38px]" style={{ borderTop: d.subs.length ? `1px solid ${K.line}` : undefined }}>
              {tick(false)}
              <span className="ml-0.5 flex h-8 flex-1 items-center rounded-md border bg-white px-3" style={{ borderColor: K.muted }}>
                {d.draft || <span style={muted}>New subtask</span>}
                <Caret on />
              </span>
              <span data-t="sub-save" className="flex h-8 items-center rounded-md px-3 text-[12px] font-medium" style={{ background: P, color: K.onPri }}>
                Save
              </span>
              <span data-t="sub-cancel" className="flex h-8 items-center rounded-md border bg-white px-3 text-[12px] font-medium" style={{ borderColor: K.line }}>
                Cancel
              </span>
            </div>
          )}
        </At>
      ) : (
        <At x={217} y={394} w={754} h={118} className="flex flex-col items-center rounded-md border border-dashed pt-6 text-[13px] font-semibold" style={{ borderColor: K.line }}>
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
            <ListTree size={20} strokeWidth={1.75} />
          </span>
          No subtasks yet
        </At>
      )}
    </>
  );
}

function Dependencies({ d, tasks }: { d: Dlg; tasks: [string, string][] }) {
  const empty = 'flex h-10 items-center rounded-md border border-dashed px-3 text-[12px]';
  const [id, t] = tasks[0];
  return (
    <>
      <At x={217} y={358} className="flex items-center gap-2.5 text-[14px] leading-5 font-medium">
        <GitFork size={16} strokeWidth={1.75} style={muted} />
        Dependencies
      </At>
      <At x={943} y={354} w={28} h={28} t="dep-add" className="flex items-center justify-center rounded-md border bg-white" style={{ borderColor: K.line }}>
        <Plus size={16} strokeWidth={1.75} />
      </At>
      <At x={217} y={394} w={754} className="flex flex-col gap-1.5 text-[12px] leading-[18px]" style={muted}>
        <span className="font-medium">Blocked by</span>
        {d.dep === 'added' ? (
          <span className="flex h-9 items-center gap-2 rounded-lg border px-2.5" style={{ borderColor: K.line, animation: 'svc-in .25s ease-out' }}>
            <TaskId>{id}</TaskId>
            <span className="flex-1 text-[13px]" style={{ color: K.fg }}>
              {t}
            </span>
            <span className="rounded-full px-1.5 text-[10.5px] leading-5 font-medium" style={{ background: 'rgba(60,131,246,.15)', color: '#3C83F6' }}>
              In progress
            </span>
            <span className="text-[11px] font-medium">FS</span>
            <span className="flex h-6 w-6 items-center justify-center">
              <X size={14} strokeWidth={1.75} />
            </span>
          </span>
        ) : (
          <span className={empty} style={{ borderColor: K.line }}>
            Nothing blocks this task.
          </span>
        )}
        <span className="mt-1.5 font-medium">Blocks</span>
        <span className={empty} style={{ borderColor: K.line }}>
          This task blocks nothing.
        </span>
      </At>
      {(d.dep === 'form' || d.dep === 'pick' || d.dep === 'picked') && (
        <At x={651} y={387} w={320} h={170} className="z-10 rounded-lg border" style={POP}>
          <At x={16} y={16} w={286} h={40} t="dep-on" className="flex items-center justify-between rounded-md border px-4 text-[14px]" style={{ borderColor: K.line, color: d.dep === 'picked' ? K.fg : K.muted }}>
            <span className="truncate">{d.dep === 'picked' ? `${id} ${t}` : 'Depends on'}</span>
            <ChevronDown size={16} strokeWidth={1.75} />
          </At>
          <At x={16} y={68} w={168} h={36} className="flex items-center justify-between rounded-md border px-3 text-[13px]" style={{ borderColor: K.line }}>
            Finish to start
            <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.6 }} />
          </At>
          <At x={192} y={68} w={110} h={36} className="flex items-center rounded-md border px-3 text-[13px]" style={{ borderColor: K.line }}>
            0
          </At>
          <At x={16} y={116} w={138} h={36} t="dep-save" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: d.dep === 'picked' ? 1 : 0.5 }}>
            Add dependency
          </At>
          <At x={162} y={116} w={70} h={36} className="flex items-center justify-center text-[14px] font-medium">
            Cancel
          </At>
        </At>
      )}
      {d.dep === 'pick' && (
        <At x={668} y={448} w={286} className="z-20 rounded-md border" style={POP}>
          <div className="flex h-[49px] items-center gap-2 border-b px-6 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
            <Search size={16} strokeWidth={1.75} style={{ color: K.fg }} />
            Search tasks
          </div>
          <div className="p-1">
            {tasks.map(([k, l], i) => (
              <div key={k} data-t={i ? undefined : 'dep-pick'} className="flex h-8 items-center truncate rounded px-2 text-[14px]" style={{ background: i ? undefined : '#EEECE8' }}>
                {k} {l}
              </div>
            ))}
          </div>
        </At>
      )}
    </>
  );
}

function Attachments({ d }: { d: Dlg }) {
  return (
    <>
      <At x={217} y={354} className="text-[14px] leading-5 font-medium">
        Attachments
      </At>
      <At x={217} y={382} w={754} h={163} t="drop" className="flex flex-col items-center rounded-lg border border-dashed pt-[25px] text-[12px] leading-[18px]" style={{ background: K.soft, borderColor: K.line, color: K.muted }}>
        <Images size={50} strokeWidth={1.2} style={{ color: P }} />
        <span className="text-[16px] leading-6 font-medium" style={{ color: K.fg }}>
          Drop your files or <span style={{ color: P }}>Browse</span>
        </span>
        <span>Click to upload file &amp; should be under 300 MB</span>
        <span>Allowed File Types: jpg, jpeg, png, gif, svg, webp, bmp, csv, txt, pdf, doc, docx, xlsx, xls, zip, rar, mp4, mp3</span>
      </At>
      <At x={217} y={553} className="flex items-center gap-2 text-[12px] leading-[18px]" style={muted}>
        {tick(true)}
        Visible to client
      </At>
      {d.file === 'done' && (
        <At x={217} y={587} w={80} h={80} t="thumb" className="overflow-hidden rounded-md border" style={{ borderColor: K.line, animation: 'svc-pop .25s ease-out' }}>
          <Cover art="web" />
        </At>
      )}
    </>
  );
}

export const EV: Record<Event['kind'], [IconT, string, string]> = {
  move: [Activity, 'rgba(16,185,129,.1)', '#059669'],
  edit: [CalendarDays, 'rgba(16,185,129,.1)', '#059669'],
  file: [Paperclip, 'rgba(16,185,129,.1)', '#059669'],
  new: [Plus, 'rgba(16,185,129,.1)', '#059669'],
  user: [User, 'rgba(139,92,246,.1)', '#7C3AED'],
};

function History({ events }: { events: Event[] }) {
  return (
    <>
      <At x={245} y={368} w={698} h={34} className="flex gap-2.5 border-b pt-[7px] text-[13px] leading-5 font-semibold" style={{ borderColor: K.line }}>
        Today
        <span className="text-[12.5px] font-normal" style={muted}>
          {events.length} activities
        </span>
      </At>
      <At x={259} y={402} w={1} h={14 + events.length * 63.5} style={{ background: K.line }} />
      {events.map((e, i) => {
        const [I, bg, c] = EV[e.kind];
        const y = 416 + i * 63.5;
        return (
          <div key={e.text}>
            <At x={245} y={y} w={29} h={29} className="rounded-full" style={{ background: K.bg }}>
              <span className="flex h-full w-full items-center justify-center rounded-full" style={{ background: bg, color: c }}>
                <I size={14} strokeWidth={1.75} />
              </span>
            </At>
            <At x={286} y={y + 2} w={649} className="text-[13.5px] leading-5">
              {e.text}
            </At>
            <At x={286} y={y + 27} className="flex items-center gap-[7px] text-[12px] leading-[18px]" style={muted}>
              <Avatar name={e.who} size={20} />
              {e.when}
              <span className="h-[3px] w-[3px] rounded-full" style={{ background: 'rgba(112,107,102,.5)' }} />
              {e.group}
            </At>
          </div>
        );
      })}
    </>
  );
}

function Comments({ d, team }: { d: Dlg; team: string[] }) {
  const bar: (IconT | null)[] = [Bold, Italic, Strikethrough, Code, null, Link, Smile, Paperclip, null, Expand, ChevronDown];
  const barX = [1002, 1032, 1062, 1092, 0, 1133, 1163, 1193, 0, 1234, 1264];
  const live = !!d.text;
  return (
    <>
      <At x={987} y={136} w={396} h={731} className="overflow-hidden rounded-xl border" style={{ borderColor: K.line, background: K.bg }}>
        <div className="flex h-[53px] items-center gap-2 border-b px-4 text-[14px] font-semibold" style={{ borderColor: K.line }}>
          <MessageCircle size={16} strokeWidth={1.75} style={muted} />
          Comments
          {d.comments.length > 0 && (
            <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[11px]" style={{ background: K.soft, color: K.muted }}>
              {d.comments.length}
            </span>
          )}
          <RefreshCw size={16} strokeWidth={1.75} className="ml-auto" style={{ ...muted, marginRight: 6 }} />
        </div>
        {d.comments.length > 0 && (
          <div className="px-2 py-3">
            <div className="relative my-3 flex justify-center">
              <span className="absolute inset-x-0 top-1/2 h-px" style={{ background: K.line }} />
              <span className="relative rounded-full border px-3 text-[10px] leading-[19px] font-semibold tracking-wide uppercase" style={{ borderColor: K.line, background: K.soft, color: K.muted }}>
                Today
              </span>
            </div>
            {d.comments.map((c) => (
              <div key={c.at} className="mt-2.5 flex gap-2.5 px-2 pt-1 pb-0.5" style={{ animation: 'svc-in .3s ease-out' }}>
                <Avatar name={c.who} size={32} />
                <div className="min-w-0 flex-1 text-[14px] leading-[21px]">
                  <div className="mb-0.5 flex items-baseline gap-2 font-semibold">
                    {c.who}
                    <span className="text-[10px] font-normal" style={muted}>
                      {c.at}
                    </span>
                  </div>
                  {c.body}
                </div>
              </div>
            ))}
          </div>
        )}
      </At>
      {!d.comments.length && (
        <>
          <Round x={1157} y={381} I={MessageCircle} />
          <At x={1075} y={449} w={220} className="text-center text-[12px] leading-[18px]" style={muted}>
            <span className="mb-1 block text-[14px] leading-5 font-semibold" style={{ color: K.fg }}>
              No comments yet
            </span>
            Be the first to add a comment on this task.
          </At>
        </>
      )}
      <At x={988} y={699} w={394} h={167} className="overflow-hidden rounded-b-xl border-t" style={{ borderColor: K.line, background: K.bg }}>
        <div className="h-[41px] border-b" style={{ borderColor: K.line, background: 'rgba(242,241,237,.5)' }} />
      </At>
      {bar.map((I, i) =>
        I ? (
          <At key={i} x={barX[i]} y={712}>
            <I size={16} strokeWidth={1.75} style={muted} />
          </At>
        ) : (
          <At key={i} x={i < 6 ? 1120 : 1221} y={712} w={1} h={16} style={{ background: K.line }} />
        ),
      )}
      <At x={1010} y={764} w={350} t="comment" className="text-[14px] leading-[22px]">
        {d.text ?? (!d.focus && <span style={muted}>Write a comment...</span>)}
        <Caret on={d.focus} />
      </At>
      <At x={1000} y={847} className="text-[10px] leading-[15px]" style={muted}>
        Enter to send · Shift+Enter for new line
      </At>
      <At x={1270} y={830} w={28} h={28} className="flex items-center justify-center rounded border" style={{ borderColor: K.line, color: K.muted }}>
        <LockOpen size={14} strokeWidth={1.75} />
      </At>
      <At x={1304} y={830} w={69} h={28} t="comment-send" className="flex items-center justify-center gap-1.5 rounded text-[12px] font-medium" style={{ background: P, color: K.onPri, opacity: live ? 1 : 0.8 }}>
        <Send size={14} strokeWidth={1.75} />
        Send
      </At>
      {d.mention && (
        <At x={1028} y={757 - team.length * 47} w={278} className="z-10 overflow-hidden rounded-md" style={{ background: K.bg, boxShadow: '0 10px 24px rgba(0,0,0,.16), 0 0 0 1px rgba(0,0,0,.05)', animation: 'svc-in .18s ease-out' }}>
          {team.map((n, i) => (
            <div key={n} data-t={i ? undefined : 'mention'} className="flex h-[47px] items-center gap-2 px-2" style={{ background: i ? undefined : '#EEECE8' }}>
              <span className="relative">
                <Avatar name={n} size={24} />
                <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full border" style={{ background: 'rgba(112,107,102,.4)', borderColor: K.bg }} />
              </span>
              <span className="text-[12px] leading-[18px] font-medium">
                {n}
                <span className="block text-[10px] leading-[15px] font-normal" style={muted}>
                  Member
                </span>
              </span>
            </div>
          ))}
        </At>
      )}
    </>
  );
}

function TimerMenu({ k }: { k: Track }) {
  const field = (w: number, v: string, ph: string, id: 'dur' | 'note', mono?: boolean) => (
    <span data-t={`log-${id}`} className={`flex h-8 items-center overflow-hidden rounded-md border px-2.5 text-[12px] whitespace-nowrap ${mono ? 'font-mono' : ''}`} style={{ width: w, borderColor: k.focus === id ? P : K.line }}>
      {v || (k.focus === id ? '' : <span style={muted}>{ph}</span>)}
      <Caret on={k.focus === id} />
    </span>
  );
  return (
    <At x={785} y={123} w={330} className="z-20 rounded-md border" style={{ ...POP, background: K.bg }}>
      <div className="flex h-[49px] items-center justify-between border-b px-3.5 text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
        Total tracked
        <span className="font-mono text-[16px]" style={{ color: K.fg }}>
          {k.total}
        </span>
      </div>
      <div className="flex h-10 items-center gap-2 border-b px-3.5 text-[12px]" style={{ borderColor: K.line }}>
        <Clock size={13} strokeWidth={1.75} style={muted} />
        Set estimate
      </div>
      <div className="border-b px-3 pt-2.5 pb-3" style={{ borderColor: K.line }}>
        <div className="mb-1.5 text-[10px] leading-[15px] uppercase" style={muted}>
          Log time entry
        </div>
        <div className="flex gap-1.5">
          {field(84, k.dur, '1h 30m', 'dur', true)}
          {field(160, k.note, 'What did you work on?', 'note')}
          <span data-t="log-add" className="flex h-8 w-12 items-center justify-center rounded-md text-[12px] font-semibold" style={{ background: P, color: K.onPri }}>
            Add
          </span>
        </div>
      </div>
      {k.logs.map((l) => (
        <div key={l.t} className="flex items-center gap-2.5 border-b px-3.5 py-2 last:border-b-0" style={{ borderColor: K.line, animation: 'svc-fade .3s ease-out' }}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold" style={{ background: K.soft, color: K.muted }}>
            {initials(l.who)}
          </span>
          <span className="flex-1 text-[12px] leading-[18px]">
            {l.t}
            <span className="block text-[11px] leading-[16px]" style={muted}>
              {l.at}
            </span>
          </span>
          <span className="font-mono text-[12px]" style={muted}>
            {l.dur}
          </span>
          <Trash2 size={14} strokeWidth={1.75} style={{ ...muted, opacity: 0.6 }} />
        </div>
      ))}
    </At>
  );
}

export const initials = (n: string) =>
  n
    .split(' ')
    .map((p) => p[0])
    .join('');

export type TaskInfo = { id: string; title: string; stage: string; by: string; from: string; to: string; left: string; assignee: string; manager: string; others: [string, string][]; team: string[]; events: Event[] };

export function TaskDialog({ d, task }: { d: Dlg; task: TaskInfo }) {
  const sq = (x: number, I: IconT, t?: string) => (
    <At x={x} y={88} w={32} h={32} t={t} className="flex items-center justify-center rounded-lg border" style={{ borderColor: K.line, color: K.muted }}>
      <I size={16} strokeWidth={1.75} />
    </At>
  );
  const run = d.sec !== null;
  return (
    <>
      <Overlay />
      <div className="absolute inset-0 z-30" style={{ animation: 'svc-pop .22s ease-out' }}>
        <At x={200} y={72} w={1200} h={812} className="rounded-lg" style={{ background: K.bg, boxShadow: '0 25px 50px -12px rgba(0,0,0,.25)' }} />
        <At x={217} y={88} h={32} className="flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap" style={muted}>
          <Folder size={14} strokeWidth={1.75} />
          Website Redesign <span className="font-normal">/</span> {task.stage} <span className="font-normal">/</span>
          <span className="font-mono text-[11px]">
            <TaskId>{task.id}</TaskId>
          </span>
          <span className="flex h-8 w-[90px] items-center gap-2 rounded-md border px-3" style={{ borderColor: K.line, color: K.fg }}>
            <SquareCheckBig size={14} strokeWidth={1.75} style={muted} />
            Task
            <ChevronDown size={12} />
          </span>
        </At>
        <At x={920} y={89} w={196} h={30} className="flex justify-end">
          <span className="flex overflow-hidden rounded-md border text-[12px] font-medium" style={{ borderColor: run ? pa(40) : K.line }}>
            <span data-t="timer" className="flex items-center gap-1.5 px-2.5 font-mono tabular-nums" style={{ background: run ? pa(10) : undefined, color: run ? P : K.fg }}>
            {run ? <span className="h-[9px] w-[9px] rounded-[2px]" style={{ background: P }} /> : <Play size={14} strokeWidth={1.75} style={muted} />}
            {run ? clock(d.sec!) : (d.track?.total ?? '0m')}
          </span>
          <span data-t="timer-menu" className="flex w-[29px] items-center justify-center border-l" style={{ borderColor: K.line, color: K.muted }}>
            <ChevronDown size={14} />
          </span>
          </span>
        </At>
        {d.track?.open && <TimerMenu k={d.track} />}
        <At x={1124} y={89} w={131} h={30} className="flex overflow-hidden rounded-md border text-[12px] font-medium" style={{ borderColor: K.line }}>
          <span className="flex flex-1 items-center gap-1.5 px-2.5" style={{ background: pa(10), color: P }}>
            <Eye size={14} strokeWidth={1.75} />
            Watching
          </span>
          <span className="flex w-[38px] items-center justify-center gap-1 border-l" style={{ borderColor: K.line, color: K.muted }}>
            1 <ChevronDown size={12} />
          </span>
        </At>
        {sq(1263, Maximize)}
        {sq(1303, Ellipsis)}
        {sq(1351, X, 'close')}

        <At x={217} y={138} className="flex items-center gap-2 text-[20px] leading-7 font-semibold whitespace-nowrap">
          {task.title}
          <Pencil size={14} strokeWidth={1.75} style={muted} />
        </At>
        <At x={217} y={174} className="text-[12px] leading-[18px]" style={muted}>
          Created by {task.by} &nbsp;·&nbsp; Created via Internal &nbsp;·&nbsp; {task.id}
        </At>
        <At x={217} y={204} w={754} h={88} className="flex flex-col justify-center gap-[6px] rounded-lg border pl-3" style={{ borderColor: K.line }}>
          <div className="flex gap-1.5">
            <Chip style={{ background: 'rgba(60,131,246,.15)', color: K.info, borderColor: 'transparent', fontWeight: 500 }}>
              <span className="h-[7px] w-[7px] rounded-full" style={{ background: '#3C83F6' }} />
              {task.stage}
              <ChevronDown size={12} />
            </Chip>
            <Chip>
              <CircleCheck size={14} strokeWidth={1.75} />
              Mark complete
            </Chip>
            <span className="relative">
              <Chip t="prio" style={{ background: `color-mix(in srgb, ${FLAG[d.prio]} 15%, transparent)`, color: INK[d.prio], borderColor: 'transparent', fontWeight: 500 }}>
                <PrioFlag p={d.prio} />
                {d.prio}
                <ChevronDown size={12} />
              </Chip>
              {d.prioMenu && (
                <span className="absolute z-10 block w-[168px] rounded-md border p-1.5" style={{ left: 0, top: 36, ...POP }}>
                  <span className="block px-2 pt-1 pb-1.5 text-[11px] leading-4 font-medium tracking-[.03em] uppercase" style={muted}>
                    Set priority
                  </span>
                  {(Object.keys(FLAG) as Prio[]).map((l) => (
                    <span key={l} data-t={`prio-${l}`} className="flex h-[30px] items-center gap-2 rounded-md px-2 text-[13px]">
                      <PrioFlag p={l} size={14} />
                      <span className="flex-1">{l}</span>
                      {l === d.prio && <Check size={14} style={{ color: P }} />}
                    </span>
                  ))}
                </span>
              )}
            </span>
            <Chip>
              <CalendarDays size={14} strokeWidth={1.75} style={muted} />
              {task.from}
              <span style={muted}>→</span>
              {task.to}
              <span className="rounded-full px-1.5 text-[10px] leading-[19px] font-medium" style={{ background: pa(10), color: P }}>
                {task.left}
              </span>
            </Chip>
          </div>
          <div className="flex gap-1.5" style={muted}>
            <Chip style={{ paddingLeft: 8 }}>
              <span className="flex -space-x-2">
                <Avatar name={task.assignee} size={22} />
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-dashed" style={{ borderColor: K.muted, background: K.bg }}>
                  <Plus size={12} />
                </span>
              </span>
              Assignees
            </Chip>
            <Chip style={{ paddingLeft: 5 }}>
              <Avatar name={task.manager} size={24} />
              Manager
            </Chip>
            <Chip style={{ fontWeight: 500 }}>
              <Eye size={14} strokeWidth={1.75} />
              Visible to client
            </Chip>
            <Chip style={{ borderStyle: 'dashed' }}>
              <Flag size={13} strokeWidth={1.75} />
              Milestone
              <ChevronDown size={12} />
            </Chip>
            <Chip style={{ borderStyle: 'dashed' }}>
              <Repeat2 size={14} strokeWidth={1.75} />
              Add repeat
            </Chip>
          </div>
        </At>
        <At x={217} y={298} w={754} h={36} className="border-b" style={{ borderColor: K.line }} />
        {TABS.map(([l, x, w]) => (
          <At key={l} x={x} y={299} w={w} h={35} t={`d-${l}`} className="flex items-center justify-center border-b-2 text-[14px] font-medium" style={{ borderColor: l === d.tab ? P : 'transparent', color: l === d.tab ? P : K.fg }}>
            {l}
          </At>
        ))}
        {d.tab === 'Description' && (
          <>
            <At x={217} y={356} className="text-[14px] leading-5 font-medium">
              Description
            </At>
            <At x={923} y={358} className="flex gap-3" style={muted}>
              <Sparkles size={16} strokeWidth={1.75} style={{ color: K.info }} />
              <SquarePen size={16} strokeWidth={1.75} />
            </At>
            <Round x={566} y={410} I={FileText} />
            <At x={484} y={478} w={220} className="text-center text-[12px] leading-[18px]" style={muted}>
              <span className="mb-1 block text-[14px] leading-5 font-semibold" style={{ color: K.fg }}>
                No description yet.
              </span>
              Add details to help the team understand this task.
            </At>
            <At x={527} y={554} w={132} h={36} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={{ borderColor: K.line }}>
              Add description
            </At>
          </>
        )}
        {d.tab === 'Subtasks' && <Subtasks d={d} />}
        {d.tab === 'Dependencies' && <Dependencies d={d} tasks={task.others} />}
        {d.tab === 'Attachments' && <Attachments d={d} />}
        {d.tab === 'History' && <History events={task.events} />}
        <Comments d={d} team={task.team} />
      </div>
    </>
  );
}
