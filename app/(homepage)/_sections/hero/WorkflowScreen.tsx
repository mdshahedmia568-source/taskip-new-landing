'use client';

import { Zap } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../_mockups/kit';
import { AppShell, T, Toast } from '../../_mockups/app/ui';
import WorkflowPage, { FLOW_DONE, FLOW_PROMPT, FLOW_START, type FlowState } from '../../_mockups/app/WorkflowPage';

const W = 1440;
const H = 860;

/**
 * Hero "Workflow Automation" tab: the workflow builder. A "Deal stage changed" trigger is picked,
 * Taspi is asked to build the rest, the steps drop onto the canvas and the workflow is published.
 */
export default function WorkflowScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<FlowState>(FLOW_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState(false);
  const set = (p: Partial<FlowState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'trig-Deal stage changed');
      set({ pick: true });
      await k.wait(300);
      set({ trigger: true, pick: false });
      await k.wait(900);
      await clickOn(k, root, setCur, 'taspi');
      set({ taspi: true });
      await k.wait(500);
      await k.type((v) => set({ typed: v }), FLOW_PROMPT, 22);
      await k.wait(250);
      await clickOn(k, root, setCur, 'flow-send', { travel: 450 });
      set({ building: true });
      for (let i = 1; i <= 4; i++) {
        await k.wait(620);
        set({ nodes: i });
      }
      await k.wait(500);
      set({ building: false, taspi: false, typed: '' });
      await k.wait(500);
      await clickOn(k, root, setCur, 'publish');
      set({ publishPressed: true });
      await k.wait(900);
      set({ publishPressed: false, published: true });
      setToast(true);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(FLOW_START);
        setCur(CURSOR_HIDDEN);
        setToast(false);
      },
      finish: () => {
        setS(FLOW_DONE);
        setToast(false);
      },
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="admin" crumbs={['Workflows', 'Deal won → client onboarding']}>
          <WorkflowPage s={s} />
        </AppShell>
        <Toast on={toast} style={{ right: 260, bottom: 80 }}>
          <Zap className="size-[16px]" style={{ color: T.green }} strokeWidth={2} />
          Workflow published · runs on every won deal
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
