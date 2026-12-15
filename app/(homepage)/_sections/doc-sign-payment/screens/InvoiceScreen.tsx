'use client';

import { Briefcase, Mail, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, Btn, T, Toast, rise } from '../../../_mockups/app/ui';
import { EditorPanel, InvoiceBar, InvoiceDoc, ITEMS, type Row } from '../../../_mockups/app/Invoice';

const W = 1440;
const H = 804;

type State = {
  rows: Row[];
  add: boolean;
  services: boolean; // "From Services" pressed / menu open
  hoverSvc: boolean;
  saving: boolean;
  saved: boolean;
  dialog: boolean;
  sendPressed: boolean;
};
const DONE: State = { rows: ITEMS.map((item) => ({ item, on: true })), add: false, services: false, hoverSvc: false, saving: false, saved: true, dialog: false, sendPressed: false };
const START: State = {
  rows: ITEMS.map((item, i) => ({ item, on: i === 0 })),
  add: false,
  services: false,
  hoverSvc: false,
  saving: false,
  saved: false,
  dialog: false,
  sendPressed: false,
};

const SERVICES = [
  { n: 'Hosting & care plan', p: '$150 / month' },
  { n: 'SEO retainer', p: '$1,200 / month' },
  { n: 'Brand strategy workshop', p: '$3,500' },
];

/**
 * "Send Invoice to Clients": the invoice editor. A line is typed in, a service is pulled from
 * the catalog, the invoice is saved and emailed to the client.
 */
export default function InvoiceScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState(false);
  const set = (p: Partial<State>) => setS((o) => ({ ...o, ...p }));
  const row = (i: number, p: Partial<Row>) => setS((o) => ({ ...o, rows: o.rows.map((r, k) => (k === i ? { ...r, ...p } : r)) }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(500);
      await clickOn(k, root, setCur, 'add-item');
      set({ add: true });
      await k.wait(160);
      set({ add: false });
      row(1, { on: true, name: '', price: '0', caret: 'name' });
      await k.wait(550);
      await k.type((v) => row(1, { name: v }), ITEMS[1].name, 34);
      row(1, { caret: 'price', price: '' });
      await k.wait(250);
      await k.type((v) => row(1, { price: v }), '900', 140);
      row(1, { caret: undefined, name: undefined, price: undefined });
      await k.wait(500);
      await clickOn(k, root, setCur, 'from-services');
      set({ services: true });
      await k.wait(450);
      await clickOn(k, root, setCur, 'svc-hosting', { travel: 450 });
      set({ hoverSvc: true });
      await k.wait(200);
      set({ services: false, hoverSvc: false });
      row(2, { on: true });
      await k.wait(900);
      await clickOn(k, root, setCur, 'save');
      set({ saving: true });
      await k.wait(900);
      set({ saving: false, saved: true, dialog: true });
      await k.wait(900);
      await clickOn(k, root, setCur, 'send-invoice');
      set({ sendPressed: true });
      await k.wait(900);
      set({ sendPressed: false, dialog: false });
      setToast(true);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
        setToast(false);
      },
      finish: () => {
        setS(DONE);
        setToast(false);
      },
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Invoices', 'Edit']}>
          <div className="px-[24px] pt-[16px]">
            <InvoiceBar mode="edit" saving={s.saving} saved={s.saved} />
            <div className="relative mt-[16px] flex gap-[24px]">
              <div className="relative flex flex-1 justify-center">
                <div className="relative">
                  <InvoiceDoc editing rows={s.rows} addPressed={s.add} servicesPressed={s.services} />
                  {/* Services menu under "From Services" */}
                  <div
                    className="absolute left-[150px] z-20 w-[290px] rounded-[10px] border bg-white p-[6px]"
                    style={{ top: 420, borderColor: T.line, boxShadow: '0 14px 34px rgba(30,27,22,.18)', ...rise(s.services, 8, 250), pointerEvents: 'none' }}
                  >
                    <p className="px-[8px] pt-[4px] pb-[6px] text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
                      SERVICE CATALOG
                    </p>
                    {SERVICES.map((sv, i) => (
                      <p
                        key={sv.n}
                        data-t={i === 0 ? 'svc-hosting' : undefined}
                        className="flex items-center gap-[8px] rounded-[6px] px-[8px] py-[7px] text-[13px]"
                        style={{ background: i === 0 && s.hoverSvc ? T.blueSoft : undefined }}
                      >
                        <Briefcase className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
                        {sv.n}
                        <span className="ml-auto text-[12px]" style={{ color: T.muted }}>
                          {sv.p}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-[300px] shrink-0">
                <EditorPanel />
              </div>
            </div>
          </div>
        </AppShell>

        {/* Send dialog */}
        <div className="absolute inset-0 transition-opacity duration-300" style={{ background: 'rgba(30,27,22,.28)', opacity: s.dialog ? 1 : 0 }} />
        <div
          className="absolute top-[170px] left-1/2 w-[500px] rounded-[12px] bg-white p-[20px]"
          style={{ boxShadow: '0 24px 60px rgba(30,27,22,.25)', opacity: s.dialog ? 1 : 0, transform: `translateX(-50%) ${s.dialog ? 'scale(1)' : 'scale(.95)'}`, transition: 'opacity .3s ease, transform .3s ease' }}
        >
          <p className="flex items-center gap-[8px] text-[17px] font-semibold">
            <Mail className="size-[17px]" style={{ color: T.blue }} strokeWidth={1.8} /> Send invoice
          </p>
          <div className="mt-[14px] flex flex-col gap-[10px] text-[13px]">
            {[
              ['To', 'Olivia Brooks <olivia@meadowlane.co>'],
              ['Subject', 'Invoice INV-1048 from Brightline Studio'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center gap-[10px] rounded-[6px] border px-[10px] py-[8px]" style={{ borderColor: T.line, background: T.bg }}>
                <span className="w-[56px]" style={{ color: T.muted }}>
                  {k}
                </span>
                {v}
              </div>
            ))}
            <div className="rounded-[6px] border px-[10px] py-[8px] leading-[1.55]" style={{ borderColor: T.line, background: T.bg, color: T.text }}>
              Hi Olivia, here is the invoice for milestone 2 of the e-commerce build. You can pay online by card or PayPal. Thank you!
            </div>
            <p className="flex items-center gap-[6px] text-[12px]" style={{ color: T.muted }}>
              <span className="flex size-[14px] items-center justify-center rounded-[3px]" style={{ background: T.blueHi }}>
                <span className="text-[9px] text-white">✓</span>
              </span>
              Attach PDF · Include online payment link
            </p>
          </div>
          <div className="mt-[16px] flex justify-end gap-[8px]">
            <Btn>Cancel</Btn>
            <Btn t="send-invoice" kind="primary" pressed={s.sendPressed}>
              {s.sendPressed ? <Spinner size={13} /> : <Send className="size-[13px]" strokeWidth={2} />} Send invoice
            </Btn>
          </div>
        </div>

        <Toast on={toast} style={{ right: 28, bottom: 28 }}>
          <Send className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />
          Invoice INV-1048 sent to Olivia Brooks
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
