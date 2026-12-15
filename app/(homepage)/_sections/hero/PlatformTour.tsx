'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, at, clickOn, useScript, type CursorState } from '../../_mockups/kit';
import { AppShell, MENU } from '../../_mockups/app/ui';
import DashboardContent from '../../_mockups/app/Dashboard';
import { Board, COL_W, DEALS, DealCard, DealsHeader, START } from '../../_mockups/app/Deals';
import { ProjectHeader, ProjectTabs, TaskBoard, TASK_START } from '../../_mockups/app/Project';
import { InvoiceBar, InvoiceDoc, ITEMS } from '../../_mockups/app/Invoice';

const W = 1440;
const H = 860;
const WEB = DEALS.find((d) => d.id === 'web')!;

type Page = 'dashboard' | 'deals' | 'project' | 'invoice';
type State = {
  page: Page;
  active: string;
  open?: keyof typeof MENU;
  drawn: boolean;
  deals: Record<string, number>;
  hide?: string;
  hl?: number;
  drag: { x: number; y: number; on: boolean; lifted: boolean };
  tasks: Record<string, number>;
  menu?: string;
  hover?: number;
  flash?: string;
  progress: number;
  paid: boolean;
};
const START_STATE: State = {
  page: 'dashboard',
  active: 'Dashboard',
  drawn: false,
  deals: START,
  drag: { x: 0, y: 0, on: false, lifted: false },
  tasks: TASK_START,
  progress: 67,
  paid: false,
};
const DONE_STATE: State = { ...START_STATE, drawn: true };

const CRUMBS: Record<Page, string[]> = { dashboard: [], deals: ['Deals'], project: ['Projects', 'Website redesign'], invoice: ['Invoices', 'INV-1048'] };

function PageIn({ children }: { children: ReactNode }) {
  return <div style={{ animation: 'tour-in .45s ease both' }}>{children}</div>;
}

/**
 * Hero "All in one Platform" tab: a guided tour of the redesigned app. The dashboard charts draw
 * in, then the cursor opens Deals (drags a deal to the next stage), Projects (moves a task to
 * Done) and Invoices (the invoice gets paid), and loops.
 */
export default function PlatformTour() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(DONE_STATE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<State>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      set({ drawn: true });
      await k.wait(2600);

      // Deals
      await clickOn(k, root, setCur, 'sec-crm');
      set({ open: 'crm' });
      await k.wait(650);
      await clickOn(k, root, setCur, 'menu-Deals', { travel: 500 });
      set({ page: 'deals', active: 'Deals' });
      await k.wait(1000);
      const from = at(root, 'deal-web');
      setCur({ x: from.x, y: from.y, down: false, shown: true });
      await k.wait(700);
      setCur({ x: from.x, y: from.y, down: true, shown: true });
      set({ hide: 'web', drag: { x: from.x - (COL_W - 16) / 2, y: from.y - 52, on: true, lifted: false } });
      await k.wait(60);
      setS((o) => ({ ...o, drag: { ...o.drag, lifted: true } }));
      await k.wait(250);
      const col = at(root, 'col-2');
      set({ hl: 2, drag: { x: col.x - (COL_W - 16) / 2, y: from.y - 52, on: true, lifted: true } });
      setCur({ x: col.x, y: from.y, down: true, shown: true });
      await k.wait(800);
      setCur({ x: col.x, y: from.y, down: false, shown: true });
      setS((o) => ({ ...o, deals: { ...o.deals, web: 2 }, hide: undefined, hl: undefined, drag: { ...o.drag, on: false, lifted: false } }));
      await k.wait(1100);

      // Projects
      await clickOn(k, root, setCur, 'menu-Projects');
      set({ page: 'project', active: 'Projects' });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'status-t5');
      set({ menu: 't5' });
      await k.wait(350);
      await clickOn(k, root, setCur, 'opt-3', { travel: 450 });
      set({ hover: 3 });
      await k.wait(150);
      setS((o) => ({ ...o, menu: undefined, hover: undefined, tasks: { ...o.tasks, t5: 3 }, flash: 't5', progress: 78 }));
      await k.wait(1400);
      set({ flash: undefined });

      // Invoices
      await clickOn(k, root, setCur, 'sec-docs');
      set({ open: 'docs' });
      await k.wait(700);
      await clickOn(k, root, setCur, 'menu-Invoices', { travel: 500 });
      set({ page: 'invoice', active: 'Invoices' });
      await k.wait(1200);
      setCur((c) => ({ ...c, shown: false }));
      set({ paid: true });
      await k.wait(2800);
    },
    {
      reset: () => {
        setS(START_STATE);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(DONE_STATE),
      loopDelay: 300,
    },
  );

  return (
    <div ref={ref}>
      <style>{`@keyframes tour-in { from { opacity: 0; transform: translateY(8px) } }`}</style>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} nav="menu" menuActive={s.active} open={s.open} crumbs={CRUMBS[s.page]}>
          {s.page === 'dashboard' && (
            <PageIn key="d">
              <DashboardContent drawn={s.drawn} />
            </PageIn>
          )}
          {s.page === 'deals' && (
            <PageIn key="de">
              <div className="px-[24px] pt-[20px]">
                <DealsHeader />
                <div className="mt-[14px]">
                  <Board place={s.deals} hide={s.hide} highlight={s.hl} height={570} />
                </div>
              </div>
            </PageIn>
          )}
          {s.page === 'project' && (
            <PageIn key="p">
              <div className="px-[24px] pt-[20px]">
                <ProjectHeader progress={s.progress} status="Working" />
                <div className="mt-[14px]">
                  <ProjectTabs active="Tasks" />
                </div>
                <div className="mt-[12px]">
                  <TaskBoard place={s.tasks} recent={['t5']} height={560} menuFor={s.menu} hover={s.hover} flash={s.flash} />
                </div>
              </div>
            </PageIn>
          )}
          {s.page === 'invoice' && (
            <PageIn key="i">
              <div className="px-[24px] pt-[16px]">
                <InvoiceBar mode="view" status={s.paid ? 'Paid' : 'Sent'} />
                <div className="mt-[16px] flex justify-center">
                  <InvoiceDoc rows={ITEMS.map((item) => ({ item, on: true }))} stamp={s.paid} />
                </div>
              </div>
            </PageIn>
          )}
        </AppShell>
        {s.drag.on && (
          <div className="absolute top-0 left-0 z-40" style={{ width: COL_W - 16, transform: `translate(${s.drag.x}px, ${s.drag.y}px)`, transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)' }}>
            <DealCard d={WEB} lifted={s.drag.lifted} />
          </div>
        )}
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
