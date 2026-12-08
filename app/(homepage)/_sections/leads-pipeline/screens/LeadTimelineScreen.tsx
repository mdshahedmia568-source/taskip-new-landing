'use client';

import Image from 'next/image';
import { Fragment, useRef, useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Ellipsis,
  File,
  FileText,
  Globe,
  List,
  Mail,
  NotebookPen,
  Pencil,
  Phone,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import { ASSETS } from '../../../_content/assets';
import { AppSidebar, AppTopbar } from '../../../_mockups/AppChrome';
import { B, C, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/* "Close More Clients": the Figma lead timeline (1440px app, top 667px shown), animated. */

const M = ASSETS.mockups;

type Entry = { time: string; kind: 'stage' | 'file' | 'note' | 'won'; what: string; who: string; sub: string[]; first?: boolean };

const NOTE = ['This note was documented by Md. Mosharaf Hossain to highlight key insights, updates, or decisions related to', 'the ongoing project or task.-...'];
const GROUPS: { day: string; entries: Entry[] }[] = [
  {
    day: 'TODAY',
    entries: [
      { time: '10:30 AM', kind: 'stage', what: 'Stage updated by', who: 'Moshraf Hossain', sub: ["Proposal/Price Quote' to 'Negotiation/Review'"], first: true },
      { time: '11:00 AM', kind: 'file', what: 'File updated by', who: 'Sheikh Arafat', sub: ['664334b819f6351ff3223b70_logo-...'] },
      { time: '11:00 AM', kind: 'note', what: 'Note added by', who: 'Imtiaz Ali', sub: NOTE },
    ],
  },
  {
    day: '20 Jul,2025',
    entries: [
      { time: '10:30 AM', kind: 'stage', what: 'Stage updated by', who: 'Imtiaz Ali', sub: ["Proposal/Price Quote' to 'Negotiation/Review'"], first: true },
      { time: '11:00 AM', kind: 'file', what: 'File updated by', who: 'Rukunuzzam', sub: ['664334b819f6351ff3223b70_logo-...'] },
      { time: '11:00 AM', kind: 'note', what: 'Note added by', who: 'Moshraf Hossain', sub: NOTE },
    ],
  },
];
const WON: Entry = { time: '12:15 PM', kind: 'won', what: 'Converted to client by', who: 'Moshraf Hossain', sub: ["Lead moved to 'Closed/Won' and added to Clients"], first: true };

const ICON = { stage: FileText, file: File, note: NotebookPen, won: UserCheck };

function TimelineEntry({ e, dot, at }: { e: Entry; dot: boolean; at: 'first' | 'mid' | 'last' }) {
  const Icon = ICON[e.kind];
  return (
    <div className="flex items-center pb-[16px]">
      <span className="w-[98px] shrink-0 text-[13px]" style={{ color: C.text }}>
        {e.time}
      </span>
      <span className="relative flex w-[29px] shrink-0 items-center justify-center self-stretch">
        <span
          aria-hidden
          className="absolute left-1/2 w-px -translate-x-1/2"
          style={{ background: C.line, top: at === 'first' ? '50%' : 0, bottom: at === 'last' ? '50%' : -16 }}
        />
        <span className="relative size-[11px] rounded-full border" style={{ background: dot ? C.green : '#fff', borderColor: dot ? C.green : C.line }} />
      </span>
      <span className="flex min-w-0 flex-1 gap-[8px]">
        <Icon className="mt-[2px] size-[16px] shrink-0" style={{ color: e.kind === 'won' ? C.green : C.muted }} strokeWidth={1.5} />
        <span className="flex flex-col">
          <span className="text-[15px] leading-[20px]" style={{ color: C.text }}>
            {e.what} <span className="font-semibold" style={{ color: C.ink }}>{e.who}</span>
          </span>
          {e.sub.map((l) => (
            <span key={l} className="text-[13px] leading-[16px]" style={{ color: C.muted }}>
              {l}
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}

type State = { convert: 'idle' | 'busy' | 'done'; toast: boolean };

export default function LeadTimelineScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>({ convert: 'idle', toast: false });
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      setCursor({ x: 980, y: 420, down: false, shown: true });
      await sc.wait(700);
      await clickAt(sc, setCursor, 1272, 121, { travel: 900 });
      set({ convert: 'busy' });
      await sc.wait(1000);
      set({ convert: 'done', toast: true });
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(3200);
      set({ toast: false });
      await sc.wait(800);
    },
    {
      reset: () => (setS({ convert: 'idle', toast: false }), setCursor(CURSOR_HIDDEN)),
      finish: () => (setS({ convert: 'idle', toast: false }), setCursor(CURSOR_HIDDEN)),
    },
  );

  const won = s.convert === 'done';

  return (
    <div ref={ref}>
      <ScaleFrame w={1440} h={667} className="bg-white">
        <div className="absolute inset-0 bg-white text-left" style={{ color: C.ink }}>
          <AppSidebar active="Leads" />
          <AppTopbar crumbs={['Lead', 'Mosharaf Hossain', 'Timeline']} height={63} />

          {/* Lead header */}
          <B x={297} y={94}>
            <Image src={M.leadPhoto} alt="" width={68} height={68} className="size-[32px] rounded-full" />
          </B>
          <B x={341} y={96} className="text-[22px] leading-[28px] font-semibold">
            Mosharaf Hossain
          </B>
          <B x={342} y={129} className="flex items-center gap-[8px] text-[13px]" style={{ color: C.muted }}>
            <Globe className="size-[13px]" strokeWidth={1.5} /> www.nurency.com
          </B>
          {[Mail, PhoneCall].map((Icon, i) => (
            <B key={i} x={1092 + i * 48} y={99} w={40} h={40} className="flex items-center justify-center rounded-[6px] border" style={{ borderColor: C.line }}>
              <Icon className="size-[20px]" strokeWidth={1.4} />
            </B>
          ))}
          <B
            x={1188}
            y={99}
            w={165}
            h={40}
            className="flex items-center justify-center gap-[8px] rounded-[6px] border text-[16px] font-medium transition-colors duration-300"
            style={{
              background: won ? '#ECFDF5' : C.green,
              borderColor: won ? C.green : C.green,
              color: won ? '#047857' : '#fff',
              filter: s.convert === 'busy' ? 'brightness(.92)' : undefined,
            }}
          >
            {s.convert === 'busy' ? (
              <>
                <Spinner size={16} /> Converting
              </>
            ) : won ? (
              <>
                <Check className="size-[18px]" strokeWidth={2.2} /> Client
              </>
            ) : (
              'Convert To Client'
            )}
          </B>
          <B x={1361} y={99} w={40} h={40} className="flex items-center justify-center rounded-[6px] border" style={{ borderColor: C.line }}>
            <Ellipsis className="size-[20px]" strokeWidth={1.8} />
          </B>

          {/* About this lead */}
          <B x={297} y={175} w={281} h={866} className="rounded-[8px] border" style={{ borderColor: C.line }} />
          <B x={297} y={175} w={281} h={44} className="flex items-center rounded-t-[8px] border-b px-[16px] text-[15px] font-semibold" style={{ background: C.soft, borderColor: C.line }}>
            About This Lead
          </B>
          <B x={312} y={229} w={250} className="flex items-center justify-between text-[15px] font-medium">
            Contact Information <Pencil className="size-[16px]" strokeWidth={1.5} />
          </B>
          {[
            { y: 264, Icon: Building2, t: 'Nurency Digital' },
            { y: 292, Icon: Globe, t: 'www.nurency.com' },
            { y: 320, Icon: Phone, t: '+8801760706361' },
            { y: 348, Icon: Mail, t: 'nurencydigital@gmail.com' },
          ].map((r) => (
            <B key={r.t} x={312} y={r.y} className="flex items-center gap-[10px] text-[15px]" style={{ color: C.muted }}>
              <r.Icon className="size-[15px]" strokeWidth={1.4} /> {r.t}
            </B>
          ))}
          <B x={312} y={389} className="text-[15px] font-medium">
            Address
          </B>
          {['Country: Bangladesh', 'State: Dhaka', 'City: Dhaka'].map((t, i) => (
            <B key={t} x={312} y={422 + i * 28} className="text-[15px]" style={{ color: C.muted }}>
              {t}
            </B>
          ))}
          <B x={312} y={519} className="text-[15px] font-medium">
            Details
          </B>
          <B x={312} y={552} className="text-[15px]" style={{ color: C.muted }}>
            Lead Source:<span className="ml-[12px]" style={{ color: C.text }}>Google</span>
          </B>
          <B x={312} y={580} className="flex items-center text-[15px]" style={{ color: C.muted }}>
            Lead Status:
            <span
              className="ml-[12px] rounded-[4px] transition-all duration-500"
              style={{ color: won ? '#047857' : C.text, background: won ? '#D1FAE5' : 'transparent', padding: won ? '0 8px' : 0, fontWeight: won ? 600 : 400 }}
            >
              {won ? 'Closed/Won' : 'Connected'}
            </span>
          </B>
          <B x={312} y={608} className="flex items-center text-[15px]" style={{ color: C.muted }}>
            Assign Owner:
            <Image src={M.ownerPhoto} alt="" width={44} height={44} className="mr-[6px] ml-[10px] size-[18px] rounded-full" />
            <span style={{ color: C.text }}>Sheikh Arafat</span>
          </B>
          <B x={312} y={652} className="flex items-center gap-[8px] text-[13px]" style={{ color: C.muted }}>
            <Image src={M.modifiedBy} alt="" width={48} height={48} className="size-[20px] rounded-full" />
            Last Modified on 21 Jul,2025, 12:13 PM
          </B>

          {/* Tabs */}
          <B x={595} y={171} w={805} h={35} className="flex items-start gap-[18px] border-b text-[15px]" style={{ borderColor: C.line }}>
            <span className="flex h-[35px] items-start gap-[6px] border-b-2 px-[1px]" style={{ borderColor: C.green, color: C.green }}>
              <Clock className="mt-[1px] size-[17px]" strokeWidth={1.6} /> Timeline
            </span>
            <span className="flex items-center gap-[6px]" style={{ color: C.text }}>
              <List className="size-[17px]" strokeWidth={1.5} /> Activity
              <span className="rounded-[3px] border px-[3px] text-[12px] transition-all" style={{ borderColor: C.green, color: C.green }}>
                {won ? 7 : 6}
              </span>
            </span>
            <span className="flex items-center gap-[6px]" style={{ color: C.text }}>
              <File className="size-[17px]" strokeWidth={1.5} /> File
            </span>
            <span className="flex items-center gap-[6px]" style={{ color: C.text }}>
              <NotebookPen className="size-[17px]" strokeWidth={1.5} /> Note
              <span className="rounded-[3px] border px-[3px] text-[12px]" style={{ borderColor: C.green, color: C.green }}>
                3
              </span>
            </span>
          </B>

          {/* History */}
          <B x={595} y={222} w={805} h={818} className="overflow-hidden rounded-[8px] border" style={{ borderColor: C.line }}>
            <p className="absolute top-[16px] left-[16px] text-[15px] font-semibold">History</p>
            <p className="absolute top-[16px] right-[15px] flex items-center gap-[8px] text-[15px]" style={{ color: C.text }}>
              Filter:
              <span className="flex h-[22px] items-center gap-[4px] rounded-[4px] border px-[8px] text-[13px]" style={{ borderColor: C.line }}>
                All <ChevronDown className="size-[12px]" strokeWidth={1.8} />
              </span>
            </p>
            <div className="absolute top-[38px] right-[16px] left-[16px]">
              {GROUPS.map((g, gi) => (
                <Fragment key={g.day}>
                  <p className="mb-[4px] pl-[113px] text-[15px] leading-[20px] font-medium" style={{ marginTop: gi ? 24 : 0 }}>
                    {g.day}
                  </p>
                  {gi === 0 && (
                    <div className="overflow-hidden transition-all duration-700" style={{ maxHeight: won ? 60 : 0, opacity: won ? 1 : 0 }}>
                      <TimelineEntry e={WON} dot at="first" />
                    </div>
                  )}
                  {g.entries.map((e, i) => (
                    <TimelineEntry key={i} e={e} dot={!!e.first && !(gi === 0 && won)} at={i === g.entries.length - 1 ? 'last' : i === 0 && !(gi === 0 && won) ? 'first' : 'mid'} />
                  ))}
                </Fragment>
              ))}
            </div>
          </B>

          {/* Converted */}
          <div
            className="absolute flex items-center gap-[12px] rounded-[10px] border bg-white py-[12px] pr-[22px] pl-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-500"
            style={{ right: 40, top: 152, borderColor: C.line, opacity: s.toast ? 1 : 0, transform: s.toast ? 'none' : 'translateY(-10px)' }}
          >
            <CircleCheck className="size-[26px]" style={{ color: C.green }} strokeWidth={1.8} />
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Mosharaf Hossain is now a client</span>
              <span className="text-[13px]" style={{ color: C.green }}>
                View client →
              </span>
            </span>
          </div>

          <Cursor state={cursor} size={28} ms={850} />
        </div>
      </ScaleFrame>
    </div>
  );
}
