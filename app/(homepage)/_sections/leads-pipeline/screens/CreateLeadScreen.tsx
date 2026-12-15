'use client';

import { CheckCircle2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, T, Toast } from '../../../_mockups/app/ui';
import { ContactsList, NewContactSheet, SHEET_EMPTY, type SheetState } from '../../../_mockups/app/Contacts';

const W = 960;
const H = 566;

const FILL = { first: 'Olivia', last: 'Brooks', email: 'olivia@meadowlane.co', phone: '416 555 0182', company: 'Meadowlane' };

/**
 * "Capture Your Leads": the Contacts page. "Add contact" opens the New contact sheet, the form is
 * filled in, and the new lead lands at the top of the list.
 */
export default function CreateLeadScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState(true);
  const [flash, setFlash] = useState(false);
  const [press, setPress] = useState(false);
  const [f, setF] = useState<SheetState>(SHEET_EMPTY);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState(false);
  const set = (p: Partial<SheetState>) => setF((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(500);
      await clickOn(k, root, setCur, 'add-contact');
      setPress(true);
      await k.wait(160);
      setPress(false);
      setOpen(true);
      await k.wait(650);
      for (const key of ['first', 'last', 'email', 'phone'] as const) {
        await clickOn(k, root, setCur, key, { travel: 480, dx: -40 });
        set({ focus: key });
        await k.type((v) => set({ [key]: v }), FILL[key], key === 'email' ? 30 : 55);
        await k.wait(150);
      }
      await clickOn(k, root, setCur, 'company', { travel: 480 });
      set({ focus: 'company' });
      await k.wait(450);
      set({ company: FILL.company, focus: '' });
      await k.wait(350);
      await clickOn(k, root, setCur, 'create');
      set({ pressCreate: true });
      await k.wait(800);
      setOpen(false);
      setFresh(true);
      setFlash(true);
      setToast(true);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(1600);
      setFlash(false);
      await k.wait(2400);
    },
    {
      reset: () => {
        setOpen(false);
        setFresh(false);
        setFlash(false);
        setF(SHEET_EMPTY);
        setCur(CURSOR_HIDDEN);
        setToast(false);
      },
      finish: () => {
        setOpen(false);
        setFresh(true);
        setToast(false);
      },
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['Contacts']}>
          <ContactsList fresh={fresh} flash={flash} pressAdd={press} />
        </AppShell>
        <div className="absolute inset-0 transition-opacity duration-300" style={{ background: 'rgba(30,27,22,.28)', opacity: open ? 1 : 0, pointerEvents: 'none' }} />
        <div className="absolute inset-0 transition-transform duration-500 ease-out" style={{ transform: open ? 'none' : 'translateX(440px)' }}>
          <NewContactSheet s={f} height={H} />
        </div>
        <Toast on={toast} style={{ left: 96, bottom: 18 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Olivia Brooks added as a lead
        </Toast>
        <Cursor state={cur} size={28} />
      </ScaleFrame>
    </div>
  );
}
