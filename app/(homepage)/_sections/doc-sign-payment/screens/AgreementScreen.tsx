'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { CalendarDays, Check, CircleCheck, Eye, PenLine, Send, Type, User } from 'lucide-react';
import { ASSETS } from '../../../_content/assets';
import { AppSidebar, AppTopbar } from '../../../_mockups/AppChrome';
import { B, C, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/* "Agreements with Doc & Sign": the agreement editor in the Figma app style, animated. */

const M = ASSETS.mockups;

type Status = 'draft' | 'waiting' | 'signed';
type State = {
  field: boolean; // signature field placed for the client
  drag: { x: number; y: number } | null; // field chip being dragged (design px)
  send: 'idle' | 'busy' | 'sent';
  status: Status;
  viewed: boolean;
  signing: boolean; // signature drawing in
  toast: '' | 'sent' | 'signed';
};

const START: State = { field: false, drag: null, send: 'idle', status: 'draft', viewed: false, signing: false, toast: '' };
const DONE: State = { field: true, drag: null, send: 'sent', status: 'signed', viewed: true, signing: true, toast: '' };

const BADGE: Record<Status, { label: string; bg: string; fg: string }> = {
  draft: { label: 'Draft', bg: C.soft, fg: C.muted },
  waiting: { label: 'Awaiting signature', bg: '#FEF3C7', fg: '#B45309' },
  signed: { label: 'Signed', bg: '#D1FAE5', fg: '#047857' },
};

function Badge({ status }: { status: Status }) {
  const b = BADGE[status];
  return (
    <span className="inline-flex h-[26px] items-center gap-[6px] rounded-full px-[12px] text-[13px] font-semibold transition-colors duration-300" style={{ background: b.bg, color: b.fg }}>
      {status === 'signed' && <Check className="size-[14px]" strokeWidth={2.6} />}
      {b.label}
    </span>
  );
}

const FIELDS = [
  { label: 'Signature', Icon: PenLine },
  { label: 'Date', Icon: CalendarDays },
  { label: 'Name', Icon: User },
  { label: 'Text', Icon: Type },
];

export default function AgreementScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      setCursor({ x: 760, y: 520, down: false, shown: true });
      await sc.wait(500);
      // Drag a signature field onto the client's signature line
      await clickAt(sc, setCursor, 1178, 286, { hold: 0 });
      setCursor({ x: 1178, y: 286, down: true, shown: true });
      set({ drag: { x: 1178, y: 286 } });
      await sc.wait(250);
      setCursor({ x: 862, y: 688, down: true, shown: true });
      set({ drag: { x: 862, y: 688 } });
      await sc.wait(900);
      setCursor({ x: 862, y: 688, down: false, shown: true });
      set({ drag: null, field: true });
      await sc.wait(700);
      // Send it
      await clickAt(sc, setCursor, 1290, 116);
      set({ send: 'busy' });
      await sc.wait(900);
      set({ send: 'sent', status: 'waiting', toast: 'sent' });
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(1800);
      set({ toast: '', viewed: true });
      await sc.wait(1200);
      // The client signs
      set({ signing: true });
      await sc.wait(1700);
      set({ status: 'signed', toast: 'signed' });
      await sc.wait(2600);
      set({ toast: '' });
    },
    { reset: () => (setS(START), setCursor(CURSOR_HIDDEN)), finish: () => (setS(DONE), setCursor(CURSOR_HIDDEN)) },
  );

  const activity = [
    { t: 'Document created', d: '06-08-2025, 10:30 AM', on: true },
    { t: 'Sent to deanna.curtis@example.com', d: '06-08-2025, 10:42 AM', on: s.send === 'sent' },
    { t: 'Viewed by Deanna Curtis', d: '06-08-2025, 11:05 AM', on: s.viewed },
    { t: 'Signed by Deanna Curtis', d: '06-08-2025, 11:08 AM', on: s.status === 'signed' },
  ];

  return (
    <div ref={ref}>
      <ScaleFrame w={1440} h={804} className="bg-white">
        <div className="absolute inset-0 bg-white text-left" style={{ color: C.ink }}>
          <AppSidebar active="Documents" />
          <AppTopbar crumbs={['Home', 'Documents', 'Website Redesign Agreement']} />

          {/* Title row */}
          <B x={296} y={100} className="flex items-center gap-[14px]">
            <span className="text-[22px] leading-[28px] font-semibold">Website Redesign Agreement</span>
            <Badge status={s.status} />
          </B>
          <B x={1032} y={94} w={118} h={40} className="flex items-center justify-center gap-[8px] rounded-[6px] border bg-white text-[16px] font-medium" style={{ borderColor: C.line }}>
            <Eye className="size-[18px]" strokeWidth={1.6} /> Preview
          </B>
          <B
            x={1158}
            y={94}
            w={242}
            h={40}
            className="flex items-center justify-center gap-[8px] rounded-[6px] text-[16px] font-medium text-white"
            style={{ background: C.green, filter: s.send === 'busy' ? 'brightness(.92)' : undefined }}
          >
            {s.send === 'busy' ? (
              <>
                <Spinner size={16} /> Sending
              </>
            ) : s.send === 'sent' ? (
              <>
                <Check className="size-[18px]" strokeWidth={2.2} /> Sent for Signature
              </>
            ) : (
              <>
                <Send className="size-[17px]" strokeWidth={1.8} /> Send for Signature
              </>
            )}
          </B>
          <B x={296} y={150} w={1104} h={1} style={{ background: C.line }} />

          {/* Agreement page */}
          <B x={296} y={180} w={777} h={700} className="rounded-[8px] border bg-white" style={{ borderColor: '#E4E7EC' }} />
          <B x={328} y={208} className="flex items-center gap-[10px]">
            <Image src={M.xgenious} alt="" width={64} height={64} className="size-[30px] rounded-[4px]" />
            <span className="text-[22px] font-bold tracking-[-0.01em]">Xgenious</span>
          </B>
          <B x={700} y={206} w={341} className="text-right text-[14px] leading-[20px]" style={{ color: C.muted }}>
            Agreement No: AG-0001
            <br />
            Date: 06-08-2025
          </B>
          <B x={296} y={262} w={777} className="text-center text-[24px] leading-[32px] font-semibold" style={{ color: C.green }}>
            Service Agreement
          </B>
          <B x={328} y={312} w={713} className="text-[15px] leading-[24px]" style={{ color: C.muted }}>
            This agreement is made between <span style={{ color: C.ink }}>Nurency</span> (the &ldquo;Agency&rdquo;) and{' '}
            <span style={{ color: C.ink }}>The Walt Disney Company</span> (the &ldquo;Client&rdquo;) for the redesign of the Client&rsquo;s website and an
            interactive prototype.
          </B>
          {[
            { y: 384, h: '1. Scope of work', body: ['Discovery workshop, sitemap and content plan', 'Responsive website redesign, up to 12 pages', 'Clickable prototype for review before build'] },
            { y: 494, h: '2. Fees and payment', body: ['Total fee of $540,00, invoiced on signing and due within 14 days.'] },
            { y: 556, h: '3. Timeline', body: ['Work starts on 06-08-2025 and is delivered within 6 weeks.'] },
          ].map((sec) => (
            <B key={sec.h} x={328} y={sec.y} w={713}>
              <p className="text-[16px] leading-[24px] font-semibold">{sec.h}</p>
              {sec.body.map((line) => (
                <p key={line} className="text-[15px] leading-[24px]" style={{ color: C.muted }}>
                  {sec.body.length > 1 ? '• ' : ''}
                  {line}
                </p>
              ))}
            </B>
          ))}

          {/* Signatures */}
          <B x={328} y={628} className="text-[14px] font-semibold" style={{ color: C.muted }}>
            AGENCY
          </B>
          <B x={328} y={652} w={300} h={70} className="flex items-end">
            <Image src={M.signature} alt="" width={254} height={106} className="h-[53px] w-[127px]" />
          </B>
          <B x={328} y={726} w={300} h={1} style={{ background: C.ink }} />
          <B x={328} y={734} className="text-[14px] leading-[20px]" style={{ color: C.muted }}>
            Paul Ryan, Nurency · 06-08-2025
          </B>

          <B x={720} y={628} className="text-[14px] font-semibold" style={{ color: C.muted }}>
            CLIENT
          </B>
          <B
            x={720}
            y={652}
            w={300}
            h={70}
            className="flex items-center justify-center rounded-[6px] border-2 border-dashed text-[14px] font-medium transition-all duration-300"
            style={{
              borderColor: s.signing ? 'transparent' : s.field ? C.green : '#D4D4D8',
              background: s.signing ? 'transparent' : s.field ? '#ECFDF5' : '#FAFAFA',
              color: s.field ? '#047857' : C.faint,
            }}
          >
            {!s.signing && (s.field ? (
              <span className="flex items-center gap-[6px]">
                <PenLine className="size-[16px]" strokeWidth={1.8} /> Signature · Deanna Curtis
              </span>
            ) : (
              'Drop a signature field'
            ))}
          </B>
          {/* Hand-drawn client signature */}
          <B x={730} y={656} w={200} h={66}>
            <svg viewBox="0 0 200 66" className="size-full" fill="none" aria-hidden>
              <path
                d="M8 44c10-18 18-30 20-26s-6 30-10 34c6-12 24-36 34-30 8 5-18 30-28 30M64 42c6-4 10-10 6-10s-8 12-2 12 10-8 12-10c-2 6 0 10 4 8s6-8 8-10c-2 6-2 10 2 9 3-1 6-6 8-9 0 4 2 8 6 6 4-2 6-12 10-12-3 6-4 12 0 12 4 0 8-10 12-14 2-3 4-4 4-1-1 4-6 10-4 14 2 3 8 0 12-4m-62-24c14-2 40-4 70-2"
                stroke="#1D3FB8"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                style={{ strokeDashoffset: s.signing ? 0 : 1, transition: s.signing ? 'stroke-dashoffset 1.6s ease-in-out' : 'none' }}
              />
            </svg>
          </B>
          <B x={720} y={726} w={300} h={1} style={{ background: C.ink }} />
          <B x={720} y={734} className="text-[14px] leading-[20px] transition-opacity duration-500" style={{ color: C.muted }}>
            Deanna Curtis, The Walt Disney Company{s.status === 'signed' ? ' · 06-08-2025' : ''}
          </B>

          {/* Signing panel */}
          <B x={1097} y={180} w={303} h={700} className="rounded-[8px] border" style={{ background: C.soft, borderColor: C.line }} />
          <B x={1097} y={180} w={303} h={37} className="flex items-center border-b px-[16px] text-[15px] font-semibold" style={{ borderColor: C.line }}>
            Signing
          </B>
          <B x={1113} y={238} className="text-[15px] font-medium">
            Fields
          </B>
          {FIELDS.map((f, i) => (
            <B
              key={f.label}
              x={1113 + (i % 2) * 138}
              y={266 + Math.floor(i / 2) * 48}
              w={133}
              h={40}
              className="flex items-center gap-[8px] rounded-[6px] border bg-white px-[12px] text-[15px]"
              style={{ borderColor: C.line, color: C.text }}
            >
              <f.Icon className="size-[17px]" style={{ color: C.green }} strokeWidth={1.8} />
              {f.label}
            </B>
          ))}
          <B x={1113} y={378} className="text-[15px] font-medium">
            Signers
          </B>
          {[
            { y: 406, initials: 'PR', name: 'Paul Ryan', org: 'Nurency', st: 'signed' as Status },
            { y: 466, initials: 'DC', name: 'Deanna Curtis', org: 'The Walt Disney Company', st: s.status === 'draft' ? null : s.status },
          ].map((p) => (
            <B key={p.name} x={1113} y={p.y} w={271} h={52} className="flex items-center gap-[10px] rounded-[6px] border bg-white px-[10px]" style={{ borderColor: C.line }}>
              <span className="flex size-[32px] items-center justify-center rounded-full text-[12px] font-semibold" style={{ background: '#D1FAE5', color: '#047857' }}>
                {p.initials}
              </span>
              <span className="flex min-w-0 flex-1 flex-col leading-[18px]">
                <span className="text-[14px] font-semibold">{p.name}</span>
                <span className="truncate text-[12px]" style={{ color: C.muted }}>
                  {p.org}
                </span>
              </span>
              {p.st ? (
                p.st === 'signed' ? (
                  <Check className="size-[18px]" style={{ color: C.green }} strokeWidth={2.4} />
                ) : (
                  <span className="text-[12px] font-semibold" style={{ color: '#B45309' }}>
                    Waiting
                  </span>
                )
              ) : (
                <span className="text-[12px]" style={{ color: C.faint }}>
                  Not sent
                </span>
              )}
            </B>
          ))}
          <B x={1113} y={540} className="text-[15px] font-medium">
            Activity
          </B>
          <B x={1113} y={568} w={271}>
            {activity.map((a) => (
              <div
                key={a.t}
                className="relative overflow-hidden pl-[18px] transition-all duration-500"
                style={{ maxHeight: a.on ? 52 : 0, opacity: a.on ? 1 : 0 }}
              >
                <span className="absolute top-[7px] left-[2px] size-[8px] rounded-full" style={{ background: C.green }} />
                <p className="text-[14px] leading-[20px]" style={{ color: C.text }}>
                  {a.t}
                </p>
                <p className="pb-[10px] text-[12px] leading-[16px]" style={{ color: C.faint }}>
                  {a.d}
                </p>
              </div>
            ))}
          </B>

          {/* Field chip being dragged */}
          {s.drag && (
            <div
              aria-hidden
              className="absolute top-0 left-0 z-40 flex h-[40px] w-[133px] items-center gap-[8px] rounded-[6px] border bg-white px-[12px] text-[15px] shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
              style={{
                borderColor: C.green,
                transform: `translate(${s.drag.x - 60}px, ${s.drag.y - 20}px) rotate(-3deg)`,
                transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)',
              }}
            >
              <PenLine className="size-[17px]" style={{ color: C.green }} strokeWidth={1.8} /> Signature
            </div>
          )}

          {/* Toasts */}
          <div
            className="absolute flex items-center gap-[12px] rounded-[10px] border bg-white py-[12px] pr-[22px] pl-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-500"
            style={{ right: 40, top: 150, borderColor: C.line, opacity: s.toast ? 1 : 0, transform: s.toast ? 'none' : 'translateY(-10px)' }}
          >
            <CircleCheck className="size-[26px]" style={{ color: C.green }} strokeWidth={1.8} />
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">{s.toast === 'signed' ? 'Agreement signed' : 'Sent for signature'}</span>
              <span className="text-[13px]" style={{ color: C.muted }}>
                {s.toast === 'signed' ? 'Deanna Curtis signed just now' : 'to deanna.curtis@example.com'}
              </span>
            </span>
          </div>

          <Cursor state={cursor} size={28} />
        </div>
      </ScaleFrame>
    </div>
  );
}
