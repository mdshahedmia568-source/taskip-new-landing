'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowRight, CalendarDays, Check, ChevronDown, CircleCheck, Ellipsis, Eye, Pencil, Plus, X } from 'lucide-react';
import { ASSETS } from '../../../_content/assets';
import { AppSidebar, AppTopbar } from '../../../_mockups/AppChrome';
import { B, C, Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/* "Send Invoice to Clients": the Figma invoice editor (1440px app, top 804px shown), animated. */

const M = ASSETS.mockups;
export const INVOICE_W = 1440;
export const INVOICE_H = 804;


const ITEM = 'Website Redesign & Prototype';
const SWATCHES = ['#111111', '#3159F5', '#F55A2F', '#00672F', '#6D1786', '#F55A2F'];

type State = {
  client: boolean;
  item: string;
  typing: '' | 'item' | 'qty' | 'rate' | 'tax';
  desc: boolean;
  qty: string;
  rate: string;
  tax: string;
  amount: boolean;
  swatch: number;
  card: boolean;
  scroll: number;
  send: 'idle' | 'busy' | 'sent';
  toast: boolean;
};

const START: State = { client: false, item: '', typing: '', desc: false, qty: '', rate: '', tax: '', amount: false, swatch: 0, card: false, scroll: 0, send: 'idle', toast: false };
const DONE: State = { client: true, item: ITEM, typing: '', desc: true, qty: '1', rate: '$500,00', tax: '5%', amount: true, swatch: 1, card: true, scroll: 0, send: 'idle', toast: false };

function Field({ label, value, labelRight, icon }: { label: string; value: string; labelRight: number; icon: 'select' | 'date' }) {
  return (
    <>
      <span className="absolute text-right text-[15px]" style={{ right: 1440 - labelRight, color: C.muted, top: 0, lineHeight: '40px' }}>
        {label}
      </span>
      <span className="absolute flex h-[40px] w-[133px] items-center rounded-[4px] border bg-white" style={{ left: 915, top: 0, borderColor: C.line }}>
        <span className="flex-1 pl-[12px] text-[14px]" style={{ color: C.ink }}>
          {value}
        </span>
        <span className="flex h-full w-[30px] items-center justify-center border-l" style={{ borderColor: C.line, color: C.muted }}>
          {icon === 'select' ? <span className="border-x-[5px] border-t-[6px] border-x-transparent border-t-[#3F3F46]" /> : <CalendarDays className="size-[16px]" strokeWidth={1.5} />}
        </span>
      </span>
    </>
  );
}

export default function InvoiceScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      setCursor({ x: 700, y: 560, down: false, shown: true });
      await sc.wait(500);
      // Pick the client
      await clickAt(sc, setCursor, 880, 515);
      set({ client: true });
      await sc.wait(600);
      // Line item
      await clickAt(sc, setCursor, 455, 705);
      set({ typing: 'item' });
      await sc.type((v) => set({ item: v }), ITEM, 38);
      set({ typing: '', desc: true });
      await sc.wait(350);
      await clickAt(sc, setCursor, 668, 712, { travel: 500 });
      set({ typing: 'qty' });
      await sc.type((v) => set({ qty: v }), '1', 60);
      await clickAt(sc, setCursor, 758, 712, { travel: 400 });
      set({ typing: 'rate' });
      await sc.type((v) => set({ rate: v }), '$500,00', 60);
      await clickAt(sc, setCursor, 858, 712, { travel: 400 });
      set({ typing: 'tax' });
      await sc.type((v) => set({ tax: v }), '5%', 80);
      set({ typing: '', amount: true });
      await sc.wait(700);
      // Theme colour
      await clickAt(sc, setCursor, 1171, 284);
      set({ swatch: 1 });
      await sc.wait(500);
      // Scroll to totals and payment method
      setCursor((c) => ({ ...c, shown: false }));
      set({ scroll: 200 });
      await sc.wait(900);
      await clickAt(sc, setCursor, 1134, 810 - 200);
      set({ card: true });
      await sc.wait(1100);
      setCursor((c) => ({ ...c, shown: false }));
      set({ scroll: 0 });
      await sc.wait(900);
      // Send
      await clickAt(sc, setCursor, 1272, 116);
      set({ send: 'busy' });
      await sc.wait(1000);
      set({ send: 'sent', toast: true });
      setCursor((c) => ({ ...c, shown: false }));
      await sc.wait(2600);
      set({ toast: false });
    },
    { reset: () => (setS(START), setCursor(CURSOR_HIDDEN)), finish: () => (setS(DONE), setCursor(CURSOR_HIDDEN)) },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={INVOICE_W} h={INVOICE_H} className="bg-white">
        <div className="absolute inset-0 bg-white text-left" style={{ color: C.ink }}>
          <AppSidebar active="Invoices" />

          {/* Scrolling page content (page coordinates; clipped under the top bar) */}
          <div className="absolute overflow-hidden" style={{ left: 256, top: 70, right: 0, bottom: 0 }}>
            <div className="absolute" style={{ left: -256, top: -70, width: 1440, height: 1300, transform: `translateY(${-s.scroll}px)`, transition: 'transform .8s cubic-bezier(.45,.05,.25,1)' }}>
              {/* Title row */}
              <B x={296} y={100} className="text-[22px] leading-[28px] font-semibold">
                Invoice
              </B>
              <B x={958} y={94} w={118} h={40} className="flex items-center justify-center rounded-[6px] border text-[16px] font-medium" style={{ background: C.soft, borderColor: C.line }}>
                Save
              </B>
              <B x={1084} y={94} w={118} h={40} className="flex items-center justify-center gap-[8px] rounded-[6px] border bg-white text-[16px] font-medium" style={{ borderColor: C.line }}>
                <Eye className="size-[18px]" strokeWidth={1.6} /> Preview
              </B>
              <B
                x={1210}
                y={94}
                w={142}
                h={40}
                className="flex items-center justify-center gap-[8px] rounded-[6px] text-[16px] font-medium text-white transition-[filter] duration-200"
                style={{ background: C.green, filter: s.send === 'busy' ? 'brightness(.92)' : undefined }}
              >
                {s.send === 'busy' ? (
                  <>
                    <Spinner size={16} /> Sending
                  </>
                ) : s.send === 'sent' ? (
                  <>
                    <Check className="size-[18px]" strokeWidth={2.2} /> Sent
                  </>
                ) : (
                  <>
                    Send Invoice <ChevronDown className="size-[18px]" strokeWidth={1.8} />
                  </>
                )}
              </B>
              <B x={1360} y={94} w={40} h={40} className="flex items-center justify-center rounded-[6px] border bg-white" style={{ borderColor: C.line }}>
                <Ellipsis className="size-[20px]" strokeWidth={1.8} />
              </B>
              <B x={296} y={150} w={1104} h={1} style={{ background: C.line }} />

              {/* Invoice document */}
              <B x={296} y={180} w={777} h={1057} className="rounded-[8px] border bg-white" style={{ borderColor: '#E4E7EC' }} />
              <B x={296} y={204} w={777} className="text-center text-[24px] leading-[32px] font-semibold" style={{ color: C.green }}>
                Invoice
              </B>
              <B x={320} y={260} w={40} h={40}>
                <Image src={M.xgenious} alt="" width={80} height={80} className="size-full rounded-[4px]" />
              </B>
              <B x={373} y={258} className="text-[34px] leading-[44px] font-bold tracking-[-0.01em]">
                Xgenious
              </B>
              <B x={320} y={315} className="text-[15px] leading-[22px] font-medium" style={{ color: C.green }}>
                Change Logo
              </B>
              <B x={0} y={256} w={1440} h={40}>
                <Field label="Invoice number :" value="0001" labelRight={906} icon="select" />
              </B>
              <B x={0} y={304} w={1440} h={40}>
                <Field label="Invoice Date :" value="06-08-2025" labelRight={906} icon="date" />
              </B>
              <B x={0} y={352} w={1440} h={40}>
                <Field label="Due Date :" value="20-08-2025" labelRight={906} icon="date" />
              </B>

              {/* Billing */}
              <B x={320} y={412} className="text-[15px] leading-[20px]" style={{ color: C.text }}>
                Billing From:
              </B>
              <B x={320} y={440} w={325} h={148} className="rounded-[6px] border px-[16px] pt-[14px] text-[15px] leading-[24px]" style={{ borderColor: C.line }}>
                <p className="flex items-center justify-between font-semibold">
                  Nurency <Pencil className="size-[16px]" style={{ color: C.muted }} strokeWidth={1.5} />
                </p>
                <p className="mt-[4px]" style={{ color: C.muted }}>
                  mosharaf@gmail.com
                  <br />
                  01914013285
                  <br />
                  <span className="leading-[20px]">
                    Mirpur DOHS, Road No
                    <br />
                    09,Dhaka,Bangladesh
                  </span>
                </p>
              </B>
              <B x={670} y={486}>
                <ArrowRight className="size-[30px]" strokeWidth={1.5} />
              </B>
              <B x={724} y={412} className="text-[15px] leading-[20px]" style={{ color: C.text }}>
                Billing To:
              </B>
              <B x={724} y={440} w={325} h={148} className="rounded-[6px] border text-[15px] leading-[24px] transition-colors duration-300" style={{ borderColor: s.client ? C.line : '#D4D4D8', borderStyle: s.client ? 'solid' : 'dashed' }}>
                <div className="absolute inset-0 flex items-center justify-center gap-[8px] transition-opacity duration-300" style={{ color: C.muted, opacity: s.client ? 0 : 1 }}>
                  <Plus className="size-[18px]" strokeWidth={1.6} /> Select a client
                </div>
                <div className="px-[16px] pt-[14px] transition-all duration-500" style={{ opacity: s.client ? 1 : 0, transform: s.client ? 'none' : 'translateY(6px)' }}>
                  <p className="flex items-center justify-between font-semibold">
                    The Walt Disney Company <Pencil className="size-[16px]" style={{ color: C.muted }} strokeWidth={1.5} />
                  </p>
                  <p className="mt-[4px]" style={{ color: C.muted }}>
                    deanna.curtis@example.com
                    <br />
                    (209) 555-0104
                    <br />
                    <span className="leading-[20px]">
                      4517 Washington Ave. Manchester,
                      <br />
                      Kentucky 39495
                    </span>
                  </p>
                </div>
              </B>

              {/* Items */}
              <B x={320} y={628} w={729} h={38} className="flex items-center rounded-[6px] text-[15px] font-medium" style={{ background: C.soft }}>
                <span className="absolute left-[16px]">Item Name</span>
                <span className="absolute left-[319px]">Qty</span>
                <span className="absolute left-[389px]">Rate</span>
                <span className="absolute left-[499px]">Tax</span>
                <span className="absolute left-[589px]">Amount</span>
              </B>
              <B x={320} y={682} w={271} h={72} className="rounded-[4px] border px-[8px] pt-[7px]" style={{ borderColor: s.typing === 'item' ? C.green : C.line }}>
                <p className="text-[15px] leading-[22px] font-medium">
                  {s.item || <span style={{ color: C.faint }}>{s.typing === 'item' ? '' : 'Item name'}</span>}
                  <Caret on={s.typing === 'item'} />
                </p>
                <p className="text-[13px] leading-[16px] transition-opacity duration-500" style={{ color: C.muted, opacity: s.desc ? 1 : 0 }}>
                  Modernize your site and preview it with an interactive prototype.
                </p>
              </B>
              <B x={634} y={682} w={385} h={56} className="flex rounded-[4px] border text-[15px]" style={{ borderColor: C.line }}>
                {[
                  { w: 71, v: s.qty, k: 'qty' },
                  { w: 110, v: s.rate, k: 'rate' },
                  { w: 90, v: s.tax, k: 'tax' },
                ].map((cell) => (
                  <span
                    key={cell.k}
                    className="flex items-center border-r pl-[18px]"
                    style={{ width: cell.w, borderColor: C.line, color: C.muted, boxShadow: s.typing === cell.k ? `inset 0 0 0 1.5px ${C.green}` : undefined }}
                  >
                    {cell.v}
                    <Caret on={s.typing === cell.k} />
                  </span>
                ))}
                <span className="flex flex-1 items-center pl-[14px] transition-colors duration-500" style={{ color: s.amount ? C.muted : C.faint, background: s.amount ? undefined : 'transparent' }}>
                  {s.amount ? '$550,00' : '$0,00'}
                </span>
              </B>
              <B x={1034} y={702}>
                <X className="size-[16px]" style={{ color: C.muted }} strokeWidth={1.5} />
              </B>
              <B x={320} y={771} w={729} h={1} style={{ background: C.line }} />
              <B x={322} y={787} className="flex items-center gap-[6px] text-[15px] font-semibold" style={{ color: C.green }}>
                <Plus className="size-[17px]" strokeWidth={2} /> Add Item
              </B>

              {/* Totals */}
              {[
                { y: 846, l: 'Subtotal:', v: s.amount ? '$550,000' : '$0' },
                { y: 882, l: 'Tax (%)', v: s.amount ? '$50' : '$0' },
                { y: 918, l: 'Discount (%)', v: '- $10' },
              ].map((r) => (
                <B key={r.l} x={780} y={r.y} w={272} h={36} className="flex items-center justify-between border-b text-[15px]" style={{ borderColor: C.line }}>
                  <span style={{ color: C.muted }}>{r.l}</span>
                  <span className="font-medium">{r.v}</span>
                </B>
              ))}
              <B x={780} y={972} w={272} h={36} className="flex items-center justify-between rounded-[6px] px-[16px] text-[15px] font-semibold" style={{ background: C.soft }}>
                <span>Total:</span>
                <span>{s.amount ? '$540,000' : '$0'}</span>
              </B>

              {/* Settings panel */}
              <B x={1097} y={180} w={303} h={1055} className="rounded-[8px] border" style={{ background: C.soft, borderColor: C.line }} />
              <B x={1097} y={180} w={303} h={37} className="flex items-center border-b px-[16px] text-[15px] font-semibold" style={{ borderColor: C.line }}>
                Invoice
              </B>
              <B x={1113} y={238} className="text-[15px] font-medium">
                Theme Color
              </B>
              {SWATCHES.map((c, i) => (
                <B key={i} x={1113 + i * 42} y={266} w={32} h={32} className="flex items-center justify-center rounded-[6px] transition-transform duration-200" style={{ background: c, transform: s.swatch === i ? 'scale(1.06)' : undefined }}>
                  {s.swatch === i && <Check className="size-[18px] text-white" strokeWidth={2.4} />}
                </B>
              ))}
              <B x={1113} y={309} className="text-[15px] font-medium" style={{ color: C.green }}>
                Customs Color
              </B>
              <B x={1113} y={354} className="text-[15px] font-medium">
                Currency
              </B>
              <B x={1113} y={382} w={271} h={40} className="flex items-center gap-[12px] rounded-[6px] border bg-white px-[14px] text-[15px]" style={{ borderColor: C.line }}>
                <Image src={M.flagUs} alt="" width={64} height={44} className="h-[20px] w-[30px]" />
                <span className="flex-1">(USD)</span>
                <ChevronDown className="size-[16px]" strokeWidth={1.6} />
              </B>
              {[
                { y: 438, l: 'Tax Type', v: 'Percent' },
                { y: 522, l: 'Discount', v: 'Fixed' },
              ].map((r) => (
                <div key={r.l}>
                  <B x={1113} y={r.y} className="text-[15px] font-medium">
                    {r.l}
                  </B>
                  <B x={1113} y={r.y + 28} w={271} h={40} className="flex items-center justify-between rounded-[6px] border px-[14px] text-[15px]" style={{ borderColor: C.line, color: C.muted, background: C.soft }}>
                    {r.v}
                    <ChevronDown className="size-[16px]" strokeWidth={1.6} />
                  </B>
                </div>
              ))}
              <B x={1113} y={614} className="text-[15px] font-semibold">
                Payment Method
              </B>
              <B x={1113} y={650} className="text-[15px]">
                Choose How You Pay?
              </B>
              {[
                { x: 1113, w: 122, l: 'Full Amount', on: true },
                { x: 1243, w: 141, l: 'Partial Amount', on: false },
              ].map((o) => (
                <B key={o.l} x={o.x} y={678} w={o.w} h={40} className="flex items-center gap-[8px] rounded-[6px] border bg-white px-[10px] text-[15px]" style={{ borderColor: C.line, color: C.muted }}>
                  <span className="flex size-[16px] items-center justify-center rounded-full border" style={{ borderColor: o.on ? C.green : '#D4D4D8' }}>
                    {o.on && <span className="size-[8px] rounded-full" style={{ background: C.green }} />}
                  </span>
                  {o.l}
                </B>
              ))}
              <B x={1113} y={726} w={271} className="flex justify-between text-[15px] font-semibold">
                <span>Total</span>
                <span>$540,00</span>
              </B>
              <B x={1113} y={762} className="text-[15px]">
                Choose Payment Method
              </B>
              {[
                { y: 790, l: 'Pay with Card', logo: M.stripe, lw: 47, lh: 24, on: s.card },
                { y: 838, l: 'Pay with Paypal', logo: M.paypal, lw: 22, lh: 24, on: false },
                { y: 886, l: 'Pay with Bank', logo: M.bank, lw: 22, lh: 24, on: false },
              ].map((o) => (
                <B
                  key={o.l}
                  x={1113}
                  y={o.y}
                  w={271}
                  h={40}
                  className="flex items-center gap-[10px] rounded-[6px] border bg-white px-[12px] text-[15px] transition-colors duration-300"
                  style={{ borderColor: o.on ? C.green : C.line, color: C.muted }}
                >
                  <span className="flex size-[16px] items-center justify-center rounded-full border" style={{ borderColor: o.on ? C.green : '#D4D4D8' }}>
                    <span className="size-[8px] rounded-full transition-transform duration-300" style={{ background: C.green, transform: o.on ? 'scale(1)' : 'scale(0)' }} />
                  </span>
                  <span className="flex-1">{o.l}</span>
                  <Image src={o.logo} alt="" width={o.lw * 2} height={o.lh * 2} style={{ width: o.lw, height: o.lh }} />
                </B>
              ))}
              <B x={1113} y={942} w={271} className="flex items-center justify-between text-[15px] font-medium">
                Requiring Payment
                <span className="relative h-[20px] w-[36px] rounded-full" style={{ background: C.green }}>
                  <span className="absolute top-[2px] right-[2px] size-[16px] rounded-full bg-white" />
                </span>
              </B>
              <B x={1113} y={978} className="text-[15px] font-medium">
                Requiring Payment type
              </B>
              <B x={1113} y={1006} w={271} h={40} className="flex items-center justify-between rounded-[6px] border px-[14px] text-[15px]" style={{ borderColor: C.line, color: C.muted, background: C.soft }}>
                Weekly
                <ChevronDown className="size-[16px]" strokeWidth={1.6} />
              </B>
            </div>
          </div>

          <AppTopbar crumbs={['Home', 'Invoice', 'Invoice Template']} />

          {/* Sent confirmation */}
          <div
            className="absolute flex items-center gap-[12px] rounded-[10px] border bg-white py-[12px] pr-[22px] pl-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-500"
            style={{ right: 40, top: 150, borderColor: C.line, opacity: s.toast ? 1 : 0, transform: s.toast ? 'none' : 'translateY(-10px)' }}
          >
            <CircleCheck className="size-[26px]" style={{ color: C.green }} strokeWidth={1.8} />
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Invoice sent</span>
              <span className="text-[13px]" style={{ color: C.muted }}>
                to deanna.curtis@example.com
              </span>
            </span>
          </div>

          <Cursor state={cursor} size={28} />
        </div>
      </ScaleFrame>
    </div>
  );
}
