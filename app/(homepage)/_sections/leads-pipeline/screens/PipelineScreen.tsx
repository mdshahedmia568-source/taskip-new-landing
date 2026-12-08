'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { ChevronDown, Columns2, Ellipsis, List, Plus } from 'lucide-react';
import { B, Cursor, CURSOR_HIDDEN, ScaleFrame, useScript, type CursorState } from '../../../_mockups/kit';

/* "Manage Your Pipeline": the Sales Pipeline board (482x358 design), a deal dragged to the next stage. */

const INK = '#0B1B2B';
const TEXT = '#14253A';
const MUTED = '#5B6A7E';
const LINE = '#E5E9EE';
const TEAL = '#14B8A6';

const TAGS = {
  Cold: { w: 42.97, bg: '#F0FDFA', border: '#5EEAD4', fg: '#0E9488' },
  Warm: { w: 49.03, bg: '#FFFBEB', border: '#FCD34D', fg: '#B45309' },
  Hot: { w: 38.05, bg: '#FEF2F2', border: '#FCA5A5', fg: '#DC2626' },
};
const FLAGS = { L: '#14B8A6', U: '#F43F5E', M: '#8B5CF6', H: '#F59E0B' };
const PEOPLE = {
  MH: ['#E0E7FF', '#3730A3'],
  SA: ['#D1FAE9', '#115E56'],
  SM: ['#FEF3C7', '#92400E'],
  NR: ['#FCE7F3', '#9D174D'],
};

type Deal = { tag: keyof typeof TAGS; amount: string; title: string; flag: keyof typeof FLAGS; people: (keyof typeof PEOPLE)[]; due: string };

const DEALS: Record<string, Deal> = {
  portfolio: { tag: 'Cold', amount: '$10,000', title: 'Portfolio Website', flag: 'L', people: ['MH', 'SA', 'SM'], due: '25 Dec' },
  agency: { tag: 'Warm', amount: '$5,000', title: 'Agency Website Redesign', flag: 'U', people: ['SA', 'NR'], due: '28 Dec' },
  saas: { tag: 'Warm', amount: '$4,500', title: 'SaaS Landing Page', flag: 'M', people: ['SA', 'MH'], due: '18 Dec' },
  ecommerce: { tag: 'Cold', amount: '$4,000', title: 'E-commerce Store Setup', flag: 'H', people: ['SA', 'NR'], due: '30 Dec' },
  brand: { tag: 'Hot', amount: '$6,000', title: 'Brand Identity Refresh', flag: 'U', people: ['MH', 'SA', 'SM'], due: '15 Dec' },
  mobile: { tag: 'Hot', amount: '$5,500', title: 'Mobile App UI Kit', flag: 'H', people: ['SM'], due: '22 Dec' },
};

const COLS = [
  { x: 17.5, name: 'Proposal' },
  { x: 203.5, name: 'Negotiation' },
  { x: 389.5, name: 'Qualification' },
];
const slot = (col: number, row: number) => ({ x: COLS[col].x + 8, y: 163.5 + row * 97 });

function DealCard({ d, style, lifted }: { d: Deal; style?: CSSProperties; lifted?: boolean }) {
  const t = TAGS[d.tag];
  return (
    <div
      className="absolute top-0 left-0 h-[88px] w-[159px] rounded-[7.5px] border bg-white"
      style={{
        borderColor: LINE,
        boxShadow: lifted ? '0 14px 28px rgba(11,27,43,0.18), 0 2px 6px rgba(11,27,43,0.08)' : undefined,
        transition: 'transform 900ms cubic-bezier(.45,.05,.25,1), box-shadow .3s',
        ...style,
      }}
    >
      <span className="absolute top-[10px] left-[10px] flex h-[15px] items-center gap-[2px] rounded-[3.5px] border pl-[5px] text-[9.5px] font-medium" style={{ width: t.w, background: t.bg, borderColor: t.border, color: t.fg }}>
        {d.tag}
        <ChevronDown className="size-[8px]" strokeWidth={2} />
      </span>
      <span className="absolute top-[12px] right-[10px] text-[10.5px] leading-[12px] font-semibold" style={{ color: TEXT }}>
        {d.amount}
      </span>
      <span className="absolute top-[34px] left-[9.5px] text-[11px] leading-[13px] font-semibold whitespace-nowrap" style={{ color: INK }}>
        {d.title}
      </span>
      <span className="absolute top-[53.5px] left-[9.5px] h-px w-[140px]" style={{ background: '#EAEEF2' }} />
      <span className="absolute top-[62.5px] left-[9.5px] flex items-center">
        <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
          <rect width="1.5" height="12" rx=".75" fill={FLAGS[d.flag]} />
          <path d="M1.5 .5H10L7.8 3.5 10 6.5H1.5Z" fill={FLAGS[d.flag]} fillOpacity=".45" />
        </svg>
        <span className="ml-[3px] text-[10px] font-semibold" style={{ color: FLAGS[d.flag] }}>
          {d.flag}
        </span>
        <span className="ml-[6px] flex">
          {d.people.map((p, i) => (
            <span
              key={p}
              className="flex size-[18.5px] items-center justify-center rounded-full border-[1.25px] border-white text-[6.5px] font-bold"
              style={{ background: PEOPLE[p][0], color: PEOPLE[p][1], marginLeft: i ? -3 : 0 }}
            >
              {p}
            </span>
          ))}
        </span>
      </span>
      <span className="absolute top-[63px] right-[10px] text-[10px] font-medium" style={{ color: MUTED }}>
        {d.due}
      </span>
    </div>
  );
}

type Phase = 'start' | 'lift' | 'drag' | 'drop';
const DRAG = { x: 199.5, y: 251.5 }; // Figma mid-drag position
const cardTransform = (p: { x: number; y: number }, tilt = 0, scale = 1) => `translate(${p.x}px, ${p.y}px) rotate(${tilt}deg) scale(${scale})`;

export default function PipelineScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('drag');
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (sc) => {
      setCursor({ x: 260, y: 200, down: false, shown: true });
      await sc.wait(400);
      setCursor({ x: 110, y: 300, down: false, shown: true });
      await sc.wait(950);
      setCursor({ x: 110, y: 300, down: true, shown: true });
      setPhase('lift');
      await sc.wait(450);
      setCursor({ x: 110 + DRAG.x - slot(0, 1).x, y: 300 + DRAG.y - slot(0, 1).y, down: true, shown: true });
      setPhase('drag');
      await sc.wait(1500);
      setCursor({ x: 110 + slot(1, 1).x - slot(0, 1).x, y: 300, down: false, shown: true });
      setPhase('drop');
      await sc.wait(900);
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(2200);
    },
    { reset: () => (setPhase('start'), setCursor(CURSOR_HIDDEN)), finish: () => (setPhase('drag'), setCursor(CURSOR_HIDDEN)), loopDelay: 600 },
  );

  const moved = phase === 'drop';
  const out = phase !== 'start'; // e-commerce card has left the Proposal column
  const counts = moved ? { p: ['4', '$21,000'], n: ['3', '$14,000'] } : { p: ['5', '$25,000'], n: ['2', '$10,000'] };

  const ecommerce =
    phase === 'start' ? cardTransform(slot(0, 1)) : phase === 'lift' ? cardTransform(slot(0, 1), -2, 1.03) : phase === 'drag' ? cardTransform(DRAG, -3, 1.03) : cardTransform(slot(1, 1));

  return (
    <div ref={ref}>
      <ScaleFrame w={482} h={358} className="rounded-[18px] bg-white">
        <div className="absolute inset-0 overflow-hidden rounded-[18px] border bg-white text-left" style={{ borderColor: LINE }}>
          {/* Header */}
          <B x={17} y={67} className="text-[15px] leading-[18px] font-bold" style={{ color: INK }}>
            Sales Pipeline
          </B>
          <B x={227.6} y={61.5} w={137.4} h={27} className="flex items-center rounded-[6.5px] border pl-[11px] text-[11px] font-medium" style={{ background: '#F6F8FA', borderColor: LINE, color: MUTED }}>
            <List className="mr-[5px] size-[13px]" strokeWidth={1.6} /> List
          </B>
          <B x={285.3} y={63.5} w={77.7} h={23} className="flex items-center justify-center gap-[5px] rounded-[4.5px] border bg-white text-[11px] font-medium" style={{ borderColor: LINE, color: TEXT }}>
            <Columns2 className="size-[12px]" style={{ color: '#0E9488' }} strokeWidth={1.8} /> Pipeline
          </B>
          <B x={373.5} y={61} w={91.5} h={28} className="flex items-center justify-center gap-[5px] rounded-[6px] text-[11px] font-semibold text-white" style={{ background: TEAL }}>
            <Plus className="size-[12px]" strokeWidth={2.2} /> New Deal
          </B>
          <B x={0} y={100} w={482} h={1} style={{ background: '#EAEEF2' }} />

          {/* Columns */}
          {COLS.map((c, i) => {
            const count = i === 0 ? counts.p : i === 1 ? counts.n : ['2', '$10,000'];
            return (
              <div key={c.name}>
                <B x={c.x} y={110.5} w={175} h={290} className="rounded-[9.5px] border" style={{ background: '#F6F8FA', borderColor: LINE }} />
                <B x={c.x + 9.5} y={121} className="flex items-center gap-[5px] text-[12px] leading-[14px] font-semibold" style={{ color: INK }}>
                  {c.name}
                  <span
                    className="flex h-[13px] min-w-[13.5px] items-center justify-center rounded-[3.5px] border bg-white px-[3px] text-[9px] font-medium transition-colors duration-300"
                    style={{ borderColor: LINE, color: MUTED }}
                  >
                    {count[0]}
                  </span>
                </B>
                <B x={c.x + 148} y={118.5} w={19} h={19} className="flex items-center justify-center rounded-[4.5px] border bg-white" style={{ borderColor: LINE }}>
                  <Ellipsis className="size-[11px]" style={{ color: MUTED }} strokeWidth={2} />
                </B>
                <B
                  x={c.x + 9.5}
                  y={141}
                  className="rounded-[3px] text-[11.5px] leading-[14px] font-semibold transition-colors duration-500"
                  style={{ color: TEXT, background: moved && i < 2 ? 'rgba(20,184,166,0.14)' : 'transparent' }}
                >
                  {count[1]}
                </B>
              </div>
            );
          })}

          {/* Cards that stay put */}
          <DealCard d={DEALS.portfolio} style={{ transform: cardTransform(slot(0, 0)) }} />
          <DealCard d={DEALS.agency} style={{ transform: cardTransform(slot(0, out ? 1 : 2)) }} />
          <DealCard d={DEALS.saas} style={{ transform: cardTransform(slot(1, 0)) }} />
          <DealCard d={DEALS.brand} style={{ transform: cardTransform(slot(2, 0)) }} />
          <DealCard d={DEALS.mobile} style={{ transform: cardTransform(slot(2, 1)) }} />

          {/* Drop zone */}
          <B
            x={211.5}
            y={260.5}
            w={159}
            h={88}
            className="rounded-[7.5px] border border-dashed transition-opacity duration-300"
            style={{ borderColor: TEAL, background: 'rgba(20,184,166,0.06)', opacity: phase === 'lift' || phase === 'drag' ? 1 : 0 }}
          />

          {/* The deal being moved */}
          <DealCard d={DEALS.ecommerce} lifted={phase === 'lift' || phase === 'drag'} style={{ transform: ecommerce, zIndex: 10 }} />

          {/* Browser bar (on top, like the window chrome) */}
          <B x={0} y={0} w={482} h={49} className="border-b" style={{ background: '#F6F8FA', borderColor: '#EAEEF2' }} />
          {['#FF6055', '#FFBC2E', '#28C840'].map((c, i) => (
            <B key={c} x={15 + i * 18} y={19} w={11} h={11} className="rounded-full" style={{ background: c }} />
          ))}
          <B x={79.5} y={12.5} w={184} h={24} className="flex items-center rounded-[5.5px] border bg-white pl-[9px] font-home-mono text-[11px] font-normal" style={{ borderColor: LINE, color: '#8593A6' }}>
            taskip.app/sales-pipeline
          </B>

          <Cursor state={cursor} size={16} ms={900} />
        </div>
      </ScaleFrame>
    </div>
  );
}
