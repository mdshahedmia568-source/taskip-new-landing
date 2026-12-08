'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Check, CircleCheck, Download, Lock } from 'lucide-react';
import { ASSETS } from '../../../_content/assets';
import { B, C, Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/* "Get Paid Instantly": the client's payment page for the invoice, in the Figma app style, animated. */

const M = ASSETS.mockups;

type State = {
  method: '' | 'card' | 'paypal' | 'bank';
  typing: '' | 'number' | 'expiry' | 'cvc';
  number: string;
  expiry: string;
  cvc: string;
  pay: 'idle' | 'busy' | 'done';
  toast: boolean;
};

const START: State = { method: '', typing: '', number: '', expiry: '', cvc: '', pay: 'idle', toast: false };
const DONE: State = { method: 'card', typing: '', number: '4242 4242 4242 4242', expiry: '12 / 28', cvc: '123', pay: 'done', toast: false };

const ITEMS = [
  { l: 'Subtotal', v: '$550,00' },
  { l: 'Tax (5%)', v: '$50' },
  { l: 'Discount', v: '- $10' },
];

function Input({ label, value, placeholder, active, x, y, w, extra }: { label: string; value: string; placeholder: string; active: boolean; x: number; y: number; w: number; extra?: React.ReactNode }) {
  return (
    <>
      <B x={x} y={y} className="text-[14px] font-medium" style={{ color: C.text }}>
        {label}
      </B>
      <B
        x={x}
        y={y + 26}
        w={w}
        h={44}
        className="flex items-center rounded-[6px] border bg-white px-[14px] text-[16px] transition-shadow duration-200"
        style={{ borderColor: active ? C.green : C.line, boxShadow: active ? `0 0 0 3px ${C.green}22` : undefined }}
      >
        <span className="flex-1 tracking-[0.02em]" style={{ color: value ? C.ink : C.faint }}>
          {value || placeholder}
          <Caret on={active} />
        </span>
        {extra}
      </B>
    </>
  );
}

export default function PaymentScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      setCursor({ x: 1000, y: 260, down: false, shown: true });
      await sc.wait(500);
      await clickAt(sc, setCursor, 868, 351);
      set({ method: 'card' });
      await sc.wait(500);
      await clickAt(sc, setCursor, 1000, 448, { travel: 550 });
      set({ typing: 'number' });
      await sc.type((v) => set({ number: v }), '4242 4242 4242 4242', 45);
      await clickAt(sc, setCursor, 905, 538, { travel: 450 });
      set({ typing: 'expiry' });
      await sc.type((v) => set({ expiry: v }), '12 / 28', 60);
      await clickAt(sc, setCursor, 1150, 538, { travel: 450 });
      set({ typing: 'cvc' });
      await sc.type((v) => set({ cvc: v }), '123', 80);
      set({ typing: '' });
      await sc.wait(400);
      await clickAt(sc, setCursor, 1032, 704);
      set({ pay: 'busy' });
      await sc.wait(1300);
      set({ pay: 'done', toast: true });
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(2800);
      set({ toast: false });
    },
    { reset: () => (setS(START), setCursor(CURSOR_HIDDEN)), finish: () => (setS(DONE), setCursor(CURSOR_HIDDEN)) },
  );

  const paid = s.pay === 'done';

  return (
    <div ref={ref}>
      <ScaleFrame w={1440} h={804} className="bg-white">
        <div className="absolute inset-0 text-left" style={{ color: C.ink, background: C.soft }}>
          {/* Client-facing top bar */}
          <B x={0} y={0} w={1440} h={70} className="border-b bg-white" style={{ borderColor: C.line }} />
          <B x={160} y={17} className="flex items-center gap-[10px]">
            <Image src={M.xgenious} alt="" width={72} height={72} className="size-[36px] rounded-[5px]" />
            <span className="text-[22px] font-bold tracking-[-0.01em]">Xgenious</span>
          </B>
          <B x={1130} y={15} w={150} h={40} className="flex items-center justify-center gap-[8px] rounded-[6px] border bg-white text-[15px] font-medium" style={{ borderColor: C.line }}>
            <Download className="size-[17px]" strokeWidth={1.7} /> Download PDF
          </B>

          {/* Heading */}
          <B x={160} y={96} className="flex items-center gap-[14px]">
            <span className="text-[26px] leading-[34px] font-semibold">Invoice #0001</span>
            <span
              className="inline-flex h-[26px] items-center gap-[6px] rounded-full px-[12px] text-[13px] font-semibold transition-colors duration-300"
              style={{ background: paid ? '#D1FAE5' : '#FEE2E2', color: paid ? '#047857' : '#B91C1C' }}
            >
              {paid && <Check className="size-[14px]" strokeWidth={2.6} />}
              {paid ? 'Paid' : 'Unpaid'}
            </span>
          </B>
          <B x={160} y={136} className="text-[15px]" style={{ color: C.muted }}>
            Issued 06-08-2025 · Due 20-08-2025
          </B>

          {/* Invoice summary */}
          <B x={160} y={180} w={600} h={600} className="rounded-[12px] border bg-white" style={{ borderColor: C.line }} />
          {[
            { x: 192, l: 'Billed to', name: 'The Walt Disney Company', sub: 'deanna.curtis@example.com' },
            { x: 480, l: 'From', name: 'Nurency', sub: 'mosharaf@gmail.com' },
          ].map((p) => (
            <B key={p.l} x={p.x} y={210} className="leading-[22px]">
              <p className="text-[13px] font-medium" style={{ color: C.faint }}>
                {p.l.toUpperCase()}
              </p>
              <p className="mt-[4px] text-[15px] font-semibold">{p.name}</p>
              <p className="text-[14px]" style={{ color: C.muted }}>
                {p.sub}
              </p>
            </B>
          ))}
          <B x={192} y={306} w={536} h={38} className="flex items-center rounded-[6px] px-[14px] text-[14px] font-medium" style={{ background: C.soft }}>
            <span className="flex-1">Item</span>
            <span className="w-[50px]">Qty</span>
            <span className="w-[90px]">Rate</span>
            <span className="w-[80px] text-right">Amount</span>
          </B>
          <B x={192} y={356} w={536} className="flex px-[14px] text-[15px]">
            <span className="flex-1 leading-[22px]">
              <span className="font-medium">Website Redesign &amp; Prototype</span>
              <br />
              <span className="text-[13px] leading-[18px]" style={{ color: C.muted }}>
                Modernize your site and preview it with
                <br />
                an interactive prototype.
              </span>
            </span>
            <span className="w-[50px]" style={{ color: C.muted }}>
              1
            </span>
            <span className="w-[90px]" style={{ color: C.muted }}>
              $500,00
            </span>
            <span className="w-[80px] text-right font-medium">$550,00</span>
          </B>
          <B x={192} y={434} w={536} h={1} style={{ background: C.line }} />
          {ITEMS.map((r, i) => (
            <B key={r.l} x={440} y={452 + i * 36} w={288} className="flex justify-between text-[15px]">
              <span style={{ color: C.muted }}>{r.l}</span>
              <span>{r.v}</span>
            </B>
          ))}
          <B x={440} y={566} w={288} h={44} className="flex items-center justify-between rounded-[6px] px-[14px] text-[16px] font-semibold" style={{ background: C.soft }}>
            <span>Total due</span>
            <span>$540,00</span>
          </B>
          <B x={192} y={660} w={536} className="border-t pt-[16px] text-[14px] leading-[22px]" style={{ borderColor: C.line, color: C.muted }}>
            Thank you for your business. Payment is due by the specified date.
          </B>

          {/* Payment card */}
          <B x={784} y={180} w={496} h={600} className="overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: C.line }}>
            {/* Form */}
            <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: paid ? 0 : 1 }}>
              <p className="absolute top-[28px] left-[32px] text-[15px]" style={{ color: C.muted }}>
                Amount due
              </p>
              <p className="absolute top-[50px] left-[32px] text-[36px] leading-[44px] font-bold tracking-[-0.02em]">$540,00</p>
              <p className="absolute top-[118px] left-[32px] text-[14px] font-medium" style={{ color: C.text }}>
                Payment method
              </p>
              {[
                { id: 'card', l: 'Card', logo: M.stripe, lw: 47 },
                { id: 'paypal', l: 'PayPal', logo: M.paypal, lw: 22 },
                { id: 'bank', l: 'Bank', logo: M.bank, lw: 22 },
              ].map((m, i) => {
                const on = s.method === m.id;
                return (
                  <span
                    key={m.id}
                    className="absolute flex h-[56px] w-[138px] items-center justify-between rounded-[8px] border bg-white px-[14px] text-[15px] font-medium transition-colors duration-300"
                    style={{ left: 32 + i * 147, top: 143, borderColor: on ? C.green : C.line, boxShadow: on ? `inset 0 0 0 1px ${C.green}` : undefined }}
                  >
                    {m.l}
                    <Image src={m.logo} alt="" width={m.lw * 2} height={48} style={{ width: m.lw, height: 24 }} />
                  </span>
                );
              })}
            </div>
          </B>
          <div className="transition-opacity duration-500" style={{ opacity: paid ? 0 : s.method === 'card' ? 1 : 0.45 }}>
            <Input
              label="Card number"
              value={s.number}
              placeholder="1234 1234 1234 1234"
              active={s.typing === 'number'}
              x={816}
              y={400}
              w={432}
              extra={
                <span className="rounded-[4px] px-[6px] py-[2px] text-[12px] font-bold italic transition-opacity duration-300" style={{ background: '#1A1F71', color: '#fff', opacity: s.number.length > 3 ? 1 : 0 }}>
                  VISA
                </span>
              }
            />
            <Input label="Expiry" value={s.expiry} placeholder="MM / YY" active={s.typing === 'expiry'} x={816} y={490} w={208} />
            <Input label="CVC" value={s.cvc} placeholder="CVC" active={s.typing === 'cvc'} x={1040} y={490} w={208} />
            <Input label="Name on card" value={s.method === 'card' ? 'Deanna Curtis' : ''} placeholder="Full name" active={false} x={816} y={580} w={432} />
            <B
              x={816}
              y={680}
              w={432}
              h={48}
              className="flex items-center justify-center gap-[8px] rounded-[8px] text-[16px] font-semibold text-white"
              style={{ background: C.green, filter: s.pay === 'busy' ? 'brightness(.92)' : undefined }}
            >
              {s.pay === 'busy' ? (
                <>
                  <Spinner size={17} /> Processing…
                </>
              ) : (
                <>
                  <Lock className="size-[17px]" strokeWidth={2} /> Pay $540,00
                </>
              )}
            </B>
            <B x={816} y={740} w={432} className="flex items-center justify-center gap-[6px] text-[13px]" style={{ color: C.muted }}>
              <Lock className="size-[13px]" strokeWidth={2} /> Payments are processed securely by Stripe
            </B>
          </div>

          {/* Success */}
          <B x={784} y={180} w={496} h={600} className="flex flex-col items-center justify-center text-center transition-all duration-500" style={{ opacity: paid ? 1 : 0, transform: paid ? 'none' : 'scale(.96)' }}>
            <span className="flex size-[84px] items-center justify-center rounded-full" style={{ background: '#D1FAE5' }}>
              <Check className="size-[44px]" style={{ color: C.green }} strokeWidth={2.6} />
            </span>
            <p className="mt-[22px] text-[24px] font-semibold">Payment successful</p>
            <p className="mt-[6px] text-[16px]" style={{ color: C.muted }}>
              $540,00 paid with Visa •••• 4242
            </p>
            <p className="mt-[22px] rounded-full px-[14px] py-[6px] text-[14px]" style={{ background: C.soft, color: C.text }}>
              Receipt sent to deanna.curtis@example.com
            </p>
          </B>

          {/* Notification the agency receives */}
          <div
            className="absolute flex items-center gap-[12px] rounded-[10px] border bg-white py-[12px] pr-[22px] pl-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-500"
            style={{ right: 40, top: 86, borderColor: C.line, opacity: s.toast ? 1 : 0, transform: s.toast ? 'none' : 'translateY(-10px)' }}
          >
            <CircleCheck className="size-[26px]" style={{ color: C.green }} strokeWidth={1.8} />
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Invoice paid $540,00</span>
              <span className="text-[13px]" style={{ color: C.muted }}>
                The Walt Disney Company via Stripe
              </span>
            </span>
          </div>

          <Cursor state={cursor} size={28} />
        </div>
      </ScaleFrame>
    </div>
  );
}
