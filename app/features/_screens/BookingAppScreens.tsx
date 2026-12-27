'use client';

import type { CSSProperties, ReactNode } from 'react';
import {
  Bold,
  Check,
  ChevronDown,
  ChevronsUpDown,
  Clock,
  Code,
  Ellipsis,
  Filter,
  Globe,
  ImagePlus,
  Info,
  Italic,
  Link,
  List,
  ListOrdered,
  Plus,
  Search,
  Smile,
  Strikethrough,
  Underline,
  UsersRound,
  X,
} from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, K, type IconT } from './ServiceAppScreens';
import { Avatar, EASE, P, PagerRow, Stage } from './PortalAppParts';
import { POP } from './ProjectAppScreens';
import { DropFiles } from './FormAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';

/*
 * Meeting Scheduler hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport:
 * the Booking page, its Meeting types tab, the New meeting type sheet and the new type's Copy Link
 * button. People, meetings and addresses are samples.
 */

const URL_BASE = 'https://app.taskip.net/public/brightline/meetings/';
const TITLE = 'Discovery Call';
const ABOUT = 'A quick call to talk through your project.';
const ZONE = 'America/New_York (GMT-05:00)';
const MAIL = ['noah@brightline.example', 'hello@brightline.example'];
const DURATIONS: [label: string, minutes: number][] = [
  ['15 Minutes', 15],
  ['30 Minutes', 30],
  ['1 Hour', 60],
];

/* ── Brand marks and icons the app uses ── */

export const Meet = ({ size }: { size: number }) => (
  <span className="flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/icons/apps/googlemeet.svg" alt="" style={{ width: size * 0.78 }} />
  </span>
);
const Zoom = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28">
    <circle cx={14} cy={14} r={14} fill="#2D8CFF" />
    <path d="M6.5 10.2c0-.7.5-1.2 1.2-1.2h7.1c1.5 0 2.7 1.2 2.7 2.7v6.1c0 .7-.5 1.2-1.2 1.2H9.2a2.7 2.7 0 0 1-2.7-2.7zM18.5 12.3l3-2.2c.4-.3 1-.1 1 .5v6.8c0 .6-.6.8-1 .5l-3-2.2z" fill="#fff" />
  </svg>
);
const Phone: IconT = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
  </svg>
);
const Pin: IconT = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
  </svg>
);
const Chain = () => (
  <svg width={16} height={16} viewBox="0 0 512 512" fill="currentColor">
    <path d="M280 341.1l-1.2.1c-3.6.4-7 2-9.6 4.5l-64.6 64.6c-13.7 13.7-32 21.2-51.5 21.2s-37.8-7.5-51.5-21.2c-13.7-13.7-21.2-32-21.2-51.5s7.5-37.8 21.2-51.5l68.6-68.6c3.5-3.5 7.3-6.6 11.4-9.3 4.6-3 9.6-5.6 14.8-7.5 4.8-1.8 9.9-3 15-3.7 3.4-.5 6.9-.7 10.2-.7 1.4 0 2.8.1 4.6.2 17.7 1.1 34.4 8.6 46.8 21 7.7 7.7 13.6 17.1 17.1 27.3 2.8 8 11.2 12.5 19.3 10.1.1 0 .2-.1.3-.1.1 0 .2 0 .2-.1 8.1-2.5 12.8-11 10.5-19.1-4.4-15.6-12.2-28.7-24.6-41-15.6-15.6-35.9-25.8-57.6-29.3-1.9-.3-3.8-.6-5.7-.8-3.7-.4-7.4-.6-11.1-.6-2.6 0-5.2.1-7.7.3-5.4.4-10.8 1.2-16.2 2.5-1.1.2-2.1.5-3.2.8-6.7 1.8-13.3 4.2-19.5 7.3-10.3 5.1-19.6 11.7-27.7 19.9l-68.6 68.6C58.9 304.4 48 330.8 48 359c0 28.2 10.9 54.6 30.7 74.4C98.5 453.1 124.9 464 153 464c28.2 0 54.6-10.9 74.4-30.7l65.3-65.3c10.4-10.5 2-28.3-12.7-26.9z" />
    <path d="M433.3 78.7C413.5 58.9 387.1 48 359 48s-54.6 10.9-74.4 30.7l-63.7 63.7c-9.7 9.7-3.6 26.3 10.1 27.4 4.7.4 9.3-1.3 12.7-4.6l63.8-63.6c13.7-13.7 32-21.2 51.5-21.2s37.8 7.5 51.5 21.2c13.7 13.7 21.2 32 21.2 51.5s-7.5 37.8-21.2 51.5l-68.6 68.6c-3.5 3.5-7.3 6.6-11.4 9.3-4.6 3-9.6 5.6-14.8 7.5-4.8 1.8-9.9 3-15 3.7-3.4.5-6.9.7-10.2.7-1.4 0-2.9-.1-4.6-.2-17.7-1.1-34.4-8.6-46.8-21-7.3-7.3-12.8-16-16.4-25.5-2.9-7.7-11.1-11.9-19.1-9.8-8.9 2.3-14.1 11.7-11.3 20.5 4.5 14 12.1 25.9 23.7 37.5l.2.2c16.9 16.9 39.4 27.6 63.3 30.1 3.7.4 7.4.6 11.1.6 2.6 0 5.2-.1 7.8-.3 6.5-.5 13-1.6 19.3-3.2 6.7-1.8 13.3-4.2 19.5-7.3 10.3-5.1 19.6-11.7 27.7-19.9l68.6-68.6c19.8-19.8 30.7-46.2 30.7-74.4s-11.1-54.6-30.9-74.4z" />
  </svg>
);

/* ── Page head ── */

type Tab = 'Bookings' | 'Meeting types';
const TABS: [string, number, number][] = [
  ['Bookings', 312, 57],
  ['Meeting types', 385, 89],
  ['Calendar', 490, 55.4],
];

function PageHead({ tab }: { tab: Tab }) {
  return (
    <>
      <At x={312} y={97} className="text-[24px] leading-8 font-semibold tracking-[-.24px] whitespace-nowrap">
        {tab === 'Bookings' ? 'Booking' : tab}
      </At>
      <At x={312} y={178} w={1264} h={1} style={{ background: K.line }} />
      {TABS.map(([l, x, w]) => (
        <At key={l} x={x} y={141} w={w} h={38} t={`bk-${l}`} className="flex items-center justify-center border-b-2 pt-0.5 text-[13px] whitespace-nowrap" style={{ borderColor: l === tab ? P : 'transparent', color: l === tab ? K.fg : K.muted, fontWeight: l === tab ? 500 : 400 }}>
          {l}
        </At>
      ))}
    </>
  );
}

/* ── Bookings ── */

export type Booking = { day: string; at: string; utc: string; zone?: string; title: string; who: string; host: string; mins: number };
export const BOOKED: Booking[] = [
  { day: 'Mon, Dec 28, 2026', at: '10:00 am - 10:30 am', utc: '03:00 PM - 03:30 PM', title: 'Website Review', who: 'Emma Davis', host: 'Noah Kim', mins: 30 },
  { day: 'Tue, Dec 29, 2026', at: '11:00 am - 11:30 am', utc: '04:00 PM - 04:30 PM', title: 'Monthly Check-in', who: 'Daniel Moore', host: 'Olivia Reed', mins: 30 },
  { day: 'Thu, Jan 7, 2027', at: '10:30 am - 11:00 am', utc: '03:30 PM - 04:00 PM', title: 'Website Review', who: 'Sofia Rossi', host: 'Noah Kim', mins: 30 },
];

export function Bookings({ rows = BOOKED }: { rows?: Booking[] }) {
  const small = 'text-[12px] leading-[15px] font-light whitespace-nowrap';
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <PageHead tab="Bookings" />
      <At x={312} y={195} w={229.6} h={32} className="flex gap-0.5 rounded-lg p-0.5 text-[13px] font-medium" style={{ background: K.soft }}>
        {['Upcoming', 'Past', 'Canceled'].map((l, i) => (
          <span key={l} className={`flex h-7 items-center rounded-md px-3 ${i ? '' : 'shadow-sm'}`} style={{ background: i ? undefined : K.bg, color: i ? K.muted : K.fg }}>
            {l}
          </span>
        ))}
      </At>
      <At x={1354.3} y={195} w={78.8} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border text-[13px]" style={{ ...line, ...muted }}>
        <Filter size={16} strokeWidth={2} />
        Filter
      </At>
      <At x={1445} y={195} w={131} h={32} className="flex items-center justify-center gap-2 rounded-md text-[14px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
        <Plus size={16} strokeWidth={2} />
        Add booking
      </At>
      {rows.map((b, i) => (
        <At key={b.day} x={312} y={239 + i * 164.8} w={1260} h={152.8} className="overflow-hidden rounded-[10px] border" style={{ ...line, background: K.bg }}>
          <div className="flex h-[36.5px] items-center border-b px-4 text-[13px] font-medium" style={{ ...line, background: 'rgba(242,241,237,.5)' }}>
            {b.day}
          </div>
          <At x={20} y={52.5} className="text-[14px] leading-[17.5px] font-medium whitespace-nowrap">
            {b.day}
          </At>
          <At x={20} y={74} className={small} style={muted}>
            {b.at} ({b.zone ?? 'America/New_York'})
          </At>
          <At x={20} y={93} className="text-[11px] leading-[13.8px] font-light whitespace-nowrap" style={muted}>
            {b.utc} (UTC workspace)
          </At>
          <At x={20} y={118.8} className="flex h-4 items-center gap-1.5 text-[11px] whitespace-nowrap" style={muted}>
            Host:
            <Avatar name={b.host} size={16} />
            <span className="text-[12px] font-medium">{b.host}</span>
          </At>
          <At x={284} y={60.4} className="text-[14px] leading-[17.5px] font-medium whitespace-nowrap">
            {b.title}
          </At>
          <At x={284} y={83.9} className={small} style={muted}>
            {b.who}
          </At>
          <At x={284} y={106.9} className="flex h-5 items-center gap-2 text-[12px] whitespace-nowrap" style={muted}>
            <span className="font-light">{b.mins} Minute</span>
            <Meet size={14} />
            Google Meet
          </At>
          <At x={1006.6} y={77.6} w={191.4} h={32} className="flex items-center justify-center gap-2 rounded-[7px] border text-[13px] font-medium whitespace-nowrap" style={line}>
            <Meet size={16} />
            Join With Google Meet
          </At>
          <span data-t={`dots-${i}`} className="absolute" style={{ left: 1217, top: 86, ...muted }}>
            <Ellipsis size={15} strokeWidth={2} />
          </span>
        </At>
      ))}
      <At x={312} y={875} w={1264} h={1} style={{ background: K.line }} />
      <At x={312} y={884} w={1264} h={1} style={{ background: K.line }} />
      <PagerRow y={884} n={rows.length} x={312} per={20} />
    </div>
  );
}

/* ── Meeting types ── */

type Kind = { title: string; mins: number; host: string; booked: number };
const KINDS: Kind[] = [
  { title: 'Website Review', mins: 30, host: 'Noah Kim', booked: 8 },
  { title: 'Monthly Check-in', mins: 30, host: 'Olivia Reed', booked: 5 },
  { title: 'Project Kickoff', mins: 30, host: 'Olivia Reed', booked: 3 },
];
const NEW: Kind = { title: TITLE, mins: 15, host: 'Noah Kim', booked: 0 };

const Dot = () => (
  <span className="text-[16px] leading-6" style={{ color: K.line }}>
    •
  </span>
);

export function Types({ made, copied }: { made: boolean; copied: boolean }) {
  const rows = made ? [NEW, ...KINDS] : KINDS;
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <PageHead tab="Meeting types" />
      <At x={312} y={205} w={274} h={32} className="flex items-center gap-2 rounded-[7px] border pl-2 text-[13px]" style={{ ...line, ...muted }}>
        <Search size={14} strokeWidth={2} />
        Search meeting types...
      </At>
      <At x={1403.4} y={205} w={172.6} h={32} t="create" className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium whitespace-nowrap" style={{ background: P, color: K.onPri }}>
        <Plus size={16} strokeWidth={2} />
        Create meeting type
      </At>
      <At x={312} y={259} w={1264} h={673} className="overflow-hidden rounded-[10px] border bg-white" style={line}>
        {rows.map((r, i) => (
          <div key={r.title} className="relative flex h-[81px] items-center justify-between border-b px-5" style={{ ...line, animation: made && !i ? 'svc-in .35s ease-out' : undefined }}>
            <div>
              <div className="text-[14px] leading-5 font-semibold">{r.title}</div>
              <div className="mt-1 flex h-6 items-center gap-2.5 text-[12px]" style={muted}>
                <span className="flex items-center gap-1 font-medium">
                  <Clock size={16} strokeWidth={2} />
                  {r.mins} Minute
                </span>
                <Dot />
                <span className="flex items-center gap-2">
                  <Meet size={14} />
                  Google Meet
                </span>
                <Dot />
                <span className="flex items-center gap-2 font-medium" style={{ color: K.fg }}>
                  <Avatar name={r.host} size={16} />
                  {r.host}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-7 items-center gap-1.5 rounded-[7px] border px-2.5 text-[12px] font-medium" style={{ ...line, background: K.bg }}>
                <UsersRound size={14} strokeWidth={2} />
                {r.booked}
              </span>
              <span data-t={i ? undefined : 'copy'} className="flex h-[30px] items-center gap-2 rounded-[7px] border px-3 text-[14px] font-medium" style={{ ...line, background: K.bg, color: copied && !i ? '#21C45D' : P }}>
                {copied && !i ? <Check size={16} strokeWidth={2} /> : <Chain />}
                {copied && !i ? 'Copied!' : 'Copy Link'}
              </span>
              <span className="flex h-7 w-7 items-center justify-center" style={muted}>
                <Ellipsis size={16} strokeWidth={2} />
              </span>
            </div>
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-12 border-t" style={{ ...line, background: K.bg }} />
      </At>
      <PagerRow y={883} n={rows.length} x={317} />
    </div>
  );
}

/* ── New meeting type ── */

type Form = {
  title: string;
  /** The address under the title: still being checked, then free. */
  slug: 'none' | 'check' | 'ok';
  mins: string;
  about: string;
  account: string | null;
  zone: string | null;
  find: string;
  friday: boolean;
  guests: boolean;
  focus: 'title' | 'about' | null;
  menu: 'mins' | 'account' | 'zone' | null;
  hot: string | null;
  y: number;
};
const FORM: Form = { title: '', slug: 'none', mins: '30 Minutes', about: '', account: null, zone: null, find: '', friday: true, guests: false, focus: null, menu: null, hot: null, y: 0 };

const Star = () => <span style={{ color: K.danger }}> *</span>;
const field = 'flex items-center rounded-md border text-[14px]';
const FORMAT: IconT[] = [Bold, Italic, Underline, Strikethrough, Code, List, ListOrdered, Link, Smile, ImagePlus];

const Title = ({ y, children, star }: { y: number; children: string; star?: boolean }) => (
  <At x={25} y={y} className="text-[12px] leading-[18px] font-bold tracking-[.6px] whitespace-nowrap uppercase">
    {children}
    {star && <Star />}
  </At>
);
const Name = ({ x = 25, y, children, star }: { x?: number; y: number; children: string; star?: boolean }) => (
  <At x={x} y={y} className="text-[12px] leading-[18px] font-medium whitespace-nowrap">
    {children}
    {star && <Star />}
  </At>
);

function Options({ x, y, w, items, value, hot, t, children }: { x: number; y: number; w: number; items: string[]; value: string | null; hot: string | null; t: string; children?: ReactNode }) {
  const lit = hot ?? value ?? items[0];
  return (
    <At x={x} y={y} w={w} className="z-10 rounded-md border p-1 text-[14px]" style={POP}>
      {items.map((l) => (
        <div key={l} data-t={`${t}-${l}`} className="relative flex h-8 items-center rounded pl-8" style={{ background: l === lit ? '#EEECE8' : undefined }}>
          {l === value && <Check size={16} strokeWidth={2} className="absolute left-2" />}
          {l}
        </div>
      ))}
      {children}
    </At>
  );
}

function Switch({ on, t, big }: { on: boolean; t?: string; big?: boolean }) {
  const [w, h, k] = big ? [44, 24, 20] : [33, 18, 15];
  return (
    <span data-t={t} className="relative block shrink-0 rounded-full transition-colors duration-200" style={{ width: w, height: h, background: on ? P : K.line }}>
      <span className="absolute rounded-full shadow-sm transition-transform duration-200" style={{ width: k, height: k, left: big ? 2 : 1.5, top: big ? 2 : 1.5, background: K.bg, transform: on ? `translateX(${w - k - (big ? 4 : 3)}px)` : undefined }} />
    </span>
  );
}

function NewType({ f }: { f: Form }) {
  /** The checked address adds a line, and a day that is off takes a shorter row. */
  const d = f.slug === 'none' ? -26 : 0;
  const slug = f.title.trim().toLowerCase().replace(/\s+/g, '-');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((n, i) => ({ n, on: i < 4 || (i === 4 && f.friday) }));
  const active = days.filter((x) => x.on).length;
  const mins = DURATIONS.find(([l]) => l === f.mins)?.[1] ?? 30;
  const off = f.friday ? 0 : -8;
  const box: CSSProperties = { ...line, background: K.bg };
  const pick = 'rounded-md border bg-white px-3 text-[14px]';
  const kind = (i: number, l: string, icon: ReactNode) => (
    <At key={l} x={25 + i * 124.8} y={830 + d} w={108.8} h={88} className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 text-[12px] font-semibold" style={{ borderColor: i ? K.line : P, background: K.bg, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
      {icon}
      {l}
    </At>
  );
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .3s ease-out' }} />
      <At x={1060} y={0} w={540} h={956} className="z-30 overflow-hidden border-l" style={{ ...line, background: K.bg, animation: `bk-sheet .4s ${EASE}` }}>
        <div className="absolute inset-0" style={{ transform: `translateY(${-f.y}px)`, transition: `transform 800ms ${EASE}` }}>
          <At x={0} y={0} w={540} h={68} style={{ background: K.soft }}>
            <At x={25} y={20} className="text-[20px] leading-7 font-semibold whitespace-nowrap">
              New meeting type
            </At>
            <X size={24} strokeWidth={2} className="absolute" style={{ left: 488, top: 22 }} />
          </At>
          <Title y={88}>Basic Information</Title>
          <Name y={135} star>
            Meeting Title
          </Name>
          <At x={25} y={162} w={483} h={40} t="title" className={`${field} px-3`} style={box}>
            {f.title || (f.focus !== 'title' && <span style={muted}>E.g. Weekly Sync</span>)}
            {f.focus === 'title' && <Caret />}
          </At>
          <Name y={231}>Meeting type URL</Name>
          <At x={25} y={258} w={188.5} h={40} className="flex items-center overflow-hidden rounded-l-lg border pl-3 text-[12px] font-medium whitespace-nowrap" style={{ ...line, ...muted, background: 'rgba(242,241,237,.5)' }}>
            {URL_BASE}
          </At>
          <At x={213.5} y={258} w={294.5} h={40} className="flex items-center rounded-r-md border border-l-0 px-3 text-[14px]" style={box}>
            {slug || <span style={muted}>my-meeting</span>}
          </At>
          {f.slug !== 'none' && (
            <At x={25} y={306} className="flex h-[18px] items-center gap-1 text-[12px] whitespace-nowrap" style={{ color: P }}>
              {f.slug === 'check' ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2" style={{ borderColor: P, borderTopColor: 'transparent' }} />
                  Checking availability...
                </>
              ) : (
                <>
                  <Info size={12} strokeWidth={2} />
                  Preview:
                  <span className="font-medium italic underline">
                    {URL_BASE}
                    {slug}
                  </span>
                </>
              )}
            </At>
          )}
          <Name y={357 + d} star>
            Meeting Host
          </Name>
          <At x={25} y={384 + d} w={233.5} h={40} className={`${field} gap-2 bg-white pr-4 pl-4`} style={line}>
            <Avatar name="Noah Kim" size={30} />
            <span className="flex-1 text-[12px] font-medium">Noah Kim</span>
            <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </At>
          <Name x={274.5} y={357 + d} star>
            Duration
          </Name>
          <At x={274.5} y={384 + d} w={233.5} h={40} t="mins" className={`${field} justify-between px-3`} style={box}>
            {f.mins}
            <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </At>
          <Name y={449 + d}>Additional Attendees</Name>
          <At x={25} y={476 + d} w={483} h={40} className={`${field} justify-between pr-2 pl-3`} style={{ ...line, ...muted }}>
            Select team members...
            <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
          </At>
          <Name y={545 + d}>Description</Name>
          <At x={25} y={572 + d} w={483} h={170} t="about" className="rounded-lg border text-[14px]" style={box}>
            <div className="h-[120px] border-b px-6 pt-6 leading-5" style={line}>
              {f.about || (f.focus !== 'about' && <span style={muted}>Enter description...</span>)}
              {f.focus === 'about' && <Caret />}
            </div>
            <span className="absolute flex h-10 w-10 items-center justify-between rounded-md bg-white" style={{ left: 12, top: 124 }}>
              H6
              <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
            </span>
            <span className="absolute flex h-8 w-8 items-center justify-center rounded-md" style={{ left: 56, top: 128, background: '#EEECE8' }}>
              P
            </span>
            {FORMAT.map((I, i) => (
              <span key={i} className="absolute" style={{ left: 100 + i * 36, top: 136 }}>
                <I size={16} strokeWidth={2} />
              </span>
            ))}
          </At>
          <Title y={785 + d} star>
            Meeting Method
          </Title>
          {kind(0, 'Google Meet', <Meet size={28} />)}
          {kind(1, 'Zoom', <Zoom size={28} />)}
          {kind(2, 'Phone Call', <span style={muted}><Phone size={24} /></span>)}
          {kind(3, 'In Person', <span style={muted}><Pin size={24} /></span>)}
          <At x={25} y={944 + d} className="text-[14px] leading-5 font-medium whitespace-nowrap">
            Google Meet Account
            <Star />
          </At>
          <At x={25} y={974 + d} w={483} h={40} t="account" className={`flex items-center justify-between ${pick}`} style={line}>
            {f.account ?? 'Select an account'}
            <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </At>
          <Title y={1054 + d} star>
            Weekly Availability
          </Title>
          <At x={27} y={1096 + d} className="text-[11px] leading-[16.5px] font-semibold tracking-[.55px] whitespace-nowrap uppercase" style={muted}>
            Timezone
            <Star />
          </At>
          <At x={25} y={1118.5 + d} w={483} h={40} t="zone" className={`${field} gap-2 px-3`} style={{ ...box, color: f.zone ? K.fg : K.muted }}>
            <Globe size={16} strokeWidth={2} style={muted} />
            <span className="flex-1">{f.zone ?? 'Select Timezone'}</span>
            <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
          </At>
          <At x={25} y={1182.5 + d} w={483} className="overflow-hidden rounded-xl border" style={{ ...box, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
            {days.map(({ n, on }) => (
              <div key={n} className="relative border-b last:border-b-0" style={{ ...line, height: on ? 67 : 59, background: on ? undefined : 'rgba(242,241,237,.2)', transition: 'height .2s' }}>
                <At x={21.5} y={23}>
                  <Switch on={on} t={n} />
                </At>
                <At x={72} y={23} className="text-[12px] leading-[18px] font-medium" style={{ color: on ? K.fg : K.muted }}>
                  {n}
                </At>
                {on ? (
                  <At x={144} y={14} w={219} h={38} className="rounded-lg border text-[12px] font-medium" style={{ ...line, background: 'rgba(242,241,237,.5)' }}>
                    <span className="absolute whitespace-nowrap" style={{ left: 26, top: 9 }}>
                      10:00 AM
                    </span>
                    <span className="absolute h-3 w-px" style={{ left: 108.5, top: 12, background: K.line }} />
                    <span className="absolute whitespace-nowrap" style={{ left: 137.5, top: 9 }}>
                      12:00 PM
                    </span>
                  </At>
                ) : (
                  <At x={144} y={20} className="text-[12px] leading-[18px] font-medium italic" style={muted}>
                    Unavailable
                  </At>
                )}
              </div>
            ))}
          </At>
          <At x={25} y={1660.5 + d + off} w={483} h={54} className="flex items-center rounded-xl border px-3 text-[12px] whitespace-nowrap" style={{ ...line, ...muted, background: 'rgba(242,241,237,.5)' }}>
            <Info size={16} strokeWidth={2} style={{ color: P }} />
            <span className="ml-2 flex-1 font-semibold">Availability summary</span>
            {active} days active
            <span className="ml-2 flex h-[21px] items-center rounded-full border px-2.5 text-[10px] font-semibold" style={{ borderColor: 'rgba(0,179,137,.2)', background: K.bg, color: P }}>
              {active * (120 / mins)} slots
            </span>
            <span className="mx-3 h-4 w-px" style={{ background: K.line }} />
            <span className="flex items-center gap-1.5 pr-2 pl-2 font-medium" style={{ color: P }}>
              View All Slots
              <ChevronDown size={16} strokeWidth={2} />
            </span>
          </At>
          <Title y={1754.5 + d + off}>Additional Settings</Title>
          <Name y={1801 + d + off}>Meeting Logo</Name>
          <DropFiles x={25} y={1832.5 + d + off} w={483} types="jpg, jpeg, png, gif, svg, webp, bmp" />
          <At x={25} y={2027.5 + d + off} w={483} h={109} className="rounded-2xl border" style={{ ...box, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
            <At x={20} y={23} className="text-[14px] leading-5 font-bold">
              Allow Guests
            </At>
            <At x={20} y={48} w={380} className="text-[12px] leading-[19.5px]" style={muted}>
              Enable this to allow your invitees to bring additional guests to the meeting.
            </At>
            <At x={417} y={45.5}>
              <Switch big on={f.guests} t="guests" />
            </At>
          </At>
          <At x={247.2} y={2184.5 + d + off} w={80.5} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={line}>
            Cancel
          </At>
          <At x={339.7} y={2184.5 + d + off} w={168.3} h={40} t="save" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
            Create meeting type
          </At>
          {f.menu === 'mins' && <Options x={275} y={428 + d} w={235.5} items={DURATIONS.map(([l]) => l)} value={f.mins} hot={f.hot} t="m" />}
          {f.menu === 'account' && (
            <Options x={25} y={1018 + d} w={485} items={MAIL} value={f.account} hot={f.hot} t="a">
              <div className="-mx-1 mt-1 flex h-10 items-center gap-2 border-t px-3.5 pt-1 font-medium" style={{ ...line, color: P }}>
                <Plus size={14} strokeWidth={2} />
                Connect another Google account
              </div>
            </Options>
          )}
          {f.menu === 'zone' && (
            <At x={25} y={1163 + d} w={483} h={99} className="z-10 rounded-md border text-[14px]" style={POP}>
              <div className="flex h-[37px] items-center gap-2 border-b px-3" style={line}>
                <Search size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
                <span>
                  {f.find}
                  <Caret />
                </span>
                {!f.find && (
                  <span className="-ml-2" style={muted}>
                    Search timezone...
                  </span>
                )}
              </div>
              {f.find.length > 2 && (
                <div data-t="ny" className="mx-1 mt-1 h-[52px] rounded-md px-2 py-1.5 leading-5 font-medium" style={{ background: '#EEECE8' }}>
                  {ZONE}
                  <div className="text-[10px] font-normal" style={muted}>
                    -05:00
                  </div>
                </div>
              )}
            </At>
          )}
        </div>
      </At>
    </>
  );
}

/* ── The film ── */

type St = Form & { page: Tab; open: boolean; made: boolean; copied: boolean; toast: string | null };
const START: St = { ...FORM, page: 'Bookings', open: false, made: false, copied: false, toast: null };
const END: St = { ...START, page: 'Meeting types', made: true };

export function BookingHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async (t, set) => {
    const { k, click } = t;
    // The bookings clients have made, then the kinds of meeting they can book.
    await k.wait(2300);
    await click('bk-Meeting types', { travel: 850 });
    set({ page: 'Meeting types' });
    await k.wait(1700);
    await click('create', { travel: 900 });
    set({ open: true });
    await k.wait(1100);
    // The address follows the title.
    await click('title', { travel: 650 });
    set({ focus: 'title' });
    await k.type((title) => set({ title }), TITLE, 75);
    set({ slug: 'check' });
    await k.wait(800);
    set({ slug: 'ok', focus: null });
    await k.wait(900);
    await click('mins', { travel: 600 });
    set({ menu: 'mins' });
    await k.wait(500);
    await choose(t, 'm-15 Minutes', () => set({ hot: '15 Minutes' }));
    set({ menu: null, hot: null, mins: '15 Minutes' });
    await k.wait(600);
    await click('about', { travel: 600, dy: -20 });
    set({ focus: 'about' });
    await k.type((about) => set({ about }), ABOUT, 38);
    set({ focus: null });
    await k.wait(500);
    // Where it happens and when.
    set({ y: 640 });
    await k.wait(1300);
    await click('account', { travel: 600 });
    set({ menu: 'account' });
    await k.wait(500);
    await choose(t, `a-${MAIL[0]}`, () => set({ hot: MAIL[0] }));
    set({ menu: null, hot: null, account: MAIL[0] });
    await k.wait(600);
    await click('zone', { travel: 550 });
    set({ menu: 'zone' });
    await k.wait(400);
    await k.type((find) => set({ find }), 'new_york', 75);
    await k.wait(400);
    await click('ny', { travel: 500 });
    set({ menu: null, find: '', zone: ZONE });
    await k.wait(700);
    await click('Fri', { travel: 700 });
    set({ friday: false });
    await k.wait(900);
    set({ y: 1296 });
    await k.wait(1500);
    await click('guests', { travel: 700 });
    set({ guests: true });
    await k.wait(700);
    await click('save', { travel: 700 });
    await k.wait(400);
    set({ open: false, made: true, toast: 'Meeting Created' });
    await k.wait(2200);
    // Its booking link is ready to share.
    await click('copy', { travel: 900 });
    set({ copied: true });
    await k.wait(2000);
    set({ copied: false, toast: null });
    await k.wait(1500);
  });
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={[s.page === 'Bookings' ? 'Booking' : 'Meeting types']} toast={s.toast} cur={cur}>
        <style>{'@keyframes bk-sheet{from{transform:translateX(100%)}to{transform:none}}'}</style>
        {s.page === 'Bookings' ? <Bookings /> : <Types made={s.made} copied={s.copied} />}
        {s.open && <NewType f={s} />}
      </Stage>
    </div>
  );
}
