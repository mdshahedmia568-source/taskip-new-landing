'use client';

import { useRef, useState } from 'react';
import { Bell, CalendarDays, CheckCircle2, Clock, Filter, Globe, MoreHorizontal, Plus, Video } from 'lucide-react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, Chip, T, Toast, UTabs } from '../../(homepage)/_mockups/app/ui';

/*
 * Booking: Bookings / Meeting types / Calendar tabs, Upcoming / Past / Canceled, and one card per
 * booking. A client books a slot from the booking page, the card drops in at the top and the
 * reminder is scheduled.
 */

const BOOKINGS = [
  { title: 'Discovery call', who: 'Maya Collins', l: 'M', bg: '#FFE9E4', fg: '#C2410C', date: 'Tue, Dec 22', time: '10:00 – 10:30 AM', tz: 'America/New_York', where: 'Google Meet' },
  { title: 'Website review', who: 'Daniel Kim', l: 'D', bg: '#FEF3C7', fg: '#B45309', date: 'Wed, Dec 23', time: '2:00 – 3:00 PM', tz: 'Europe/London', where: 'Zoom' },
  { title: 'Monthly check-in', who: 'Lina Haddad', l: 'L', bg: '#F3E8FF', fg: '#7E22CE', date: 'Thu, Dec 24', time: '9:30 – 10:00 AM', tz: 'Asia/Dubai', where: 'Google Meet' },
];
const NEW = { title: 'Strategy session', who: 'Olivia Brooks', l: 'O', bg: '#E0F2FE', fg: '#0369A1', date: 'Mon, Dec 21', time: '4:00 – 4:45 PM', tz: 'America/Toronto', where: 'Google Meet' };

function Card({ b, fresh }: { b: typeof NEW; fresh?: boolean }) {
  return (
    <div className="flex items-center rounded-[8px] border bg-white px-[16px] py-[14px] transition-[background-color,border-color] duration-700" style={{ borderColor: fresh ? T.blue : T.line, background: fresh ? 'var(--app-pri-wash, #E9EEFB)' : '#fff' }}>
      <div className="w-[300px] leading-tight">
        <p className="flex items-center gap-[8px] text-[14px] font-semibold">
          {b.title}
          {fresh && <Chip bg={T.blue} color="#fff">New</Chip>}
        </p>
        <p className="mt-[6px] flex items-center gap-[6px] text-[12.5px]" style={{ color: T.muted }}>
          <Avatar l={b.l} size={18} bg={b.bg} fg={b.fg} /> {b.who}
        </p>
      </div>
      <div className="leading-tight">
        <p className="flex items-center gap-[6px] text-[13px] font-medium"><CalendarDays className="size-[13px]" strokeWidth={1.8} /> {b.date} · {b.time}</p>
        <p className="mt-[6px] flex items-center gap-[12px] text-[12px]" style={{ color: T.muted }}>
          <span className="flex items-center gap-[5px]"><Globe className="size-[12px]" strokeWidth={1.8} />{b.tz}</span>
          <span className="flex items-center gap-[5px]"><Video className="size-[12px]" strokeWidth={1.8} />{b.where}</span>
        </p>
      </div>
      <span className="ml-auto flex items-center gap-[10px]">
        <Btn kind="outline" h={32} className="text-[12.5px]">
          <Video className="size-[13px]" strokeWidth={1.8} /> Join
        </Btn>
        <MoreHorizontal className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function BookingScreen({ tab = 'Bookings', w = 1200, h = 720 }: { tab?: string; w?: number; h?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(BOOKINGS.length);
  const [added, setAdded] = useState(true);
  const [fresh, setFresh] = useState(false);
  const [toast, setToast] = useState<string>();
  const [pressed, setPressed] = useState(false);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (k) => {
      for (let i = 1; i <= BOOKINGS.length; i++) {
        setShown(i);
        await k.wait(160);
      }
      await k.wait(700);
      await clickOn(k, ref.current, setCur, 'add', { travel: 800 });
      setPressed(true);
      await k.wait(160);
      setPressed(false);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(300);
      setAdded(true);
      setFresh(true);
      setToast('Booking confirmed · invite sent to Olivia');
      await k.wait(1600);
      setToast('Reminder scheduled for 24h and 1h before');
      await k.wait(1400);
      setFresh(false);
      await k.wait(1600);
      setToast(undefined);
    },
    {
      reset: () => {
        setShown(0);
        setAdded(false);
        setFresh(false);
        setToast(undefined);
        setPressed(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setShown(BOOKINGS.length);
        setAdded(true);
      },
    },
  );

  return (
    <div ref={ref} className="crm-theme">
      <ScaleFrame w={w} h={h}>
        <AppShell w={w} h={h} active="crm" crumbs={['Booking']}>
          <div className="absolute inset-0 px-[28px] pt-[24px]">
            <p className="text-[22px] leading-none font-semibold">Booking</p>
            <UTabs items={['Bookings', 'Meeting types', 'Calendar'].map((l) => ({ label: l }))} active={tab} className="mt-[18px]" size={13.5} />
            <div className="mt-[14px] flex items-center">
              <span className="flex rounded-[6px] p-[3px] text-[12.5px] font-medium" style={{ background: T.soft }}>
                <span className="rounded-[4px] bg-white px-[10px] py-[4px] shadow-[0_1px_2px_rgba(0,0,0,.06)]">Upcoming</span>
                <span className="px-[10px] py-[4px]" style={{ color: T.muted }}>Past</span>
                <span className="px-[10px] py-[4px]" style={{ color: T.muted }}>Canceled</span>
              </span>
              <span className="ml-auto flex items-center gap-[8px]">
                <Btn kind="outline" h={34} className="text-[13px]">
                  <Filter className="size-[13px]" strokeWidth={1.8} /> Filter
                </Btn>
                <Btn kind="primary" h={34} t="add" pressed={pressed} className="text-[13px]">
                  <Plus className="size-[14px]" strokeWidth={2} /> Add booking
                </Btn>
              </span>
            </div>
            <div className="mt-[14px] flex flex-col gap-[10px]">
              <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: added ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <Card b={NEW} fresh={fresh} />
                </div>
              </div>
              {BOOKINGS.map((b, i) => (
                <div key={b.title} style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? 'none' : 'translateY(8px)', transition: 'opacity .4s, transform .4s' }}>
                  <Card b={b} />
                </div>
              ))}
            </div>
            <div className="mt-[16px] flex gap-[10px]">
              {[
                [Clock, '30 min discovery call', 'Public · 4 bookings this week'],
                [Bell, 'Reminders', 'Email + SMS · 24h and 1h before'],
              ].map(([I, t, s]) => {
                const Icon = I as typeof Clock;
                return (
                  <div key={t as string} className="flex flex-1 items-center gap-[10px] rounded-[8px] border border-dashed px-[14px] py-[10px]" style={{ borderColor: T.line }}>
                    <Icon className="size-[15px]" style={{ color: T.blue }} strokeWidth={1.8} />
                    <span className="text-[12.5px] leading-tight">
                      <span className="block font-medium">{t as string}</span>
                      <span className="block" style={{ color: T.muted }}>{s as string}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </AppShell>
        <Toast on={Boolean(toast)} className="right-[28px] bottom-[24px] z-30">
          <CheckCircle2 className="size-[17px]" style={{ color: T.blue }} strokeWidth={2} />
          {toast}
        </Toast>
        <Cursor state={cur} size={26} />
      </ScaleFrame>
    </div>
  );
}
