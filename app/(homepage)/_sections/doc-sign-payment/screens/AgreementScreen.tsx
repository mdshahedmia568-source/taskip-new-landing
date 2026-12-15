'use client';

import { CheckCircle2, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, T, Toast } from '../../../_mockups/app/ui';
import DocumentPage, { AGR_DONE, AGR_START, type AgreementState } from '../../../_mockups/app/DocumentPage';

const W = 1440;
const H = 804;

/**
 * "Agreements with Doc & Sign": the statement of work in the document editor is shared with
 * the client for signature; Olivia opens it and signs, and the signer card fills in.
 */
export default function AgreementScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<AgreementState>(AGR_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState<'' | 'sent' | 'signed'>('');
  const set = (p: Partial<AgreementState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'share');
      set({ sharePressed: true });
      await k.wait(160);
      set({ sharePressed: false, dialog: true });
      await k.wait(600);
      await clickOn(k, root, setCur, 'pick');
      set({ picked: true });
      await k.wait(400);
      await clickOn(k, root, setCur, 'toggle', { travel: 550 });
      set({ sign: true });
      await k.wait(500);
      await clickOn(k, root, setCur, 'send-sign', { travel: 550 });
      set({ sendPressed: true });
      await k.wait(900);
      set({ sendPressed: false, dialog: false, sent: true });
      setToast('sent');
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(1800);
      setToast('');
      set({ viewed: true });
      await k.wait(1300);
      set({ signing: true });
      await k.wait(1600);
      set({ signed: true });
      setToast('signed');
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(AGR_START);
        setCur(CURSOR_HIDDEN);
        setToast('');
      },
      finish: () => {
        setS(AGR_DONE);
        setToast('');
      },
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Documents', 'SOW: E-commerce Build']}>
          <DocumentPage s={s} />
        </AppShell>
        <Toast on={toast === 'sent'} style={{ right: 28, bottom: 28 }}>
          <Send className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />
          Sent to Olivia Brooks for signature
        </Toast>
        <Toast on={toast === 'signed'} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Olivia Brooks signed the agreement
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
