'use client';

import {
  ArrowUpDown,
  AtSign,
  Bold,
  CalendarDays,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  Code,
  Columns3,
  DollarSign,
  Eye,
  FileText,
  Filter,
  Flag,
  GanttChart,
  Hash,
  Image as ImageIcon,
  Inbox,
  Italic,
  Kanban,
  Layers,
  Link2,
  List,
  MessageSquare,
  MessageSquareText,
  Mic,
  MoreHorizontal,
  Paperclip,
  Pin,
  Plus,
  Search,
  Send,
  Smile,
  Strikethrough,
  Table2,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Avatar, Btn, T, UTabs, rise } from './ui';

/* Project page of the redesigned app: header, tab strip, the task Kanban and the project Inbox. */

export const PEOPLE = {
  rafi: { l: 'R', bg: '#DBF7E8', fg: '#15803D', name: 'Rafi Ahmed' },
  emma: { l: 'E', bg: '#EDE7FE', fg: '#6D28D9', name: 'Emma Clarke' },
  noah: { l: 'N', bg: '#E0EBFF', fg: '#1D4ED8', name: 'Noah Patel' },
  maya: { l: 'M', bg: '#FDE7F1', fg: '#BE185D', name: 'Maya Collins' },
};

export type Task = { id: string; code: string; title: string; date: string; pri: 'Low' | 'Medium' | 'High'; who: (keyof typeof PEOPLE)[]; comments?: number };
export const TASKS: Task[] = [
  { id: 't1', code: 'WRD-14', title: 'Blog & case study pages', date: '12 Dec → 16 Dec', pri: 'Medium', who: ['emma'] },
  { id: 't2', code: 'WRD-15', title: 'Contact form & CRM sync', date: '14 Dec → 18 Dec', pri: 'Low', who: ['noah'] },
  { id: 't3', code: 'WRD-11', title: 'Homepage build', date: '05 Dec → 12 Dec', pri: 'High', who: ['rafi', 'emma'], comments: 4 },
  { id: 't4', code: 'WRD-12', title: 'Pricing page', date: '08 Dec → 13 Dec', pri: 'Medium', who: ['emma'], comments: 2 },
  { id: 't5', code: 'WRD-09', title: 'Responsive QA pass', date: '10 Dec → 14 Dec', pri: 'High', who: ['noah'], comments: 3 },
  { id: 't6', code: 'WRD-10', title: 'SEO meta & sitemap', date: '11 Dec → 14 Dec', pri: 'Low', who: ['rafi'] },
  { id: 't7', code: 'WRD-04', title: 'Wireframes', date: '25 Nov → 29 Nov', pri: 'Medium', who: ['rafi'], comments: 6 },
  { id: 't8', code: 'WRD-06', title: 'Design system', date: '29 Nov → 04 Dec', pri: 'High', who: ['rafi', 'emma'], comments: 5 },
];
export const COLS = [
  { name: 'To Do', c: '#A8A29E' },
  { name: 'In Progress', c: '#3B82F6' },
  { name: 'Review', c: '#F59E0B' },
  { name: 'Done', c: '#22C55E' },
];
/** Stage per task. */
export const TASK_START: Record<string, number> = { t1: 0, t2: 0, t3: 1, t4: 1, t5: 2, t6: 2, t7: 3, t8: 3 };

const PRI = { Low: '#22C55E', Medium: '#F59E0B', High: '#EF4444' };

function Faces({ who, size = 22 }: { who: (keyof typeof PEOPLE)[]; size?: number }) {
  return (
    <span className="flex">
      {who.map((w, i) => {
        const p = PEOPLE[w];
        return <Avatar key={w} l={p.l} size={size} bg={p.bg} fg={p.fg} style={{ marginLeft: i ? -6 : 0, boxShadow: '0 0 0 2px #FBFAF8' }} />;
      })}
    </span>
  );
}

export function TaskCard({ t, stage, style, flash, dense }: { t: Task; stage: number; style?: CSSProperties; flash?: boolean; dense?: boolean }) {
  const col = COLS[stage];
  const done = stage === 3;
  return (
    <div
      className="rounded-[8px] pt-[10px] pb-[10px]"
      style={{
        paddingInline: dense ? 10 : 12,
        background: '#FBFAF8',
        boxShadow: flash ? `0 0 0 2px ${T.green}, 0 8px 20px rgba(22,163,74,.18)` : '0 1px 2px rgba(0,0,0,.06)',
        transition: 'box-shadow .4s ease',
        ...style,
      }}
    >
      <span className="rounded-[4px] border px-[5px] py-[1px] font-mono text-[10.5px]" style={{ borderColor: T.line, color: T.muted, background: '#fff' }}>
        {t.code}
      </span>
      <p className="mt-[7px] flex items-center gap-[7px] text-[14px] font-medium">
        {done ? (
          <span className="flex size-[14px] items-center justify-center rounded-[3px]" style={{ background: T.green }}>
            <Check className="size-[10px] text-white" strokeWidth={3} />
          </span>
        ) : (
          <CheckSquare className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
        )}
        <span className="truncate" style={{ textDecoration: done ? 'line-through' : undefined, textDecorationColor: '#B7B2AA' }}>
          {t.title}
        </span>
      </p>
      <p className="mt-[5px] flex items-center gap-[6px] text-[12px]" style={{ color: T.muted }}>
        <CalendarDays className="size-[12px]" strokeWidth={1.8} /> {t.date}
      </p>
      <div className="mt-[9px] flex items-center gap-[6px]">
        <span data-t={`status-${t.id}`} className="flex h-[24px] shrink-0 items-center gap-[5px] rounded-full border px-[8px] text-[11.5px] whitespace-nowrap" style={{ borderColor: T.line }}>
          <span className="size-[6px] rounded-full" style={{ background: col.c }} />
          {col.name}
          {!dense && <ChevronDown className="size-[11px]" style={{ color: T.muted }} strokeWidth={2} />}
        </span>
        <span className="flex h-[24px] shrink-0 items-center gap-[4px] rounded-full border px-[7px] text-[11.5px] whitespace-nowrap" style={{ borderColor: T.line }}>
          <Flag className="size-[11px]" style={{ color: PRI[t.pri] }} strokeWidth={2} />
          {!dense && t.pri}
        </span>
        {t.comments && !dense && (
          <span className="flex items-center gap-[3px] text-[11.5px]" style={{ color: T.muted }}>
            <MessageSquare className="size-[11px]" strokeWidth={1.8} /> {t.comments}
          </span>
        )}
        <span className="ml-auto">
          <Faces who={dense ? t.who.slice(0, 1) : t.who} />
        </span>
      </div>
    </div>
  );
}

/** Header strip shared by all project tabs. */
export function ProjectHeader({
  progress,
  status,
  compact,
  title = 'Website redesign',
  code = 'WRD',
  client = 'Northwind Studio',
  dates = '25 Nov 2026 – 20 Dec 2026',
}: {
  progress: number;
  status: 'Working' | 'Completed';
  compact?: boolean;
  title?: string;
  code?: string;
  client?: string;
  dates?: string;
}) {
  const done = status === 'Completed';
  return (
    <div className="flex items-start gap-[16px]">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-[8px]">
          <span className="truncate text-[20px] font-semibold">{title}</span>
          <span className="rounded-[4px] px-[5px] py-[1px] font-mono text-[10.5px]" style={{ background: T.soft, color: T.muted }}>
            {code}
          </span>
          <span
            className="flex h-[24px] items-center gap-[5px] rounded-[6px] px-[8px] text-[12px] font-medium transition-colors duration-500"
            style={done ? { background: T.greenSoft, color: '#15803D' } : { background: '#E3ECFD', color: T.blue }}
          >
            <span className="size-[6px] rounded-full" style={{ background: done ? T.green : T.blueHi }} />
            {status}
            <ChevronDown className="size-[11px]" strokeWidth={2} />
          </span>
          {!compact && (
            <span className="flex h-[24px] items-center gap-[5px] rounded-[6px] px-[8px] text-[12px] font-medium" style={{ background: T.greenSoft, color: '#15803D' }}>
              On track <b className="font-semibold">100</b>
            </span>
          )}
          <span className="flex h-[24px] items-center gap-[4px] rounded-[6px] border bg-white px-[7px] text-[12px]" style={{ borderColor: T.line }}>
            <Flag className="size-[11px]" style={{ color: T.blue }} strokeWidth={2} /> Medium <ChevronDown className="size-[11px]" style={{ color: T.muted }} strokeWidth={2} />
          </span>
        </div>
        <p className="mt-[6px] flex items-center gap-[8px] text-[12.5px]" style={{ color: T.muted }}>
          {client} <span>·</span> <CalendarDays className="size-[12px]" strokeWidth={1.8} /> {dates}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-[16px]">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
            PROGRESS
          </p>
          <div className="mt-[6px] flex items-center gap-[8px]">
            <div className="h-[5px] w-[96px] overflow-hidden rounded-full" style={{ background: '#E4E2DD' }}>
              <div className="h-full rounded-full transition-[width,background] duration-700" style={{ width: `${progress}%`, background: done ? T.green : T.blueHi }} />
            </div>
            <span className="w-[34px] text-[12.5px] font-semibold tabular-nums">{progress}%</span>
          </div>
        </div>
        {!compact && (
          <>
            <span className="h-[30px] w-px" style={{ background: T.line }} />
            <div>
              <p className="text-[10.5px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
                PROJECT LEAD
              </p>
              <p className="mt-[4px] flex items-center gap-[6px] text-[12.5px]">
                <Avatar l="N" size={20} bg="#E0EBFF" fg="#1D4ED8" /> Noah Patel
              </p>
            </div>
          </>
        )}
        <span className="h-[30px] w-px" style={{ background: T.line }} />
        <div>
          <p className="text-[10.5px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
            MEMBERS
          </p>
          <div className="mt-[4px]">
            <Faces who={['rafi', 'emma', 'noah', 'maya']} size={20} />
          </div>
        </div>
        <span className="flex size-[32px] items-center justify-center rounded-[6px] border bg-white" style={{ borderColor: T.line }}>
          <MoreHorizontal className="size-[14px]" strokeWidth={1.8} />
        </span>
      </div>
    </div>
  );
}

const TABS = [
  { label: 'Tasks', I: Columns3 },
  { label: 'Calendar', I: CalendarDays },
  { label: 'Gantt', I: GanttChart },
  { label: 'Backlog', I: Layers },
  { label: 'Timesheet', I: Clock },
  { label: 'Inbox', I: MessageSquareText },
  { label: 'Feedback', I: Inbox },
  { label: 'Milestones', I: Flag },
  { label: 'Reports', I: TrendingUp },
  { label: 'Finance', I: DollarSign },
];

export function ProjectTabs({ active, count = 10 }: { active: string; count?: number }) {
  return (
    <div className="relative">
      <UTabs items={[...TABS.slice(0, count), { label: 'See more', I: ChevronRight }]} active={active} gap={18} size={13.5} />
    </div>
  );
}

/** Kanban toolbar + four columns. `menuFor` opens the status menu on a task, `hover` highlights an option. */
export function TaskBoard({
  place,
  height,
  flash,
  menuFor,
  hover,
  toolbar = true,
  dense,
  recent = [],
}: {
  recent?: string[];
  place: Record<string, number>;
  height: number;
  flash?: string;
  menuFor?: string;
  hover?: number;
  toolbar?: boolean;
  dense?: boolean;
}) {
  return (
    <div>
      {toolbar && (
        <div className="mb-[12px] flex items-center gap-[8px]">
          <span className="flex h-[32px] items-center rounded-[7px] p-[3px]" style={{ background: T.soft }}>
            <span className="flex h-full items-center gap-[5px] rounded-[5px] bg-white px-[9px] text-[12.5px] font-medium shadow-[0_1px_2px_rgba(0,0,0,.06)]">
              <Kanban className="size-[13px]" strokeWidth={1.8} /> Kanban
            </span>
            <span className="flex h-full items-center gap-[5px] px-[9px] text-[12.5px]" style={{ color: T.muted }}>
              <List className="size-[13px]" strokeWidth={1.8} /> List
            </span>
            <span className="flex h-full items-center gap-[5px] px-[9px] text-[12.5px]" style={{ color: T.muted }}>
              <Table2 className="size-[13px]" strokeWidth={1.8} /> Table
            </span>
          </span>
          <span className="flex h-[32px] w-[170px] items-center gap-[7px] rounded-[6px] border bg-white px-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
            <Search className="size-[13px]" strokeWidth={1.8} /> Search tasks...
          </span>
          <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
            <Filter className="size-[12px]" strokeWidth={1.8} /> Filter
          </Btn>
          <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
            <ArrowUpDown className="size-[12px]" strokeWidth={1.8} /> Group: <b className="font-medium">Stage</b>
          </Btn>
          <span className="ml-auto text-[12.5px]" style={{ color: T.muted }}>
            Select all · <b className="font-medium" style={{ color: T.ink }}>{TASKS.length} tasks</b>
          </span>
        </div>
      )}
      <div className="grid grid-cols-4" style={{ gap: dense ? 10 : 12 }}>
        {COLS.map((c, i) => {
          const list = TASKS.filter((t) => place[t.id] === i).sort((a, b) => {
            const ra = recent.indexOf(a.id);
            const rb = recent.indexOf(b.id);
            return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
          });
          return (
            <div key={c.name} className="relative flex min-w-0 flex-col overflow-hidden rounded-[8px] pt-[10px]" style={{ height, background: T.soft, paddingInline: dense ? 6 : 8 }}>
              <p className="mb-[10px] flex items-center gap-[7px] px-[4px] text-[13.5px] font-semibold">
                <span className="size-[6px] rounded-full" style={{ background: c.c }} />
                {c.name}
                <span className="font-normal" style={{ color: T.muted }}>
                  {list.length}
                </span>
                <Plus className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
              </p>
              <div className="flex flex-col gap-[8px]">
                {list.map((t) => (
                  <div key={t.id} className="relative" style={{ animation: flash === t.id ? 'task-in .5s cubic-bezier(.3,1.4,.5,1)' : undefined }}>
                    <TaskCard t={t} stage={i} flash={flash === t.id} dense={dense} />
                    {menuFor === t.id && (
                      <div className="absolute top-[96px] left-[8px] z-20 w-[150px] rounded-[8px] border bg-white p-[4px]" style={{ borderColor: T.line, boxShadow: '0 10px 24px rgba(30,27,22,.16)', ...rise(true, 6) }}>
                        {COLS.map((o, k) => (
                          <p key={o.name} data-t={`opt-${k}`} className="flex h-[28px] items-center gap-[7px] rounded-[5px] px-[8px] text-[12.5px]" style={{ background: hover === k ? T.soft : undefined }}>
                            <span className="size-[6px] rounded-full" style={{ background: o.c }} />
                            {o.name}
                            {k === i && <Check className="ml-auto size-[12px]" style={{ color: T.blue }} strokeWidth={2.2} />}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {list.length === 0 && (
                  <div className="flex h-[44px] items-center justify-center rounded-[8px] border border-dashed text-[12.5px]" style={{ borderColor: '#D3D0C9', color: T.muted }}>
                    No tasks yet
                  </div>
                )}
              </div>
              <p className="absolute bottom-0 left-0 right-0 flex items-center gap-[6px] px-[14px] pt-[10px] pb-[10px] text-[12.5px]" style={{ color: T.muted, background: T.soft }}>
                <Plus className="size-[13px]" strokeWidth={1.8} /> Add task
              </p>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes task-in { from { opacity: 0; transform: translateY(-10px) scale(.97) } }`}</style>
    </div>
  );
}

/* ── Inbox ── */
export type Msg = { who: keyof typeof PEOPLE; client?: boolean; t: string; text: ReactNode; file?: { name: string; size: string; img?: boolean } };

export function Message({ m, style }: { m: Msg; style?: CSSProperties }) {
  const p = PEOPLE[m.who];
  return (
    <div className="flex gap-[10px] px-[16px] py-[8px]" style={style}>
      <Avatar l={p.l} size={32} bg={p.bg} fg={p.fg} />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-[7px] text-[13.5px]">
          <b className="font-semibold">{p.name}</b>
          {m.client && (
            <span className="rounded-[4px] px-[5px] py-[1px] text-[10.5px] font-medium" style={{ background: '#FFF1DC', color: '#B45309' }}>
              Client
            </span>
          )}
          <span className="text-[11.5px]" style={{ color: T.faint }}>
            {m.t}
          </span>
        </p>
        <div className="mt-[3px] text-[13.5px] leading-[1.55]" style={{ color: T.text }}>
          {m.text}
        </div>
        {m.file && (
          <div className="mt-[8px] flex w-[260px] items-center gap-[10px] rounded-[8px] border bg-white p-[8px]" style={{ borderColor: T.line }}>
            <span className="flex size-[34px] items-center justify-center rounded-[6px]" style={{ background: m.file.img ? '#EDE7FE' : '#FDE8E8', color: m.file.img ? T.violet : T.red }}>
              {m.file.img ? <ImageIcon className="size-[16px]" strokeWidth={1.8} /> : <FileText className="size-[16px]" strokeWidth={1.8} />}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-medium">{m.file.name}</p>
              <p className="text-[11px]" style={{ color: T.muted }}>
                {m.file.size}
              </p>
            </div>
            <Eye className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </div>
        )}
      </div>
    </div>
  );
}

export function InboxPane({
  messages,
  draft,
  caret,
  sendPressed,
  typing,
  height,
  channel = 'website-redesign',
}: {
  messages: { m: Msg; on: boolean }[];
  draft: string;
  caret?: boolean;
  sendPressed?: boolean;
  typing?: string;
  height: number;
  channel?: string;
}) {
  return (
    <div className="flex flex-col" style={{ height }}>
      <div className="flex items-center gap-[18px] border-b px-[4px] text-[13px]" style={{ borderColor: T.line }}>
        {[
          { l: 'Messages', I: MessageSquareText, on: true },
          { l: 'Files', I: Paperclip },
          { l: 'Pins', I: Pin },
        ].map(({ l, I, on }) => (
          <span key={l} className="relative flex items-center gap-[6px] pb-[9px] font-medium" style={{ color: on ? T.blue : T.muted }}>
            <I className="size-[13px]" strokeWidth={1.8} /> {l}
            {on && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-[6px] pb-[9px] text-[12px]" style={{ color: T.muted }}>
          <UserPlus className="size-[13px]" strokeWidth={1.8} /> Shared with client
          <span className="ml-[4px] flex">
            <Avatar l="M" size={18} bg="#FDE7F1" fg="#BE185D" />
          </span>
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 flex flex-col pb-[6px]">
          <div className="my-[10px] flex items-center gap-[10px] px-[16px]">
            <span className="h-px flex-1" style={{ background: T.line }} />
            <span className="rounded-full border px-[10px] py-[3px] text-[10.5px] font-semibold tracking-[.05em]" style={{ borderColor: T.line, color: T.muted, background: T.soft }}>
              TODAY
            </span>
            <span className="h-px flex-1" style={{ background: T.line }} />
          </div>
          <p className="mb-[6px] flex items-center justify-center gap-[6px] text-[11.5px]" style={{ color: T.muted }}>
            <Hash className="size-[11px]" strokeWidth={1.8} /> Maya Collins (client) joined <b className="font-medium" style={{ color: T.text }}>#{channel}</b>
          </p>
          {messages.map(({ m, on }, i) => (
            <div key={i} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <Message m={m} style={rise(on, 12)} />
              </div>
            </div>
          ))}
          <p className="h-[18px] px-[58px] text-[11.5px] italic transition-opacity duration-300" style={{ color: T.muted, opacity: typing ? 1 : 0 }}>
            {typing} is typing…
          </p>
        </div>
      </div>
      <div className="rounded-[8px] border bg-white" style={{ borderColor: T.line }}>
        <div className="flex items-center gap-[12px] border-b px-[12px] py-[7px]" style={{ borderColor: T.line, color: T.muted }}>
          {[Bold, Italic, Strikethrough, Code, Link2, Smile, Paperclip, Mic, AtSign].map((I, i) => (
            <I key={i} className="size-[13px]" strokeWidth={1.8} />
          ))}
        </div>
        <div className="flex items-center gap-[10px] px-[12px] py-[10px]">
          <span data-t="composer" className="min-w-0 flex-1 truncate text-[13.5px]" style={{ color: draft ? T.ink : T.muted }}>
            {draft || `Message #${channel}`}
            {caret && <span aria-hidden className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />}
          </span>
          <Btn t="send" kind="primary" h={30} pressed={sendPressed} style={{ borderRadius: 999, paddingInline: 12, fontSize: 12.5 }}>
            Send <Send className="size-[12px]" strokeWidth={2} />
          </Btn>
        </div>
      </div>
    </div>
  );
}
