'use client';

import { ScaleFrame } from '../kit';
import { AppShell } from './ui';
import DashboardContent from './Dashboard';
import { InboxPane, ProjectHeader, ProjectTabs, TaskBoard, TASK_START, type Msg } from './Project';
import DocumentPage, { AGR_DONE } from './DocumentPage';
import { EditorPanel, InvoiceBar, InvoiceDoc, ITEMS } from './Invoice';
import IntegrationsPage from './Integrations';
import MobileDashboard from './Mobile';

/* Still screens of the redesigned app, used where the homepage shows a product picture. */

/** Project Kanban (Built for everyone). 1440 x 1080. */
export function KanbanStill() {
  return (
    <ScaleFrame w={1440} h={1080}>
      <AppShell w={1440} h={1080} active="main" crumbs={['Projects', 'Website redesign']}>
        <div className="px-[24px] pt-[20px]">
          <ProjectHeader progress={67} status="Working" />
          <div className="mt-[14px]">
            <ProjectTabs active="Tasks" />
          </div>
          <div className="mt-[12px]">
            <TaskBoard place={TASK_START} height={820} />
          </div>
        </div>
      </AppShell>
    </ScaleFrame>
  );
}

/** Settings → Integrations. 1440 x 642. */
export function IntegrationsStill() {
  return (
    <ScaleFrame w={1440} h={642}>
      <AppShell w={1440} h={642} active="admin" crumbs={['Settings', 'Integrations']}>
        <IntegrationsPage />
      </AppShell>
    </ScaleFrame>
  );
}

/** Dashboard with the full menu, any height (footer CTA, laptop screen). */
export function DashboardStill({ w = 1440, h, nav = 'menu' }: { w?: number; h: number; nav?: 'menu' | 'rail' }) {
  return (
    <ScaleFrame w={w} h={h}>
      <AppShell w={w} h={h} nav={nav} active="dashboard" menuActive="Dashboard" crumbs={[]}>
        <DashboardContent drawn />
      </AppShell>
    </ScaleFrame>
  );
}

/** Phone dashboard, 390 x 844 points. */
export function MobileStill() {
  return (
    <ScaleFrame w={390} h={844}>
      <MobileDashboard />
    </ScaleFrame>
  );
}

/** Signed statement of work, scrolled to the fees and both signatures. 1440 x 1080. */
export function AgreementStill() {
  return (
    <ScaleFrame w={1440} h={1080}>
      <AppShell w={1440} h={1080} active="docs" crumbs={['Documents', 'SOW: E-commerce Build']}>
        <DocumentPage s={AGR_DONE} docLeft={24} docShift={300} />
      </AppShell>
    </ScaleFrame>
  );
}

const FEEDBACK: Msg[] = [
  { who: 'maya', client: true, t: '10:12 AM', text: 'Love the new campaign visuals! Could we try the hero in our darker green?' },
  { who: 'rafi', t: '10:15 AM', text: 'On it. Here is the darker version, plus the 4:5 cut for Instagram.', file: { name: 'Spring-campaign-hero-v3.png', size: '2.4 MB', img: true } },
  { who: 'maya', client: true, t: '10:17 AM', text: 'Perfect, approved ✅ Let’s schedule it for Monday.' },
];

/** Project inbox with client feedback on creative work. 1440 x 1080. */
export function InboxStill() {
  return (
    <ScaleFrame w={1440} h={1080}>
      <AppShell w={1440} h={1080} active="main" crumbs={['Projects', 'Spring campaign']}>
        <div className="px-[24px] pt-[20px]">
          <ProjectHeader progress={72} status="Working" title="Spring campaign" code="SPC" client="Northwind Studio" dates="02 Dec 2026 – 30 Jan 2027" />
          <div className="mt-[14px]">
            <ProjectTabs active="Inbox" />
          </div>
          <div className="mt-[12px] w-[880px]">
            <InboxPane messages={FEEDBACK.map((m) => ({ m, on: true }))} draft="" height={430} channel="spring-campaign" />
          </div>
        </div>
      </AppShell>
    </ScaleFrame>
  );
}

/** Invoice editor with milestone lines. 1440 x 1080. */
export function InvoiceStill() {
  return (
    <ScaleFrame w={1440} h={1080}>
      <AppShell w={1440} h={1080} active="docs" crumbs={['Invoices', 'Edit']}>
        <div className="px-[24px] pt-[16px]">
          <InvoiceBar mode="edit" saved />
          <div className="mt-[16px] flex gap-[24px]">
            <InvoiceDoc editing rows={ITEMS.map((item) => ({ item, on: true }))} />
            <div className="w-[300px] shrink-0">
              <EditorPanel />
            </div>
          </div>
        </div>
      </AppShell>
    </ScaleFrame>
  );
}

