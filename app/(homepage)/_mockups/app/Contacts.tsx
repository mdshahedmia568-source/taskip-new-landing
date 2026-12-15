'use client';

import {
  ArrowLeft,
  ArrowUpDown,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Columns3,
  Copy,
  FileText,
  Filter,
  FolderKanban,
  Handshake,
  History,
  Lightbulb,
  ListTodo,
  Mail,
  MessageSquare,
  MoreHorizontal,
  MoreVertical,
  NotebookPen,
  PanelRightClose,
  Phone,
  Plus,
  Receipt,
  Search,
  Send,
  Sparkles,
  Ticket,
  Upload,
  Users,
  X,
  Zap,
  Brain,
  Activity,
  BookUser,
  Clock3,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Spinner } from '../kit';
import { Avatar, Btn, Input, Field, T, UTabs, rise } from './ui';

/* Contacts list, the "New contact" sheet and the contact page of the redesigned app. */

export type Person = { n: string; email: string; phone: string; co: string; type: 'Contacts' | 'Lead'; l: string; bg: string; fg: string; tags: string[] };
export const PEOPLE_LIST: Person[] = [
  { n: 'Zain Hossain', email: 'zain.hossain@nextwave.io', phone: '+1 202 555 1050', co: 'NextWave', type: 'Contacts', l: 'Z', bg: '#DFF5F1', fg: '#0F766E', tags: ['Demo', 'Finance'] },
  { n: 'Irene Kovac', email: 'irene@fieldstone.co', phone: '+1 202 555 1049', co: 'Fieldstone', type: 'Contacts', l: 'I', bg: '#EAF1FE', fg: '#1D4ED8', tags: ['B2B', 'Finance'] },
  { n: 'Nathan Hall', email: 'nathan.hall@goodwell.com', phone: '+1 202 555 1048', co: 'Goodwell', type: 'Lead', l: 'N', bg: '#F1ECFE', fg: '#6D28D9', tags: ['Finance', 'New lead'] },
  { n: 'Farah Chowdhury', email: 'farah@sparkroute.com', phone: '+1 202 555 1047', co: 'SparkRoute', type: 'Lead', l: 'F', bg: '#FFF1DC', fg: '#B45309', tags: ['Newsletter'] },
  { n: 'Adrian Silva', email: 'adrian@digitalfoundry.dev', phone: '+1 202 555 1046', co: 'Digital Foundry', type: 'Contacts', l: 'A', bg: '#E6F6EC', fg: '#15803D', tags: ['Demo'] },
  { n: 'Tara Mitchell', email: 'tara@juniperworks.co', phone: '+1 202 555 1045', co: 'Juniper Works', type: 'Contacts', l: 'T', bg: '#FDE7F1', fg: '#BE185D', tags: ['B2B'] },
  { n: 'Gabriel Young', email: 'gabriel@westbridge.com', phone: '+1 202 555 1044', co: 'Westbridge', type: 'Lead', l: 'G', bg: '#E6F6EC', fg: '#15803D', tags: ['New lead'] },
  { n: 'Lina Haddad', email: 'lina@peakadvisory.com', phone: '+1 202 555 1043', co: 'Peak Advisory', type: 'Lead', l: 'L', bg: '#FDE8E8', fg: '#B91C1C', tags: ['Newsletter'] },
  { n: 'Kai Anderson', email: 'kai@orbitsystems.io', phone: '+1 202 555 1042', co: 'Orbit Systems', type: 'Contacts', l: 'K', bg: '#EAF1FE', fg: '#1D4ED8', tags: ['Demo'] },
];
export const NEW_PERSON: Person = { n: 'Olivia Brooks', email: 'olivia@meadowlane.co', phone: '+1 416 555 0182', co: 'Meadowlane', type: 'Lead', l: 'O', bg: '#FFE9E4', fg: '#C2410C', tags: ['New lead'] };

export function TypeChip({ type }: { type: 'Contacts' | 'Lead' | 'Client' }) {
  const s = type === 'Lead' ? { bg: '#FFF4E5', fg: '#B45309', dot: '#F59E0B' } : { bg: '#E8F7EF', fg: '#15803D', dot: '#22C55E' };
  return (
    <span className="inline-flex items-center gap-[5px] rounded-[5px] px-[6px] py-[2px] text-[11.5px] font-medium" style={{ background: s.bg, color: s.fg }}>
      <span className="size-[5px] rounded-full" style={{ background: s.dot }} />
      {type}
    </span>
  );
}

/** Contacts page (inside AppShell). `fresh` shows the new contact on top, `pressAdd` presses "Add contact". */
export function ContactsList({ fresh, flash, pressAdd, wide }: { fresh?: boolean; flash?: boolean; pressAdd?: boolean; wide?: boolean }) {
  const rows = fresh ? [NEW_PERSON, ...PEOPLE_LIST] : PEOPLE_LIST;
  const cols = wide ? '220px 230px 150px 150px 120px 150px 1fr' : '190px 1fr 140px 110px';
  return (
    <div className="px-[24px] pt-[18px]">
      <div className="flex items-center gap-[8px]">
        <span className="text-[20px] font-semibold">Contacts</span>
        <span className="pt-[3px] text-[12.5px]" style={{ color: T.muted }}>
          {fresh ? '1,285' : '1,284'} total
        </span>
        <span className="ml-auto flex items-center gap-[8px]">
          <Btn>
            <Upload className="size-[14px]" strokeWidth={1.8} /> Import
          </Btn>
          <Btn style={{ paddingInline: 9 }}>
            <MoreVertical className="size-[14px]" strokeWidth={1.8} />
          </Btn>
          <Btn t="add-contact" kind="primary" pressed={pressAdd}>
            <Plus className="size-[15px]" strokeWidth={2} /> Add contact
          </Btn>
        </span>
      </div>
      <UTabs
        className="mt-[12px]"
        active="Contacts"
        size={13.5}
        gap={18}
        items={[
          { label: 'Contacts', I: BookUser },
          { label: 'Companies', I: Building2 },
          { label: 'Tasks', I: ListTodo },
          { label: 'Bulk actions', I: History },
        ]}
      />
      <div className="mt-[14px] overflow-hidden rounded-[8px] bg-white" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
        <div className="flex items-center gap-[8px] px-[12px] py-[10px]">
          <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
            All contacts <span className="rounded-[4px] px-[4px] text-[10.5px]" style={{ background: T.soft }}>{fresh ? '1,285' : '1,284'}</span>
            <ChevronDown className="size-[12px]" strokeWidth={1.8} />
          </Btn>
          <span className="flex h-[32px] w-[190px] items-center gap-[7px] rounded-[6px] border px-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
            <Search className="size-[13px]" strokeWidth={1.8} /> Search by name or email
          </span>
          <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
            <Filter className="size-[12px]" strokeWidth={1.8} /> Filter
          </Btn>
          {wide && (
            <>
              <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
                <ArrowUpDown className="size-[12px]" strokeWidth={1.8} /> Sort
              </Btn>
              <Btn h={32} style={{ paddingInline: 10, fontSize: 12.5 }}>
                <Columns3 className="size-[12px]" strokeWidth={1.8} /> Columns
              </Btn>
            </>
          )}
          <span className="flex h-[32px] min-w-0 flex-1 items-center gap-[7px] rounded-[6px] border px-[10px] text-[12.5px]" style={{ borderColor: '#D6E2FB', background: '#F5F8FF', color: T.muted }}>
            <Sparkles className="size-[13px] shrink-0" style={{ color: T.blue }} strokeWidth={1.8} />
            <span className="truncate">Ask Taspi to filter, e.g. leads from this week</span>
          </span>
        </div>
        <div className="grid border-y px-[12px] py-[9px] text-[11px] font-medium tracking-[.04em]" style={{ gridTemplateColumns: cols, borderColor: T.line, color: T.muted }}>
          <span className="pl-[28px]">FULL NAME</span>
          <span>EMAIL</span>
          {wide && <span>PHONE</span>}
          <span>COMPANY</span>
          <span>CONTACT TYPE</span>
          {wide && <span>ASSIGNED TO</span>}
          {wide && <span>TAGS</span>}
        </div>
        {rows.map((p, i) => (
          <div
            key={p.n}
            className="grid items-center border-b px-[12px] text-[13px]"
            style={{
              gridTemplateColumns: cols,
              borderColor: '#EFEDE8',
              height: 40,
              background: fresh && i === 0 && flash ? '#EEF4FF' : undefined,
              transition: 'background 1s ease',
              animation: fresh && i === 0 ? 'row-in .6s cubic-bezier(.3,1.3,.5,1)' : undefined,
            }}
          >
            <span className="flex min-w-0 items-center gap-[8px]">
              <span className="size-[13px] shrink-0 rounded-[3px] border" style={{ borderColor: '#CFCBC4' }} />
              <Avatar l={p.l} size={22} bg={p.bg} fg={p.fg} />
              <span className="truncate font-medium">{p.n}</span>
            </span>
            <span className="truncate pr-[10px]" style={{ color: T.text }}>
              {p.email}
            </span>
            {wide && <span style={{ color: T.text }}>{p.phone}</span>}
            <span className="flex min-w-0 items-center gap-[6px]">
              <Avatar l={p.co[0]} size={18} bg="#F2F1ED" fg={T.text} style={{ borderRadius: 5 }} />
              <span className="truncate">{p.co}</span>
            </span>
            <span>
              <TypeChip type={p.type} />
            </span>
            {wide && (
              <span className="flex items-center gap-[6px]">
                <Avatar l="A" size={18} /> Alex Rivera
              </span>
            )}
            {wide && (
              <span className="flex gap-[5px]">
                {p.tags.map((t) => (
                  <span key={t} className="flex items-center gap-[4px] rounded-[5px] border px-[5px] py-[1px] text-[11px]" style={{ borderColor: T.line }}>
                    <span className="size-[4px] rounded-full" style={{ background: T.muted }} />
                    {t}
                  </span>
                ))}
              </span>
            )}
          </div>
        ))}
      </div>
      <style>{`@keyframes row-in { from { opacity: 0; transform: translateY(-12px) } }`}</style>
    </div>
  );
}

export type SheetState = { first: string; last: string; email: string; phone: string; company: string; focus: '' | 'first' | 'last' | 'email' | 'phone' | 'company'; pressCreate: boolean };
export const SHEET_EMPTY: SheetState = { first: '', last: '', email: '', phone: '', company: '', focus: '', pressCreate: false };

/** Right-hand "New contact" sheet, 420px wide, full height. */
export function NewContactSheet({ s, height }: { s: SheetState; height: number }) {
  return (
    <div className="absolute top-0 right-0 flex w-[420px] flex-col bg-white" style={{ height, boxShadow: '-12px 0 40px rgba(30,27,22,.14)' }}>
      <div className="px-[20px] pt-[18px]">
        <p className="flex items-center text-[18px] font-semibold">
          New contact
          <X className="ml-auto size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
        </p>
        <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>
          Add a person to your CRM.
        </p>
      </div>
      <div className="mt-[14px] flex flex-col gap-[14px] px-[20px]">
        <div className="flex gap-[10px]">
          <Field label="First name" req className="flex-1">
            <Input t="first" value={s.first} placeholder="Enter first name" focus={s.focus === 'first'} caret={s.focus === 'first'} />
          </Field>
          <Field label="Last name" className="flex-1">
            <Input t="last" value={s.last} placeholder="Enter last name" focus={s.focus === 'last'} caret={s.focus === 'last'} />
          </Field>
        </div>
        <Field label="Email" req>
          <Input t="email" value={s.email} placeholder="name@company.com" focus={s.focus === 'email'} caret={s.focus === 'email'} />
        </Field>
        <Field label="Phone">
          <div className="flex gap-[6px]">
            <span className="flex h-[40px] items-center gap-[4px] rounded-[6px] border px-[8px] text-[13px]" style={{ borderColor: T.line, background: T.bg }}>
              🇨🇦 <ChevronsUpDown className="size-[11px]" style={{ color: T.muted }} strokeWidth={1.8} />
            </span>
            <Input t="phone" className="flex-1" value={s.phone} placeholder="Enter phone number" focus={s.focus === 'phone'} caret={s.focus === 'phone'} />
          </div>
        </Field>
        <Field label="Company">
          <Input
            t="company"
            value={s.company}
            placeholder="Select a company"
            focus={s.focus === 'company'}
            left={s.company ? <Avatar l="M" size={18} bg="#FFE9E4" fg="#C2410C" style={{ borderRadius: 5 }} /> : undefined}
            right={<ChevronsUpDown className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />}
          />
        </Field>
      </div>
      <div className="mt-auto flex justify-end gap-[8px] border-t px-[20px] py-[12px]" style={{ borderColor: T.line }}>
        <Btn>Cancel</Btn>
        <Btn>Save and add another</Btn>
        <Btn t="create" kind="primary" pressed={s.pressCreate}>
          {s.pressCreate ? <Spinner size={14} /> : 'Create contact'}
        </Btn>
      </div>
    </div>
  );
}

/* ── Contact page ── */
export type DetailState = {
  briefing: boolean; // spinner on "Generate brief"
  brief: string; // streamed summary
  insights: number; // insight bullets shown
  action: boolean; // next best action shown
  sendPressed: boolean;
  steps: number; // first steps done (0-4)
  won: boolean; // converted to client
  feed: number; // extra activity entries shown (0-3)
};
export const DETAIL_START: DetailState = { briefing: false, brief: '', insights: 0, action: false, sendPressed: false, steps: 0, won: false, feed: 0 };
export const BRIEF = 'Nathan is ready to buy. He opened your proposal three times this week and asked about a January start.';
export const INSIGHTS = ['Budget confirmed at $12k for the website redesign', 'Decision maker; replies within an hour on weekdays', 'Compared two other agencies, prefers your portfolio'];
export const DETAIL_DONE: DetailState = { briefing: false, brief: BRIEF, insights: 3, action: true, sendPressed: false, steps: 3, won: true, feed: 3 };

const STEPS = [
  { l: 'Log a first note', I: NotebookPen },
  { l: 'Send a first message', I: Mail },
  { l: 'Plan a follow-up task', I: ListTodo },
  { l: 'Book a meeting', I: CalendarCheck },
];
const FEED_NEW = [
  { t: 'Proposal sent', s: 'Website redesign · $12,000', c: T.blueHi, I: Send },
  { t: 'Proposal accepted', s: 'Signed by Nathan Hall', c: '#F59E0B', I: Check },
  { t: 'Deal won', s: 'Website redesign · $12,000', c: T.green, I: Handshake },
];

function Row({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-center py-[7px] text-[12.5px]">
      <span className="w-[100px] shrink-0" style={{ color: T.muted }}>
        {k}
      </span>
      <span className="min-w-0 truncate">{v}</span>
    </div>
  );
}

export function ContactDetail({ s, height }: { s: DetailState; height: number }) {
  const client = s.won;
  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Sub navigation */}
      <div className="flex h-[40px] shrink-0 items-center gap-[20px] border-b bg-white px-[20px] text-[13px]" style={{ borderColor: T.line }}>
        <b className="font-semibold">Contacts</b>
        {[
          { l: 'Contacts', I: BookUser, on: true },
          { l: 'Companies', I: Building2 },
          { l: 'Tasks', I: ListTodo },
          { l: 'Bulk actions', I: History },
        ].map(({ l, I, on }) => (
          <span key={l} className="relative flex h-full items-center gap-[6px] font-medium" style={{ color: on ? T.blue : T.muted }}>
            <I className="size-[13px]" strokeWidth={1.8} /> {l}
            {on && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
          </span>
        ))}
      </div>
      <div className="flex min-h-0 flex-1">
        {/* Profile */}
        <div className="w-[250px] shrink-0 border-r bg-white px-[16px] pt-[14px]" style={{ borderColor: T.line }}>
          <div className="flex items-center text-[12.5px]" style={{ color: T.muted }}>
            <ArrowLeft className="size-[13px]" strokeWidth={1.8} /> <span className="ml-[5px]">Contacts</span>
            <span className="ml-auto flex items-center gap-[6px] rounded-[6px] border px-[6px] py-[2px]" style={{ borderColor: T.line }}>
              <ChevronLeft className="size-[11px]" strokeWidth={1.8} /> 3 / 1,284 <ChevronRight className="size-[11px]" strokeWidth={1.8} />
            </span>
          </div>
          <div className="mt-[14px] flex gap-[12px]">
            <Avatar l="NH" size={50} bg="#D5E4FF" fg="#1D4ED8" style={{ fontSize: 17 }} />
            <div className="min-w-0">
              <p className="text-[17px] font-semibold">Nathan Hall</p>
              <span className="mt-[3px] inline-block transition-all duration-500">
                <TypeChip type={client ? 'Client' : 'Lead'} />
              </span>
            </div>
          </div>
          <div className="mt-[10px] flex flex-col gap-[5px] text-[12.5px]" style={{ color: T.text }}>
            <span className="flex items-center gap-[7px]">
              <Briefcase className="size-[12px]" style={{ color: T.muted }} strokeWidth={1.8} /> Head of Marketing
            </span>
            <span className="flex items-center gap-[7px]">
              <Building2 className="size-[12px]" style={{ color: T.muted }} strokeWidth={1.8} /> Goodwell
            </span>
            <span className="flex items-center gap-[7px]">
              <Mail className="size-[12px]" style={{ color: T.muted }} strokeWidth={1.8} /> nathan.hall@goodwell.com
              <Copy className="size-[11px]" style={{ color: T.muted }} strokeWidth={1.8} />
            </span>
          </div>
          <div className="mt-[14px] flex justify-between">
            {[
              { l: 'Note', I: NotebookPen },
              { l: 'Email', I: Mail },
              { l: 'Task', I: ListTodo },
              { l: 'Booking', I: CalendarDays },
              { l: 'Taspi', I: Brain, blue: true },
            ].map(({ l, I, blue }) => (
              <span key={l} className="flex flex-col items-center gap-[5px] text-[11px]" style={{ color: T.text }}>
                <span className="flex size-[30px] items-center justify-center rounded-full" style={{ background: blue ? T.blueSoft : T.soft, color: blue ? T.blue : T.text }}>
                  <I className="size-[13px]" strokeWidth={1.8} />
                </span>
                {l}
              </span>
            ))}
          </div>
          <div className="mt-[14px] border-t pt-[6px]" style={{ borderColor: T.line }}>
            <Row k="Contact type" v={client ? 'Client' : 'Lead'} />
            <Row k="Phone" v="+1 202 555 1048" />
            <Row k="Company" v="Goodwell" />
            <Row k="Location" v="United States" />
            <Row k="Assigned to" v="Alex Rivera" />
            <Row k="Deal value" v={<b className="font-semibold">$12,000</b>} />
          </div>
        </div>

        {/* Catch-up */}
        <div className="min-w-0 flex-1 overflow-hidden" style={{ background: '#F7F6F4' }}>
          <div className="flex h-[44px] items-end gap-[24px] border-b bg-white px-[20px] text-[13.5px]" style={{ borderColor: T.line }}>
            {['Catch-up', 'About', 'Activities', 'Conversations'].map((l, i) => (
              <span key={l} className="relative pb-[11px] font-medium" style={{ color: i === 0 ? T.blue : T.muted }}>
                {l}
                {i === 0 && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
              </span>
            ))}
          </div>
          <div className="mx-auto flex max-w-[640px] flex-col gap-[10px] px-[20px] pt-[14px]">
            <div className="flex items-center gap-[14px] rounded-[8px] border bg-white px-[12px] py-[9px] text-[12px]" style={{ borderColor: T.line, color: T.text }}>
              <span
                className="flex items-center gap-[5px] rounded-[5px] px-[6px] py-[2px] text-[11.5px] font-medium transition-colors duration-500"
                style={client ? { background: T.greenSoft, color: '#15803D' } : { background: '#E3ECFD', color: T.blue }}
              >
                <span className="size-[5px] rounded-full" style={{ background: client ? T.green : T.blueHi }} />
                {client ? 'Won' : 'Engaged'}
              </span>
              <span className="flex items-center gap-[5px]">
                <CalendarDays className="size-[12px]" strokeWidth={1.8} /> Added 9 days ago · via Web form
              </span>
              <span className="flex items-center gap-[5px]">
                <Users className="size-[12px]" strokeWidth={1.8} /> Owner: Alex Rivera
              </span>
            </div>

            <div className="flex gap-[14px] rounded-[8px] border bg-white p-[12px]" style={{ borderColor: T.line }}>
              <div className="flex-1">
                <p className="flex justify-between text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
                  FIRST STEPS <span>{s.steps}/4</span>
                </p>
                <div className="mt-[6px] flex flex-col gap-[4px]">
                  {STEPS.map(({ l, I }, i) => {
                    const done = i < s.steps;
                    return (
                      <p key={l} className="flex items-center gap-[8px] text-[12.5px]" style={{ color: done ? T.muted : T.text }}>
                        <span
                          className="flex size-[18px] items-center justify-center rounded-full border transition-colors duration-300"
                          style={done ? { background: T.green, borderColor: T.green, color: '#fff' } : { borderColor: T.line, color: T.muted }}
                        >
                          {done ? <Check className="size-[11px]" strokeWidth={3} /> : <I className="size-[10px]" strokeWidth={1.8} />}
                        </span>
                        <span style={{ textDecoration: done ? 'line-through' : undefined }}>{l}</span>
                      </p>
                    );
                  })}
                </div>
              </div>
              <div className="w-[170px] rounded-[8px] p-[10px]" style={{ background: T.soft }}>
                <p className="flex justify-between text-[12.5px] font-medium">
                  Profile <span className="font-normal" style={{ color: T.muted }}>6 of 6</span>
                </p>
                <div className="mt-[6px] h-[5px] rounded-full" style={{ background: T.green }} />
                <p className="mt-[6px] text-[11.5px]" style={{ color: '#15803D' }}>
                  Profile complete
                </p>
              </div>
            </div>

            {/* Taspi brief */}
            <div className="overflow-hidden rounded-[8px] border" style={{ borderColor: '#C9D7F8', background: '#F3F6FF' }}>
              <div className="flex items-center gap-[8px] border-b px-[12px] py-[8px]" style={{ borderColor: '#DCE5FB' }}>
                <span className="flex items-center gap-[4px] rounded-[4px] px-[5px] py-[1px] text-[10.5px] font-semibold text-white" style={{ background: T.blue }}>
                  <Brain className="size-[10px]" strokeWidth={2} /> Taspi
                </span>
                <span className="text-[13px] font-semibold">Taspi brief</span>
                <Btn t="brief" kind="primary" h={30} className="ml-auto" pressed={s.briefing} style={{ fontSize: 12.5, paddingInline: 10 }}>
                  {s.briefing ? <Spinner size={12} /> : <Brain className="size-[13px]" strokeWidth={1.8} />}
                  {s.brief ? 'Refresh brief' : s.briefing ? 'Reading history…' : 'Generate brief'}
                </Btn>
              </div>
              <div className="px-[12px] py-[10px] text-[12.5px] leading-[1.55]">
                <p style={{ color: s.brief ? T.ink : T.text }}>{s.brief || 'Taspi reads everything about this contact and tells you what matters and what to do next.'}</p>
                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: s.insights ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="mt-[8px] flex items-center gap-[6px] text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
                      <Lightbulb className="size-[12px]" strokeWidth={1.8} /> KEY INSIGHTS
                    </p>
                    {INSIGHTS.map((x, i) => (
                      <p key={x} className="mt-[3px] flex gap-[7px]" style={{ ...rise(i < s.insights, 6, 350), color: T.text }}>
                        <span className="mt-[7px] size-[4px] shrink-0 rounded-full" style={{ background: T.blueHi }} />
                        {x}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: s.action ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <div className="mt-[10px] flex items-center gap-[10px] rounded-[8px] border bg-white px-[10px] py-[8px]" style={{ borderColor: '#DCE5FB' }}>
                      <Zap className="size-[14px] shrink-0" style={{ color: T.amber }} strokeWidth={2} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
                          NEXT BEST ACTION
                        </p>
                        <p className="font-medium">Send the $12,000 website proposal today</p>
                      </div>
                      <Btn t="send-proposal" kind="primary" h={30} pressed={s.sendPressed} style={{ fontSize: 12.5, paddingInline: 10 }}>
                        <Send className="size-[12px]" strokeWidth={2} /> Send proposal
                      </Btn>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-[6px] rounded-[8px] border border-dashed px-[12px] py-[9px] text-[12px]" style={{ borderColor: '#D3D0C9', color: T.muted }}>
              {client ? 'Started' : 'Not started yet'}
              {[
                { l: 'Invoice', I: Receipt },
                { l: 'Deal', I: Handshake, on: client },
                { l: 'Quotation', I: FileText },
                { l: 'Project', I: FolderKanban },
                { l: 'Ticket', I: Ticket },
              ].map(({ l, I, on }) => (
                <span
                  key={l}
                  className="flex items-center gap-[4px] rounded-[6px] border px-[7px] py-[3px] font-medium transition-colors duration-500"
                  style={on ? { background: T.greenSoft, borderColor: '#BBE5C8', color: '#15803D' } : { background: '#fff', borderColor: T.line, color: T.text }}
                >
                  {on ? <Check className="size-[11px]" strokeWidth={2.5} /> : <Plus className="size-[11px]" strokeWidth={2} />}
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="w-[258px] shrink-0 border-l bg-white px-[14px] pt-[14px]" style={{ borderColor: T.line }}>
          <p className="flex items-center text-[14px] font-semibold">
            Activity
            <PanelRightClose className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </p>
          <div className="mt-[12px] flex flex-col">
            {[...FEED_NEW.slice(0, s.feed)].reverse().map((f) => (
              <div key={f.t} className="flex gap-[9px] pb-[12px]" style={{ animation: 'feed-in .5s cubic-bezier(.3,1.3,.5,1)' }}>
                <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full text-white" style={{ background: f.c }}>
                  <f.I className="size-[12px]" strokeWidth={2.2} />
                </span>
                <div className="text-[12.5px] leading-[1.35]">
                  <p className="font-medium">{f.t}</p>
                  <p className="text-[11.5px]" style={{ color: T.muted }}>
                    {f.s} · just now
                  </p>
                </div>
              </div>
            ))}
            {[
              { t: 'Email opened', s: 'Proposal_Goodwell.pdf · 2h ago', I: Mail },
              { t: 'Meeting held', s: 'Discovery call · Yesterday', I: CalendarDays },
              { t: 'Note added', s: 'Alex Rivera · 3 days ago', I: NotebookPen },
              { t: 'Contact created', s: 'Web form · 9 days ago', I: Activity },
            ].map((f) => (
              <div key={f.t} className="flex gap-[9px] pb-[12px]">
                <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: T.soft, color: T.muted }}>
                  <f.I className="size-[12px]" strokeWidth={1.8} />
                </span>
                <div className="text-[12.5px] leading-[1.35]">
                  <p className="font-medium">{f.t}</p>
                  <p className="text-[11.5px]" style={{ color: T.muted }}>
                    {f.s}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-[44px] shrink-0 flex-col items-center gap-[16px] border-l bg-white pt-[14px]" style={{ borderColor: T.line, color: T.muted }}>
          {[Activity, Building2, Handshake, FolderKanban, Receipt, FileText, MessageSquare, Phone, Clock3].map((I, i) => (
            <span key={i} className="flex size-[26px] items-center justify-center rounded-[6px]" style={i === 0 ? { background: T.blueSoft, color: T.blue } : undefined}>
              <I className="size-[14px]" strokeWidth={1.8} />
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes feed-in { from { opacity: 0; transform: translateX(14px) } }`}</style>
    </div>
  );
}
