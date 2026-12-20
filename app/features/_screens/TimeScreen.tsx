'use client';

import { useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Pause, Play, Settings2, X } from 'lucide-react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, Chip, T, Toast, UTabs, rise } from '../../(homepage)/_mockups/app/ui';

/*
 * Time Tracking ("Project Time Tracking and Billings"): billing banner, My Time / Team
 * Timesheet / Approvals / Billable Ledger / Workload tabs and the week of day cards. A timer
 * runs on a task, the day fills up, the entries land and the week is submitted for approval.
 */

const DAYS = [
  { d: 'MON', n: 'Dec 14', h: 6.5 },
  { d: 'TUE', n: 'Dec 15', h: 7.25 },
  { d: 'WED', n: 'Dec 16', h: 5.75 },
  { d: 'THU', n: 'Dec 17', h: 8 },
  { d: 'FRI', n: 'Dec 18', h: 4.5 },
  { d: 'SAT', n: 'Dec 19', h: 0, off: true },
  { d: 'SUN', n: 'Dec 20', h: 0, off: true },
];

const ENTRIES = [
  { task: 'Homepage hero design', project: 'Website redesign · Acme Corp', time: '2h 15m', rate: '$270.00', bill: true },
  { task: 'Client review call', project: 'Website redesign · Acme Corp', time: '0h 45m', rate: '$90.00', bill: true },
  { task: 'Sprint planning', project: 'Mobile app MVP · Orbit Systems', time: '1h 30m', rate: '$180.00', bill: true },
  { task: 'Internal standup', project: 'Brightline Studio', time: '0h 30m', rate: '—', bill: false },
];

const fmt = (h: number) => {
  const m = Math.round(h * 60);
  return `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}`;
};

export default function TimeScreen({ tab = 'My Time', w = 1200, h = 800 }: { tab?: string; w?: number; h?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(1);
  const [secs, setSecs] = useState(2 * 3600 + 15 * 60);
  const [running, setRunning] = useState(false);
  const [rows, setRows] = useState(ENTRIES.length);
  const [submitted, setSubmitted] = useState(true);
  const [pressed, setPressed] = useState(false);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (k) => {
      for (let i = 1; i <= 20; i++) {
        setFill(i / 20);
        await k.wait(40);
      }
      for (let i = 1; i <= ENTRIES.length; i++) {
        await k.wait(260);
        setRows(i);
      }
      await k.wait(500);
      await clickOn(k, ref.current, setCur, 'timer', { travel: 800 });
      setRunning(true);
      setCur((c) => ({ ...c, shown: false }));
      for (let i = 0; i < 24; i++) {
        await k.wait(120);
        setSecs((s) => s + 37);
      }
      await clickOn(k, ref.current, setCur, 'timer', { travel: 300 });
      setRunning(false);
      await k.wait(500);
      await clickOn(k, ref.current, setCur, 'submit', { travel: 800 });
      setPressed(true);
      await k.wait(160);
      setPressed(false);
      setSubmitted(true);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2800);
    },
    {
      reset: () => {
        setFill(0);
        setSecs(2 * 3600 + 15 * 60);
        setRunning(false);
        setRows(0);
        setSubmitted(false);
        setPressed(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setFill(1);
        setRows(ENTRIES.length);
        setSubmitted(true);
      },
    },
  );

  const clock = `${String(Math.floor(secs / 3600)).padStart(2, '0')}:${String(Math.floor((secs % 3600) / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  const total = DAYS.reduce((a, d) => a + d.h, 0) * fill;

  return (
    <div ref={ref} className="crm-theme">
      <ScaleFrame w={w} h={h}>
        <AppShell w={w} h={h} active="main" crumbs={['Time Tracking']}>
          <div className="absolute inset-0 px-[28px] pt-[24px]">
            <p className="text-[22px] leading-none font-semibold">Project Time Tracking and Billings</p>
            <p className="mt-[8px] text-[13px]" style={{ color: T.muted }}>Track hours, review and approve submitted time, and manage the billable ledger across every project.</p>

            <div className="mt-[16px] flex items-center gap-[14px] rounded-[8px] border bg-white px-[16px] py-[12px]" style={{ borderColor: T.line }}>
              <Settings2 className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
              <div className="text-[13px]">
                <p className="font-medium">Billing for time tracking</p>
                <p className="mt-[2px] text-[12px]" style={{ color: T.muted }}>Default hourly rate $120.00 · approval required for everyone</p>
              </div>
              <X className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
            </div>

            <UTabs items={['My Time', 'Team Timesheet', 'Approvals', 'Billable Ledger', 'Workload'].map((l) => ({ label: l }))} active={tab} className="mt-[16px]" size={13.5} />

            <div className="mt-[14px] flex items-center gap-[10px]">
              <span className="flex rounded-[6px] p-[3px] text-[12.5px] font-medium" style={{ background: T.soft }}>
                <span className="rounded-[4px] bg-white px-[10px] py-[4px] shadow-[0_1px_2px_rgba(0,0,0,.06)]">Week</span>
                <span className="px-[10px] py-[4px]" style={{ color: T.muted }}>All entries</span>
              </span>
              <span
                data-t="timer"
                className="flex h-[32px] items-center gap-[8px] rounded-full px-[12px] text-[13px] font-medium tabular-nums transition-colors duration-300"
                style={running ? { background: T.blue, color: '#fff' } : { background: '#fff', border: `1px solid ${T.line}` }}
              >
                {running ? <Pause className="size-[13px]" strokeWidth={2.2} /> : <Play className="size-[13px]" style={{ color: T.blue }} strokeWidth={2.2} />}
                {clock}
                <span className="text-[12px] font-normal opacity-80">Homepage hero design</span>
              </span>
              <span className="ml-auto flex items-center gap-[8px]">
                <Chip bg={submitted ? 'var(--app-pri-soft, #EAF1FE)' : T.soft} color={submitted ? T.blueText : T.text} dot={submitted ? T.blue : T.faint}>
                  {submitted ? 'Submitted' : 'Draft'}
                </Chip>
                <span className="flex h-[32px] items-center gap-[10px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line }}>
                  <ChevronLeft className="size-[14px]" strokeWidth={1.8} /> Dec 14 – Dec 20, 2026 <ChevronRight className="size-[14px]" strokeWidth={1.8} />
                </span>
              </span>
            </div>

            <div className="mt-[14px] grid grid-cols-7 gap-[8px]">
              {DAYS.map((d, i) => (
                <div key={d.d} className="rounded-[8px] border bg-white px-[10px] py-[10px] text-center" style={{ borderColor: i === 4 ? T.blue : T.line, background: d.off ? '#FBFAF8' : '#fff' }}>
                  <p className="text-[11px] font-medium tracking-[.05em]" style={{ color: T.muted }}>{d.d}</p>
                  <p className="text-[11.5px]" style={{ color: T.muted }}>{d.n}</p>
                  <p className="mt-[6px] text-[18px] font-semibold tabular-nums" style={{ color: d.h ? T.ink : T.faint }}>{fmt(d.h * fill)}</p>
                  <span className="mx-auto mt-[6px] block h-[4px] w-[80%] overflow-hidden rounded-full" style={{ background: T.soft }}>
                    <span className="block h-full rounded-full" style={{ width: `${(d.h / 8) * 100 * fill}%`, background: T.blue }} />
                  </span>
                  {d.off && <p className="mt-[4px] text-[10.5px]" style={{ color: T.muted }}>Off day</p>}
                </div>
              ))}
            </div>

            <div className="mt-[14px] overflow-hidden rounded-[8px] border bg-white" style={{ borderColor: T.line }}>
              <div className="flex h-[38px] items-center border-b px-[16px] text-[11px] font-medium tracking-[.05em] uppercase" style={{ borderColor: T.line, color: T.muted, background: '#FCFBFA' }}>
                <span className="w-[420px]">Task</span>
                <span className="w-[140px]">Duration</span>
                <span className="w-[140px]">Billable</span>
                <span className="ml-auto">Amount</span>
              </div>
              {ENTRIES.map((e, i) => (
                <div key={e.task} className="flex h-[48px] items-center border-b px-[16px] text-[13px]" style={{ ...rise(i < rows, 6, 380), borderColor: T.line }}>
                  <span className="flex w-[420px] items-center gap-[10px]">
                    <Clock className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    <span className="leading-tight">
                      <span className="block font-medium">{e.task}</span>
                      <span className="block text-[11.5px]" style={{ color: T.muted }}>{e.project}</span>
                    </span>
                  </span>
                  <span className="w-[140px] tabular-nums">{e.time}</span>
                  <span className="w-[140px]">
                    {e.bill ? <Chip bg="var(--app-pri-soft, #EAF1FE)" color={T.blueText}>Billable</Chip> : <Chip>Non-billable</Chip>}
                  </span>
                  <span className="ml-auto font-medium tabular-nums">{e.rate}</span>
                </div>
              ))}
              <div className="flex h-[50px] items-center px-[16px] text-[13px]">
                <Avatar l="N" size={22} bg="#DBF7E8" fg="#15803D" />
                <span className="ml-[8px]" style={{ color: T.muted }}>
                  Noah Patel · <span className="font-medium tabular-nums" style={{ color: T.ink }}>{fmt(total)}</span> this week
                </span>
                <Btn kind="primary" h={32} t="submit" pressed={pressed} className="ml-auto text-[13px]">
                  Submit for approval
                </Btn>
              </div>
            </div>
          </div>
        </AppShell>
        <Toast on={submitted && rows === ENTRIES.length && fill === 1 && !running} className="right-[28px] bottom-[24px] z-30">
          <CheckCircle2 className="size-[17px]" style={{ color: T.blue }} strokeWidth={2} />
          Week submitted · billable hours added to the ledger
        </Toast>
        <Cursor state={cur} size={26} />
      </ScaleFrame>
    </div>
  );
}
