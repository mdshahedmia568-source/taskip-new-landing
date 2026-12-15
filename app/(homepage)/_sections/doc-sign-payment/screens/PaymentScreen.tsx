'use client';

import { CheckCircle2, CreditCard, Eye, Lock, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { ScaleFrame, Spinner, useScript } from '../../../_mockups/kit';
import { AppShell, Confetti, T, Toast, rise } from '../../../_mockups/app/ui';
import { InvoiceBar, InvoiceDoc, ITEMS } from '../../../_mockups/app/Invoice';

const W = 1440;
const H = 804;

type State = { viewed: boolean; paying: boolean; card: boolean; paid: boolean; party: boolean };
const DONE: State = { viewed: true, paying: false, card: false, paid: true, party: false };
const START: State = { viewed: false, paying: false, card: false, paid: false, party: false };

/**
 * "Get Paid Instantly": the sent invoice. The client opens it and pays by card; the status turns
 * Paid, the stamp lands and the activity log records the payment.
 */
export default function PaymentScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [toast, setToast] = useState(false);
  const set = (p: Partial<State>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      await k.wait(1200);
      set({ viewed: true });
      await k.wait(1200);
      set({ card: true });
      await k.wait(1300);
      set({ paying: true });
      await k.wait(1500);
      set({ paying: false, card: false, paid: true, party: true });
      setToast(true);
      await k.wait(2000);
      set({ party: false });
      await k.wait(2400);
    },
    {
      reset: () => {
        setS(START);
        setToast(false);
      },
      finish: () => {
        setS(DONE);
        setToast(false);
      },
      loopDelay: 400,
    },
  );

  const feed = [
    { on: s.paid, I: CheckCircle2, c: T.green, t: 'Payment received', d: '$9,750.00 via Stripe · just now' },
    { on: s.viewed, I: Eye, c: T.blueHi, t: 'Viewed by Olivia Brooks', d: 'Toronto, CA · just now' },
    { on: true, I: Send, c: T.muted, t: 'Sent to olivia@meadowlane.co', d: 'Today, 9:14 AM' },
    { on: true, I: CheckCircle2, c: T.muted, t: 'Invoice INV-1048 created', d: 'Today, 9:12 AM' },
  ];

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Invoices', 'INV-1048']}>
          <div className="px-[24px] pt-[16px]">
            <InvoiceBar mode="view" status={s.paid ? 'Paid' : 'Sent'} statusPressed={s.paid && s.party} />
            <div className="mt-[16px] flex gap-[24px]">
              <div className="flex flex-1 justify-center">
                <InvoiceDoc rows={ITEMS.map((item) => ({ item, on: true }))} stamp={s.paid} />
              </div>
              <div className="w-[300px] shrink-0">
                <div className="rounded-[8px] border p-[14px]" style={{ borderColor: T.line, background: T.bg }}>
                  <p className="border-b pb-[10px] text-[13.5px] font-medium" style={{ borderColor: T.line }}>
                    Activity
                  </p>
                  <div className="mt-[12px] flex flex-col gap-[12px]">
                    {feed.map((f) => (
                      <div key={f.t} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: f.on ? '1fr' : '0fr' }}>
                        <div className="overflow-hidden">
                          <div className="flex gap-[10px]" style={rise(f.on, 6)}>
                            <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: f.c === T.muted ? T.soft : f.c, color: f.c === T.muted ? T.muted : '#fff' }}>
                              <f.I className="size-[12px]" strokeWidth={2.2} />
                            </span>
                            <div className="text-[12.5px] leading-[1.35]">
                              <p className="font-medium">{f.t}</p>
                              <p className="text-[11.5px]" style={{ color: T.muted }}>
                                {f.d}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-[12px] rounded-[8px] border bg-white p-[14px]" style={{ borderColor: T.line }}>
                  <p className="text-[12px]" style={{ color: T.muted }}>
                    Amount due
                  </p>
                  <p className="text-[24px] font-bold tabular-nums">{s.paid ? '$0.00' : '$9,750.00'}</p>
                  <div className="mt-[8px] h-[6px] overflow-hidden rounded-full" style={{ background: T.soft }}>
                    <div className="h-full rounded-full transition-[width] duration-700" style={{ width: s.paid ? '100%' : '0%', background: T.green }} />
                  </div>
                  <p className="mt-[6px] text-[12px]" style={{ color: s.paid ? '#15803D' : T.muted }}>
                    {s.paid ? 'Paid in full · Dec 15, 2026' : 'Due Dec 29, 2026'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AppShell>

        {/* Client paying, as seen on the client's payment page */}
        <div
          className="absolute bottom-[34px] left-[110px] w-[330px] rounded-[12px] border bg-white p-[16px]"
          style={{ borderColor: T.line, boxShadow: '0 20px 50px rgba(30,27,22,.22)', ...rise(s.card, 18, 400) }}
        >
          <p className="flex items-center gap-[8px] text-[12px] font-semibold tracking-[.04em]" style={{ color: T.muted }}>
            <Lock className="size-[12px]" strokeWidth={2} /> CLIENT PAYMENT PAGE
          </p>
          <p className="mt-[8px] text-[14px] font-semibold">Meadowlane Wellness</p>
          <p className="text-[12.5px]" style={{ color: T.muted }}>
            INV-1048 · Brightline Studio
          </p>
          <div className="mt-[10px] flex items-center gap-[8px] rounded-[8px] border px-[10px] py-[9px] text-[13px]" style={{ borderColor: T.line, background: T.bg }}>
            <CreditCard className="size-[15px]" style={{ color: T.blue }} strokeWidth={1.8} />
            Visa •••• 4242
            <span className="ml-auto text-[12px]" style={{ color: T.muted }}>
              12 / 28
            </span>
          </div>
          <div className="mt-[10px] flex h-[38px] items-center justify-center gap-[8px] rounded-[8px] text-[13.5px] font-semibold text-white" style={{ background: '#635BFF' }}>
            {s.paying ? <Spinner size={14} /> : null}
            {s.paying ? 'Processing…' : 'Pay $9,750.00'}
          </div>
        </div>

        <Confetti on={s.party} x="42%" y="46%" />
        <Toast on={toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Payment received · $9,750.00 from Olivia Brooks
        </Toast>
      </ScaleFrame>
    </div>
  );
}
