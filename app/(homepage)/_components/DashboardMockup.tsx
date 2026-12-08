'use client';

import { useEffect, useRef, useState, ElementType, createContext, useContext } from 'react';
import {
  LayoutDashboard, ListTodo, Mail, MessageCircle, Ticket,
  FileSignature, Layers, FolderOpen, UserCircle, Bell,
  MoreHorizontal, MoreVertical, DollarSign, UserPlus, ClipboardCheck,
  TrendingUp, ChevronLeft, ChevronDown, Key, Users, Settings,
  FileText, Pin, Brain, MessageSquare, Flag, GripVertical,
  Send, Archive, Trash2, Reply, Forward, Star, Search, Filter as FilterIcon,
  RefreshCw, LayoutGrid, Zap, ImagePlus, Video, Music2, Mic, Smile,
  Calendar as CalendarIcon, CheckSquare2,
} from 'lucide-react';
import Image from 'next/image';

/* ── Visibility context ── */
export const VisibleCtx = createContext(false);

/* ── Count-up hook ── */
function useCountUp(target: number, duration = 1600) {
  const visible = useContext(VisibleCtx);
  const [val, setVal] = useState(0);
  const raf = useRef<number>(0);
  useEffect(() => {
    if (!visible) return;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, visible]);
  return val;
}

/* ── Sidebar data ── */
const QUICK_ACCESS: { label: string; icon: ElementType; badge?: string }[] = [
  { label: 'Dashboard',  icon: LayoutDashboard },
  { label: 'Pipeline',   icon: TrendingUp },
  { label: 'Emails',     icon: Mail,          badge: '99+' },
  { label: 'WhatsApp',   icon: MessageCircle, badge: '29' },
  { label: 'Doc & Sign', icon: FileSignature },
  { label: 'Projects',   icon: Layers },
  { label: 'Services',   icon: ClipboardCheck },
];

const MENU_SECTIONS: { label: string; icon: ElementType; color: string; dot?: boolean }[] = [
  { label: 'MAIN MENU',      icon: FolderOpen,  color: '#3B82F6', dot: true },
  { label: 'CLIENT PORTAL',  icon: Key,         color: '#F59E0B' },
  { label: 'CRM',            icon: Users,       color: '#8B5CF6' },
  { label: 'DOCS & FINANCE', icon: FileText,    color: '#EF4444' },
  { label: 'ADMINISTRATIVE', icon: Settings,    color: '#94A3B8' },
];

/* ── Stat cards data ── */
const STATS = [
  { label: 'Total Revenue',      icon: DollarSign,     iconBg: '#E8FBF6', iconColor: '#1DB894', raw: 97350,  display: (v: number) => '$' + v.toLocaleString(), change: '+5%',  up: true  },
  { label: 'Total Customers',    icon: UserPlus,        iconBg: '#E8FBF6', iconColor: '#1DB894', raw: 1023,   display: (v: number) => v.toLocaleString(),         change: '+5%',  up: true  },
  { label: 'Total Invoice Send', icon: ClipboardCheck,  iconBg: '#EFF6FF', iconColor: '#3B82F6', raw: 1409,   display: (v: number) => v.toLocaleString(),         change: '+5%',  up: true  },
  { label: 'Total Project',      icon: FolderOpen,      iconBg: '#F5F3FF', iconColor: '#8B5CF6', raw: 219,    display: (_: number) => '78 / 219',                 change: '-10%', up: false },
  { label: 'Total Deals',        icon: TrendingUp,      iconBg: '#F5F3FF', iconColor: '#8B5CF6', raw: 489,    display: (v: number) => v.toLocaleString(),         change: '+5%',  up: true  },
];

/* ── Line chart (Total Sales) ── */
const LINE_POINTS = [[0,60],[40,70],[80,65],[120,55],[160,60],[200,50],[240,35],[280,10],[320,30],[360,50],[400,60],[440,55]];
const LINE_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const LINE_YLABELS = ['$1.4k','$1.2k','$1k','$800','$600','$400','$200','$100','$0'];
const LINE_YPOS    = [0, 17, 30, 44, 60, 75, 90, 104, 140];

function buildPath(pts: number[][]): string {
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const x1 = pts[i][0]   + (pts[i+1][0] - (i > 0 ? pts[i-1][0] : pts[i][0])) / 5;
    const y1 = pts[i][1]   + (pts[i+1][1] - (i > 0 ? pts[i-1][1] : pts[i][1])) / 5;
    const x2 = pts[i+1][0] - (pts[i+2] ? pts[i+2][0] - pts[i][0] : pts[i+1][0] - pts[i][0]) / 5;
    const y2 = pts[i+1][1] - (pts[i+2] ? pts[i+2][1] - pts[i][1] : pts[i+1][1] - pts[i][1]) / 5;
    d += ` C ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${pts[i+1][0]},${pts[i+1][1]}`;
  }
  return d;
}
const SMOOTH_PATH = buildPath(LINE_POINTS);
const AREA_PATH   = SMOOTH_PATH + ` L 440,140 L 0,140 Z`;

function LineChart() {
  const visible = useContext(VisibleCtx);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setDrawn(true), 400);
    return () => clearTimeout(t);
  }, [visible]);
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm h-full">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold text-gray-800">Total Sales</p>
        <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1 text-[11px] text-gray-500">
          This Year <span className="text-gray-400">▾</span>
        </button>
      </div>
      <div className="flex gap-2">
        {/* Y axis */}
        <div className="flex flex-col justify-between py-0 shrink-0" style={{ height: 140 }}>
          {LINE_YLABELS.map((l) => (
            <span key={l} className="text-[9px] text-gray-400 leading-none">{l}</span>
          ))}
        </div>
        {/* Chart area */}
        <div className="flex-1 flex flex-col gap-1">
          <svg viewBox="0 0 440 140" className="w-full overflow-visible" style={{ height: 140 }}>
            {/* Grid lines */}
            {LINE_YPOS.map((y, i) => (
              <line key={i} x1="0" y1={y} x2="440" y2={y} stroke="#F1F5F9" strokeWidth="1" />
            ))}
            {/* Area fill */}
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1DB894" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#1DB894" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <path d={AREA_PATH} fill="url(#areaGrad)" />
            {/* Line */}
            <path
              d={SMOOTH_PATH}
              fill="none"
              stroke="#1DB894"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="700"
              strokeDashoffset={drawn ? 0 : 700}
              style={{ transition: 'stroke-dashoffset 1.8s ease-out' }}
            />
          </svg>
          {/* X axis */}
          <div className="flex justify-between">
            {LINE_MONTHS.map((m) => (
              <span key={m} className="text-[9px] text-gray-400">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Stacked bar chart (Leads) ── */
const LEADS_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const LEADS_DATA = [
  [45,15,10,8,5],[38,14,10,6,5],[40,14,9,6,4],[12,8,5,3,2],
  [28,12,8,5,3],[32,14,9,6,4],[38,15,10,7,4],[48,18,12,9,7],
  [27,12,8,5,3],[38,15,10,7,4],[28,12,8,5,3],[40,16,10,7,5],
];
const LEADS_COLORS = ['#0d9488','#14b8a6','#2dd4bf','#5eead4','#ccfbf1'];
const LEADS_LEGEND = ['New','Proposal','Negotiation','Qualified','Close Won'];

function LeadsChart() {
  const visible = useContext(VisibleCtx);
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(t);
  }, [visible]);
  const maxVal = 100;
  const chartH = 140;
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm h-full">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold text-gray-800">Leads</p>
        <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1 text-[11px] text-gray-500">
          This Year <span className="text-gray-400">▾</span>
        </button>
      </div>
      {/* Legend */}
      <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1">
        {LEADS_LEGEND.map((l, i) => (
          <div key={l} className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: LEADS_COLORS[i] }} />
            <span className="text-[9px] text-gray-500">{l}</span>
          </div>
        ))}
      </div>
      {/* Chart + y-axis */}
      <div className="flex gap-1">
        {/* Y labels */}
        <div className="flex flex-col justify-between shrink-0" style={{ height: chartH }}>
          {[100,80,60,40,20,0].map((v) => (
            <span key={v} className="text-[9px] text-gray-400 leading-none">{v}</span>
          ))}
        </div>
        {/* Bars */}
        <div className="flex flex-1 items-end gap-1" style={{ height: chartH }}>
          {LEADS_DATA.map((segments, mi) => {
            const total = segments.reduce((a, b) => a + b, 0);
            const barH = animated ? (total / maxVal) * chartH : 0;
            return (
              <div
                key={mi}
                className="flex flex-1 flex-col-reverse overflow-hidden rounded-t-sm"
                style={{ height: barH, transition: `height 0.7s ease-out ${mi * 50}ms` }}
              >
                {segments.map((seg, si) => (
                  <div
                    key={si}
                    style={{
                      height: `${(seg / total) * 100}%`,
                      backgroundColor: LEADS_COLORS[si],
                    }}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
      {/* X labels */}
      <div className="mt-1 flex justify-between pl-5">
        {LEADS_MONTHS.map((m) => (
          <span key={m} className="text-[9px] text-gray-400">{m}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Recent Project ── */
const PROJECTS = [
  { status: 'Complete', statusColor: 'text-emerald-600 bg-emerald-50', title: 'Personal Portfolio Website Wireframe' },
  { status: 'In Progress', statusColor: 'text-blue-600 bg-blue-50', title: 'E-commerce App Redesign' },
  { status: 'Review', statusColor: 'text-amber-600 bg-amber-50', title: 'Brand Identity Package' },
];

function RecentProjects() {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => { i++; setVisible(i); if (i >= PROJECTS.length) clearInterval(iv); }, 250);
    return () => clearInterval(iv);
  }, []);
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm h-full">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold text-gray-800">Recent Project</p>
        <button className="text-[11px] font-medium text-brand">See All</button>
      </div>
      <div className="space-y-2">
        {PROJECTS.map((p, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-100 p-3 transition-all duration-300"
            style={{ opacity: i < visible ? 1 : 0, transform: i < visible ? 'none' : 'translateY(6px)' }}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${p.statusColor}`}>{p.status}</span>
              <MoreHorizontal size={12} className="text-gray-400" />
            </div>
            <p className="text-[12px] font-medium text-gray-800">{p.title}</p>
            <div className="mt-2 flex -space-x-1">
              {[0,1,2].map((a) => (
                <div key={a} className="h-5 w-5 rounded-full border-2 border-white bg-gray-200" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Quick Action ── */
const QA_TABS = ['Email','Meeting','Discussion'];
const QA_CARDS = [
  { label: 'Inbox',    value: 10, bg: '#F3ECFF', color: '#9333ea' },
  { label: 'Starred',  value: 5,  bg: '#FFF0EB', color: '#f97316' },
  { label: 'Sent',     value: 20, bg: '#E8FBF6', color: '#1DB894' },
  { label: 'Draft',    value: 40, bg: '#EFF6FF', color: '#3B82F6' },
];

function QuickAction() {
  const [tab, setTab] = useState('Email');
  const n0 = useCountUp(QA_CARDS[0].value, 1200);
  const n1 = useCountUp(QA_CARDS[1].value, 1200);
  const n2 = useCountUp(QA_CARDS[2].value, 1400);
  const n3 = useCountUp(QA_CARDS[3].value, 1600);
  const nums = [n0, n1, n2, n3];
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm h-full">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[13px] font-semibold text-gray-800">Quick Action</p>
        <button className="text-[11px] font-medium text-brand">See All</button>
      </div>
      {/* Tabs */}
      <div className="mb-4 flex border-b border-gray-100">
        {QA_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="mr-4 pb-2 text-[12px] font-medium transition-colors"
            style={{
              color: tab === t ? '#1DB894' : '#94A3B8',
              borderBottom: tab === t ? '2px solid #1DB894' : '2px solid transparent',
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {/* Cards */}
      <div className="grid grid-cols-2 gap-2">
        {QA_CARDS.map((c, i) => (
          <div key={i} className="rounded-xl p-3 flex flex-col gap-1" style={{ backgroundColor: c.bg }}>
            <p className="text-[10px] text-gray-500">{c.label}</p>
            <p className="text-[22px] font-semibold" style={{ color: c.color }}>{nums[i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Stat card ── */
function StatCard({ stat }: { stat: typeof STATS[0] }) {
  const v = useCountUp(stat.raw);
  const Icon = stat.icon;
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-sm">
      <div className="mb-2 flex items-start justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: stat.iconBg }}>
          <Icon size={14} style={{ color: stat.iconColor }} />
        </div>
      </div>
      <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wide text-gray-400">{stat.label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-[18px] font-bold text-gray-900 leading-none">{stat.display(v)}</p>
        <span
          className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
          style={{ backgroundColor: stat.up ? '#E8FBF6' : '#FEF2F2', color: stat.up ? '#1DB894' : '#EF4444' }}
        >
          {stat.change}
        </span>
      </div>
    </div>
  );
}

/* ── Fade-in panel helper ── */
function FadePanel({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const visible = useContext(VisibleCtx);
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(14px)',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── Pipeline data ── */
type PCard = { title: string; priority: string; priColor: string; priBg: string; person: string; initial: string; initBg: string; initColor: string; amount: string };
type PCol  = { label: string; dot: string; border: string; count: number; total: string | null; cards: PCard[] };

const PIPELINE_COLS: PCol[] = [
  {
    label: 'Proposal/Quotation', dot: '#8B5CF6', border: '#8B5CF6', count: 2, total: '$3,290',
    cards: [
      { title: 'Agency Website Redesign', priority: 'Hot',  priColor: '#EF4444', priBg: '#FEE2E2', person: 'Sarah Mitchell', initial: 'S', initBg: '#DBEAFE', initColor: '#2563EB', amount: '$2,400' },
      { title: 'SaaS Dashboard UI Kit',   priority: 'Warm', priColor: '#F59E0B', priBg: '#FEF3C7', person: 'James Okafor',   initial: 'J', initBg: '#E0F2FE', initColor: '#0284C7', amount: '$890'   },
    ],
  },
  {
    label: 'Negotiation/Review', dot: '#3B82F6', border: '#3B82F6', count: 2, total: '$7,000',
    cards: [
      { title: 'Mobile App for Fitness Startup', priority: 'Hot',  priColor: '#EF4444', priBg: '#FEE2E2', person: 'Priya Sharma',   initial: 'P', initBg: '#F3E8FF', initColor: '#7C3AED', amount: '$5,200' },
      { title: 'Brand Identity Package',         priority: 'Warm', priColor: '#F59E0B', priBg: '#FEF3C7', person: 'Lucas Ferreira', initial: 'L', initBg: '#D1FAE5', initColor: '#059669', amount: '$1,800' },
    ],
  },
  {
    label: 'Closed/Lost', dot: '#EF4444', border: '#EF4444', count: 2, total: '$5,600',
    cards: [
      { title: 'E-commerce Platform Build', priority: 'Cold', priColor: '#1DB894', priBg: '#E8FBF6', person: 'Tom Hendricks',  initial: 'T', initBg: '#E2E8F0', initColor: '#64748B', amount: '$3,500' },
      { title: 'Custom CRM Integration',    priority: 'Cold', priColor: '#1DB894', priBg: '#E8FBF6', person: 'Nina Volkova',   initial: 'N', initBg: '#FCE7F3', initColor: '#DB2777', amount: '$2,100' },
    ],
  },
  {
    label: 'Closed/Won', dot: '#22C55E', border: '#22C55E', count: 3, total: '$8,600',
    cards: [
      { title: 'Taskip Client Portal',          priority: 'Hot',  priColor: '#EF4444', priBg: '#FEE2E2', person: 'Raj Patel',      initial: 'R', initBg: '#FEE2E2', initColor: '#EF4444', amount: '$4,800' },
      { title: 'Marketing Automation Setup',    priority: 'Warm', priColor: '#F59E0B', priBg: '#FEF3C7', person: 'Emily Chen',     initial: 'E', initBg: '#F3E8FF', initColor: '#7C3AED', amount: '$2,200' },
      { title: 'API Integration Services',      priority: 'Hot',  priColor: '#EF4444', priBg: '#FEE2E2', person: 'Carlos Mendes',  initial: 'C', initBg: '#FFEDD5', initColor: '#EA580C', amount: '$1,600' },
    ],
  },
];

function PipelinePage() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);

  return (
    <div className="flex flex-1 gap-3 overflow-hidden bg-gray-50 px-4 py-3">
      {PIPELINE_COLS.map((col, ci) => (
        <div
          key={col.label}
          className="flex flex-1 flex-col rounded-xl bg-white border border-gray-100 overflow-hidden"
          style={{
            borderTop: `3px solid ${col.border}`,
            opacity: ready ? 1 : 0,
            transform: ready ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.4s ease ${ci * 80}ms, transform 0.4s ease ${ci * 80}ms`,
          }}
        >
          {/* Column header */}
          <div className="px-3 py-2 border-b border-gray-100 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <GripVertical size={10} className="text-gray-300" />
                <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: col.dot }} />
                <span className="text-[11px] font-semibold text-gray-800 leading-none">{col.label}</span>
                {col.count > 0 && (
                  <span className="rounded-full px-1.5 text-[9px] font-bold text-white leading-[15px]" style={{ backgroundColor: col.border }}>
                    {col.count}
                  </span>
                )}
              </div>
              <MoreHorizontal size={12} className="text-gray-400 shrink-0" />
            </div>
            {col.total && <p className="mt-0.5 text-[9px] text-gray-400">{col.total} total</p>}
          </div>

          {/* Cards — no scroll */}
          <div className="flex flex-col gap-2 p-2 overflow-hidden">
            {col.cards.map((card, ki) => (
              <div
                key={ki}
                className="rounded-lg border border-gray-100 bg-white p-2.5 shadow-sm"
                style={{
                  opacity: ready ? 1 : 0,
                  transform: ready ? 'translateY(0)' : 'translateY(8px)',
                  transition: `opacity 0.35s ease ${ci * 80 + ki * 55 + 150}ms, transform 0.35s ease ${ci * 80 + ki * 55 + 150}ms`,
                }}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[8px] font-semibold" style={{ borderColor: card.priColor, color: card.priColor, backgroundColor: card.priBg }}>
                    {card.priority} <span className="ml-0.5 opacity-60">▾</span>
                  </div>
                  <MoreVertical size={10} className="text-gray-300" />
                </div>
                <p className="mb-1.5 text-[10.5px] font-semibold text-gray-800 leading-snug line-clamp-2">{card.title}</p>
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full text-[7px] font-bold shrink-0" style={{ backgroundColor: card.initBg, color: card.initColor }}>
                      {card.initial}
                    </div>
                    <span className="text-[9px] text-gray-500 truncate max-w-[70px]">{card.person}</span>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-700">{card.amount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Flag size={9} style={{ color: '#1DB894' }} />
                  <span className="text-[8px] text-gray-400">L</span>
                  <Image src="/avatar.png" alt="" width={12} height={12} className="rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Project data ── */
const PROJ_TABS = ['List','Kanban','Gantt','Calendar','Inbox','Timesheet','Files','Activity','Overview'];

type ProjTask = { status: string; statusColor: string; statusBg: string; priority: string; title: string; dateFrom: string; dateTo: string; done: boolean };
type ProjCol  = { label: string; count: number; tasks: ProjTask[] };

const PROJ_COLS: ProjCol[] = [
  {
    label: 'Discovery', count: 2,
    tasks: [
      { status: 'Completed', statusColor: '#16a34a', statusBg: '#dcfce7', priority: 'High',   title: 'Stakeholder interviews and requirement gathering', dateFrom: '01 May 2026', dateTo: '04 May 2026', done: true  },
      { status: 'Completed', statusColor: '#16a34a', statusBg: '#dcfce7', priority: 'Medium', title: 'Competitive analysis and UX audit of existing app', dateFrom: '02 May 2026', dateTo: '05 May 2026', done: true  },
    ],
  },
  {
    label: 'Wireframes & Design', count: 3,
    tasks: [
      { status: 'Completed', statusColor: '#16a34a', statusBg: '#dcfce7', priority: 'High',   title: 'Low-fidelity wireframes for onboarding flow',          dateFrom: '05 May 2026', dateTo: '07 May 2026', done: true  },
      { status: 'Working',   statusColor: '#3B82F6', statusBg: '#EFF6FF', priority: 'Medium', title: 'High-fidelity UI design: dashboard and home screens', dateFrom: '07 May 2026', dateTo: '12 May 2026', done: false },
      { status: 'In Review', statusColor: '#F59E0B', statusBg: '#FEF3C7', priority: 'Low',    title: 'Design system: tokens, components, icon set',          dateFrom: '08 May 2026', dateTo: '13 May 2026', done: false },
    ],
  },
  {
    label: 'Development', count: 3,
    tasks: [
      { status: 'Completed', statusColor: '#16a34a', statusBg: '#dcfce7', priority: 'High',   title: 'Project scaffold: React Native + navigation setup', dateFrom: '04 May 2026', dateTo: '06 May 2026', done: true  },
      { status: 'Working',   statusColor: '#3B82F6', statusBg: '#EFF6FF', priority: 'High',   title: 'Auth screens: login, signup, forgot password',       dateFrom: '06 May 2026', dateTo: '09 May 2026', done: false },
      { status: 'Pending',   statusColor: '#8B5CF6', statusBg: '#F5F3FF', priority: 'Medium', title: 'Dashboard, profile, and notifications screens',      dateFrom: '09 May 2026', dateTo: '14 May 2026', done: false },
    ],
  },
  {
    label: 'QA & Testing', count: 2,
    tasks: [
      { status: 'In Review', statusColor: '#F59E0B', statusBg: '#FEF3C7', priority: 'High',   title: 'Functional testing across iOS and Android devices', dateFrom: '14 May 2026', dateTo: '17 May 2026', done: false },
      { status: 'Working',   statusColor: '#3B82F6', statusBg: '#EFF6FF', priority: 'Low',    title: 'Performance profiling and crash report analysis',   dateFrom: '15 May 2026', dateTo: '18 May 2026', done: false },
    ],
  },
  {
    label: 'Launch', count: 1,
    tasks: [
      { status: 'Pending', statusColor: '#8B5CF6', statusBg: '#F5F3FF', priority: 'High', title: 'App Store and Play Store submission with release notes', dateFrom: '19 May 2026', dateTo: '21 May 2026', done: false },
    ],
  },
];

/* ── Gantt sub-view ── */
const GANTT_DAY_LABELS = ['FR 1','SA 2','SU 3','MO 4','TU 5','WE 6','TH 7','FR 8','SA 9','SU 10','MO 11','TU 12','WE 13','TH 14','FR 15','SA 16','SU 17'];
const GTOTAL = GANTT_DAY_LABELS.length;

type GRow = { type: 'section'; label: string } | { type: 'task'; name: string; start: number; span: number };
const GANTT_ROWS: GRow[] = [
  { type: 'section', label: 'Discovery' },
  { type: 'task', name: 'Stakeholder interviews and requirement gathering', start: 1, span: 5 },
  { type: 'task', name: 'Competitive analysis and UX audit of existing app', start: 2, span: 5 },
  { type: 'section', label: 'Wireframes & Design' },
  { type: 'task', name: 'Low-fidelity wireframes for onboarding flow', start: 5, span: 3 },
  { type: 'task', name: 'High-fidelity UI design: dashboard and home screens', start: 7, span: 6 },
  { type: 'task', name: 'Design system: tokens, components, icon set', start: 8, span: 7 },
  { type: 'section', label: 'Development' },
  { type: 'task', name: 'Project scaffold: React Native + navigation setup', start: 4, span: 3 },
  { type: 'task', name: 'Auth screens: login, signup, forgot password', start: 5, span: 2 },
  { type: 'task', name: 'Blog page and article templates', start: 6, span: 3 },
  { type: 'task', name: 'Service page and subscription plans', start: 6, span: 2 },
  { type: 'task', name: 'Service details page, Job details page', start: 8, span: 10 },
  { type: 'task', name: 'Job apply page and application flow', start: 9, span: 9 },
  { type: 'task', name: 'Service booking flow and confirmation', start: 9, span: 9 },
];

function ProjectGantt() {
  const visible = useContext(VisibleCtx);
  const ROW_H = 28;
  const SEC_H = 32;
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left task list */}
      <div className="w-[240px] shrink-0 border-r border-gray-100 flex flex-col overflow-hidden">
        <div className="px-4 py-2 border-b border-gray-100 bg-white shrink-0">
          <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Project Tasks</span>
        </div>
        <div className="flex-1 overflow-hidden">
          {GANTT_ROWS.map((row, i) =>
            row.type === 'section' ? (
              <div key={i} className="flex items-center gap-1.5 px-3 bg-gray-50 border-b border-gray-100" style={{ height: SEC_H }}>
                <ChevronDown size={10} className="text-gray-500" />
                <span className="text-[11px] font-bold text-gray-800">{row.label}</span>
              </div>
            ) : (
              <div key={i} className="flex items-center justify-between px-4 border-b border-gray-50" style={{ height: ROW_H }}>
                <span className="text-[10px] text-gray-600 truncate max-w-[195px]">{row.name}</span>
                <MoreHorizontal size={10} className="text-gray-300 shrink-0" />
              </div>
            )
          )}
        </div>
      </div>

      {/* Right timeline */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Month nav */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-white shrink-0">
          <div className="flex items-center gap-2">
            <button className="text-gray-400"><ChevronLeft size={13} /></button>
            <span className="text-[12px] font-semibold text-gray-800">May 2026</span>
            <button className="text-gray-400 text-sm">›</button>
          </div>
          <button className="flex items-center gap-1 rounded-lg bg-brand px-3 py-1 text-[10px] font-semibold text-white">+ Add Task</button>
        </div>
        {/* Day headers */}
        <div className="flex border-b border-gray-100 bg-white shrink-0">
          {GANTT_DAY_LABELS.map((d) => (
            <div key={d} className="flex-1 text-center py-1.5 text-[8px] font-medium text-gray-400 border-r border-gray-50 last:border-r-0">{d}</div>
          ))}
        </div>
        {/* Bar rows */}
        <div className="flex-1 overflow-hidden">
          {GANTT_ROWS.map((row, i) => {
            const h = row.type === 'section' ? SEC_H : ROW_H;
            return (
              <div key={i} className={`relative border-b ${row.type === 'section' ? 'bg-gray-50 border-gray-100' : 'border-gray-50'}`} style={{ height: h }}>
                {GANTT_DAY_LABELS.map((_, di) => (
                  <div key={di} className="absolute inset-y-0 border-r border-gray-50" style={{ left: `${(di / GTOTAL) * 100}%`, width: `${(1 / GTOTAL) * 100}%` }} />
                ))}
                {row.type === 'task' && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 rounded-sm flex items-center px-1.5 overflow-hidden"
                    style={{
                      left: `${((row.start - 1) / GTOTAL) * 100}%`,
                      width: visible ? `${(row.span / GTOTAL) * 100}%` : '0%',
                      height: 18,
                      backgroundColor: '#dcfce7',
                      borderLeft: '2px solid #16a34a',
                      transition: `width 0.55s ease ${i * 35}ms`,
                    }}
                  >
                    <span className="text-[8px] font-medium text-green-800 truncate">{row.name}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Calendar sub-view ── */
type CalBar  = { startCol: number; spanCols: number; label: string };
type CalWeek = { days: { num: number; isMay: boolean; isToday: boolean }[]; bars: CalBar[]; extra?: number };

const CAL_WEEKS: CalWeek[] = [
  {
    days: [{num:26,isMay:false,isToday:false},{num:27,isMay:false,isToday:false},{num:28,isMay:false,isToday:false},{num:29,isMay:false,isToday:false},{num:30,isMay:false,isToday:false},{num:1,isMay:true,isToday:false},{num:2,isMay:true,isToday:false}],
    bars: [],
  },
  {
    days: [3,4,5,6,7,8,9].map((n) => ({ num: n, isMay: true, isToday: false })),
    bars: [
      { startCol: 1, spanCols: 6, label: 'Homepage: 11 components with nav' },
      { startCol: 2, spanCols: 5, label: 'About, categories, terms condition pages' },
    ],
    extra: 2,
  },
  {
    days: [10,11,12,13,14,15,16].map((n) => ({ num: n, isMay: true, isToday: false })),
    bars: [
      { startCol: 0, spanCols: 7, label: 'Issues:' },
      { startCol: 0, spanCols: 7, label: 'Service details page, Job details page' },
    ],
    extra: 5,
  },
  {
    days: [17,18,19,20,21,22,23].map((n, i) => ({ num: n, isMay: true, isToday: i === 0 })),
    bars: [
      { startCol: 0, spanCols: 7, label: 'Issues:' },
      { startCol: 0, spanCols: 7, label: 'Service details page, Job details page' },
    ],
    extra: 9,
  },
  {
    days: [24,25,26,27,28,29,30].map((n) => ({ num: n, isMay: true, isToday: false })),
    bars: [],
  },
];

function ProjectCalendar() {
  const visible = useContext(VisibleCtx);
  const DAY_HDRS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-white">
      <div className="flex items-center justify-between px-5 py-2 border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-2">
          <button className="text-gray-400"><ChevronLeft size={13} /></button>
          <span className="text-[13px] font-semibold text-gray-900">May 2026</span>
          <button className="text-gray-400 text-sm">›</button>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1 text-[10px] text-gray-600">Month <ChevronDown size={9} /></button>
          <button className="flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-[10px] font-semibold text-white">+ Add Task</button>
        </div>
      </div>
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-100 shrink-0">
        {DAY_HDRS.map((d) => (
          <div key={d} className="py-1.5 text-center text-[10px] font-medium text-gray-500 border-r border-gray-100 last:border-r-0">{d}</div>
        ))}
      </div>
      {/* Weeks */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {CAL_WEEKS.map((week, wi) => (
          <div
            key={wi}
            className="flex-1 grid grid-cols-7 border-b border-gray-100 last:border-b-0 relative"
            style={{ opacity: visible ? 1 : 0, transition: `opacity 0.4s ease ${wi * 80}ms` }}
          >
            {week.days.map((day, di) => (
              <div key={di} className="border-r border-gray-100 last:border-r-0">
                {day.isToday ? (
                  <span className="m-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">{day.num}</span>
                ) : (
                  <span className={`m-1.5 block text-[10px] font-medium ${day.isMay ? 'text-gray-700' : 'text-gray-300'}`}>{day.num}</span>
                )}
              </div>
            ))}
            {/* Event bars */}
            <div className="absolute inset-x-0 top-7 flex flex-col gap-0.5 pointer-events-none">
              {week.bars.map((bar, bi) => (
                <div
                  key={bi}
                  className="flex items-center rounded-sm overflow-hidden"
                  style={{
                    marginLeft: `${(bar.startCol / 7) * 100}%`,
                    width: `${(bar.spanCols / 7) * 100}%`,
                    height: 15,
                    backgroundColor: '#FEF3C7',
                    borderLeft: '2px solid #F59E0B',
                  }}
                >
                  <span className="px-1.5 text-[7.5px] font-medium text-amber-700 truncate">{bar.label}</span>
                </div>
              ))}
              {week.extra !== undefined && (
                <span className="text-[8px] text-gray-500 font-medium" style={{ marginLeft: `${(2 / 7) * 100}%` }}>
                  +{week.extra} more
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Inbox sub-view ── */
function ProjectInbox({ draftMsg = '', msgSent = false, sentMsg = 'Project completed and ready for client review!' }: { draftMsg?: string; msgSent?: boolean; sentMsg?: string }) {
  const visible = useContext(VisibleCtx);
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Pinned links */}
      <div className="hidden w-[165px] shrink-0 border-r border-gray-100 p-3 md:flex md:flex-col gap-1.5 bg-white">
        {['https://docs.google.com/d...', 'https://staging.clientsite.com...'].map((url, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1.5 cursor-pointer hover:border-brand"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-8px)',
              transition: `opacity 0.4s ease ${i * 100}ms, transform 0.4s ease ${i * 100}ms`,
            }}
          >
            <span className="text-[9px] text-gray-600 truncate">{url}</span>
            <Pin size={9} className="text-gray-400 shrink-0" />
          </div>
        ))}
      </div>

      {/* Thread */}
      <div className="flex flex-1 flex-col overflow-hidden bg-white">
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div
            className="flex gap-3"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.5s ease 150ms, transform 0.5s ease 150ms',
            }}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-[11px] font-bold text-gray-700">AM</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-[12px] font-semibold text-gray-900">Alex Morgan</span>
                <span className="text-[9px] text-gray-400">28 Apr 2026 17:16:43</span>
              </div>
              <p className="text-[11px] text-gray-700 leading-relaxed mb-3">
                I have updated the payment status UI. I removed the repetitive <strong>'Additional Information Required'</strong> messages and replaced them with a single <span className="font-bold">'View Details'</span> button. This opens a summary of the specific requirements needed to unrestrict the account, providing a much better user experience than the previous error list.
              </p>
              <div className="h-24 w-44 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center">
                <span className="text-[9px] text-gray-400">📸 Screenshot</span>
              </div>
            </div>
          </div>
          {msgSent && (
            <div className="flex justify-end mt-4" style={{ animation: 'fadeSlideUp 0.3s ease forwards' }}>
              <div className="rounded-xl rounded-tr-sm px-3 py-2 max-w-[280px]" style={{ backgroundColor: '#1DB894' }}>
                <p className="text-[11px] text-white">{sentMsg}</p>
                <p className="text-[9px] text-white/60 mt-0.5 text-right">Just now</p>
              </div>
            </div>
          )}
        </div>

        {/* Rich text toolbar + input */}
        <div className="shrink-0 border-t border-gray-200">
          <div className="flex items-center gap-1 px-4 py-1.5 border-b border-gray-100 overflow-x-hidden">
            {['P','H1','H2','H3'].map((t) => (
              <button key={t} className="flex h-5 w-5 items-center justify-center rounded text-[8px] font-bold text-gray-500 hover:bg-gray-100 shrink-0">{t}</button>
            ))}
            <div className="h-3 w-px bg-gray-200 mx-0.5 shrink-0" />
            {['B','I','U','S'].map((t) => (
              <button key={t} className="flex h-5 w-5 items-center justify-center rounded text-[8px] font-bold text-gray-500 hover:bg-gray-100 shrink-0">{t}</button>
            ))}
            <div className="h-3 w-px bg-gray-200 mx-0.5 shrink-0" />
            <button className="flex h-5 w-5 items-center justify-center text-[9px] text-gray-500 shrink-0">≡</button>
            <button className="flex h-5 w-5 items-center justify-center text-[9px] text-gray-500 shrink-0">#</button>
            <div className="h-3 w-px bg-gray-200 mx-0.5 shrink-0" />
            <Smile size={11} className="text-gray-400 cursor-pointer shrink-0" />
            <ImagePlus size={11} className="text-gray-400 cursor-pointer shrink-0 mx-0.5" />
            <Zap size={11} className="text-gray-400 cursor-pointer shrink-0" />
            <Mic size={11} className="text-gray-400 cursor-pointer shrink-0 ml-0.5" />
            <div className="flex-1" />
            <button className="flex items-center gap-1 rounded-lg bg-brand px-3 py-1 text-[9px] font-semibold text-white shrink-0">
              <Send size={8} /> Send
            </button>
          </div>
          <div className="px-5 py-2.5">
            {draftMsg && !msgSent ? (
              <span className="text-[11px] text-gray-800">
                {draftMsg}
                <span className="inline-block w-px h-3.5 bg-gray-700 ml-0.5 align-middle animate-pulse" />
              </span>
            ) : (
              <span className="text-[11px] text-gray-400">Type a message...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPage({
  controlledTab,
  onTabChange,
  completedQATask = false,
  inboxDraftMsg = '',
  inboxMsgSent = false,
  inboxSentMsg,
  projectProgress = 67,
  projectStatusLabel = 'Working',
}: {
  controlledTab?: string;
  onTabChange?: (tab: string) => void;
  completedQATask?: boolean;
  inboxDraftMsg?: string;
  inboxMsgSent?: boolean;
  inboxSentMsg?: string;
  projectProgress?: number;
  projectStatusLabel?: string;
} = {}) {
  const visible = useContext(VisibleCtx);
  const [localTab, setLocalTab] = useState('Kanban');
  const activeTab = controlledTab !== undefined ? controlledTab : localTab;
  const handleSetTab = (tab: string) => { setLocalTab(tab); onTabChange?.(tab); };
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t); }, []);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-white">

      {/* Project header */}
      <div className="border-b border-gray-100 px-5 pt-3 pb-0 shrink-0">
        <div className="flex flex-col gap-2 mb-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[13px] font-bold text-gray-900">Horizon - Mobile App Redesign</h2>
            <p className="text-[10px] text-gray-400 mt-0.5">Horizon - Mobile App Redesign</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <CalendarIcon size={9} className="text-gray-400" />
              <span className="text-[9px] text-gray-500">N/A to N/A</span>
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-[8px] font-bold text-green-700">G</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold transition-colors duration-500" style={{ color: projectStatusLabel === 'Completed' ? '#1DB894' : '#374151' }}>{projectProgress}%</span>
              <div className="relative h-2 w-28 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-brand"
                  style={{ width: visible ? `${projectProgress}%` : '0%', transition: 'width 1.2s ease-out 300ms' }}
                />
              </div>
              <Image src="/avatar.png" alt="" width={20} height={20} className="h-5 w-5 rounded-full object-cover" />
              <Image src="/avatar.png" alt="" width={20} height={20} className="h-5 w-5 rounded-full object-cover -ml-2 border border-white" />
            </div>
            <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-[9px] font-medium text-gray-600">
              Medium <ChevronDown size={8} />
            </button>
            <button
              className="flex items-center gap-1 rounded-lg border px-2 py-1 text-[9px] font-medium transition-all duration-700"
              style={{
                borderColor: projectStatusLabel === 'Completed' ? '#1DB894' : '#E2E8F0',
                color: projectStatusLabel === 'Completed' ? '#1DB894' : '#6B7280',
                backgroundColor: projectStatusLabel === 'Completed' ? '#E8FBF6' : 'white',
              }}
            >
              {projectStatusLabel} <ChevronDown size={8} />
            </button>
            <MoreHorizontal size={13} className="text-gray-400 cursor-pointer" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto">
          {PROJ_TABS.map((t) => {
            const clickable = ['Kanban','Gantt','Calendar','Inbox'].includes(t);
            return (
              <button
                key={t}
                onClick={() => clickable && handleSetTab(t)}
                className="flex items-center gap-1 px-3 pb-1.5 pt-1 text-[10px] font-medium whitespace-nowrap"
                style={{
                  color: activeTab === t ? '#1DB894' : clickable ? '#6B7280' : '#CBD5E1',
                  borderBottom: activeTab === t ? '2px solid #1DB894' : '2px solid transparent',
                  cursor: clickable ? 'pointer' : 'default',
                }}
              >
                {t === 'Kanban' && <LayoutGrid size={9} />}
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter bar — hidden for Inbox */}
      {activeTab !== 'Inbox' && <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-1.5 shrink-0 overflow-x-auto">
        <FilterIcon size={10} className="text-gray-400 shrink-0" />
        <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 shrink-0">
          <Search size={9} className="text-gray-400" />
          <span className="text-[9px] text-gray-400">Search tasks</span>
        </div>
        {['All Priorities','All Statuses','All Assignees'].map((f) => (
          <button key={f} className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1 text-[9px] text-gray-500 shrink-0">
            {f} <ChevronDown size={7} />
          </button>
        ))}
        <button className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1 text-[9px] text-gray-500 shrink-0">
          <CalendarIcon size={8} /> Due from
        </button>
        <button className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1 text-[9px] text-gray-500 shrink-0">
          <CalendarIcon size={8} /> Due to
        </button>
        <button className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-2 py-1 text-[9px] text-gray-500 shrink-0">
          All Tasks <ChevronDown size={7} />
        </button>
        <div className="flex-1" />
        <button className="flex items-center gap-1 text-[9px] text-red-400 shrink-0">
          <Trash2 size={9} /> Delete
        </button>
      </div>}

      {activeTab === 'Gantt'    && <ProjectGantt />}
      {activeTab === 'Calendar' && <ProjectCalendar />}
      {activeTab === 'Inbox'    && <ProjectInbox draftMsg={inboxDraftMsg} msgSent={inboxMsgSent} sentMsg={inboxSentMsg} />}

      {/* Kanban board */}
      {activeTab === 'Kanban' && <div className="flex flex-1 gap-2.5 overflow-x-auto bg-gray-50 px-4 py-3">
        {PROJ_COLS.map((col, ci) => (
          <div
            key={col.label}
            className="flex w-[200px] shrink-0 flex-col rounded-xl bg-white border border-gray-100 overflow-hidden md:w-auto md:flex-1 md:shrink"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? 'translateY(0)' : 'translateY(10px)',
              transition: `opacity 0.4s ease ${ci * 70}ms, transform 0.4s ease ${ci * 70}ms`,
            }}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 shrink-0">
              <span className="text-[11px] font-semibold text-gray-800">{col.label} ({col.count})</span>
              <MoreHorizontal size={12} className="text-gray-400 cursor-pointer" />
            </div>
            <div className="flex flex-col gap-2 p-2 overflow-hidden">
              {col.tasks.map((task, ti) => {
                const isTarget = completedQATask && task.title.startsWith('Functional testing');
                const t = isTarget ? { ...task, status: 'Completed', statusColor: '#16a34a', statusBg: '#dcfce7', done: true } : task;
                return (
                <div
                  key={ti}
                  className="rounded-lg border p-2.5 shadow-sm"
                  style={{
                    opacity: ready ? 1 : 0,
                    transform: ready ? 'translateY(0)' : 'translateY(8px)',
                    transition: `opacity 0.35s ease ${ci * 70 + ti * 60 + 200}ms, transform 0.35s ease ${ci * 70 + ti * 60 + 200}ms, border-color 0.5s, background-color 0.5s`,
                    borderColor: isTarget ? '#1DB89440' : '#F1F5F9',
                    backgroundColor: isTarget ? '#F0FDF9' : 'white',
                  }}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="rounded px-1.5 py-0.5 text-[8px] font-semibold" style={{ color: t.statusColor, backgroundColor: t.statusBg }}>
                        {t.status} <span className="opacity-60">▾</span>
                      </span>
                      <span
                        className="flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-[8px] font-semibold"
                        style={{
                          borderColor: t.priority === 'High' ? '#fde68a' : t.priority === 'Medium' ? '#bfdbfe' : '#e2e8f0',
                          backgroundColor: t.priority === 'High' ? '#fefce8' : t.priority === 'Medium' ? '#eff6ff' : '#f8fafc',
                          color: t.priority === 'High' ? '#a16207' : t.priority === 'Medium' ? '#2563eb' : '#64748b',
                        }}
                      >
                        <Flag
                          size={7}
                          fill={t.priority === 'High' ? '#ca8a04' : t.priority === 'Medium' ? '#3b82f6' : '#94a3b8'}
                          color={t.priority === 'High' ? '#ca8a04' : t.priority === 'Medium' ? '#3b82f6' : '#94a3b8'}
                        />
                        {t.priority} <span className="opacity-60">▾</span>
                      </span>
                      <MoreHorizontal size={9} className="text-gray-300" />
                    </div>
                    {t.done && (
                      <CheckSquare2 size={15} className="text-brand shrink-0" fill="#1DB894" color="#fff" />
                    )}
                  </div>
                  <p className="mb-1.5 text-[10px] font-semibold text-gray-800 leading-snug">{t.title}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[8px] text-gray-400">
                      <CalendarIcon size={8} />
                      <span>{t.dateFrom}</span>
                      <span className="mx-0.5">→</span>
                      <span>{t.dateTo}</span>
                    </div>
                    <Image src="/avatar.png" alt="" width={14} height={14} className="h-4 w-4 rounded-full object-cover" />
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>}

    </div>
  );
}

/* ── Service data ── */
const SERV_PACKAGES = [
  { label: 'Basic',    price: 99,  tagline: 'Start Small But Effective.',  delivery: '3 Days', revisions: 3  },
  { label: 'Standard', price: 199, tagline: 'Good For Start Business',     delivery: '5 Days', revisions: 5  },
  { label: 'Premium',  price: 299, tagline: 'Complete Solution Pack',      delivery: '7 Days', revisions: 10 },
];

type ServFeature = { name: string; basic: boolean | string; standard: boolean | string; premium: boolean | string };
const SERV_FEATURES: ServFeature[] = [
  { name: 'Google Recaptcha Configure',        basic: true,    standard: false,    premium: true    },
  { name: 'Admin Panel Information provide',   basic: true,    standard: true,     premium: true    },
  { name: 'Install the script on your server', basic: false,   standard: true,     premium: true    },
  { name: 'SMTP Configure',                   basic: false,   standard: false,    premium: true    },
  { name: 'Wildcard Subdomain Configure',      basic: false,   standard: false,    premium: true    },
  { name: 'Cron Job Configuration',           basic: false,   standard: false,    premium: true    },
  { name: 'VPS Configure',                    basic: false,   standard: false,    premium: true    },
  { name: 'NGINX Configure',                  basic: false,   standard: false,    premium: true    },
  { name: 'SSL Configure',                    basic: false,   standard: false,    premium: true    },
  { name: 'Revision',                         basic: '3',     standard: '5',      premium: '10'    },
  { name: 'Delivery Time',                    basic: '3 Days',standard: '5 Days', premium: '7 Days'},
];

const SERV_RIGHT_FEATURES = [
  'Google Recaptcha Configure',
  'Admin Panel Information provide',
  'Script Installation on VPS/Dedicated',
  'SMTP Configuration & Notifications',
  'SSL Certificate Configuration',
  'Cron Job & Live Chat Setup',
  'NGINX & Server Optimization',
];

const SERV_PORTFOLIO = [
  { label: 'Freelancer Marketplace',   sub: 'Full setup & config',    grad: 'from-violet-400 to-indigo-500',  icon: Layers      },
  { label: 'SaaS Dashboard Install',   sub: 'VPS + NGINX + SSL',      grad: 'from-teal-400 to-cyan-500',      icon: LayoutGrid  },
  { label: 'E-commerce Script Setup',  sub: 'Payment & SMTP wired',   grad: 'from-rose-400 to-pink-500',      icon: FileText    },
];

const SERV_FAQ = [
  { q: 'What server type do you support?',                       a: 'We support VPS, dedicated, and cloud servers (DigitalOcean, Vultr, Linode, AWS EC2). Shared hosting is not recommended for script installations.' },
  { q: 'Do you provide server with the service?',               a: 'No, you need to bring your own server. We provide the full setup, configuration, and optimization on your existing server.' },
  { q: 'How long does the installation take?',                   a: 'Standard installations are completed within the delivery window shown on each package. Complex setups may need an extra day.' },
  { q: 'What if something breaks after delivery?',               a: 'Each package includes a post-delivery support window. Revisions cover configuration issues caused by our setup, not third-party plugin conflicts.' },
];

function ServicePage() {
  const visible = useContext(VisibleCtx);
  const [activePkg, setActivePkg] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const pkg = SERV_PACKAGES[activePkg];
  const p0 = useCountUp(99,  1200);
  const p1 = useCountUp(199, 1400);
  const p2 = useCountUp(299, 1600);
  const prices = [p0, p1, p2];

  return (
    <div className="flex flex-1 overflow-hidden bg-white">

      {/* Left panel */}
      <div className="flex-1 overflow-y-auto px-5 py-5">

        {/* Header */}
        <FadePanel delay={0} className="mb-4 flex items-start justify-between gap-2">
          <h2 className="text-[12px] font-bold text-gray-900 leading-snug max-w-[300px]">
            Xilancer – Freelancer Marketplace Platform Installation and Configuration
          </h2>
          <div className="flex items-center gap-1 shrink-0">
            <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-[8px] font-medium text-gray-600">
              <FileText size={8} /> Edit Service
            </button>
            <button className="rounded-lg border border-gray-200 px-2 py-1 text-[8px] font-medium text-gray-600">Edit Intake Form</button>
            <button className="rounded-lg bg-brand px-2 py-1 text-[8px] font-semibold text-white">Public Preview</button>
          </div>
        </FadePanel>

        {/* Service image */}
        <FadePanel delay={80} className="mb-4">
          <div className="overflow-hidden rounded-xl border border-gray-200" style={{ height: 140 }}>
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80&fit=crop"
              alt="Service preview"
              width={900}
              height={140}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </FadePanel>

        {/* Description */}
        <FadePanel delay={150} className="mb-4 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
          <p className="mb-2.5 text-[9.5px] text-gray-600 leading-relaxed">
            I provide professional installation and complete setup of your freelance marketplace script on your server. This service ensures your platform is fully functional, secure, and optimized for performance.
          </p>
          <p className="mb-1.5 text-[9.5px] font-semibold text-gray-800">What's Included:</p>
          <ul className="space-y-1">
            {['Script Installation on your server (VPS or dedicated)','Admin Panel Setup with all necessary information and access','Security & Verification: Google reCAPTCHA, SSL configuration','Email & Notifications: SMTP configuration, push notifications','Automation & Features: Cron jobs, live chat, subscription plans','Server Optimization: AA Panel, NGINX, VPS setup'].map((item, i) => (
              <li key={i} className="flex items-start gap-1.5 text-[9px] text-gray-600">
                <span className="text-brand shrink-0 leading-none mt-0.5 font-bold">✓</span>{item}
              </li>
            ))}
          </ul>
        </FadePanel>

        {/* Compare Price */}
        <FadePanel delay={220} className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-bold text-gray-900">Compare Price</p>
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-[8px] text-gray-600"><FileText size={8} /> From Template</button>
              <button className="flex items-center gap-1 rounded-lg bg-brand px-2 py-1 text-[8px] font-semibold text-white">+ Add Package</button>
            </div>
          </div>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-4 bg-gray-50 border-b border-gray-100">
              <div className="px-2 py-1.5 text-[8px] font-medium text-gray-500">Package</div>
              {SERV_PACKAGES.map((p, i) => (
                <div key={i} className="px-2 py-1.5 text-center border-l border-gray-100">
                  <p className="text-[11px] font-bold text-gray-900">${prices[i]}.00</p>
                  <p className="text-[7.5px] text-gray-400">{p.tagline}</p>
                </div>
              ))}
            </div>
            {SERV_FEATURES.map((f, fi) => (
              <div
                key={fi}
                className="grid grid-cols-4 border-b border-gray-50 last:border-b-0"
                style={{ opacity: visible ? 1 : 0, transition: `opacity 0.3s ease ${fi * 35 + 350}ms` }}
              >
                <div className="px-2 py-1 text-[8.5px] text-gray-600 border-r border-gray-50">{f.name}</div>
                {(['basic','standard','premium'] as const).map((tier) => {
                  const val = f[tier];
                  return (
                    <div key={tier} className="px-2 py-1 flex items-center justify-center border-l border-gray-50">
                      {typeof val === 'boolean'
                        ? val
                          ? <span className="text-brand text-[12px] leading-none">✓</span>
                          : <span className="text-gray-300 text-[12px] leading-none">✗</span>
                        : <span className={`text-[8px] font-medium ${tier === 'premium' ? 'text-brand' : 'text-gray-700'}`}>{val}</span>
                      }
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </FadePanel>

        {/* Portfolio */}
        <FadePanel delay={400} className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-bold text-gray-900">Portfolio</p>
            <button className="rounded-lg bg-brand px-2.5 py-1 text-[8px] font-semibold text-white">+ Add Portfolio</button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SERV_PORTFOLIO.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg border border-gray-100 cursor-pointer group"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(8px)',
                    transition: `opacity 0.4s ease ${i * 80 + 420}ms, transform 0.4s ease ${i * 80 + 420}ms`,
                  }}
                >
                  <div className={`flex h-[64px] items-center justify-center bg-gradient-to-br ${item.grad}`}>
                    <Icon size={22} className="text-white/80" />
                  </div>
                  <div className="px-2 py-1.5">
                    <p className="text-[8px] font-semibold text-gray-800 leading-snug">{item.label}</p>
                    <p className="text-[7px] text-gray-400">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </FadePanel>

        {/* FAQ */}
        <FadePanel delay={560}>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-bold text-gray-900">Frequently Asked Questions</p>
            <button className="rounded-lg bg-brand px-2.5 py-1 text-[8px] font-semibold text-white">+ Add FAQ</button>
          </div>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            {SERV_FAQ.map((item, i) => (
              <div key={i} className="border-b border-gray-50 last:border-b-0">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-[9px] font-semibold text-gray-800 leading-snug pr-2">{item.q}</span>
                  <ChevronDown
                    size={11}
                    className="shrink-0 text-gray-400 transition-transform"
                    style={{ transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>
                {activeFaq === i && (
                  <div className="px-3 pb-2">
                    <p className="text-[8.5px] text-gray-500 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </FadePanel>

      </div>

      {/* Right panel */}
      <div className="w-[210px] shrink-0 border-l border-gray-100 flex flex-col overflow-hidden">
        {/* Package tabs */}
        <div className="flex border-b border-gray-100 shrink-0">
          {SERV_PACKAGES.map((p, i) => (
            <button
              key={i}
              onClick={() => setActivePkg(i)}
              className="flex-1 py-2 text-[10px] font-medium transition-colors"
              style={{
                color: activePkg === i ? '#1DB894' : '#6B7280',
                borderBottom: activePkg === i ? '2px solid #1DB894' : '2px solid transparent',
                backgroundColor: activePkg === i ? '#f0fdf9' : 'transparent',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Package details */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="mb-0.5 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-[12px] font-bold text-gray-900">{pkg.label}</span>
              <FileText size={9} className="text-gray-400 cursor-pointer" />
            </div>
            <span className="text-[14px] font-bold text-gray-900">${prices[activePkg]}.00</span>
          </div>
          <p className="mb-2 text-[8.5px] text-gray-400">{pkg.tagline}</p>
          <div className="mb-3 flex items-center gap-3 text-[8.5px] text-gray-500">
            <div className="flex items-center gap-1"><ClipboardCheck size={8} className="text-brand" /> {pkg.delivery} delivery</div>
            <div className="flex items-center gap-1"><RefreshCw size={8} className="text-brand" /> {pkg.revisions} Revisions</div>
          </div>
          <p className="mb-1.5 text-[9px] font-bold text-gray-700">Features</p>
          <div className="space-y-1.5">
            {SERV_RIGHT_FEATURES.map((feat, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(6px)',
                  transition: `opacity 0.35s ease ${i * 55}ms, transform 0.35s ease ${i * 55}ms`,
                }}
              >
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-brand shrink-0">
                  <span className="text-[7px] text-white font-bold leading-none">✓</span>
                </div>
                <span className="text-[8.5px] text-gray-600">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="shrink-0 border-t border-gray-100 px-4 py-4 flex flex-col gap-2">
          <button className="w-full rounded-lg bg-brand py-1.5 text-[9.5px] font-semibold text-white">Active Service</button>
          <button className="w-full rounded-lg border border-gray-200 py-1.5 text-[9.5px] font-medium text-gray-600">Compare Feature</button>
          <button className="w-full rounded-lg border border-gray-200 py-1.5 text-[9.5px] font-medium text-gray-600">+ Add Package</button>
          <button className="flex w-full items-center justify-center gap-1 rounded-lg border border-gray-200 py-1.5 text-[9.5px] font-medium text-gray-600">
            <FileText size={8} /> From Template
          </button>
        </div>
      </div>

    </div>
  );
}

/* ── WhatsApp data ── */
const WA_CHATS = [
  { initials: 'SC', bg: '#16a34a', name: 'Sarah Connor',       phone: '15550010192', time: '6:40 PM', preview: 'Sounds good!',                               tag: 'Potential client', tagBg: '#dcfce7', tagColor: '#15803d', badge: null, assignee: 'JD', status: 'Open' },
  { initials: 'MR', bg: '#16a34a', name: 'Marcus Reid',        phone: '44770090871',  time: '6:38 PM', preview: 'You are welcome',                            tag: null, tagBg: '', tagColor: '', badge: null, assignee: null, status: null },
  { initials: 'AL', bg: '#0d9488', name: 'Aisha Lawson',       phone: '13125550847',  time: '5:51 PM', preview: "I'll share the brief within a few d...",     tag: null, tagBg: '', tagColor: '', badge: null, assignee: null, status: null },
  { initials: 'TC', bg: '#16a34a', name: 'Tom Crawford',       phone: '61455550123',  time: '4:55 PM', preview: 'Ok thanks',                                  tag: null, tagBg: '', tagColor: '', badge: '1',   assignee: null, status: null },
  { initials: 'PV', bg: '#16a34a', name: 'Priya Varma',        phone: '91987654321',  time: '4:40 PM', preview: '📄 Document · Here is quotation for...',     tag: null, tagBg: '', tagColor: '', badge: '1',   assignee: null, status: null },
  { initials: 'LC', bg: '#2563eb', name: 'Lucas Chen - Dev',   phone: '65912345670',  time: '4:20 PM', preview: '🙏',                                          tag: null, tagBg: '', tagColor: '', badge: '1',   assignee: null, status: null },
  { initials: 'EW', bg: '#16a34a', name: 'Emily Watson',       phone: '16465550384',  time: '3:10 PM', preview: '🖼️ Photo · Image',                           tag: null, tagBg: '', tagColor: '', badge: null, assignee: null, status: null },
  { initials: 'BK', bg: '#7c3aed', name: 'Ben Kowalski',       phone: '49305550192',  time: '2:54 PM', preview: 'Okay, got it 🤚',                             tag: 'Active client', tagBg: '#ede9fe', tagColor: '#7c3aed', badge: '1', assignee: null, status: null },
];

type WaMsg = { id: number; type: 'incoming'|'outgoing'|'date'; text: string; time: string; label?: string; forwarded: boolean; isImage: boolean; read: boolean };

const WA_MESSAGES: Record<number, WaMsg[]> = {
  0: [
    { id:1, type:'date',     label:'Yesterday', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'incoming', text:'Hi! I came across your agency online. Do you help with full brand identity projects?', time:'3:10 PM', forwarded:false, isImage:false, read:false },
    { id:3, type:'outgoing', text:'Yes, absolutely! We handle logo design, brand guidelines, colour palette, typography, the full package.', time:'3:18 PM', forwarded:false, isImage:false, read:true },
    { id:4, type:'incoming', text:'Great. What does pricing look like for a startup?', time:'3:22 PM', forwarded:false, isImage:false, read:false },
    { id:5, type:'outgoing', text:"Starter packages begin at $1,200. I'll send over a detailed proposal. Can I get your email?", time:'3:25 PM', forwarded:false, isImage:false, read:true },
    { id:6, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:7, type:'incoming', text:'Sounds good! Looking forward to the proposal 🙌', time:'9:40 AM', forwarded:false, isImage:false, read:false },
  ],
  1: [
    { id:1, type:'date',     label:'Yesterday', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'outgoing', text:'Hi Marcus, just a reminder that invoice #INV-2024-112 is due tomorrow. Please let me know if you need the payment link resent.', time:'11:00 AM', forwarded:false, isImage:false, read:true },
    { id:3, type:'incoming', text:'Got it, will process it today. Sorry for the delay!', time:'11:45 AM', forwarded:false, isImage:false, read:false },
    { id:4, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:5, type:'incoming', text:'Payment done! You should receive the confirmation shortly.', time:'6:30 AM', forwarded:false, isImage:false, read:false },
    { id:6, type:'outgoing', text:'Received, thank you! Your receipt has been emailed. You are welcome 😊', time:'6:38 AM', forwarded:false, isImage:false, read:true },
  ],
  2: [
    { id:1, type:'date',     label:'3 days ago', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'incoming', text:'Hey, we loved your portfolio! We need a full e-commerce site built. Can you handle that?', time:'2:00 PM', forwarded:false, isImage:false, read:false },
    { id:3, type:'outgoing', text:'Definitely! We specialise in Shopify and custom builds. What platform are you leaning towards?', time:'2:10 PM', forwarded:false, isImage:false, read:true },
    { id:4, type:'incoming', text:'Probably Shopify. We have about 200 products to migrate from our old site.', time:'2:15 PM', forwarded:false, isImage:false, read:false },
    { id:5, type:'outgoing', text:"No problem at all. I'll prepare a migration plan and share the project brief document shortly.", time:'2:22 PM', forwarded:false, isImage:false, read:true },
    { id:6, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:7, type:'incoming', text:"Waiting for the brief. Hopefully able to share feedback within a few days once I review it!", time:'5:51 PM', forwarded:false, isImage:false, read:false },
  ],
  3: [
    { id:1, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'outgoing', text:'Hi Tom, the landing page is ready for your review. Here is the staging link: staging.yoursite.com', time:'3:55 PM', forwarded:false, isImage:false, read:true },
    { id:3, type:'incoming', text:'Checked it out. Looks clean! Just one thing, can we move the CTA button higher on mobile?', time:'4:30 PM', forwarded:false, isImage:false, read:false },
    { id:4, type:'outgoing', text:'Done! Pushed the update. Refresh the staging link and let me know how it looks.', time:'4:48 PM', forwarded:false, isImage:false, read:true },
    { id:5, type:'incoming', text:'Perfect, that is exactly right. Ok thanks!', time:'4:55 PM', forwarded:false, isImage:false, read:false },
  ],
  4: [
    { id:1, type:'date',     label:'Yesterday', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'incoming', text:'Hello, I need a quotation for a custom CRM integration with our existing system.', time:'1:00 PM', forwarded:false, isImage:false, read:false },
    { id:3, type:'outgoing', text:'Sure! Could you share details about your current system and which CRM you want to connect?', time:'1:12 PM', forwarded:false, isImage:false, read:true },
    { id:4, type:'incoming', text:'We use HubSpot and our backend is Node.js. I will send the API docs.', time:'1:20 PM', forwarded:false, isImage:false, read:false },
    { id:5, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:6, type:'incoming', text:'📄 Document · Here is quotation for the ai integration scope we discussed', time:'4:40 PM', forwarded:false, isImage:false, read:false },
    { id:7, type:'outgoing', text:"Got it, reviewing now. I'll have a quote back to you within 24 hours.", time:'4:52 PM', forwarded:false, isImage:false, read:true },
  ],
  5: [
    { id:1, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'incoming', text:'Hi, I wanted to check on the project status. Are we still on track for the Friday deadline?', time:'10:05 AM', forwarded:false, isImage:false, read:false },
    { id:3, type:'outgoing', text:'Yes, we are on track! The homepage redesign is 90% done. Just finalising the mobile responsiveness.', time:'10:12 AM', forwarded:false, isImage:false, read:true },
    { id:4, type:'incoming', text:'Great! Can you also make sure the contact form goes to my new email? The old one is no longer active.', time:'10:15 AM', forwarded:false, isImage:false, read:false },
    { id:5, type:'outgoing', text:'Updated! Contact form now routes to hello@acmecorp.com. Fixed the broken image on the About page too.', time:'9:48 AM', forwarded:false, isImage:false, read:true },
    { id:6, type:'incoming', text:'Perfect, thank you! One more thing, can we add a live chat widget before launch?', time:'10:02 AM', forwarded:false, isImage:false, read:false },
    { id:7, type:'outgoing', text:"Sure, I'll integrate Crisp. Should be live within the hour. I'll send the test link once it's ready.", time:'10:09 AM', forwarded:false, isImage:false, read:true },
    { id:8, type:'incoming', text:'Sounds good 👍 Looking forward to it!', time:'10:11 AM', forwarded:false, isImage:false, read:false },
  ],
  6: [
    { id:1, type:'date',     label:'Yesterday', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'incoming', text:"Hi! We'd like some product photos edited for our online store. Can you help?", time:'11:30 AM', forwarded:false, isImage:false, read:false },
    { id:3, type:'outgoing', text:'Yes! Send me the raw photos and let me know the style you want: clean white background, lifestyle, etc.', time:'11:42 AM', forwarded:false, isImage:false, read:true },
    { id:4, type:'incoming', text:'Great, sending them now.', time:'11:50 AM', forwarded:false, isImage:false, read:false },
    { id:5, type:'incoming', text:'🖼️ Photo · Image', time:'11:51 AM', forwarded:false, isImage:true, read:false },
    { id:6, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:7, type:'outgoing', text:'Edits done! I am sending you the full set in a Google Drive folder shortly. Let me know if any revisions needed.', time:'3:10 PM', forwarded:false, isImage:false, read:true },
  ],
  7: [
    { id:1, type:'date',     label:'Today', text:'', time:'', forwarded:false, isImage:false, read:false },
    { id:2, type:'outgoing', text:'Hi Ben, the monthly SEO report is ready. Rankings improved by 18% this month. Great progress!', time:'1:00 PM', forwarded:false, isImage:false, read:true },
    { id:3, type:'incoming', text:'Awesome! That is really encouraging. What drove the most growth?', time:'1:30 PM', forwarded:false, isImage:false, read:false },
    { id:4, type:'outgoing', text:'Mainly the blog content we published and the backlinks from the guest posts. The technical audit fixes helped too.', time:'1:38 PM', forwarded:false, isImage:false, read:true },
    { id:5, type:'incoming', text:'Impressive. Can we double the content output next month?', time:'2:10 PM', forwarded:false, isImage:false, read:false },
    { id:6, type:'outgoing', text:'Absolutely, I will put together a content calendar and send it over this week.', time:'2:20 PM', forwarded:false, isImage:false, read:true },
    { id:7, type:'incoming', text:'Okay, got it 🤚', time:'2:54 PM', forwarded:false, isImage:false, read:false },
  ],
};

const WA_DETAIL_TAGS = ['Potential client', 'Website Redesign', 'Priority', 'Premium Support', 'Follow Up', 'spam'];

function WhatsAppPage() {
  const [selectedChat, setSelectedChat] = useState(0);
  const chat = WA_CHATS[selectedChat];

  return (
    <div className="flex flex-1 overflow-hidden">

      {/* Chat list */}
      <div className="w-[195px] shrink-0 border-r border-gray-200 bg-white flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 shrink-0">
          <div>
            <p className="text-[13px] font-bold text-gray-900">Chats</p>
            <div className="flex items-center gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
              <span className="text-[8px] text-gray-500">Tenant: xgenious</span>
            </div>
          </div>
          <MoreHorizontal size={13} className="text-gray-400" />
        </div>
        <div className="px-2 py-1.5 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-2 py-1">
            <Search size={10} className="text-gray-400 shrink-0" />
            <span className="text-[9px] text-gray-400">Search conversations...</span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          {WA_CHATS.map((c, i) => (
            <div
              key={i}
              onClick={() => setSelectedChat(i)}
              className={`flex gap-2 px-2 py-1.5 border-b border-gray-50 cursor-pointer transition-colors ${i === selectedChat ? 'bg-green-50' : 'hover:bg-gray-50'}`}
              style={{ borderLeft: i === selectedChat ? '2px solid #16a34a' : '2px solid transparent' }}
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: c.bg }}>
                {c.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-gray-800 truncate max-w-[85px]">{c.name}</span>
                  <span className="text-[7px] text-gray-400 shrink-0">{c.time}</span>
                </div>
                {c.tag && (
                  <span className="inline-block rounded-full px-1.5 text-[7px] font-medium" style={{ backgroundColor: c.tagBg, color: c.tagColor }}>{c.tag}</span>
                )}
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-[9px] text-gray-400 truncate max-w-[90px]">{c.preview}</p>
                  <div className="flex items-center gap-1 shrink-0">
                    {c.assignee && <span className="rounded bg-gray-100 px-1 text-[6px] font-bold text-gray-600">{c.assignee}</span>}
                    {c.status  && <span className="rounded border border-green-300 px-1 text-[6px] font-semibold text-green-700">{c.status}</span>}
                    {c.badge   && <span className="rounded-full bg-green-500 px-1 text-[7px] font-bold text-white leading-[12px]">{c.badge}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-gray-200 bg-white px-3 py-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white shrink-0" style={{ backgroundColor: chat.bg }}>
              {chat.initials}
            </div>
            <div>
              <p className="text-[11px] font-semibold text-gray-900 leading-tight">{chat.name}</p>
              <p className="text-[9px] text-gray-400">{chat.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RefreshCw size={12} className="text-gray-400 cursor-pointer" />
            <Search    size={12} className="text-gray-400 cursor-pointer" />
            <LayoutGrid size={12} className="text-gray-400 cursor-pointer" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3" style={{ backgroundColor: '#eae6df' }}>
          {(WA_MESSAGES[selectedChat] ?? []).map((msg) => {
            if (msg.type === 'date') return (
              <div key={msg.id} className="flex justify-center my-2">
                <span className="rounded-full bg-white/80 px-3 py-1 text-[9px] text-gray-500 shadow-sm">{msg.label}</span>
              </div>
            );
            if (msg.type === 'incoming') return (
              <div key={msg.id} className="flex gap-1.5 mb-2 items-end">
                <div className="flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-bold text-white shrink-0" style={{ backgroundColor: chat.bg }}>{chat.initials}</div>
                <div className="rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
                  <p className="text-[11px] text-gray-800">{msg.text}</p>
                  <p className="text-[8px] text-gray-400 mt-0.5">{msg.time}</p>
                </div>
              </div>
            );
            if (msg.type === 'outgoing') return (
              <div key={msg.id} className="flex justify-end mb-2 items-end gap-1.5">
                <div className="rounded-lg rounded-tr-none px-2.5 py-1.5 shadow-sm max-w-[80%]" style={{ backgroundColor: '#d9fdd3' }}>
                  {msg.forwarded && (
                    <div className="flex items-center gap-1 mb-1.5 text-[8px] text-gray-500 italic border-l-2 border-gray-400 pl-1.5">
                      ↻ Forwarded
                    </div>
                  )}
                  {msg.isImage ? (
                    <div className="h-14 w-full rounded bg-gray-300 flex items-center justify-center">
                      <span className="text-[8px] text-gray-500">📸 Screenshot</span>
                    </div>
                  ) : (
                    <p className="text-[10px] text-gray-800 whitespace-pre-line leading-relaxed">{msg.text}</p>
                  )}
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[8px] text-gray-500">{msg.time}</span>
                    {msg.read && <span className="text-[8px] text-blue-500">✓✓</span>}
                  </div>
                </div>
                <div className="h-5 w-5 rounded-full bg-gray-300 shrink-0" />
              </div>
            );
            return null;
          })}
        </div>

        <div className="shrink-0 border-t border-gray-200 bg-white">
          <div className="flex items-center gap-2 px-3 py-1.5 border-b border-gray-100">
            <Zap        size={12} className="text-gray-400 cursor-pointer" />
            <button className="rounded-full bg-green-500 p-1.5"><MessageCircle size={9} className="text-white" /></button>
            <ImagePlus  size={12} className="text-gray-400 cursor-pointer" />
            <FileText   size={12} className="text-gray-400 cursor-pointer" />
            <Video      size={12} className="text-gray-400 cursor-pointer" />
            <Music2     size={12} className="text-gray-400 cursor-pointer" />
          </div>
          <div className="flex items-center gap-2 px-3 py-2">
            <Smile size={12} className="text-gray-400 shrink-0 cursor-pointer" />
            <span className="flex-1 text-[10px] text-gray-400">Type a message</span>
            <Mic size={12} className="text-gray-400 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-[185px] shrink-0 border-l border-gray-200 bg-white flex flex-col overflow-y-auto">
        <div className="px-3 py-2.5 border-b border-gray-100 shrink-0">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] font-semibold text-gray-900 truncate max-w-[100px]">{chat.name}</p>
            <button className="flex items-center gap-0.5 rounded-lg bg-green-500 px-2 py-0.5 text-[8px] font-semibold text-white shrink-0">
              Open <ChevronDown size={8} />
            </button>
          </div>
          <p className="text-[8px] text-gray-400">{chat.phone}</p>
        </div>

        <div className="px-3 py-2 border-b border-gray-100">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[8px] font-bold uppercase tracking-wider text-gray-500">Assignees</p>
            <ChevronDown size={9} className="text-gray-400" />
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-[7px] font-bold text-gray-600 shrink-0">JD</div>
            <div className="min-w-0">
              <p className="text-[9px] font-medium text-gray-700 leading-tight">James Doe</p>
              <p className="text-[7px] text-gray-400 truncate max-w-[105px]">james@youragency.com</p>
            </div>
            <Trash2 size={9} className="text-gray-400 shrink-0 cursor-pointer" />
          </div>
          <button className="flex items-center gap-1 text-[8px] text-gray-500">
            <UserPlus size={8} /> Add Assignee
          </button>
        </div>

        <div className="px-3 py-2 border-b border-gray-100">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[8px] font-bold uppercase tracking-wider text-gray-500">Tags</p>
            <ChevronDown size={9} className="text-gray-400" />
          </div>
          <div className="flex flex-wrap gap-1">
            <span className="flex items-center gap-0.5 rounded-full bg-gray-800 px-1.5 py-0.5 text-[7px] font-medium text-white">
              Potential client <span className="ml-0.5 cursor-pointer">×</span>
            </span>
            {WA_DETAIL_TAGS.slice(1).map((tag) => (
              <span key={tag} className="rounded-full border border-dashed border-gray-300 px-1.5 py-0.5 text-[7px] text-gray-500 cursor-pointer">+ {tag}</span>
            ))}
            <span className="text-[7px] text-green-600 cursor-pointer mt-0.5">+ New Tag</span>
          </div>
        </div>

        {['NOTES', 'CRM', '✨ AI SUMMARY'].map((s) => (
          <div key={s} className="flex items-center justify-between px-3 py-2 border-b border-gray-100 cursor-pointer hover:bg-gray-50">
            <p className="text-[8px] font-bold uppercase tracking-wider text-gray-500">{s}</p>
            <ChevronDown size={9} className="text-gray-400" />
          </div>
        ))}
      </div>

    </div>
  );
}

/* ── Email page ── */
const MAIL_NAV = [
  { label: 'Inbox',   icon: Mail,    badge: '99+' },
  { label: 'Sent',    icon: Send,    badge: '15'  },
  { label: 'Drafts',  icon: FileText              },
  { label: 'Outbox',  icon: Archive               },
  { label: 'Archive', icon: Archive               },
  { label: 'Trash',   icon: Trash2,  badge: '99+' },
  { label: 'Spam',    icon: MoreHorizontal         },
];

const EMAILS = [
  { initial: 'A', initBg: '#D1FAE5', initColor: '#059669', from: 'Acme Corp',          addr: 'hello@acmecorp.com',       subject: 'Project Kickoff Details',          preview: "Hi, we're excited to kick off the project. Please review the attached brief and confirm your availability...", time: '2h ago',  tag: null          },
  { initial: 'S', initBg: '#EDE9FE', initColor: '#7C3AED', from: 'Stripe Billing',      addr: 'billing@stripe.com',       subject: 'Payment Received – $2,400',        preview: 'Your invoice #INV-2024-089 has been paid. Funds will appear in your account within 2 business days.',          time: '5h ago',  tag: null          },
  { initial: 'T', initBg: '#E8FBF6', initColor: '#1DB894', from: 'Taskip Updates',      addr: 'updates@taskip.net',       subject: 'New Feature: Taspi AI Assistant',  preview: "We're thrilled to announce Taspi, your new AI assistant. Automate replies, summarise threads and more.",        time: '1d ago',  tag: 'Product'     },
  { initial: 'G', initBg: '#FEE2E2', initColor: '#EF4444', from: 'G2 Digital Markets',  addr: 'noreply@g2digitalmarkets.com', subject: 'A new review has been published', preview: 'A 5-star review has been published for Taskip on G2. We encourage you to respond through your Vendor Portal.',  time: '1w ago',  tag: null,  selected: true },
  { initial: 'U', initBg: '#E0F2FE', initColor: '#0284C7', from: 'Upwork',             addr: 'no-reply@upwork.com',      subject: 'New Job Invitation from Client',   preview: 'A client has sent you a direct contract invitation. The project budget is set at $3,200 for 4 weeks.',            time: '1w ago',  tag: null          },
  { initial: 'G', initBg: '#F1F5F9', initColor: '#64748B', from: 'GitHub Actions',      addr: 'noreply@github.com',       subject: 'CI Build Passed: main branch',     preview: 'Your latest push to main triggered the CI/CD pipeline. All 47 checks passed successfully.',                    time: '2w ago',  tag: null          },
];

const EMAIL_SUMMARIES: Record<number, string[]> = {
  0: ['Client requesting project brief review and availability confirmation.', 'Deadline implied: respond by EOD.', 'Action: Reply with confirmed schedule and any questions.'],
  1: ['Invoice #INV-2024-089 for $2,400 successfully paid.', 'Funds arrive in your account within 2 business days.', 'No action required, for records only.'],
  2: ['Taskip launched Taspi, a new AI assistant for inbox management.', 'Features: automated replies, thread summarisation, smart search.', 'Available now on all Pro plans, no setup needed.'],
  3: ['A 5-star review has been published for Taskip on G2.', 'Vendor response is recommended to boost credibility and ranking.', 'Action: Log in to Vendor Portal and reply to the review.'],
  4: ['A client sent a direct job invitation on Upwork.', 'Budget: $3,200 | Duration: 4 weeks.', 'Action: Review project brief and accept or decline before it expires.'],
  5: ['CI/CD pipeline triggered by latest push to main branch.', 'All 47 checks passed; build is green.', 'Ready for deployment, no action required.'],
};

function EmailPage() {
  const [activeTab, setActiveTab]   = useState<'All'|'Read'|'Unread'>('All');
  const [selectedId, setSelectedId] = useState(0);
  const [summaryState, setSummaryState] = useState<'idle'|'loading'|'done'>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const selected = EMAILS[selectedId];

  function handleSelectEmail(i: number) {
    setSelectedId(i);
    setSummaryState('idle');
  }

  function handleSummary() {
    if (summaryState !== 'idle') return;
    setSummaryState('loading');
    timerRef.current = setTimeout(() => setSummaryState('done'), 1800);
  }

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div className="flex flex-1 overflow-hidden bg-white">
      {/* Left nav */}
      <div className="w-[130px] shrink-0 border-r border-gray-100 bg-gray-50 flex flex-col p-2">
        <button className="mb-3 flex items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-[11px] font-semibold text-white w-full">
          <span className="text-base leading-none">+</span> Compose
        </button>
        {MAIL_NAV.map(({ label, icon: Icon, badge }) => (
          <div key={label} className={`flex items-center justify-between rounded-lg px-2 py-1.5 mb-0.5 cursor-pointer ${label === 'Inbox' ? 'bg-brand-light' : 'hover:bg-gray-100'}`}>
            <div className="flex items-center gap-2">
              <Icon size={12} style={{ color: label === 'Inbox' ? '#1DB894' : '#64748B' }} />
              <span className={`text-[11px] font-medium ${label === 'Inbox' ? 'text-brand' : 'text-gray-600'}`}>{label}</span>
            </div>
            {badge && <span className="rounded-full bg-brand px-1 text-[8px] font-bold text-white leading-[14px]">{badge}</span>}
          </div>
        ))}
      </div>

      {/* Email list */}
      <div className="w-[250px] shrink-0 border-r border-gray-100 flex flex-col overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-gray-100 px-2 py-2">
          <div className="flex flex-1 items-center gap-1.5 rounded-lg bg-gray-50 px-2 py-1.5">
            <Search size={11} className="text-gray-400 shrink-0" />
            <span className="text-[10px] text-gray-400">Search emails...</span>
          </div>
          <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-1.5 py-1.5">
            <FilterIcon size={10} className="text-gray-500" />
          </button>
        </div>
        <div className="flex border-b border-gray-100 px-2">
          {(['All','Read','Unread'] as const).map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className="mr-3 pb-1.5 pt-1.5 text-[10px] font-medium transition-colors" style={{ color: activeTab === t ? '#1DB894' : '#94A3B8', borderBottom: activeTab === t ? '2px solid #1DB894' : '2px solid transparent' }}>
              {t} {t === 'All' ? '30' : t === 'Read' ? '19' : '11'}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-hidden">
          {EMAILS.map((e, i) => (
            <div key={i} onClick={() => handleSelectEmail(i)} className={`flex gap-2 border-b border-gray-50 px-2 py-2 cursor-pointer ${i === selectedId ? 'bg-brand-light' : 'hover:bg-gray-50'}`}>
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold" style={{ backgroundColor: e.initBg, color: e.initColor }}>{e.initial}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-semibold text-gray-800 truncate max-w-[110px]">{e.from}</span>
                  <span className="text-[8px] text-gray-400 shrink-0">{e.time}</span>
                </div>
                <p className="text-[10px] font-medium text-gray-700 truncate">{e.subject}</p>
                <p className="text-[9px] text-gray-400 truncate">{e.preview}</p>
                {e.tag && <span className="mt-0.5 inline-block rounded-full bg-amber-100 px-1.5 text-[8px] font-medium text-amber-600">{e.tag}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Email detail */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 px-4 py-2.5 shrink-0">
          <div>
            <p className="text-[13px] font-semibold text-gray-900">{selected.subject}</p>
            <div className="mt-1 flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold" style={{ backgroundColor: selected.initBg, color: selected.initColor }}>{selected.initial}</div>
              <div>
                <p className="text-[10px] font-medium text-gray-700">{selected.from} <span className="text-gray-400 font-normal">&lt;{selected.addr}&gt;</span></p>
                <p className="text-[9px] text-gray-400">To: ceo &lt;ceo@taskip.net&gt;</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleSummary}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-[9px] font-medium transition-colors cursor-pointer"
              style={{ border: '1px solid #1DB894', color: summaryState === 'idle' ? '#1DB894' : '#fff', backgroundColor: summaryState !== 'idle' ? '#1DB894' : 'transparent' }}
            >
              ✦ Summary
            </button>
            <Reply size={12} className="text-gray-400 cursor-pointer" />
            <Forward size={12} className="text-gray-400 cursor-pointer" />
            <MoreHorizontal size={12} className="text-gray-400 cursor-pointer" />
            <span className="text-[8px] text-gray-400">{selected.time}</span>
          </div>
        </div>

        {/* AI Summary panel */}
        {summaryState !== 'idle' && (
          <div className="shrink-0 mx-4 mt-3 rounded-xl border border-brand/20 bg-brand-light px-4 py-3">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold text-brand">
              <Brain size={11} /> AI Summary
            </p>
            {summaryState === 'loading' ? (
              <div className="space-y-1.5">
                <div className="h-2.5 w-3/4 animate-pulse rounded-full bg-brand/20" />
                <div className="h-2.5 w-full animate-pulse rounded-full bg-brand/20" />
                <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-brand/20" />
                <div className="h-2.5 w-1/2 animate-pulse rounded-full bg-brand/15" />
              </div>
            ) : (
              <ul className="space-y-1">
                {(EMAIL_SUMMARIES[selectedId] ?? []).map((point, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[10px] text-gray-700">
                    <span className="mt-0.5 text-brand shrink-0">•</span> {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Email body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black" style={{ backgroundColor: selected.initBg, color: selected.initColor }}>{selected.initial}</div>
            <span className="text-[13px] font-bold text-gray-800">{selected.from}</span>
          </div>
          <Star size={16} className="mb-2" style={{ color: '#F59E0B', fill: '#F59E0B' }} />
          <h2 className="mb-2 text-[14px] font-bold text-brand">{selected.subject}</h2>
          <p className="mb-2 text-[11px] text-gray-600 leading-relaxed">Hi there,</p>
          <p className="mb-2 text-[11px] text-gray-600 leading-relaxed">{selected.preview}</p>
          <p className="mb-2 text-[11px] text-gray-600 leading-relaxed">
            We encourage you to respond through your <span className="text-brand underline cursor-pointer">Vendor Portal</span>. Visit our <span className="text-brand underline cursor-pointer">Community Guidelines</span> for full details.
          </p>
          <p className="text-[11px] text-gray-600">Kind Regards,<br /><span className="font-medium text-gray-800">The {selected.from} Team</span></p>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function DashboardMockup() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activePage, setActivePage] = useState<'dashboard' | 'pipeline' | 'email' | 'whatsapp' | 'project' | 'service'>('dashboard');

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.disconnect(); } },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
  <VisibleCtx.Provider value={isVisible}>
    <div ref={wrapRef} className="flex h-auto bg-gray-50 overflow-hidden md:h-[540px]">

      {/* Sidebar */}
      <div className="hidden w-[200px] shrink-0 bg-gray-50 border-r border-gray-100 md:flex md:flex-col overflow-y-auto">
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
          <Image src="/logo.svg" alt="Taskip" width={90} height={28} />
          <ChevronLeft size={13} className="text-gray-400" />
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          {/* Quick Access */}
          <p className="mb-2 px-2 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Quick Access</p>
          {QUICK_ACCESS.map(({ label, icon: Icon, badge }) => {
            const page = label === 'Pipeline' ? 'pipeline' : label === 'Dashboard' ? 'dashboard' : label === 'Emails' ? 'email' : label === 'WhatsApp' ? 'whatsapp' : label === 'Projects' ? 'project' : label === 'Services' ? 'service' : null;
            const isActive = page !== null && activePage === page;
            return (
              <div
                key={label}
                onClick={() => page && setActivePage(page)}
                className={`flex items-center justify-between rounded-lg px-2 py-1 ${page ? 'cursor-pointer' : ''} ${isActive ? 'bg-brand-light' : 'hover:bg-white'}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={13} style={{ color: isActive ? '#1DB894' : '#4B5563' }} className="shrink-0" />
                  <span className={`text-[12px] font-medium ${isActive ? 'text-brand' : 'text-gray-700'}`}>{label}</span>
                </div>
                {badge && (
                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-bold text-white leading-none">
                    {badge}
                  </span>
                )}
              </div>
            );
          })}

          {/* Pin a page */}
          <div className="mb-3 mt-1 flex items-center gap-1.5 px-2 py-1">
            <Pin size={10} className="text-gray-400" />
            <span className="text-[11px] text-gray-400">Pin a page</span>
          </div>

          {/* Divider */}
          <div className="mb-3 border-t border-gray-200" />

          {/* Collapsible sections */}
          {MENU_SECTIONS.map(({ label, icon: Icon, color, dot }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-white cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Icon size={13} style={{ color }} />
                <span className="text-[11px] font-semibold tracking-wide text-gray-700">{label}</span>
              </div>
              <div className="flex items-center gap-1">
                {dot && <div className="h-1.5 w-1.5 rounded-full bg-red-500" />}
                <ChevronDown size={11} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex h-12 shrink-0 items-center justify-end gap-2 border-b border-gray-100 bg-white px-5">
          {/* AI button */}
          <div className="relative">
            <button aria-hidden="true" tabIndex={-1} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 hover:bg-gray-50">
              <Brain size={15} style={{ color: '#7C3AED' }} />
            </button>
            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-green-400 border border-white" />
          </div>
          <button aria-hidden="true" tabIndex={-1} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-gray-100">
            <Bell size={14} className="text-gray-500" />
          </button>
          <button aria-hidden="true" tabIndex={-1} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-gray-100">
            <MessageSquare size={14} className="text-gray-500" />
          </button>
          <Image src="/avatar.png" alt="User" width={28} height={28} className="h-7 w-7 rounded-full object-cover shrink-0" />
        </div>

        {/* Scrollable content */}
        {activePage === 'pipeline'  && <PipelinePage />}
        {activePage === 'email'     && <EmailPage />}
        {activePage === 'whatsapp'  && <WhatsAppPage />}
        {activePage === 'project'   && <ProjectPage />}
        {activePage === 'service'   && <ServicePage />}
        {activePage === 'dashboard' && <div className="flex-1 overflow-y-auto p-5">
          {/* Overview header */}
          <FadePanel delay={0} className="mb-4 flex items-center justify-between">
            <p className="text-[15px] font-semibold text-gray-900">Overview</p>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-medium text-gray-600">
                This Year <span className="text-gray-400">▾</span>
              </button>
              <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-medium text-gray-600">
                Customize
              </button>
            </div>
          </FadePanel>

          {/* Stat cards — each staggered */}
          <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
            {STATS.map((s, i) => (
              <FadePanel key={s.label} delay={100 + i * 80}>
                <StatCard stat={s} />
              </FadePanel>
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 gap-3 items-stretch md:grid-cols-2">
            <FadePanel delay={500} className="h-full"><LineChart /></FadePanel>
            <FadePanel delay={620} className="h-full"><LeadsChart /></FadePanel>
          </div>
        </div>}
      </div>

    </div>
  </VisibleCtx.Provider>
  );
}
