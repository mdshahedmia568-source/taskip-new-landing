'use client';

import type { CSSProperties, ReactNode } from 'react';
import { ArrowLeft, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Clock, Globe, Search, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, K } from './ServiceAppScreens';
import { Avatar, EASE, P, pa, scrolled } from './PortalAppParts';
import { Overlay, POP } from './ProjectAppScreens';
import { line, muted, white } from './ProfitAppScreens';
import { BACK, CAL, Ico } from './DocAppScreens';
import { GEAR, GRIP, Input, Label, PALETTE, SHADOW, Switch, TRASH, TWO, Zone } from './FormAppScreens';
import { HEIGHT, Inner, type Field, type Kind } from './FormStepParts';
import { Meet } from './BookingAppScreens';

/*
 * Parts of the five "How Meeting Scheduler Works in Taskip" steps, drawn from the live Taskip app
 * (app.taskip.net) at a 1600px wide viewport: the public booking page in its Classic and Modern
 * layouts, the confirmation, the Reschedule window, a meeting type's Forms tab and a booking's
 * details. People, meetings and addresses are samples.
 */

export const TITLE = 'Website Review';
const HOST = 'Noah Kim';
const HOST_MAIL = 'noah@brightline.example';
/** The booking page's own green, until a brand color is picked. */
export const ACCENT = '#0EA57C';

/* ── Dates and times ── */

/** Days are counted from Nov 30, 2026, a Monday; today is Dec 23. */
const TODAY = 23;
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const month = (d: number) => (d < 1 ? 'November' : d > 31 ? 'January' : 'December');
const num = (d: number) => (d < 1 ? 30 : d > 31 ? d - 31 : d);
const free = (d: number) => d > TODAY && d % 7 < 5;

export type TZ = { name: string; off: string; shift: number };
export const NEW_YORK: TZ = { name: 'America/New_York', off: 'GMT-05:00', shift: 0 };
export const LONDON: TZ = { name: 'Europe/London', off: 'GMT+00:00', shift: 300 };

const clock = (m: number) => `${String(((Math.floor(m / 60) + 11) % 12) + 1).padStart(2, '0')}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
/** The host is free from 10:00 to 12:00 in New York; Dec 28 at 10:00 is taken. */
const slotsOn = (d: number) => (free(d) ? [600, 630, 660, 690].filter((m) => d !== 28 || m > 600) : []);
const range = (m: number, z: TZ) => `${clock(m + z.shift)} - ${clock(m + z.shift + 30)}`;

function Month({ day, accent, w }: { day: number; accent: string; w: number }) {
  const cell = (w - 2) / 7;
  return (
    <div className="overflow-hidden rounded-lg border" style={{ ...line, width: w, height: 341, background: '#FBFAF9' }}>
      <div className="flex h-[39px] border-b" style={line}>
        {WEEK.map((n) => (
          <span key={n} className="flex items-center justify-center border-r text-[11px] font-medium last:border-r-0" style={{ ...line, ...muted, width: cell }}>
            {n.slice(0, 3)}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap">
        {Array.from({ length: 42 }, (_, d) => {
          const on = d === day;
          const ok = free(d);
          return (
            <span key={d} data-t={`d-${d}`} className="flex h-[50px] items-center justify-center text-[13px] font-medium transition-colors duration-150" style={{ width: cell, borderColor: K.line, borderRightWidth: d % 7 < 6 ? 1 : 0, borderBottomWidth: d < 35 ? 1 : 0, borderStyle: 'solid', background: on ? accent : ok ? '#FBFAF9' : K.soft, color: on ? '#F8FAFC' : ok ? K.fg : K.muted, opacity: ok ? 1 : on ? 0.6 : 0.65 }}>
              {num(d)}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const MonthBar = () => {
  const b = 'flex h-7 w-7 items-center justify-center rounded-md border text-[16px] font-semibold';
  return (
    <div className="flex items-center gap-2.5" style={muted}>
      <span className={b} style={{ ...line, background: K.soft, opacity: 0.5 }}>
        ‹
      </span>
      <span className="text-[20px] leading-[22px] font-semibold whitespace-nowrap" style={{ color: K.fg }}>
        December 2026
      </span>
      <span className={b} style={{ ...line, background: '#FBFAF9' }}>
        ›
      </span>
    </div>
  );
};

/* ── The public booking page ── */

export type Pub = {
  zone: TZ;
  day: number;
  slot: number | null;
  /** The time zone list is open, with what is typed in it. */
  zones: boolean;
  find: string;
  step: 'pick' | 'form';
  vals: string[];
  focus: number | 'guest' | null;
  asks: Ask[];
  guest: boolean;
  guests: string[];
  draft: string;
};
type Ask = [label: string, placeholder: string, required: boolean];
export const ASKS: Ask[] = [
  ['First Name', 'enter first name', true],
  ['Last Name', 'enter last name', true],
  ['Email', 'enter your email address', true],
  ['Phone', 'enter phone number', true],
];
export const PUB: Pub = { zone: NEW_YORK, day: TODAY, slot: null, zones: false, find: '', step: 'pick', vals: [], focus: null, asks: ASKS, guest: false, guests: [], draft: '' };

const SHEET: CSSProperties = { background: K.bg, boxShadow: '0 20px 40px rgba(15,23,42,.14)' };

function ZonePick({ s, w }: { s: Pub; w: number }) {
  const z = s.find ? LONDON : s.zone;
  return (
    <div className="relative" style={{ width: w }}>
      <div data-t="zone" className="flex h-10 items-center justify-between gap-2 rounded-md border px-4 text-[14px] font-medium" style={white}>
        <span className="truncate">
          {s.zone.name} ({s.zone.off})
        </span>
        <ChevronsUpDown size={16} strokeWidth={2} className="shrink-0" style={{ opacity: 0.5 }} />
      </div>
      {s.zones && (
        <div className="absolute z-10 rounded-md border" style={{ ...POP, left: 0, top: 44, width: 280, height: 86 }}>
          <div className="flex h-11 items-center gap-2 border-b px-3 text-[14px]" style={line}>
            <Search size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
            <span>
              {s.find}
              <Caret />
              {!s.find && <span style={muted}>Search timezone...</span>}
            </span>
          </div>
          <div data-t="z-hit" className="relative m-1 flex h-8 items-center rounded pl-8 text-[14px] font-medium whitespace-nowrap" style={{ background: '#EEECE8' }}>
            {z === s.zone && <Check size={16} strokeWidth={2} className="absolute left-2" />}
            {z.name} ({z.off})
          </div>
        </div>
      )}
    </div>
  );
}

function PickStep({ s, accent }: { s: Pub; accent: string }) {
  const list = slotsOn(s.day);
  const date = `${WEEK[s.day % 7].slice(0, 3)}, ${month(s.day)} ${num(s.day)}`;
  const row = 'flex h-5 items-center gap-2.5 text-[14px] font-medium';
  return (
    <>
      <At x={0} y={0} w={258.5} h={765} className="z-10 border-r px-6 pt-8" style={line}>
        <div className="flex h-8 items-center gap-2.5 text-[14px] font-semibold">
          <Avatar name={HOST} size={32} />
          {HOST}
        </div>
        <div className="mt-5 text-[30px] leading-[34.5px] font-semibold tracking-[-.3px]">{TITLE}</div>
        <div className={`${row} mt-5`} style={muted}>
          <Clock size={16} strokeWidth={2} />
          30 Minutes
        </div>
        <div className={`${row} mt-3`} style={muted}>
          <Meet size={16} />
          {HOST_MAIL}
        </div>
        <div className="mt-6 mb-2 text-[13px] leading-[19.5px] font-semibold">Timezone</div>
        <ZonePick s={s} w={209.5} />
      </At>
      <At x={258.5} y={0} w={553.8} h={765} className="border-r" style={line}>
        <At x={24} y={27}>
          <MonthBar />
        </At>
        <At x={24} y={76}>
          <Month day={s.day} accent={accent} w={504.8} />
        </At>
      </At>
      <At x={832.3} y={32} className="text-[22px] leading-[26.4px] font-semibold whitespace-nowrap">
        {date}
      </At>
      {!list.length && (
        <At x={832.3} y={78} w={267.7} h={640} className="flex items-center justify-center text-center text-[14px] font-medium" style={muted}>
          No slots available for {date}
        </At>
      )}
      <div key={`${s.day}${s.zone.name}`} style={{ animation: 'svc-fade .3s ease-out' }}>
        {list.map((m, i) => {
          const on = m === s.slot;
          return (
            <At key={m} x={832.3 + (i % 2) * 135.8} y={78.4 + Math.floor(i / 2) * 48} w={127.8} h={40} t={`s-${m}`} className="flex items-center justify-center rounded-md border text-[14px] font-medium transition-colors" style={{ borderColor: on ? accent : K.line, background: on ? accent : K.bg, color: on ? '#fff' : K.muted }}>
              {clock(m + s.zone.shift)}
            </At>
          );
        })}
      </div>
      {list.length > 0 && (
        <At x={832.3} y={623.2} w={267.7} h={44} t="next" className="flex items-center justify-center rounded-md text-[14px] font-semibold transition-colors" style={s.slot ? { background: accent, color: '#fff' } : { background: K.soft, color: K.muted }}>
          {s.slot ? 'Continue' : 'Select a time slot'}
        </At>
      )}
    </>
  );
}

/** The Classic layout's details form. */
function DetailStep({ s, accent }: { s: Pub; accent: string }) {
  const d = s.day;
  const y = 121 + s.asks.length * 80;
  const g = s.guest ? 88 : 0;
  const cards: [ReactNode, string, string][] = [
    [<Clock key="c" size={20} strokeWidth={2} />, '30 Minute', 'Duration'],
    [<Meet key="m" size={20} />, 'Google Meet', 'Meeting Type'],
    [<Calendar key="d" size={20} strokeWidth={2} />, range(s.slot ?? 600, s.zone), `${WEEK[d % 7].slice(0, 3)} ${num(d)} ${month(d).slice(0, 3)}, ${d > 31 ? 2027 : 2026}`],
    [<Globe key="g" size={20} strokeWidth={2} />, s.zone.name, 'Timezone'],
  ];
  return (
    <>
      <At x={0} y={0} w={373.3} h={765} className="border-r" style={line}>
        <At x={32} y={32} w={308.3} h={40} className="flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium" style={{ background: K.soft }}>
          <ArrowLeft size={20} strokeWidth={2} />
          Back to meeting type
        </At>
        <At x={32} y={96} className="flex items-center gap-3 text-[14px] font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-[12px] text-white" style={{ background: accent }}>
            {HOST[0]}
          </span>
          {HOST}
        </At>
        <At x={32} y={152} className="text-[24px] leading-9 font-semibold whitespace-nowrap">
          {TITLE}
        </At>
        {cards.map(([icon, a, b], i) => (
          <At key={b} x={32} y={212 + i * 80.5} w={308.3} h={64.5} className="flex items-center gap-3 rounded-lg px-3" style={{ background: K.soft }}>
            <span style={{ color: accent }}>{icon}</span>
            <span>
              <span className="block text-[15px] leading-[22.5px] font-medium">{a}</span>
              <span className="block text-[12px] leading-[18px]" style={muted}>
                {b}
              </span>
            </span>
          </At>
        ))}
      </At>
      <At x={405.3} y={32} className="text-[24px] leading-9 font-semibold whitespace-nowrap">
        Create meeting type
      </At>
      <At x={405.3} y={76} className="text-[14px] leading-[21px] whitespace-nowrap" style={muted}>
        Plan and organize your events.
      </At>
      {s.asks.map(([l, ph, req], i) => (
        <div key={l}>
          <At x={405.3} y={121 + i * 80} className="text-[12px] leading-[18px] font-semibold whitespace-nowrap">
            {l}
            {req && <span style={{ color: K.danger }}>*</span>}
          </At>
          <At x={405.3} y={147 + i * 80} w={672} h={38} t={`f-${i}`} className="flex items-center rounded-md border px-3 text-[14px]" style={{ borderColor: s.focus === i ? '#C7C3BD' : K.line, background: K.bg, color: s.vals[i] ? K.fg : K.muted }}>
            {s.vals[i] || (s.focus === i ? '' : ph)}
            <Caret on={s.focus === i} />
          </At>
        </div>
      ))}
      <At x={405.3} y={y + 4} t="add-guest" className="text-[14px] leading-5 font-medium whitespace-nowrap" style={{ color: accent }}>
        + Add Guest
      </At>
      {s.guest && (
        <div style={{ animation: 'svc-in .2s ease-out' }}>
          <At x={405.3} y={y + 44} w={672} h={46} t="guest" className="flex items-center gap-2 rounded-md border px-3 text-[14px]" style={line}>
            {s.guests.map((m) => (
              <span key={m} className="flex items-center gap-1.5 rounded-md px-2 py-1" style={{ background: K.soft }}>
                {m}
                <X size={12} strokeWidth={2} />
              </span>
            ))}
            <span>
              {s.draft}
              <Caret on={s.focus === 'guest'} />
            </span>
            {!s.draft && !s.guests.length && s.focus !== 'guest' && (
              <span className="-ml-2" style={muted}>
                Enter guest emails
              </span>
            )}
          </At>
          <At x={405.3} y={y + 94} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
            Press Enter, comma, or space to add an email. Press Backspace to remove the last email.
          </At>
        </div>
      )}
      <At x={405.3} y={y + 44 + g} className="text-[12px] leading-[19.5px] whitespace-nowrap" style={muted}>
        By proceeding, you confirm that you have read and agree to Taskip <span style={{ color: accent }}>Terms</span> and <span style={{ color: accent }}>Privacy</span>.
      </At>
      <At x={405.3} y={y + 91.5 + g} w={331} h={42} className="flex items-center justify-center rounded-md border text-[14px] font-medium" style={{ ...line, ...muted }}>
        Cancel
      </At>
      <At x={748.3} y={y + 91.5 + g} w={329} h={42} t="book" className="flex items-center justify-center rounded-md text-[14px] font-semibold text-white" style={{ background: accent }}>
        Create meeting type
      </At>
    </>
  );
}

/** The Classic layout: the two steps slide past each other. */
export function BookingPage({ s, accent = ACCENT }: { s: Pub; accent?: string }) {
  const slide = (to: number): CSSProperties => ({ transform: `translateX(${to}px)`, transition: 'transform 500ms cubic-bezier(.4,0,.2,1)' });
  const form = s.step === 'form';
  return (
    <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <At x={240} y={95.6} w={1120} h={764.8} className="overflow-hidden rounded-2xl" style={SHEET}>
        <div className="absolute inset-0" style={slide(form ? -1120 : 0)}>
          <PickStep s={s} accent={accent} />
        </div>
        <div className="absolute inset-0" style={slide(form ? 0 : 1120)}>
          <DetailStep s={s} accent={accent} />
        </div>
      </At>
    </div>
  );
}

/** The Modern layout's first step. */
export function ModernPage({ s, accent }: { s: Pub; accent: string }) {
  const list = slotsOn(s.day);
  const d = s.day;
  return (
    <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <At x={240} y={95.6} w={1120} h={764.8} className="overflow-hidden rounded-2xl" style={SHEET}>
        <At x={0} y={0} w={448} h={765} className="z-10 border-r" style={line}>
          <At x={28} y={36} className="flex items-center gap-3 text-[15px] font-bold whitespace-nowrap">
            <span className="flex h-12 w-12 items-center justify-center rounded-full text-[14px] font-semibold" style={{ background: `${accent}18`, color: accent }}>
              {HOST[0]}
            </span>
            {HOST}
          </At>
          <At x={28} y={108} className="text-[32px] leading-[36.8px] font-bold tracking-[-.3px] whitespace-nowrap">
            {TITLE}
          </At>
          <At x={28} y={160.8} className="flex items-center gap-2.5 text-[14px] leading-5 font-medium" style={muted}>
            <Clock size={16} strokeWidth={2} style={{ color: accent }} />
            30 Minutes
          </At>
          <At x={28} y={192.8} className="flex items-center gap-2.5 text-[14px] leading-5 font-medium" style={muted}>
            <Meet size={16} />
            Google Meet
          </At>
          <At x={28} y={236.8} className="text-[12px] leading-[18px] font-semibold">
            Timezone
          </At>
          <At x={28} y={260.8}>
            <ZonePick s={s} w={391} />
          </At>
        </At>
        <At x={476} y={16} className="text-[17px] leading-[25.5px] font-bold whitespace-nowrap">
          Pick a time
        </At>
        <At x={792} y={18.7} w={300} className="text-right text-[14px] leading-5" style={muted}>
          {WEEK[d % 7]}, {month(d)} {num(d)}, 2026
        </At>
        <At x={472} y={56.5}>
          <MonthBar />
        </At>
        <At x={472} y={105.5}>
          <Month day={d} accent={accent} w={624} />
        </At>
        <At x={476} y={466.5} w={616} h={1} style={{ background: K.line }} />
        {!list.length && (
          <At x={476} y={483.5} w={616} h={68} className="flex items-center justify-center text-[14px]" style={muted}>
            No available slots for this day.
          </At>
        )}
        <div key={d} style={{ animation: 'svc-fade .3s ease-out' }}>
          {list.map((m, i) => {
            const on = m === s.slot;
            return (
              <At key={m} x={476 + (i % 2) * 312} y={483.5 + Math.floor(i / 2) * 48} w={304} h={40} t={`s-${m}`} className="flex items-center justify-center rounded-lg border text-[14px] font-medium transition-colors" style={{ borderColor: on ? accent : '#E5E7EB', background: on ? accent : '#fff', color: on ? '#fff' : '#4B5568' }}>
                {clock(m + s.zone.shift)}
              </At>
            );
          })}
        </div>
        <At x={448} y={675.8} w={672} h={1} style={{ background: K.line }} />
        <At x={476} y={696.8} w={616} h={48} t="next" className="flex items-center justify-center rounded-full text-[14px] font-bold transition-colors" style={s.slot ? { background: accent, color: '#fff' } : { background: '#EFF2F7', color: '#9FA6B7' }}>
          {s.slot ? `Confirm ${clock(s.slot + s.zone.shift)}, ${month(d).slice(0, 3)} ${num(d)} →` : 'Select a time to confirm'}
        </At>
      </At>
    </div>
  );
}

/** What the client sees once the meeting is booked. */
export function Confirmed({ s }: { s: Pub }) {
  const d = s.day;
  const cap = 'text-[11px] leading-[16.5px] font-bold tracking-[.025em] uppercase';
  const sec = 'border-b pb-3';
  const Row = ({ a, b, host }: { a: string; b: string; host?: boolean }) => (
    <div className="flex items-center justify-between rounded border p-2.5" style={{ ...line, background: host ? `linear-gradient(to right, ${pa(5)}, transparent)` : K.soft }}>
      <span className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold" style={host ? { background: P, color: K.onPri } : { background: '#E9E7E1', ...muted }}>
          {(host ? a : b)[0].toUpperCase()}
        </span>
        <span>
          <span className="block text-[12px] leading-4 font-semibold">{a}</span>
          <span className="block text-[10px] leading-[15px]" style={muted}>
            {b}
          </span>
        </span>
      </span>
      <span className="rounded-full px-2 py-0.5 text-[10px] leading-[15px] font-bold" style={host ? { background: pa(10), color: P } : muted}>
        {host ? 'Host' : 'Guest'}
      </span>
    </div>
  );
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <div className="w-[672px] rounded-xl p-8" style={{ background: K.bg, boxShadow: SHADOW }}>
        <div className="mb-4 flex justify-center">
          <span className="rounded-full p-2.5" style={{ background: pa(10), color: P }}>
            <Check size={24} strokeWidth={3} />
          </span>
        </div>
        <div className="mb-2 text-center text-[36px] leading-10 font-bold">Your Schedule is Confirmed</div>
        <div className="mb-6 text-center text-[14px] leading-5" style={muted}>
          We sent an email with a calendar invitation with the details to everyone.
        </div>
        <div className="space-y-5">
          <div className={sec} style={line}>
            <div className={`${cap} mb-1.5`} style={muted}>
              Meeting Title
            </div>
            <div className="text-[14px] leading-5 font-semibold">{TITLE}</div>
          </div>
          <div className={sec} style={line}>
            <div className={`${cap} mb-1.5`} style={muted}>
              What
            </div>
            <div className="text-[12px] leading-[16.5px]" style={muted}>
              A walk through your current website and what to improve first.
            </div>
          </div>
          <div className={sec} style={line}>
            <div className={`${cap} mb-2`} style={muted}>
              When
            </div>
            <div className="flex items-start gap-2.5 text-[12px] leading-[16.5px] font-medium">
              <Calendar size={16} strokeWidth={2} style={{ color: P }} />
              {WEEK[d % 7]}, {month(d)} {num(d)}, 2026, {range(s.slot ?? 600, s.zone)} ({s.zone.name})
            </div>
          </div>
          <div className={sec} style={line}>
            <div className={`${cap} mb-2`} style={muted}>
              Who
            </div>
            <div className="space-y-2">
              <Row host a={HOST} b="Organizer" />
              {s.guests.map((m) => (
                <Row key={m} a="Guest" b={m} />
              ))}
            </div>
          </div>
          <div className={sec} style={line}>
            <div className={`${cap} mb-2`} style={muted}>
              Where
            </div>
            <div className="flex items-center gap-2.5 text-[12px] leading-4 font-semibold">
              <Meet size={20} />
              Google Meet
            </div>
          </div>
          <div>
            <div className={`${cap} mb-1.5`} style={muted}>
              Duration
            </div>
            <div className="text-[12px] leading-4 font-medium" style={muted}>
              30 Minutes
            </div>
          </div>
        </div>
        <div className="mt-6 border-t pt-4" style={line}>
          <div className="mb-4 text-center text-[14px] leading-5" style={muted}>
            Need to make a change?
          </div>
          <div className="flex justify-center gap-3 text-[14px] leading-5 font-semibold">
            <span className="rounded-md px-4 py-2" style={{ background: P, color: K.onPri }}>
              Reschedule
            </span>
            <span className="rounded-md border px-4 py-2" style={{ borderColor: 'rgba(239,67,67,.3)', background: 'rgba(239,67,67,.2)', color: K.danger }}>
              Cancel Meeting
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── A booking's menu and the Reschedule window ── */

const VIEW = ['M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6'];
const DAY = ['M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z', 'M16 3v4', 'M8 3v4', 'M4 11h16', 'M11 15h1', 'M12 15v3'];
const NO_CLOCK = ['M5.633 5.64a9 9 0 1 0 12.735 12.72m1.674 -2.32a9 9 0 0 0 -12.082 -12.082', 'M12 7v1', 'M3 3l18 18'];

/** The menu behind the first booking's dots. */
export function RowMenu({ hot }: { hot: string | null }) {
  const items: [string, string[], number][] = [
    ['View', VIEW, 8],
    ['Reschedule', DAY, 16],
    ['Cancel', NO_CLOCK, 16],
    ['Delete', TRASH, 8],
  ];
  return (
    <At x={1391} y={352} w={160} h={138} className="z-10 rounded-md border p-1 text-[14px]" style={POP}>
      {items.map(([l, d, gap]) => (
        <div key={l} data-t={`r-${l}`} className="flex h-8 items-center rounded px-2" style={{ gap, background: hot === l ? '#EEECE8' : undefined, color: l === 'Delete' ? K.danger : K.fg }}>
          <Ico d={d} />
          {l}
        </div>
      ))}
    </At>
  );
}

export type Move = { menu: 'day' | 'slot' | null; day: number | null; slot: number | null; hot: number | null };
export const MOVE: Move = { menu: null, day: null, slot: null, hot: null };

export function Reschedule({ s }: { s: Move }) {
  const box = 'flex items-center rounded-md border text-[14px] font-medium';
  const name = 'text-[14px] leading-[17px] font-medium whitespace-nowrap';
  const slot = s.slot === null ? 'Select time slot' : range(s.slot, NEW_YORK);
  return (
    <>
      <Overlay />
      <At x={588} y={256} w={424} h={444} className="z-30 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: SHADOW, animation: 'svc-pop .2s ease-out' }} />
      <div className="absolute inset-0 z-30" style={{ animation: 'svc-pop .2s ease-out' }}>
        <At x={612.5} y={281} className="text-[20px] leading-5 font-semibold whitespace-nowrap">
          Reschedule Meeting
        </At>
        <X size={16} strokeWidth={2} className="absolute" style={{ left: 979.5, top: 273, opacity: 0.7 }} />
        <At x={612.5} y={307} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
          Select a new date and time for the meeting.
        </At>
        <At x={612.5} y={363} className={name}>
          Date
        </At>
        <At x={612.5} y={391} w={375} h={36} t="m-day" className={`${box} gap-2.5 px-3`} style={{ borderColor: s.menu === 'day' ? K.fg : K.line, background: s.menu === 'day' ? '#EEECE8' : K.bg, color: s.day ? K.fg : K.muted }}>
          <Ico d={CAL} />
          {s.day ? `Dec ${s.day}, 2026` : 'Select a date'}
        </At>
        <At x={612.5} y={447} className={name}>
          Timezone
        </At>
        <At x={612.5} y={475} w={375} h={40} className={`${box} gap-2 px-3`} style={{ ...line, background: K.bg }}>
          <Globe size={16} strokeWidth={2} style={muted} />
          <span className="flex-1">America/New_York (GMT-05:00)</span>
          <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
        </At>
        <At x={612.5} y={535} className={name}>
          Time Slot
        </At>
        {s.day ? (
          <At x={612.5} y={563} w={375} h={40} t="m-slot" className={`${box} justify-between px-4`} style={{ ...line, background: s.menu === 'slot' ? '#EEECE8' : '#fff' }}>
            {slot}
            <Clock size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
          </At>
        ) : (
          <At x={612.5} y={563} w={375} h={40} className="flex items-center justify-center rounded-md border text-[14px]" style={{ ...line, ...muted, background: K.soft }}>
            No slots available
          </At>
        )}
        <At x={784.8} y={635} w={80.5} h={40} className={`${box} justify-center`} style={white}>
          Cancel
        </At>
        <At x={877.3} y={635} w={110.2} h={40} t="m-save" className={`${box} justify-center`} style={{ borderColor: P, background: P, color: K.onPri }}>
          Reschedule
        </At>
        {s.menu === 'day' && (
          <At x={613.5} y={433} w={280} h={323} className="rounded-xl border" style={{ ...POP, boxShadow: SHADOW }}>
            <At x={16} y={22} className="text-[14px] leading-5 font-medium">
              December 2026
            </At>
            {[ChevronLeft, ChevronRight].map((I, i) => (
              <At key={i} x={202.5 + i * 32} y={17} w={28} h={28} className="flex items-center justify-center rounded-md border" style={line}>
                <I size={16} strokeWidth={2} />
              </At>
            ))}
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((n, i) => (
              <At key={n} x={16 + i * 35.2} y={60} w={35.2} className="text-center text-[11px] leading-[17px] font-medium tracking-wide uppercase" style={muted}>
                {n}
              </At>
            ))}
            {Array.from({ length: 35 }, (_, i) => i - 1).map((d, i) => {
              const out = d < 1 || d > 31;
              const ok = !out && free(d);
              return (
                <At key={d} x={16 + (i % 7) * 35.2} y={85 + Math.floor(i / 7) * 35.4} w={35.2} h={35.4} t={`m-${d}`} className="flex items-center justify-center text-[13px]" style={{ color: d === TODAY ? P : ok ? K.fg : K.muted, fontWeight: ok ? 500 : 400, opacity: out ? 0.35 : ok ? 1 : 0.8 }}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: s.hot === d ? '#EEECE8' : undefined }}>
                    {d === -1 ? 29 : num(d)}
                  </span>
                </At>
              );
            })}
            <At x={0} y={278} w={278} h={1} style={{ background: K.line }} />
            <At x={16} y={290} className="text-[12px] leading-[18px] font-medium" style={{ color: '#008E6D' }}>
              Today
            </At>
            <At x={232} y={290} className="text-[12px] leading-[18px]" style={muted}>
              Clear
            </At>
          </At>
        )}
        {s.menu === 'slot' && (
          <At x={680} y={607} w={241} h={182} className="rounded-md border text-[14px]" style={POP}>
            <div className="flex h-11 items-center gap-2 px-3">
              <Search size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
              <span style={muted}>
                <Caret />
                Search time slots...
              </span>
            </div>
            {slotsOn(s.day ?? 30).map((m, i) => (
              <div key={m} data-t={`m-${m}`} className="mx-1 flex h-8 items-center rounded pl-8" style={{ background: (s.hot === null ? !i : s.hot === m) ? '#EEECE8' : undefined }}>
                {range(m, NEW_YORK)}
              </div>
            ))}
          </At>
        )}
      </div>
    </>
  );
}

/* ── A meeting type's Forms tab ── */

export type Edit = { fields: Field[]; hot: Kind | null; drag: { x: number; y: number; over: boolean } | null; tools: Kind | null; set: { label: string; on: boolean; required: boolean } | null; scroll: number };
export const EDIT0: Edit = { fields: [{ k: 'Name' }, { k: 'Email' }], hot: null, drag: null, tools: null, set: null, scroll: 0 };
const pri: CSSProperties = { background: P, color: K.onPri };

function FieldSettings({ v }: { v: NonNullable<Edit['set']> }) {
  return (
    <At x={8} y={24} w={400} h={738} className="rounded-lg text-[14px] leading-5 font-medium" style={{ background: K.soft, animation: 'svc-fade .2s ease-out' }}>
      <At x={16} y={24} className="font-semibold">
        Field Settings
      </At>
      <At x={298.9} y={16} w={85.1} h={36} className="flex items-center justify-center gap-3 rounded-md" style={pri}>
        <Ico d={BACK} />
        Back
      </At>
      <At x={16} y={84} w={368} h={42} className="rounded-md" style={{ background: K.bg }}>
        <At x={4} y={4} w={180} h={34} className="flex items-center justify-center rounded" style={pri}>
          General
        </At>
        <At x={184} y={5} w={180} h={32} className="flex items-center justify-center">
          Advance
        </At>
      </At>
      <At x={16} y={142} className="font-normal uppercase" style={muted}>
        Multiple Line Text
      </At>
      <Label x={16} y={182} req>
        Label
      </Label>
      <Input x={16} y={210} w={364} v={v.label} on={v.on} t="f-label" />
      <Label x={16} y={282} req>
        Required
      </Label>
      <At x={102.8} y={282} w={44} h={24} t="required">
        <Switch x={0} y={0} on={v.required} />
      </At>
      <Label x={16} y={322}>Placeholder</Label>
      <Input x={16} y={350} w={364} v="enter text" />
      <Label x={16} y={410}>Info Text</Label>
      <Input x={16} y={438} w={364} ph="enter info text" />
      <Label x={16} y={498}>Max Character</Label>
      <Input x={16} y={526} w={364} ph="set maximum number" />
      <Label x={16} y={586}>Min Character</Label>
      <Input x={16} y={614} w={364} ph="set minimum number" />
      <At x={16} y={686} w={70.9} h={36} t="f-submit" className="flex items-center justify-center rounded-md" style={pri}>
        Submit
      </At>
      <At x={94.9} y={686} w={72.5} h={36} className="flex items-center justify-center rounded-md border" style={white}>
        Cancel
      </At>
    </At>
  );
}

export function FormsTab({ s }: { s: Edit }) {
  const tabs: [string, number, number][] = [
    ['Meeting type', 312, 81],
    ['Availability', 409, 65.5],
    ['Forms', 490.4, 38.8],
    ['Booking Form Settings', 545.2, 138.9],
  ];
  let y = 64;
  const tops = s.fields.map((f) => {
    const at = y;
    y += HEIGHT[f.k] + 16;
    return at;
  });
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <At x={312} y={99} w={28} h={28} className="flex items-center justify-center rounded-[7px] border" style={{ ...line, ...muted }}>
        <Ico d={BACK} size={15} />
      </At>
      <At x={352} y={97} className="text-[24px] leading-8 font-semibold tracking-[-.24px] whitespace-nowrap">
        {TITLE}
      </At>
      <At x={312} y={190} w={1264} h={1} style={{ background: K.line }} />
      {tabs.map(([l, x, w]) => (
        <At key={l} x={x} y={153} w={w} h={38} className="flex items-center justify-center border-b-2 text-[13px] whitespace-nowrap" style={{ borderColor: l === 'Forms' ? P : 'transparent', color: l === 'Forms' ? K.fg : K.muted, fontWeight: l === 'Forms' ? 500 : 400 }}>
          {l}
        </At>
      ))}
      <At x={312} y={207} w={840} h={725} className="overflow-hidden" style={{ background: K.soft }}>
        <At x={97} y={24} w={630} h={908} t="sheet" className="rounded-md" style={{ background: K.bg }}>
          {s.fields.map((f, i) => (
            <div key={f.k} style={{ animation: 'svc-fade .25s ease-out' }}>
              <At x={32} y={tops[i]} style={muted}>
                <Ico d={GRIP} size={20} />
              </At>
              <At x={62.9} y={tops[i]} w={535.2} h={HEIGHT[f.k]} t={`box-${f.k}`} className="rounded border" style={line}>
                <Inner f={f} w={535.2} />
              </At>
              {s.tools === f.k && (
                <At x={263} y={tops[i] - 50} w={104} h={40} className="z-10 flex items-center gap-2 rounded-md px-2" style={{ background: K.bg, boxShadow: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)', animation: 'svc-fade .15s ease-out' }}>
                  {[GEAR, TWO, TRASH].map((d, j) => (
                    <span key={j} data-t={j ? undefined : 'gear'} className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: K.soft }}>
                      <Ico d={d} />
                    </span>
                  ))}
                </At>
              )}
            </div>
          ))}
          {s.drag?.over && <Zone x={62.9} y={y} w={535.2} h={104} />}
        </At>
      </At>
      <At x={1152} y={207} w={420} h={725} className="overflow-hidden" style={{ background: K.bg }}>
        <div className="absolute inset-0" style={scrolled(s.scroll)}>
          {s.set ? (
            <FieldSettings v={s.set} />
          ) : (
            <>
              <At x={8} y={24} w={400} h={776} className="rounded-lg text-[14px] leading-5 font-medium" style={{ background: K.soft }}>
                <At x={16} y={16}>Click an element to add it to your form:</At>
                {PALETTE.map(([l, d], i) => (
                  <At key={l} x={16} y={52 + i * 48} w={340} h={36} t={`el-${l}`} className="flex items-center gap-2 rounded-md border px-3 transition-colors" style={{ background: K.bg, borderColor: s.hot === l ? pa(50) : K.line }}>
                    <Ico d={d} />
                    {l}
                    <span data-t={`grip-${l}`} className="absolute" style={{ left: 347, top: 7, ...muted }}>
                      <Ico d={GRIP} size={20} />
                    </span>
                  </At>
                ))}
              </At>
              <At x={8} y={824} w={400} h={40} t="save-form" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={pri}>
                Save Form
              </At>
            </>
          )}
        </div>
      </At>
      {s.drag && (
        <div className="absolute z-20 flex h-14 w-[232px] items-center gap-3 rounded-md px-2 text-[16px] font-semibold" style={{ left: 0, top: 0, background: K.bg, boxShadow: SHADOW, transform: `translate(${s.drag.x - 222}px, ${s.drag.y - 18}px)`, transition: `transform 650ms ${EASE}` }}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md" style={{ background: K.soft }}>
            <Ico d={PALETTE[0][1]} size={24} />
          </span>
          Phone
        </div>
      )}
    </div>
  );
}

/* ── A booking's details ── */

const MAIL = PALETTE[1][1];
const LAPTOP = ['M3 19l18 0', 'M5 6m0 1a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z'];
const PAPER = ['M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2', 'M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z', 'M9 12h6', 'M9 16h6'];
const VIDEO = ['M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4z', 'M3 6m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z'];
const CLOCK = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'];

export function BookingDetails({ s }: { s: Pub }) {
  const cap = 'text-[11px] leading-[16.5px] font-medium tracking-[.03em] uppercase whitespace-nowrap';
  const slot = s.slot ?? 600;
  const Pair = ({ x, y, l, v, link }: { x: number; y: number; l: string; v: string; link?: boolean }) => (
    <>
      <At x={x} y={y} className={cap} style={muted}>
        {l}
      </At>
      <At x={x} y={y + 20.5} className="text-[14px] leading-[19.3px] whitespace-nowrap" style={{ color: link ? P : K.fg }}>
        {v}
      </At>
    </>
  );
  const Card = ({ x, y, w, h, d, bg, c, title, children }: { x: number; y: number; w: number; h: number; d: string[]; bg: string; c: string; title: string; children: ReactNode }) => (
    <At x={x} y={y} w={w} h={h} className="rounded-xl" style={{ background: 'rgba(242,241,237,.4)' }}>
      <At x={0} y={52} w={w} h={1} style={{ background: K.line }} />
      <At x={16} y={12} w={28} h={28} className="flex items-center justify-center rounded-lg" style={{ background: bg, color: c }}>
        <Ico d={d} size={14} />
      </At>
      <At x={54} y={17.8} className="text-[11px] leading-[16.5px] font-semibold tracking-[.06em] whitespace-nowrap uppercase" style={muted}>
        {title}
      </At>
      {children}
    </At>
  );
  const [first, last, mail] = s.vals;
  const low = (m: number, z: TZ) => range(m, z).toLowerCase();
  return (
    <div className="absolute inset-0" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <At x={312} y={99} w={32} h={32} className="flex items-center justify-center rounded-lg border" style={{ ...line, ...muted }}>
        <Ico d={BACK} size={15} />
      </At>
      <At x={356} y={102} className="text-[16px] leading-6 font-semibold whitespace-nowrap">
        Booking Submission #4093118520746
      </At>
      <At x={1476.4} y={102} w={95.6} h={24} className="flex items-center justify-center gap-1.5 rounded-full text-[12px] font-semibold" style={{ background: 'rgba(33,196,93,.2)', color: '#126E34' }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#21C45D' }} />
        Confirmed
      </At>
      <At x={312} y={147} w={1260} h={1} style={{ background: K.line }} />
      <At x={312} y={164} w={1260} h={165.5} className="overflow-hidden rounded-2xl" style={{ background: pa(7) }}>
        <At x={1108} y={-40} w={192} h={192} className="rounded-full" style={{ background: pa(5) }} />
        <At x={64} y={61.5} w={160} h={160} className="rounded-full" style={{ background: pa(4) }} />
        <At x={20} y={20} className={cap} style={muted}>
          Booking
        </At>
        <At x={20} y={40.5} className="text-[20px] leading-[27.5px] font-semibold whitespace-nowrap">
          {TITLE}
        </At>
        <At x={20} y={88} w={1220} h={1} style={{ background: K.line }} />
        {(
          [
            [20, DAY, 'Date', `Dec ${s.day}, 2026`],
            [642, CLOCK, 'Time', `${low(slot, NEW_YORK)} (America/New_York) · ${low(slot, LONDON)} (UTC workspace)`],
          ] as const
        ).map(([x, d, l, v]) => (
          <div key={l}>
            <At x={x} y={105} className="flex items-center gap-1 text-[11px] leading-[16.5px]" style={muted}>
              <Ico d={d} size={11} />
              {l}
            </At>
            <At x={x} y={125.5} className="text-[14px] leading-5 font-medium whitespace-nowrap">
              {v}
            </At>
          </div>
        ))}
      </At>
      <Card x={312} y={353.5} w={622} h={251} d={MAIL} bg="rgba(60,131,246,.2)" c="#175DCF" title="Guest">
        <Pair x={16} y={69} l="Full Name" v={`${first} ${last}`} />
        <Pair x={319} y={69} l="Email" v={mail} link />
        <Pair x={16} y={124.8} l="Country" v="United States" />
      </Card>
      <Card x={950} y={353.5} w={622} h={251} d={LAPTOP} bg={pa(10)} c={P} title="Device">
        <Pair x={16} y={69} l="Browser" v="Chrome" />
        <Pair x={16} y={128.8} l="Operating System" v="Windows" />
        <At x={16} y={188.5} className={cap} style={muted}>
          Device
        </At>
        <At x={16} y={211} w={69.5} h={24} className="flex items-center justify-center rounded-full text-[12px] font-medium" style={{ background: K.soft }}>
          Desktop
        </At>
      </Card>
      <Card x={312} y={620.5} w={1260} h={180.5} d={PAPER} bg="rgba(245,159,10,.2)" c="#9B5208" title="Form Data">
        {s.asks.map(([l], i) => (
          <Pair key={l} x={16 + (i % 3) * 414.7} y={69 + Math.floor(i / 3) * 55.8} l={l} v={s.vals[i] ?? ''} />
        ))}
      </Card>
      <Card x={312} y={817} w={1260} h={124.8} d={VIDEO} bg="rgba(33,196,93,.2)" c="#126E34" title="Video Call Details">
        <Pair x={16} y={69} l="Provider" v="google_meet" />
        <Pair x={559.6} y={69} l="Meeting Link" v="https://meet.google.com/abc-defg-hij" link />
        <At x={1103.2} y={70.9} w={140.8} h={36} className="flex items-center justify-center gap-3 rounded-md text-[14px] font-medium" style={pri}>
          <Ico d={VIDEO} />
          Join Meeting
        </At>
      </Card>
    </div>
  );
}
