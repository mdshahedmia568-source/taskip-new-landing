'use client';

import { useRef, useState } from 'react';
import { Bookmark, CalendarDays, ChevronDown, ChevronRight, Download, PanelLeft, Search } from 'lucide-react';
import { ScaleFrame, useScript } from '../../(homepage)/_mockups/kit';
import { AppShell, T } from '../../(homepage)/_mockups/app/ui';

/*
 * Reports & Analytics: the report library on the left (Finance open, the other groups folded)
 * and the selected report: KPI tiles, a chart and a breakdown row. Bars grow and the figures
 * count up when the screen comes into view.
 */

export type ReportConfig = {
  group: string;
  items: string[];
  item: string;
  range: string;
  kpis: { label: string; value: number; prefix?: string; suffix?: string }[];
  chart: { title: string; legend: [string, string]; bars: [number, number][]; labels: string[] };
  breakdown: { title: string; cards: { label: string; value: string; sub: string }[] };
};

const GROUPS = ['FINANCE', 'INVOICE', 'PROJECTS', 'LEADS', 'DEALS', 'CLIENTS', 'SERVICE CATALOG', 'SUPPORT', 'MEETINGS', 'EMAILS INBOX', 'WHATSAPP'];

export const REPORTS: Record<'revenue' | 'projects' | 'workload' | 'services', ReportConfig> = {
  revenue: {
    group: 'FINANCE',
    items: ['Revenue Summary', 'Invoice Summary', 'Recurring Revenue (MRR/ARR)', 'Payment Gateway Performance', 'Tax Report', 'Quotation / Estimate Funnel', 'Outstanding Invoices', 'Cash Flow'],
    item: 'Revenue Summary',
    range: '2026-07-01 → 2026-12-31',
    kpis: [
      { label: 'Total revenue', value: 84250, prefix: '$' },
      { label: 'Invoice revenue', value: 61900, prefix: '$' },
      { label: 'Service revenue', value: 22350, prefix: '$' },
      { label: 'Outstanding', value: 9600, prefix: '$' },
    ],
    chart: { title: 'Revenue by month', legend: ['Invoices', 'Services'], bars: [[52, 18], [60, 22], [48, 26], [70, 30], [66, 34], [82, 38]], labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    breakdown: {
      title: 'Overdue Aging',
      cards: [
        { label: '0–30 days', value: '3 Invoices', sub: '$4,200.00' },
        { label: '30–60 days', value: '2 Invoices', sub: '$3,000.00' },
        { label: '60–90 days', value: '1 Invoice', sub: '$2,400.00' },
        { label: '90+ days', value: '0 Invoices', sub: '$0.00' },
      ],
    },
  },
  projects: {
    group: 'PROJECTS',
    items: ['Project Health', 'Project Status', 'Budget vs Actual', 'Project Profitability', 'Overdue Tasks'],
    item: 'Project Health',
    range: 'This quarter',
    kpis: [
      { label: 'Active projects', value: 24 },
      { label: 'On track', value: 19 },
      { label: 'At risk', value: 4 },
      { label: 'Avg. margin', value: 38, suffix: '%' },
    ],
    chart: { title: 'Planned vs actual hours', legend: ['Planned', 'Actual'], bars: [[60, 54], [72, 80], [50, 46], [66, 62], [80, 92], [58, 55]], labels: ['Acme', 'Orbit', 'Peak', 'Nova', 'Fieldstone', 'Meadow'] },
    breakdown: {
      title: 'Health breakdown',
      cards: [
        { label: 'On track', value: '19 Projects', sub: '79% of active' },
        { label: 'At risk', value: '4 Projects', sub: 'Over 90% of budget' },
        { label: 'Off track', value: '1 Project', sub: 'Past due date' },
        { label: 'Completed', value: '11 Projects', sub: 'This quarter' },
      ],
    },
  },
  workload: {
    group: 'PROJECTS',
    items: ['Project Health', 'Team Workload', 'Time Logged', 'Billable Utilization', 'Overdue Tasks'],
    item: 'Team Workload',
    range: 'This week',
    kpis: [
      { label: 'Hours logged', value: 186 },
      { label: 'Billable', value: 152 },
      { label: 'Utilization', value: 82, suffix: '%' },
      { label: 'Open tasks', value: 47 },
    ],
    chart: { title: 'Hours by team member', legend: ['Billable', 'Non-billable'], bars: [[62, 8], [70, 6], [54, 12], [76, 4], [40, 18], [66, 10]], labels: ['Noah', 'Maya', 'Daniel', 'Lina', 'Kai', 'Irene'] },
    breakdown: {
      title: 'Capacity this week',
      cards: [
        { label: 'Over capacity', value: '1 Member', sub: 'Lina · 44h' },
        { label: 'Healthy', value: '4 Members', sub: '30–40h' },
        { label: 'Available', value: '1 Member', sub: 'Kai · 22h' },
        { label: 'Time off', value: '0 Members', sub: 'This week' },
      ],
    },
  },
  services: {
    group: 'SERVICE CATALOG',
    items: ['Service Sales', 'Top Services', 'Orders by Status', 'Add-on Revenue'],
    item: 'Service Sales',
    range: 'Last 6 months',
    kpis: [
      { label: 'Orders', value: 128 },
      { label: 'Service revenue', value: 22350, prefix: '$' },
      { label: 'Avg. order', value: 175, prefix: '$' },
      { label: 'Repeat buyers', value: 41, suffix: '%' },
    ],
    chart: { title: 'Orders by month', legend: ['Orders', 'Add-ons'], bars: [[40, 12], [48, 14], [52, 20], [64, 22], [58, 26], [74, 30]], labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    breakdown: {
      title: 'Top services',
      cards: [
        { label: 'SEO audit', value: '38 Orders', sub: '$7,600.00' },
        { label: 'Logo design', value: '27 Orders', sub: '$5,400.00' },
        { label: 'Landing page', value: '19 Orders', sub: '$5,700.00' },
        { label: 'Monthly care', value: '12 Orders', sub: '$3,600.00' },
      ],
    },
  },
};

const num = (v: number, p = '', s = '') => p + Math.round(v).toLocaleString('en-US') + s;

export default function ReportsScreen({ report, w = 1200, h = 770 }: { report: keyof typeof REPORTS; w?: number; h?: number }) {
  const cfg = REPORTS[report];
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(1);

  useScript(
    ref,
    async (k) => {
      for (let i = 1; i <= 30; i++) {
        setT(i / 30);
        await k.wait(35);
      }
      await k.wait(5200);
    },
    { reset: () => setT(0), finish: () => setT(1), loopDelay: 400 },
  );

  const ease = 1 - Math.pow(1 - t, 3);
  const max = Math.max(...cfg.chart.bars.map(([a, b]) => Math.max(a, b)));

  return (
    <div ref={ref} className="crm-theme">
      <ScaleFrame w={w} h={h}>
        <AppShell w={w} h={h} active="admin" crumbs={['Reports']}>
          <div className="absolute inset-0 flex">
            <aside className="w-[220px] shrink-0 border-r px-[12px] pt-[14px]" style={{ borderColor: T.line, background: '#F6F5F2' }}>
              <div className="flex items-center justify-between px-[2px]">
                <span className="text-[14px] font-semibold">Reports</span>
                <PanelLeft className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
              </div>
              <div className="mt-[10px] flex h-[32px] items-center gap-[7px] rounded-[6px] border bg-white px-[9px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
                <Search className="size-[13px]" strokeWidth={1.8} /> Search reports...
              </div>
              <div className="mt-[12px]">
                {GROUPS.map((g) => {
                  const open = g === cfg.group;
                  return (
                    <div key={g}>
                      <p className="flex items-center px-[4px] py-[6px] text-[11.5px] font-medium tracking-[.04em]" style={{ color: T.text }}>
                        {g}
                        {open ? <ChevronDown className="ml-auto size-[12px]" strokeWidth={1.8} /> : <ChevronRight className="ml-auto size-[12px]" strokeWidth={1.8} />}
                      </p>
                      {open &&
                        cfg.items.map((it) => (
                          <p key={it} className="truncate rounded-[5px] px-[8px] py-[5px] text-[12.5px]" style={it === cfg.item ? { background: 'var(--app-pri-soft, #EAF1FE)', color: T.blueText, fontWeight: 500 } : { color: T.text }}>
                            {it}
                          </p>
                        ))}
                    </div>
                  );
                })}
              </div>
            </aside>

            <div className="flex-1 px-[22px] pt-[16px]">
              <div className="flex items-start">
                <div>
                  <p className="text-[15px] font-semibold">{cfg.item}</p>
                  <p className="mt-[2px] text-[12px]" style={{ color: T.muted }}>{cfg.range}</p>
                </div>
                <span className="ml-auto flex gap-[8px] text-[12.5px]">
                  {[
                    [CalendarDays, 'This Month'],
                    [Bookmark, 'Save'],
                    [Download, 'Export CSV'],
                  ].map(([I, l]) => {
                    const Icon = I as typeof Download;
                    return (
                      <span key={l as string} className="flex h-[30px] items-center gap-[6px] rounded-[6px] border bg-white px-[10px]" style={{ borderColor: T.line }}>
                        <Icon className="size-[13px]" strokeWidth={1.8} /> {l as string}
                      </span>
                    );
                  })}
                </span>
              </div>

              <div className="mt-[14px] grid grid-cols-4 gap-[10px]">
                {cfg.kpis.map((k) => (
                  <div key={k.label} className="rounded-[8px] border bg-white px-[12px] py-[10px]" style={{ borderColor: T.line }}>
                    <p className="text-[10.5px] tracking-[.05em] uppercase" style={{ color: T.muted }}>{k.label}</p>
                    <p className="mt-[4px] text-[20px] font-semibold tabular-nums">{num(k.value * ease, k.prefix, k.suffix)}</p>
                  </div>
                ))}
              </div>

              <div className="mt-[12px] rounded-[8px] border bg-white px-[16px] pt-[14px] pb-[12px]" style={{ borderColor: T.line }}>
                <div className="flex items-center text-[13px] font-medium">
                  {cfg.chart.title}
                  <span className="ml-auto flex gap-[14px] text-[11.5px] font-normal" style={{ color: T.muted }}>
                    <span className="flex items-center gap-[5px]"><span className="size-[8px] rounded-[2px]" style={{ background: T.blue }} />{cfg.chart.legend[0]}</span>
                    <span className="flex items-center gap-[5px]"><span className="size-[8px] rounded-[2px]" style={{ background: '#A7E8D6' }} />{cfg.chart.legend[1]}</span>
                  </span>
                </div>
                <div className="relative mt-[12px] flex h-[190px] items-end gap-[28px] border-b pl-[8px]" style={{ borderColor: T.line }}>
                  {[0.25, 0.5, 0.75].map((g) => (
                    <span key={g} className="absolute inset-x-0 border-t border-dashed" style={{ bottom: `${g * 100}%`, borderColor: T.line }} />
                  ))}
                  {cfg.chart.bars.map(([a, b], i) => (
                    <div key={i} className="relative flex flex-1 items-end justify-center gap-[5px]">
                      <span className="w-[26px] rounded-t-[4px]" style={{ height: `${(a / max) * 180 * Math.min(1, ease * 1.15 - i * 0.03)}px`, background: T.blue }} />
                      <span className="w-[26px] rounded-t-[4px]" style={{ height: `${(b / max) * 180 * Math.min(1, ease * 1.15 - i * 0.03)}px`, background: '#A7E8D6' }} />
                    </div>
                  ))}
                </div>
                <div className="mt-[6px] flex gap-[28px] pl-[8px] text-[11.5px]" style={{ color: T.muted }}>
                  {cfg.chart.labels.map((l) => (
                    <span key={l} className="flex-1 text-center">{l}</span>
                  ))}
                </div>
              </div>

              <p className="mt-[14px] text-[13px] font-semibold">{cfg.breakdown.title}</p>
              <div className="mt-[8px] grid grid-cols-4 gap-[10px]">
                {cfg.breakdown.cards.map((c, i) => (
                  <div key={c.label} className="rounded-[8px] border bg-white px-[12px] py-[10px]" style={{ borderColor: T.line, opacity: ease > i * 0.2 ? 1 : 0, transition: 'opacity .5s' }}>
                    <p className="text-[11.5px]" style={{ color: T.muted }}>{c.label}</p>
                    <p className="mt-[3px] text-[15px] font-semibold">{c.value}</p>
                    <p className="text-[11.5px]" style={{ color: T.muted }}>{c.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AppShell>
      </ScaleFrame>
    </div>
  );
}
