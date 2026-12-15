'use client';

import { PartyPopper } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, Confetti, T, Toast } from '../../../_mockups/app/ui';
import { BRIEF, ContactDetail, DETAIL_DONE, DETAIL_START, type DetailState } from '../../../_mockups/app/Contacts';

const W = 1440;
const H = 667;

/**
 * "Close More Clients": a lead's contact page. Taspi writes a brief with insights and the next
 * best action, the proposal goes out, it is accepted and the lead becomes a client.
 */
export default function LeadTimelineScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<DetailState>(DETAIL_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState(false);
  const [party, setParty] = useState(false);
  const set = (p: Partial<DetailState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'brief');
      set({ briefing: true });
      await k.wait(1500);
      set({ briefing: false });
      await k.type((v) => set({ brief: v }), BRIEF, 14);
      for (let i = 1; i <= 3; i++) {
        await k.wait(380);
        set({ insights: i });
      }
      await k.wait(500);
      set({ action: true });
      await k.wait(900);
      await clickOn(k, root, setCur, 'send-proposal');
      set({ sendPressed: true, steps: 2 });
      await k.wait(200);
      set({ sendPressed: false, feed: 1 });
      await k.wait(1200);
      setCur((c) => ({ ...c, shown: false }));
      set({ feed: 2, steps: 3 });
      await k.wait(1300);
      set({ feed: 3, won: true });
      setParty(true);
      setToast(true);
      await k.wait(2200);
      setParty(false);
      await k.wait(1800);
    },
    {
      reset: () => {
        setS({ ...DETAIL_START, steps: 1 });
        setCur(CURSOR_HIDDEN);
        setToast(false);
        setParty(false);
      },
      finish: () => {
        setS(DETAIL_DONE);
        setToast(false);
      },
      loopDelay: 500,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['Contacts', 'Nathan Hall']}>
          <ContactDetail s={s} height={H - 72} />
        </AppShell>
        <Confetti on={party} x="46%" y="36%" />
        <Toast on={toast} style={{ left: '50%', bottom: 22, marginLeft: -170 }}>
          <PartyPopper className="size-[18px]" style={{ color: T.amber }} strokeWidth={2} />
          Deal won · Nathan Hall is now a client
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
