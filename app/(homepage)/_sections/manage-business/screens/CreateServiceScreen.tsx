'use client';

import { CheckCircle2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, T, Toast } from '../../../_mockups/app/ui';
import ServicePage, { SVC, SVC_DONE, SVC_START, type ServiceState } from '../../../_mockups/app/Service';

const W = 960;
const H = 742;

/**
 * "Publish Services": the app's Create Service page. The name, category and description are
 * filled in, a cover is added, the page scrolls to the package price, the checklist turns
 * green and the service is published.
 */
export default function CreateServiceScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ServiceState>(SVC_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState(false);
  const set = (p: Partial<ServiceState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await clickOn(k, root, setCur, 'name');
      set({ focus: 'name' });
      await k.type((v) => set({ name: v }), SVC.name, 38);
      await k.wait(250);
      await clickOn(k, root, setCur, 'category');
      set({ focus: 'category' });
      await k.wait(450);
      set({ category: SVC.category, focus: '' });
      await clickOn(k, root, setCur, 'desc');
      set({ focus: 'desc' });
      await k.type((v) => set({ desc: v }), SVC.desc, 16);
      set({ focus: '' });
      await k.wait(200);
      await clickOn(k, root, setCur, 'cover');
      await k.wait(350);
      set({ cover: true });
      await k.wait(600);
      set({ scroll: true });
      await k.wait(850);
      await clickOn(k, root, setCur, 'price');
      set({ focus: 'price' });
      await k.type((v) => set({ price: v }), SVC.price, 110);
      set({ focus: '' });
      await k.wait(700);
      await clickOn(k, root, setCur, 'publish');
      set({ publishing: true });
      await k.wait(1000);
      set({ publishing: false, published: true });
      setToast(true);
      await k.wait(800);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(SVC_START);
        setCur(CURSOR_HIDDEN);
        setToast(false);
      },
      finish: () => {
        setS(SVC_DONE);
        setToast(false);
      },
      loopDelay: 600,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="portal" crumbs={['Services', 'Create']}>
          <ServicePage s={s} />
        </AppShell>
        <Toast on={toast} style={{ right: 24, bottom: 24 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Service published to your client portal
        </Toast>
        <Cursor state={cur} size={30} />
      </ScaleFrame>
    </div>
  );
}
