'use client';

import { BatteryFull, Bell, Brain, CalendarDays, ChevronDown, ChevronRight, ClipboardList, DollarSign, FolderOpen, LayoutGrid, Mail, MessageCircle, MoreHorizontal, Signal, UserRound, Wifi } from 'lucide-react';
import { T, FONT, WhatsApp, WorkspaceMark } from './ui';

/* Phone view of the redesigned app (390 x 844 points), for the "Download for Mobile" card. */

const STATS = [
  { v: '$48,920', l: 'Total Revenue', d: '24%', I: DollarSign, bg: '#E6F6EC', fg: '#15803D' },
  { v: '1,284', l: 'Total Contacts', d: '12%', I: UserRound, bg: '#EAF1FE', fg: '#1D4ED8' },
  { v: '52', l: 'Projects Done', d: '18%', I: FolderOpen, bg: '#F1ECFE', fg: '#6D28D9' },
  { v: '9', l: 'Tasks Today', d: '3 due', I: ClipboardList, bg: '#FFF1DC', fg: '#B45309' },
];
const MAILS = [
  { n: 'Maya Collins', to: 'Website redesign', s: 'Re: Homepage copy, final round', t: '12 min ago', dot: true },
  { n: 'Liam Carter', to: 'Brightpath', s: 'Signed agreement attached', t: '1 hour ago', dot: true },
  { n: 'Olivia Brooks', to: 'Meadowlane', s: 'Invoice INV-1048 paid', t: '3 hours ago' },
];

export default function MobileDashboard() {
  return (
    <div className="app-ui absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: T.ink, background: T.bg }}>
      {/* Dynamic island */}
      <div className="absolute top-[11px] left-1/2 z-10 h-[36px] w-[124px] -translate-x-1/2 rounded-full bg-black" />
      {/* Status bar */}
      <div className="flex h-[54px] items-center justify-between px-[30px] pt-[10px] text-[16px] font-semibold">
        9:41
        <span className="flex items-center gap-[6px]">
          <Signal className="size-[17px]" strokeWidth={2.4} />
          <Wifi className="size-[17px]" strokeWidth={2.4} />
          <BatteryFull className="size-[22px]" strokeWidth={1.8} />
        </span>
      </div>
      <div className="px-[18px]">
        <div className="mt-[8px] flex items-center">
          <span className="flex h-[42px] items-center gap-[8px] rounded-full bg-white pr-[12px] pl-[6px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.06)' }}>
            <WorkspaceMark size={30} />
            <span className="text-[16px] font-semibold">Brightline</span>
            <ChevronDown className="size-[15px]" style={{ color: T.muted }} strokeWidth={2} />
          </span>
          <span className="ml-auto flex gap-[8px]">
            {[WhatsApp, LayoutGrid, Bell].map((I, i) => (
              <span key={i} className="relative flex size-[40px] items-center justify-center rounded-full bg-white" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.06)', color: T.text }}>
                <I className="size-[18px]" />
                {i === 2 && <span className="absolute top-[4px] right-[4px] flex size-[15px] items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ background: '#EF4444' }}>4</span>}
              </span>
            ))}
          </span>
        </div>

        <div className="mt-[22px] flex items-center">
          <span className="text-[21px] font-semibold">Overview</span>
          <span className="ml-auto flex h-[36px] items-center gap-[6px] rounded-[8px] border bg-white px-[12px] text-[14px] font-medium" style={{ borderColor: T.line }}>
            This Year <ChevronDown className="size-[14px]" strokeWidth={1.8} />
          </span>
        </div>
        <div className="mt-[14px] grid grid-cols-2 gap-[10px]">
          {STATS.map(({ v, l, d, I, bg, fg }) => (
            <div key={l} className="rounded-[12px] bg-white p-[13px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
              <div className="flex items-center justify-between">
                <span className="flex size-[34px] items-center justify-center rounded-[9px]" style={{ background: bg, color: fg }}>
                  <I className="size-[17px]" strokeWidth={1.8} />
                </span>
                <span className="text-[12px] font-semibold" style={{ color: T.green }}>
                  ↑ {d}
                </span>
              </div>
              <p className="mt-[10px] text-[21px] leading-none font-extrabold">{v}</p>
              <p className="mt-[5px] text-[13px]" style={{ color: T.muted }}>
                {l}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-[22px] flex items-center">
          <span className="text-[19px] font-semibold">Quick Action</span>
          <span className="ml-auto flex items-center gap-[3px] text-[14px] font-medium" style={{ color: T.blue }}>
            See All <ChevronRight className="size-[14px]" strokeWidth={2} />
          </span>
        </div>
        <div className="mt-[12px] flex rounded-[10px] p-[4px] text-[14px] font-medium" style={{ background: T.soft }}>
          {[
            { l: 'Email', I: Mail },
            { l: 'Meeting', I: CalendarDays },
            { l: 'Discussion', I: MessageCircle },
          ].map(({ l, I }, i) => (
            <span key={l} className="flex flex-1 items-center justify-center gap-[6px] rounded-[7px] py-[9px]" style={i === 0 ? { background: '#fff', color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.06)' } : { color: T.muted }}>
              <I className="size-[15px]" strokeWidth={1.8} /> {l}
            </span>
          ))}
        </div>
        <div className="mt-[10px] flex flex-col gap-[8px]">
          {MAILS.map((m) => (
            <div key={m.n} className="rounded-[12px] bg-white px-[14px] py-[11px]" style={{ boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
              <p className="flex items-center gap-[6px] text-[15.5px] font-semibold">
                {m.dot && <span className="size-[6px] rounded-full" style={{ background: T.blueHi }} />}
                {m.n}
                <span className="ml-auto text-[12.5px] font-medium" style={{ color: T.blue }}>
                  {m.t}
                </span>
              </p>
              <p className="mt-[2px] text-[12.5px]" style={{ color: T.muted }}>
                # {m.to}
              </p>
              <p className="mt-[3px] text-[14px]" style={{ color: T.text }}>
                {m.s}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-[22px] flex items-center justify-center gap-[12px]">
        <div className="flex h-[58px] items-center gap-[6px] rounded-full bg-white px-[8px]" style={{ boxShadow: '0 6px 20px rgba(30,27,22,.12)' }}>
          {[LayoutGrid, MessageCircle, Mail, MoreHorizontal].map((I, i) => (
            <span key={i} className="relative flex size-[44px] items-center justify-center rounded-full" style={i === 0 ? { background: T.blueSoft, color: T.blue } : { color: T.text }}>
              <I className="size-[20px]" strokeWidth={1.8} />
              {i === 2 && <span className="absolute top-[9px] right-[9px] size-[7px] rounded-full" style={{ background: '#EF4444' }} />}
            </span>
          ))}
        </div>
        <span className="relative flex size-[58px] items-center justify-center rounded-full bg-white" style={{ boxShadow: '0 6px 20px rgba(30,27,22,.12)', color: T.blue }}>
          <Brain className="size-[24px]" strokeWidth={1.7} />
          <span className="absolute top-[3px] right-[3px] size-[10px] rounded-full border-2 border-white" style={{ background: '#22C55E' }} />
        </span>
      </div>
      <div className="absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full" style={{ background: T.ink }} />
    </div>
  );
}
