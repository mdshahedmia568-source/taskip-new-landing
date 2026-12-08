'use client';

import { useRef, useState } from 'react';
import { ChevronDown, CircleCheck, X } from 'lucide-react';
import { B, Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/* "Capture Your Leads": the Create New Lead form (624x368 design), animated. */

const INK = '#0B1B2B';
const TEXT = '#14253A';
const MUTED = '#5B6A7E';
const FAINT = '#8593A6';
const LINE = '#E5E9EE';
const TEAL = '#14B8A6';

type Field = 'first' | 'last' | 'email' | 'phone' | '';
type State = {
  first: string;
  last: string;
  email: string;
  phone: string;
  focus: Field;
  status: boolean;
  source: boolean;
  owner: boolean;
  create: 'idle' | 'busy' | 'done';
};

const START: State = { first: '', last: '', email: '', phone: '', focus: '', status: false, source: false, owner: false, create: 'idle' };
const DONE: State = { first: 'Mosharaf', last: 'Hossain', email: 'mosharaf@nurency.com', phone: '+880 1712-345678', focus: 'email', status: true, source: true, owner: true, create: 'idle' };

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <B x={x} y={y} className="text-[11px] leading-[14px] font-medium" style={{ color: TEXT }}>
      {children}
    </B>
  );
}

function Box({ x, y, w, focus, children }: { x: number; y: number; w: number; focus?: boolean; children: React.ReactNode }) {
  return (
    <B
      x={x}
      y={y}
      w={w}
      h={29}
      className="flex items-center rounded-[5.5px] border bg-white px-[9px] text-[11px] transition-shadow duration-200"
      style={{ borderColor: focus ? TEAL : LINE, boxShadow: focus ? '0 0 0 3.5px rgba(20,184,166,0.18)' : undefined, color: TEXT }}
    >
      {children}
    </B>
  );
}

export default function CreateLeadScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      set({ focus: 'first' });
      await sc.type((v) => set({ first: v }), 'Mosharaf', 55);
      set({ focus: 'last' });
      await sc.type((v) => set({ last: v }), 'Hossain', 55);
      set({ focus: 'email' });
      await sc.type((v) => set({ email: v }), 'mosharaf@nurency.com', 40);
      set({ focus: 'phone' });
      await sc.type((v) => set({ phone: v }), '+880 1712-345678', 40);
      set({ focus: '' });
      setCursor({ x: 300, y: 250, down: false, shown: true });
      await sc.wait(300);
      await clickAt(sc, setCursor, 110, 284, { travel: 550 });
      set({ status: true });
      await clickAt(sc, setCursor, 310, 284, { travel: 500 });
      set({ source: true });
      await clickAt(sc, setCursor, 510, 284, { travel: 500 });
      set({ owner: true });
      await sc.wait(400);
      await clickAt(sc, setCursor, 558, 342, { travel: 550 });
      set({ create: 'busy' });
      await sc.wait(900);
      set({ create: 'done' });
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(2600);
    },
    { reset: () => (setS(START), setCursor(CURSOR_HIDDEN)), finish: () => (setS(DONE), setCursor(CURSOR_HIDDEN)) },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={624} h={368} className="rounded-[18px] bg-white">
        <div className="absolute inset-0 overflow-hidden rounded-[18px] border bg-white text-left" style={{ borderColor: LINE }}>
          {/* Browser bar */}
          <B x={0} y={0} w={624} h={49} className="border-b" style={{ background: '#F6F8FA', borderColor: '#EAEEF2' }} />
          {['#FF6055', '#FFBC2E', '#28C840'].map((c, i) => (
            <B key={c} x={15 + i * 18} y={19} w={11} h={11} className="rounded-full" style={{ background: c }} />
          ))}
          <B x={79.5} y={12.5} w={171} h={24} className="flex items-center rounded-[5.5px] border bg-white pl-[9px] font-home-mono text-[11px] font-normal" style={{ borderColor: LINE, color: FAINT }}>
            taskip.app/leads/create
          </B>

          {/* Header */}
          <B x={17} y={63} className="text-[15px] leading-[18px] font-bold" style={{ color: INK }}>
            Create New Lead
          </B>
          <B x={17} y={85} className="text-[11px] leading-[13px]" style={{ color: MUTED }}>
            Add a new potential client to your sales pipeline and start tracking their journey.
          </B>
          <B x={581.5} y={66.5} w={25} h={25} className="flex items-center justify-center rounded-[5.5px] border" style={{ borderColor: LINE }}>
            <X className="size-[12px]" style={{ color: MUTED }} strokeWidth={1.6} />
          </B>
          <B x={0} y={109} w={624} h={1} style={{ background: '#EAEEF2' }} />

          {/* Names */}
          <Label x={17} y={127}>
            First Name
          </Label>
          <Box x={17.5} y={145.5} w={288} focus={s.focus === 'first'}>
            {s.first || <span style={{ color: FAINT }}>First name</span>}
            <Caret on={s.focus === 'first'} className="text-[#14B8A6]" />
          </Box>
          <Label x={318} y={127}>
            Last Name
          </Label>
          <Box x={318.5} y={145.5} w={288} focus={s.focus === 'last'}>
            {s.last || <span style={{ color: FAINT }}>Last name</span>}
            <Caret on={s.focus === 'last'} className="text-[#14B8A6]" />
          </Box>

          {/* Contact */}
          <Label x={17} y={189}>
            Email
          </Label>
          <Box x={17.5} y={207.5} w={288} focus={s.focus === 'email'}>
            {s.email || <span style={{ color: FAINT }}>name@company.com</span>}
            <Caret on={s.focus === 'email'} className="text-[#14B8A6]" />
          </Box>
          <Label x={318} y={189}>
            Phone No
          </Label>
          <Box x={318.5} y={207.5} w={288} focus={s.focus === 'phone'}>
            <span className="relative h-[11px] w-[16px] shrink-0 rounded-[2px]" style={{ background: '#006A4E' }}>
              <span className="absolute top-[2.3px] left-[4px] size-[6.4px] rounded-full" style={{ background: '#F42A41' }} />
            </span>
            <ChevronDown className="mx-[4px] size-[10px]" style={{ color: FAINT }} strokeWidth={1.6} />
            <span className="mr-[6px] h-[14px] w-px" style={{ background: LINE }} />
            {s.phone || <span style={{ color: FAINT }}>+880</span>}
            <Caret on={s.focus === 'phone'} className="text-[#14B8A6]" />
          </Box>

          {/* Pipeline details */}
          <Label x={17} y={251}>
            Status
          </Label>
          <Box x={17.5} y={269.5} w={188}>
            <span className="flex-1">
              {s.status ? (
                <span className="inline-flex h-[17px] items-center gap-[4px] rounded-[4px] px-[6px] text-[9.1px] font-bold" style={{ background: '#D1FAE9', color: '#115E56' }}>
                  <span className="size-[5px] rounded-full" style={{ background: TEAL }} />
                  New
                </span>
              ) : (
                <span style={{ color: FAINT }}>Select status</span>
              )}
            </span>
            <ChevronDown className="size-[12px]" style={{ color: FAINT }} strokeWidth={1.6} />
          </Box>
          <Label x={218} y={251}>
            Lead Source
          </Label>
          <Box x={218.5} y={269.5} w={187}>
            <span className="flex-1" style={{ color: s.source ? TEXT : FAINT }}>
              {s.source ? 'Google' : 'Select source'}
            </span>
            <ChevronDown className="size-[12px]" style={{ color: FAINT }} strokeWidth={1.6} />
          </Box>
          <Label x={418} y={251}>
            Leads Owner
          </Label>
          <Box x={418.5} y={269.5} w={188}>
            <span className="flex flex-1 items-center gap-[6px]" style={{ color: s.owner ? TEXT : FAINT }}>
              {s.owner && (
                <span className="flex size-[18px] items-center justify-center rounded-full text-[7.5px] font-bold" style={{ background: '#D1FAE9', color: '#115E56' }}>
                  SA
                </span>
              )}
              {s.owner ? 'Sheikh Arafat' : 'Assign owner'}
            </span>
            <ChevronDown className="size-[12px]" style={{ color: FAINT }} strokeWidth={1.6} />
          </Box>

          {/* Footer */}
          <B x={0} y={315} w={624} h={1} style={{ background: '#EAEEF2' }} />
          <B x={17} y={335} className="text-[11px] leading-[13px] font-semibold" style={{ color: '#0E9488' }}>
            Customize Fields
          </B>
          <B x={438.6} y={328} w={63.5} h={27} className="flex items-center justify-center rounded-[5.5px] border bg-white text-[11px] font-medium" style={{ borderColor: LINE, color: TEXT }}>
            Cancel
          </B>
          <B x={510.6} y={327.5} w={96.4} h={28} className="flex items-center justify-center gap-[5px] rounded-[6px] text-[11px] font-semibold text-white shadow-[0_1px_2px_rgba(11,27,43,0.1)]" style={{ background: TEAL }}>
            {s.create === 'busy' ? (
              <>
                <Spinner size={11} /> Creating
              </>
            ) : (
              'Create Lead'
            )}
          </B>

          {/* Created */}
          <div
            className="absolute inset-x-0 top-[49px] bottom-0 flex flex-col items-center justify-center bg-white/95 text-center transition-opacity duration-500"
            style={{ opacity: s.create === 'done' ? 1 : 0 }}
          >
            <CircleCheck className="size-[40px]" style={{ color: TEAL }} strokeWidth={1.6} />
            <p className="mt-[10px] text-[15px] font-bold" style={{ color: INK }}>
              Lead created
            </p>
            <p className="mt-[4px] text-[11px]" style={{ color: MUTED }}>
              Mosharaf Hossain was added to your pipeline as <span className="font-semibold" style={{ color: '#115E56' }}>New</span>
            </p>
          </div>

          <Cursor state={cursor} size={16} />
        </div>
      </ScaleFrame>
    </div>
  );
}
