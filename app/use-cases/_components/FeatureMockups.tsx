/* Mini app-screen mockups — modelled after real Taskip app screenshots */
import Image from 'next/image';
import { Clock, Lock, Flag, Search, SlidersHorizontal, Columns3, Plus, ChevronDown, ChevronRight, ChevronUp, MoreHorizontal, ArrowLeft, ArrowRight, Calendar, CalendarClock, Building2, Globe, Mail, Phone, MessageSquare, MessageCircle, Video, PhoneCall, FileText, FileCheck2, StickyNote, Sparkles, Tag as TagIcon, Check, Palette, Landmark, UserPlus, Bell, Eye, ExternalLink, Image as ImageIcon, ShieldCheck, DollarSign, List, ListOrdered, AlertTriangle, TrendingUp, Link2, Pin, Pencil, Repeat, Upload, PenLine, Send, User, MapPin, Minus, AlignLeft, AlignCenter, AlignRight, Hash, Radio, CheckSquare, ListChecks, FileUp, ScanFace, Copy, Code2, Download, Grip, Ticket, Zap, GitBranch, Play, CheckCircle2, Trash2, X, Star, Users, ZoomIn, ZoomOut, ShieldOff, ClipboardCheck as ClipboardCheckIcon, RotateCcw as RotateCcwIcon, History as HistoryIcon, Bold, Italic, Strikethrough, Underline, Smile, Paperclip, Mic, Maximize2, Reply, Inbox as InboxIcon, Volume2, Info } from 'lucide-react';
import type {
  PipelineMockupData, InboxMockupData, DiscussionMockupData,
  WorkflowMockupData, BillingMockupData, ProjectsMockupData, BookingCalendarMockupData,
} from '@/data/use-cases';

function AppShell({ title, children, noPad = false }: { title: string; children: React.ReactNode; noPad?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      <div className="flex items-center gap-2.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#28C940' }} />
        </div>
        <span className="text-[11px] font-semibold text-gray-500">{title}</span>
      </div>
      {noPad ? children : <div className="p-3">{children}</div>}
    </div>
  );
}

/* ─── Pipeline ────────────────────────────────────────────────────────────── */

const DEFAULT_PIPELINE: PipelineMockupData = {
  title: 'Sales Pipeline',
  cols: [
    {
      name: 'New Lead', count: 1, total: '$1,800 potential',
      dot: '#8B5CF6', bar: '#8B5CF6',
      cards: [
        { temp: 'Warm', tBg: '#FEF3C7', tCol: '#92400E', name: 'Brand Identity: Apex Studio', initial: 'A', person: 'Alex Chen', amount: '$1,800' },
      ],
    },
    {
      name: 'Proposal Sent', count: 3, total: '$11,200 potential',
      dot: '#3B82F6', bar: '#3B82F6',
      cards: [
        { temp: 'Hot', tBg: '#FEE2E2', tCol: '#991B1B', name: 'Website Redesign: Brightwave', initial: 'D', person: 'Daniel Carter', amount: '$4,800', highlight: true },
        { temp: 'Hot', tBg: '#FEE2E2', tCol: '#991B1B', name: 'Mobile UI Kit: Priya Health', initial: 'P', person: 'Priya Sharma', amount: '$3,900' },
        { temp: 'Warm', tBg: '#FEF3C7', tCol: '#92400E', name: 'Logo Package: Rivera Co.', initial: 'L', person: 'Lucas Rivera', amount: '$2,500' },
      ],
    },
    {
      name: 'Active Client', count: 2, total: '$9,600 contracted',
      dot: '#1DB894', bar: '#1DB894',
      cards: [
        { temp: 'On Track', tBg: '#F0FAF7', tCol: '#065F46', name: 'SEO Campaign: Volkova Retail', initial: 'N', person: 'Nina Volkova', amount: '$3,600' },
        { temp: 'On Track', tBg: '#F0FAF7', tCol: '#065F46', name: 'App Prototype: Park Labs', initial: 'S', person: 'Sarah Park', amount: '$6,000' },
      ],
    },
  ],
};

export function MockupPipeline({ data }: { data?: PipelineMockupData }) {
  const { title, cols } = data ?? DEFAULT_PIPELINE;
  return (
    <AppShell title={title ?? 'Sales Pipeline'} noPad>
      <div className="flex gap-2 overflow-hidden p-3">
        {cols.map(({ name, count, total, dot, bar, cards }) => (
          <div key={name} className="min-w-0 flex-1">
            <div className="mb-2.5 h-[3px] rounded-full" style={{ backgroundColor: bar }} />
            <div className="mb-0.5 flex items-center gap-1.5 px-0.5">
              <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dot }} />
              <span className="truncate text-[7.5px] font-semibold text-gray-700">{name}</span>
              <span
                className="flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-0.5 text-[7px] font-bold text-white"
                style={{ backgroundColor: dot }}
              >
                {count}
              </span>
            </div>
            <div className="mb-2 px-0.5 text-[7px] text-gray-400">{total}</div>
            {cards.map((card, ci) => (
              <div
                key={ci}
                className="mb-1.5 rounded-xl border bg-white p-2"
                style={{
                  borderColor: card.highlight ? 'rgba(29,184,148,0.3)' : '#E5E7EB',
                  boxShadow: card.highlight ? '0 1px 6px rgba(29,184,148,0.12)' : 'none',
                }}
              >
                <span
                  className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[7px] font-semibold"
                  style={{ backgroundColor: card.tBg, color: card.tCol }}
                >
                  {card.temp} ▸
                </span>
                <div className="mt-1.5 text-[8.5px] font-semibold leading-tight text-gray-900">{card.name}</div>
                <div className="mt-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <div
                      className="flex h-4 w-4 items-center justify-center rounded-full text-[7px] font-bold text-white"
                      style={{ backgroundColor: '#1DB894' }}
                    >
                      {card.initial}
                    </div>
                    <span className="text-[7px] text-gray-500">{card.person}</span>
                  </div>
                  <span className="text-[8px] font-bold text-gray-900">{card.amount}</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─── Deal Detail (Overview / Activity / Files+Notes tabs) ────────────────── */

const DEAL_DETAIL = {
  name: 'Website Redesign Deal', value: '$4,200', due: '18 Mar 2026',
  owner: 'James Doe', company: 'Bright Studio Co', site: 'brightstudio.co',
  contact: 'Sarah Connor', email: 'sarah@brightstudio.co',
  tags: ['Priority Client', 'Q1 Pipeline'],
};

const DEAL_ACTIVITIES = [
  { Icon: Video, title: 'Discovery Workshop', meta: '19 Mar · 9:00 AM', color: '#8B5CF6' },
  { Icon: Video, title: 'Kickoff Call: Sarah Connor', meta: '20 Mar · 10:00 AM', color: '#1DB894' },
  { Icon: PhoneCall, title: 'Proposal Walkthrough', meta: '22 Mar · 2:30 PM', color: '#6366F1' },
  { Icon: Mail, title: 'Sent Contract for Review', meta: '24 Mar · 4:15 PM', color: '#F59E0B' },
];

const DEAL_FILES = [
  { name: 'Proposal_v2.pdf', meta: 'PDF · 2.4 MB · 22 Mar', color: '#EF4444' },
  { name: 'Brand_Guidelines.fig', meta: 'Figma · 8.1 MB · 20 Mar', color: '#8B5CF6' },
  { name: 'Contract_Signed.pdf', meta: 'PDF · 1.1 MB · 24 Mar', color: '#EF4444' },
];

const DEAL_NOTES = [
  { text: 'Client prefers a minimal, editorial aesthetic, avoid heavy gradients.', who: 'James Doe · 20 Mar' },
  { text: 'Budget approved for phase 2. Kickoff booked next week.', who: 'James Doe · 22 Mar' },
];

function DealPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 text-[7.5px] font-semibold" style={{ borderColor: '#1DB894', color: '#1DB894' }}>
      {label} <ChevronDown size={7} />
    </span>
  );
}

export function MockupDealDetail({ tab = 'overview' }: { tab?: 'overview' | 'activity' | 'files' }) {
  const d = DEAL_DETAIL;
  const activeTab = tab === 'activity' ? 'Activity' : tab === 'files' ? 'Files' : 'Timeline';
  return (
    <AppShell title="Deal Detail" noPad>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <ArrowLeft size={11} className="shrink-0 text-gray-400" />
          <span className="truncate text-[9px] font-semibold text-gray-900">{d.name}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[7.5px] font-semibold" style={{ color: '#1DB894', border: '1px solid #1DB894' }}>
            <Sparkles size={7} /> Overview
          </span>
          <span className="text-[7.5px] text-gray-500">Value: <b className="text-gray-900">{d.value}</b></span>
          <DealPill label="Prospecting" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-3 py-1.5">
        {['Timeline', 'Activity', 'Tasks', 'Files', 'Notes'].map((t) => (
          <span
            key={t}
            className="pb-1 text-[8px] font-medium"
            style={t === activeTab ? { color: '#1DB894', borderBottom: '1.5px solid #1DB894', fontWeight: 600 } : { color: '#9CA3AF' }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Body: sidebar + tab content */}
      <div className="flex" style={{ height: 232 }}>
        {/* Left sidebar */}
        <div className="w-[38%] shrink-0 overflow-hidden border-r border-gray-100 p-2.5">
          <p className="mb-2 text-[8px] font-semibold text-gray-900">About This Deal</p>

          <p className="mb-1 text-[7.5px] font-semibold text-gray-700">Owner</p>
          <div className="mb-2.5 flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[7px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>J</span>
            <span className="text-[7.5px] text-gray-600">{d.owner}</span>
          </div>

          <p className="mb-1 text-[7.5px] font-semibold text-gray-700">Company</p>
          <div className="mb-2.5 flex flex-col gap-0.5">
            <span className="flex items-center gap-1 text-[7px] text-gray-600"><Building2 size={8} className="text-gray-400" /> {d.company}</span>
            <span className="flex items-center gap-1 text-[7px] text-gray-600"><Globe size={8} className="text-gray-400" /> {d.site}</span>
          </div>

          <p className="mb-1 text-[7.5px] font-semibold text-gray-700">Related Contact</p>
          <div className="mb-2.5 flex items-center gap-1.5">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#6366F1' }}>S</span>
            <span className="text-[7px] font-medium text-gray-700">{d.contact}</span>
            <span className="rounded-full px-1 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}>CLIENT</span>
          </div>

          <p className="mb-1 text-[7.5px] font-semibold text-gray-700">Tag</p>
          <div className="flex flex-wrap gap-1">
            {d.tags.map((t) => (
              <span key={t} className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-medium text-gray-600">{t}</span>
            ))}
          </div>
        </div>

        {/* Right content */}
        <div className="flex-1 overflow-hidden p-2.5">
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                <div><p className="mb-0.5 text-[7px] text-gray-400">Stage</p><DealPill label="Prospecting" /></div>
                <div><p className="mb-0.5 text-[7px] text-gray-400">Status</p><DealPill label="Open" /></div>
                <div><p className="mb-0.5 text-[7px] text-gray-400">Type</p><DealPill label="Warm" /></div>
                <div><p className="mb-0.5 text-[7px] text-gray-400">Priority</p><DealPill label="H" /></div>
              </div>
              <div className="mt-2.5 flex items-center gap-5">
                <div><p className="text-[7px] text-gray-400">Value</p><p className="text-[10px] font-semibold text-gray-900">{d.value}</p></div>
                <div><p className="text-[7px] text-gray-400">Close Date</p><p className="flex items-center gap-1 text-[9px] font-semibold text-gray-700"><Calendar size={8} className="text-gray-400" /> {d.due}</p></div>
              </div>
              <p className="mb-1 mt-3 text-[7.5px] font-semibold text-gray-700">Description</p>
              <p className="rounded-md border border-gray-100 p-1.5 text-[7px] leading-relaxed text-gray-500">
                Full website redesign + brand refresh for {d.company}: 6-week engagement covering UX, visual design, and Webflow build.
              </p>
            </>
          )}

          {tab === 'activity' && (
            <>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-full border border-gray-200 p-0.5">
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[7px] font-semibold text-gray-700">Meeting</span>
                  <span className="px-2 py-0.5 text-[7px] text-gray-400">Call</span>
                </div>
                <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[7px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={7} /> Create</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {DEAL_ACTIVITIES.map((a) => (
                  <div key={a.title} className="flex items-center gap-2 rounded-lg border border-gray-100 px-2 py-1.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: `${a.color}1A` }}>
                      <a.Icon size={10} style={{ color: a.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[8px] font-semibold text-gray-900">{a.title}</p>
                      <p className="text-[7px] text-gray-400">{a.meta}</p>
                    </div>
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>J</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'files' && (
            <>
              <p className="mb-1.5 text-[7.5px] font-semibold text-gray-700">Files</p>
              <div className="flex flex-col gap-1.5">
                {DEAL_FILES.map((f) => (
                  <div key={f.name} className="flex items-center gap-2 rounded-lg border border-gray-100 px-2 py-1.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md" style={{ backgroundColor: `${f.color}1A` }}>
                      <FileText size={10} style={{ color: f.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[8px] font-semibold text-gray-900">{f.name}</p>
                      <p className="text-[7px] text-gray-400">{f.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mb-1.5 mt-3 text-[7.5px] font-semibold text-gray-700">Notes</p>
              <div className="flex flex-col gap-1.5">
                {DEAL_NOTES.map((n) => (
                  <div key={n.text} className="flex items-start gap-2 rounded-lg border border-gray-100 px-2 py-1.5">
                    <StickyNote size={10} className="mt-0.5 shrink-0 text-amber-400" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[7.5px] leading-snug text-gray-700">{n.text}</p>
                      <p className="mt-0.5 text-[6.5px] text-gray-400">{n.who}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Inbox (email) ───────────────────────────────────────────────────────── */

const DEFAULT_INBOX: InboxMockupData = {
  notification: '↑ New message from Daniel',
  emails: [
    { initial: 'D', bg: '#3B82F6', sender: 'Daniel Carter', addr: 'daniel@brightwave.io', time: '1h ago', subject: 'Feedback on homepage wireframes', preview: "Looks great! Just one change on the hero section...", tag: 'Feedback', tagColor: '#3B82F6', selected: true, bold: true },
    { initial: 'P', bg: '#8B5CF6', sender: 'Priya Sharma', addr: 'priya@priyahealth...', time: '4h ago', subject: 'Invoice #INV-007, any update?', preview: 'Hi, just checking in on the payment status for...', tag: 'Billing', tagColor: '#8B5CF6', selected: false, bold: true },
    { initial: 'A', bg: '#1DB894', sender: 'Alex Chen', addr: 'alex@apexstudio...', time: '1d ago', subject: 'New project inquiry: Brand refresh', preview: "We're looking for a designer for our Q3 rebrand...", tag: 'New Lead', tagColor: '#1DB894', selected: false, bold: false },
  ],
  detail: {
    subject: 'Feedback on homepage wireframes', senderName: 'Daniel Carter', senderEmail: 'daniel@brightwave.io',
    toEmail: 'hello@yourteam.com', time: '1h ago',
    headerBg: '#0F172A', headerLabel: 'CLIENT FEEDBACK', headerLabelColor: '#60A5FA',
    headerTitle: 'Brightwave Website Redesign',
    fields: [
      { label: 'CLIENT', value: 'Daniel Carter' },
      { label: 'PROJECT', value: 'Website Redesign: Phase 2' },
      { label: 'ATTACHMENT', value: 'homepage_feedback_v2.pdf', color: '#3B82F6' },
      { label: 'RECEIVED', value: '9 Jul 2026, 11:42' },
    ],
    replyName: 'Daniel',
  },
};

export function MockupInbox({ data }: { data?: InboxMockupData }) {
  const { emails, notification, detail } = data ?? DEFAULT_INBOX;
  return (
    <AppShell title="Inbox" noPad>
      <div className="flex overflow-hidden" style={{ height: 300 }}>
        <div className="flex w-[44%] shrink-0 flex-col border-r border-gray-100">
          <div className="flex items-center gap-1.5 border-b border-gray-100 p-2">
            <div className="flex flex-1 items-center gap-1 rounded-lg bg-gray-100 px-2 py-1">
              <svg width="7" height="7" viewBox="0 0 10 10" fill="none"><circle cx="4" cy="4" r="3" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M7 7l2 2" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span className="text-[7.5px] text-gray-400">Search emails...</span>
            </div>
            <div className="flex items-center rounded-lg border border-gray-200 px-1.5 py-1">
              <svg width="8" height="8" viewBox="0 0 12 12" fill="none"><path d="M1 3h10M3 6h6M5 9h2" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span className="ml-0.5 text-[7.5px] text-gray-600">Filter</span>
            </div>
          </div>
          <div className="flex shrink-0 border-b border-gray-100 px-1.5">
            {[{ label: 'All', count: '20', active: true }, { label: 'Read', count: '2', active: false }, { label: 'Unread', count: '18', active: false }].map(({ label, count, active }) => (
              <div key={label} className="flex items-center gap-1 px-1.5 py-1.5" style={{ borderBottom: active ? '2px solid #1DB894' : '2px solid transparent' }}>
                <span className={`text-[7.5px] font-semibold ${active ? 'text-brand' : 'text-gray-400'}`}>{label}</span>
                <span className="rounded-full px-1 py-0.5 text-[6.5px] font-bold" style={{ backgroundColor: active ? '#1DB894' : '#F3F4F6', color: active ? 'white' : '#9CA3AF' }}>{count}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center border-b border-gray-100 py-1.5">
            <div className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ backgroundColor: '#1DB894' }}>
              <span className="text-[7px] font-semibold text-white">{notification ?? '↑ New email received'}</span>
            </div>
          </div>
          <div className="overflow-hidden">
            {emails.map((email, i) => (
              <div key={i} className="border-b border-gray-50 px-2 py-2" style={{ backgroundColor: email.selected ? '#F0FAF7' : 'white' }}>
                <div className="flex items-start gap-1.5">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: email.bg }}>
                    {email.initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-0.5">
                      <span className="truncate text-[7.5px] font-semibold text-gray-800">{email.sender}</span>
                      <span className="shrink-0 text-[6.5px] text-gray-400">{email.time}</span>
                    </div>
                    <div className={`truncate text-[7.5px] ${email.bold ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>{email.subject}</div>
                    <div className="truncate text-[7px] text-gray-400">{email.preview}</div>
                    {email.tag && (
                      <div className="mt-0.5 flex items-center gap-0.5">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: email.tagColor }} />
                        <span className="text-[6.5px] font-semibold" style={{ color: email.tagColor }}>{email.tag}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col overflow-hidden p-3">
          <div className="mb-1.5">
            <span className="text-[10px] font-bold leading-tight text-gray-900">{detail.subject}</span>
          </div>
          <div className="mb-0.5 text-[7.5px] text-gray-500">{detail.senderName} &lt;{detail.senderEmail}&gt;</div>
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[7px] text-gray-400">To: {detail.toEmail}</span>
            <span className="text-[7px] text-gray-400">{detail.time}</span>
          </div>
          <div className="mb-3 rounded-lg p-2.5" style={{ backgroundColor: detail.headerBg }}>
            <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: detail.headerLabelColor }}>{detail.headerLabel}</div>
            <div className="mt-0.5 text-[9px] font-bold text-white">{detail.headerTitle}</div>
          </div>
          <div className="space-y-2">
            {detail.fields.map(({ label, value, color }) => (
              <div key={label}>
                <div className="text-[6px] font-bold uppercase tracking-wider text-gray-400">{label}</div>
                <div className="text-[8px] font-medium" style={{ color: color ?? '#111827' }}>{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <div className="inline-flex rounded-full px-3 py-1.5" style={{ backgroundColor: '#111827' }}>
              <span className="text-[7.5px] font-semibold text-white">Reply to {detail.replyName}</span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Discussion (Slack-style) ────────────────────────────────────────────── */

const DEFAULT_DISCUSSION: DiscussionMockupData = {
  activeChannel: 'Website Redesign: Brightwave',
  channels: ['Website Redesign: Brightwave', 'Brand Identity: Rivera', 'SEO Campaign'],
  messages: [
    { initial: 'D', bg: '#3B82F6', name: 'Daniel Carter', time: 'Today 11:42 am', content: 'Hey! Just reviewed the latest wireframes, the hero section looks perfect. Can we tweak the CTA color?' },
    { initial: 'Y', bg: '#1DB894', name: 'You', time: '11:55 am', content: "On it! Will push a revised version by EOD. Should it match the brand teal or go slightly darker?", reactions: { emoji: '👍', count: 1 } },
    { initial: 'D', bg: '#3B82F6', name: 'Daniel Carter', time: '12:03 pm', content: "Let's go with the teal, feels more on-brand.", threadCount: 1 },
  ],
};

export function MockupDiscussion({ data }: { data?: DiscussionMockupData }) {
  const { activeChannel, channels, messages } = data ?? DEFAULT_DISCUSSION;
  const channelSlug = activeChannel.split(/[\s—]+/)[0].toLowerCase();
  return (
    <AppShell title="Discussion" noPad>
      <div className="flex overflow-hidden" style={{ height: 350 }}>

        {/* Left sidebar */}
        <div className="flex w-[38%] shrink-0 flex-col border-r border-gray-100 bg-white">
          <div className="border-b border-gray-100 px-2 py-2">
            {['Threads', 'Later'].map((item) => (
              <div key={item} className="flex items-center gap-1.5 rounded-md px-1.5 py-1">
                <div className="h-1.5 w-1.5 rounded-sm bg-gray-300" />
                <span className="text-[7px] text-gray-500">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex-1 overflow-hidden px-2 py-1.5">
            <div className="mb-1 px-1 text-[6px] font-bold uppercase tracking-wider text-gray-400">Project Inboxes</div>
            {channels.map((ch) => {
              const active = ch === activeChannel;
              return (
                <div
                  key={ch}
                  className="mb-0.5 flex items-center gap-1.5 rounded-lg px-1.5 py-1.5"
                  style={{ backgroundColor: active ? '#F0FAF7' : 'transparent', borderLeft: active ? '2px solid #1DB894' : '2px solid transparent' }}
                >
                  <div className="h-2.5 w-2.5 shrink-0 rounded" style={{ backgroundColor: active ? '#1DB894' : '#E5E7EB' }} />
                  <span className="truncate text-[7px] font-medium" style={{ color: active ? '#1DB894' : '#6B7280' }}>{ch}</span>
                </div>
              );
            })}
          </div>
          <div className="border-t border-gray-100 px-2 py-1.5">
            <div className="mb-0.5 px-1 text-[6px] font-bold uppercase tracking-wider text-gray-400">Direct Messages</div>
            {[{ initial: 'D', bg: '#3B82F6', name: 'Daniel Carter' }, { initial: 'P', bg: '#8B5CF6', name: 'Priya Sharma' }].map((dm) => (
              <div key={dm.name} className="flex items-center gap-1.5 rounded-md px-1.5 py-1">
                <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[5.5px] font-bold text-white" style={{ backgroundColor: dm.bg }}>
                  {dm.initial}
                </div>
                <span className="truncate text-[7px] text-gray-500">{dm.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="border-b border-gray-100 px-3 py-2">
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold text-gray-300">#</span>
              <span className="truncate text-[8.5px] font-bold text-gray-900">{activeChannel}</span>
            </div>
            <div className="mt-1 flex gap-2.5">
              {['Messages', 'Files', 'Pins'].map((t, i) => (
                <span key={t} className="pb-0.5 text-[7px] font-semibold" style={{ color: i === 0 ? '#1DB894' : '#9CA3AF', borderBottom: i === 0 ? '1.5px solid #1DB894' : '1.5px solid transparent' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-hidden px-3 py-2.5">
            {messages.map((msg, i) => (
              <div key={i} className="flex gap-2">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white" style={{ backgroundColor: msg.bg }}>
                  {msg.initial}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[7.5px] font-bold text-gray-900">{msg.name}</span>
                    <span className="text-[6.5px] text-gray-400">{msg.time}</span>
                  </div>
                  <div className="mt-0.5 text-[7.5px] leading-relaxed text-gray-700">{msg.content}</div>
                  <div className="mt-1 flex items-center gap-2">
                    {msg.reactions && (
                      <div className="inline-flex items-center gap-0.5 rounded-full border border-gray-200 bg-white px-1.5 py-0.5">
                        <span className="text-[9px]">{msg.reactions.emoji}</span>
                        <span className="text-[6.5px] font-semibold text-gray-500">{msg.reactions.count}</span>
                      </div>
                    )}
                    {msg.threadCount && (
                      <span className="text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>
                        {msg.threadCount} {msg.threadCount === 1 ? 'reply' : 'replies'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200">
            <div className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-1.5">
              <Bold size={9} className="shrink-0 text-gray-400" />
              <Italic size={9} className="shrink-0 text-gray-400" />
              <Strikethrough size={9} className="shrink-0 text-gray-400" />
              <Code2 size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <Link2 size={9} className="shrink-0 text-gray-400" />
              <Smile size={9} className="shrink-0 text-gray-400" />
              <Paperclip size={9} className="shrink-0 text-gray-400" />
              <Mic size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <Maximize2 size={9} className="shrink-0 text-gray-400" />
              <ChevronUp size={9} className="shrink-0 text-gray-400" />
              <div className="flex-1" />
              <div className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[7.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
                <Send size={7} /> Send
              </div>
            </div>
            <div className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-1.5">
              {['P', 'H1', 'H2', 'H3'].map((t) => (
                <span key={t} className="flex h-3.5 w-3.5 shrink-0 items-center justify-center text-[6.5px] font-bold text-gray-400">{t}</span>
              ))}
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <Underline size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <List size={9} className="shrink-0 text-gray-400" />
              <ListOrdered size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <AlignLeft size={9} className="shrink-0 text-gray-400" />
              <AlignCenter size={9} className="shrink-0 text-gray-400" />
              <AlignRight size={9} className="shrink-0 text-gray-400" />
            </div>
            <div className="px-3 py-2">
              <span className="text-[7.5px] text-gray-400">Message #{channelSlug}...</span>
              <div className="mt-1 text-[6px] text-gray-300">Enter to send · Shift+Enter for new line</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Discussion: Threads overview ────────────────────────────────────────── */

const DISCUSSION_THREADS = [
  {
    channel: 'Website Redesign: Brightwave', date: '02 Jul 2026, 12:44 pm',
    initial: 'D', bg: '#3B82F6', name: 'Daniel Carter',
    preview: 'Feedback on the last round: hero spacing and mobile nav look great. A few small copy tweaks left before we...',
    replies: 1,
  },
  {
    channel: 'Brand Identity: Rivera', date: '02 Jul 2026, 12:44 pm',
    initial: 'P', bg: '#8B5CF6', name: 'Priya Sharma',
    preview: "Thanks for the update, I'd like to proceed with the darker palette. Could you share the revised files by...",
    replies: 1,
  },
  {
    channel: 'SEO Campaign', date: '01 Jul 2026, 4:12 pm',
    initial: 'L', bg: '#F59E0B', name: 'Lucas Rivera',
    preview: 'Keyword report is attached, rankings are trending up across all target pages this month...',
    replies: 3,
  },
];

export function MockupDiscussionThreads() {
  return (
    <AppShell title="Discussion" noPad>
      <div className="flex overflow-hidden" style={{ height: 360 }}>

        {/* Left sidebar */}
        <div className="flex w-[34%] shrink-0 flex-col gap-2.5 overflow-hidden border-r border-gray-100 bg-white px-2 py-2">
          <div className="flex items-center gap-1.5 rounded-lg px-1.5 py-1.5" style={{ backgroundColor: '#F0FAF7' }}>
            <MessageSquare size={9} style={{ color: '#1DB894' }} />
            <span className="flex-1 text-[7px] font-semibold" style={{ color: '#1DB894' }}>Threads</span>
            <span className="rounded-full px-1 text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>20</span>
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <Clock size={9} className="text-gray-400" />
            <span className="text-[7px] text-gray-500">Later</span>
          </div>

          <div>
            <div className="mb-1 flex items-center gap-1 px-1">
              <ChevronDown size={7} className="text-gray-400" />
              <span className="text-[6px] font-bold uppercase tracking-wider text-gray-400">Channels</span>
            </div>
            <div className="mb-1 flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1">
              <Search size={7} className="text-gray-300" />
              <span className="text-[6.5px] text-gray-300">Search channels</span>
            </div>
            <div className="flex items-center gap-1.5 px-1.5 py-1">
              <Hash size={8} className="text-gray-400" />
              <span className="text-[7px] text-gray-600">General</span>
            </div>
            <div className="flex items-center gap-1 px-1.5 py-1">
              <Plus size={8} style={{ color: '#1DB894' }} />
              <span className="text-[7px] font-semibold" style={{ color: '#1DB894' }}>Add Channel</span>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="mb-1 flex items-center gap-1 px-1">
              <ChevronDown size={7} className="text-gray-400" />
              <span className="text-[6px] font-bold uppercase tracking-wider text-gray-400">Project Inboxes</span>
            </div>
            <div className="mb-1 flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1">
              <Search size={7} className="text-gray-300" />
              <span className="text-[6.5px] text-gray-300">Search project inboxes</span>
            </div>
            {['Website Redesign: Brightwave', 'Brand Identity: Rivera', 'SEO Campaign', 'Client Onboarding: Coastal', 'Support Requests'].map((p) => (
              <div key={p} className="flex items-center gap-1.5 px-1.5 py-1">
                <InboxIcon size={8} className="shrink-0 text-gray-400" />
                <span className="truncate text-[7px] text-gray-600">{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main: thread list */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <MessageSquare size={10} style={{ color: '#1DB894' }} />
              <span className="text-[9px] font-bold text-gray-900">Threads</span>
              <span className="rounded-full px-1.5 py-px text-[6.5px] font-bold" style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}>20</span>
            </div>
            <div className="flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1">
              <Search size={7} className="text-gray-300" />
              <span className="text-[6.5px] text-gray-300">Search threads...</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-2">
            <span className="rounded-full px-2 py-0.5 text-[6.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>All 20</span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[6.5px] font-semibold text-gray-500">Channels 18</span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[6.5px] font-semibold text-gray-500">Direct Messages 2</span>
          </div>

          <div className="flex-1 space-y-2 overflow-hidden px-3 py-2">
            {DISCUSSION_THREADS.map((t) => (
              <div key={t.channel} className="rounded-lg border border-gray-100 p-2">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="truncate rounded-full bg-gray-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-600"># {t.channel}</span>
                  <span className="shrink-0 text-[6px] text-gray-400">{t.date}</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: t.bg }}>
                    {t.initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 text-[7px] font-bold text-gray-900">{t.name}</div>
                    <p className="line-clamp-2 text-[6.5px] leading-relaxed text-gray-600">{t.preview}</p>
                    <div className="mt-1 flex items-center gap-1">
                      <span className="flex h-3 w-3 items-center justify-center rounded-full" style={{ backgroundColor: '#FBEAE9' }}>
                        <Reply size={6.5} style={{ color: '#E15B4F' }} />
                      </span>
                      <span className="text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>{t.replies} {t.replies === 1 ? 'reply' : 'replies'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Discussion: AI summary + draft reply ────────────────────────────────── */

export function MockupDiscussionAI() {
  return (
    <AppShell title="Discussion" noPad>
      <div className="flex overflow-hidden" style={{ height: 420 }}>

        {/* Left sidebar */}
        <div className="flex w-[34%] shrink-0 flex-col gap-1 overflow-hidden border-r border-gray-100 bg-white px-2 py-2">
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <MessageSquare size={9} className="text-gray-400" />
            <span className="flex-1 text-[7px] text-gray-500">Threads</span>
            <span className="rounded-full px-1 text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>20</span>
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <Clock size={9} className="text-gray-400" />
            <span className="text-[7px] text-gray-500">Later</span>
          </div>
          <div className="my-0.5 h-px bg-gray-100" />
          <div className="flex items-center gap-1 px-1 py-1">
            <ChevronRight size={7} className="text-gray-400" />
            <span className="text-[6px] font-bold uppercase tracking-wider text-gray-400">Channels</span>
          </div>
          <div className="flex items-center gap-1 px-1 py-1">
            <ChevronRight size={7} className="text-gray-400" />
            <span className="text-[6px] font-bold uppercase tracking-wider text-gray-400">Project Inboxes</span>
          </div>
          <div className="flex items-center gap-1 px-1 py-1">
            <ChevronDown size={7} className="text-gray-400" />
            <span className="flex-1 text-[6px] font-bold uppercase tracking-wider text-gray-400">Direct Messages</span>
            <Plus size={8} className="text-gray-400" />
          </div>
          <div className="mb-0.5 flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1">
            <Search size={7} className="text-gray-300" />
            <span className="text-[6.5px] text-gray-300">Search direct messages</span>
          </div>
          <div className="mb-1 flex items-center gap-1">
            <span className="rounded-full px-1.5 py-0.5 text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>All</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-semibold text-gray-500">Team</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-semibold text-gray-500">Contacts</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg px-1.5 py-1.5" style={{ backgroundColor: '#F0FAF7' }}>
            <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#EC4899' }}>S</div>
            <span className="truncate text-[7px] font-semibold text-gray-800">Sophia Bennett</span>
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1.5">
            <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#3B82F6' }}>R</div>
            <span className="truncate text-[7px] text-gray-600">Rakibul Hasan</span>
          </div>
        </div>

        {/* Main area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white" style={{ backgroundColor: '#EC4899' }}>S</div>
              <div>
                <div className="text-[8px] font-bold text-gray-900">Sophia Bennett</div>
                <div className="text-[6px] text-gray-400">Offline</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400">
              <Search size={9} />
              <Volume2 size={9} />
              <Info size={9} />
            </div>
          </div>
          <div className="flex gap-2.5 border-b border-gray-100 px-3 py-1.5">
            <span className="flex items-center gap-1 pb-1 text-[7px] font-semibold" style={{ color: '#1DB894', borderBottom: '1.5px solid #1DB894' }}>
              <MessageSquare size={8} /> Messages
            </span>
            <span className="flex items-center gap-1 pb-1 text-[7px] font-semibold text-gray-400">
              <Paperclip size={8} /> Files
            </span>
            <span className="flex items-center gap-1 pb-1 text-[7px] font-semibold text-gray-400">
              <Pin size={8} /> Pins
            </span>
          </div>

          <div className="flex-1 space-y-2.5 overflow-hidden px-3 py-2">
            {/* AI summary card */}
            <div className="rounded-lg border p-2" style={{ backgroundColor: '#EAF2FE', borderColor: '#BFDBFE' }}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[7.5px] font-bold" style={{ color: '#2563EB' }}>
                  <Sparkles size={8} /> Email Summary <ChevronDown size={7} />
                </span>
                <span className="flex items-center gap-2">
                  <span className="flex items-center gap-0.5 text-[6.5px] font-semibold" style={{ color: '#2563EB' }}>
                    <PenLine size={7} /> Draft reply
                  </span>
                  <X size={8} style={{ color: '#2563EB' }} />
                </span>
              </div>
              <div className="mb-0.5 text-[6px] font-bold uppercase tracking-wide text-gray-500">Overview</div>
              <p className="mb-1.5 text-[6.5px] leading-relaxed text-gray-600">
                Sophia asked about the remaining balance and requested a Stripe payment link before Friday.
              </p>
              <div className="mb-0.5 text-[6px] font-bold uppercase tracking-wide text-gray-500">Key Points</div>
              <ul className="mb-1.5 space-y-0.5 text-[6.5px] leading-relaxed text-gray-600">
                <li>• Scope for Phase 2 confirmed and approved</li>
                <li>• Invoice requested by Friday</li>
                <li>• Prefers Stripe over PayPal for payment</li>
              </ul>
              <div className="mb-0.5 text-[6px] font-bold uppercase tracking-wide text-gray-500">Action Items</div>
              <p className="text-[6.5px] leading-relaxed text-gray-600">Send the Stripe payment link for the remaining balance.</p>
            </div>

            {/* Date divider */}
            <div className="flex items-center gap-2 py-0.5">
              <div className="h-px flex-1 bg-gray-100" />
              <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[6px] font-semibold text-gray-400">Thursday, July 2, 2026</span>
              <div className="h-px flex-1 bg-gray-100" />
            </div>

            {/* Message */}
            <div className="flex gap-1.5">
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>T</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-[7px] font-bold text-gray-900">Taskip Team</span>
                  <span className="rounded bg-gray-100 px-1 text-[5.5px] font-bold text-gray-500">ADMIN</span>
                  <span className="text-[6px] text-gray-400">02 Jul 2026, 02:04 pm</span>
                </div>
                <p className="mt-0.5 text-[7px] leading-relaxed text-gray-700">Hi Sophia, just following up on the onboarding checklist, any questions so far?</p>
              </div>
            </div>
          </div>

          {/* Composer with AI icon */}
          <div className="border-t border-gray-200">
            <div className="flex items-center gap-1.5 px-3 py-1.5">
              <Bold size={9} className="shrink-0 text-gray-400" />
              <Italic size={9} className="shrink-0 text-gray-400" />
              <Strikethrough size={9} className="shrink-0 text-gray-400" />
              <Code2 size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <Link2 size={9} className="shrink-0 text-gray-400" />
              <Smile size={9} className="shrink-0 text-gray-400" />
              <Paperclip size={9} className="shrink-0 text-gray-400" />
              <Mic size={9} className="shrink-0 text-gray-400" />
              <div className="mx-0.5 h-3 w-px shrink-0 bg-gray-200" />
              <Sparkles size={9} className="shrink-0" style={{ color: '#2563EB' }} />
              <div className="flex-1" />
              <div className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[7.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
                <Send size={7} /> Send
              </div>
            </div>
            <div className="border-t border-gray-100 px-3 py-2">
              <span className="text-[7.5px] text-gray-400">Message Sophia Bennett</span>
              <div className="mt-1 text-[6px] text-gray-300">Enter to send · Shift+Enter for new line</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Discussion: Channel settings ────────────────────────────────────────── */

export function MockupChannelSettings() {
  return (
    <AppShell title="Discussion" noPad>
      <div className="overflow-hidden bg-white p-3" style={{ height: 340 }}>
        <div className="mb-3 flex items-start justify-between">
          <div>
            <div className="text-[11px] font-bold text-gray-900">#General</div>
            <div className="mt-0.5 text-[7.5px] text-gray-500">Manage settings, members, and info for this channel.</div>
          </div>
          <X size={11} className="text-gray-400" />
        </div>

        <div className="mb-2 flex items-center gap-4 border-b border-gray-100">
          <span className="pb-1.5 text-[8px] font-semibold" style={{ color: '#1DB894', borderBottom: '1.5px solid #1DB894' }}>About Channel</span>
          <span className="flex items-center gap-1 pb-1.5 text-[8px] font-semibold text-gray-500">
            Members
            <span className="rounded-full bg-gray-100 px-1.5 text-[6.5px] font-bold text-gray-600">1</span>
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-100">
          <div className="border-b border-gray-100 px-3 py-2.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[6.5px] font-bold uppercase tracking-wider text-gray-400">Title</span>
              <Pencil size={8} className="text-gray-400" />
            </div>
            <div className="text-[8.5px] font-semibold text-gray-900">General</div>
          </div>
          <div className="border-b border-gray-100 px-3 py-2.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[6.5px] font-bold uppercase tracking-wider text-gray-400">Description</span>
              <Pencil size={8} className="text-gray-400" />
            </div>
            <div className="text-[8px] text-gray-400">No description. Click to add one.</div>
          </div>
          <div className="border-b border-gray-100 px-3 py-2.5">
            <div className="mb-1 text-[6.5px] font-bold uppercase tracking-wider text-gray-400">Created By</div>
            <div className="text-[8px] text-gray-600">Taskip Team on 19 Jul 2026</div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-2.5">
            <Trash2 size={9} style={{ color: '#EF4444' }} />
            <span className="text-[8px] font-semibold" style={{ color: '#EF4444' }}>Delete Channel</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Invoice ────────────────────────────────────────────────────────────── */

export function MockupInvoice() {
  const gateways = [
    { label: 'Pay with Paypal', selected: false },
    { label: 'Pay with Stripe', selected: true },
    { label: 'Pay with FastSpring', selected: false },
    { label: 'Manual Payment', selected: false },
  ];
  return (
    <AppShell title="Invoice: Website Redesign" noPad>
      <div className="flex overflow-hidden" style={{ height: 340 }}>

        {/* Left: Invoice document */}
        <div className="flex-1 overflow-hidden border-r border-gray-100 bg-white p-3">
          <div className="mb-2 text-center text-[13px] font-bold" style={{ color: '#1DB894' }}>Invoice</div>

          {/* Meta */}
          <div className="mb-2 text-right text-[6.5px]">
            <div className="text-gray-500">Invoice Number : <span className="font-semibold text-gray-800">INV-2026-Jul-007</span></div>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-gray-500">
              Issue Date :
              <span className="rounded border border-gray-200 px-1.5 py-0.5 text-gray-800">07-07-2026</span>
            </div>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-gray-500">
              Due Date :
              <span className="rounded border border-gray-200 px-1.5 py-0.5 text-gray-800">21-07-2026</span>
            </div>
          </div>

          {/* Billing from → to */}
          <div className="mb-2 flex items-center gap-1.5">
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="mb-0.5 text-[6px] text-gray-400">Billing From:</div>
              <div className="text-[7.5px] font-bold text-gray-900">Your Studio</div>
              <div className="text-[6.5px] text-gray-500">you@studio.com</div>
              <div className="text-[6.5px] text-gray-500">123 Creative Ave</div>
            </div>
            <div className="shrink-0 text-[12px] text-gray-400">→</div>
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="mb-0.5 text-[6px] text-gray-400">Billing To:</div>
              <div className="text-[7.5px] font-bold text-gray-900">Daniel Carter</div>
              <div className="text-[6.5px] text-gray-500">daniel@brightwave.io</div>
              <div className="text-[6.5px] text-gray-500">United States</div>
            </div>
          </div>

          {/* Table header */}
          <div className="mb-1 flex rounded bg-gray-50 px-2 py-1 text-[6.5px] font-bold uppercase tracking-wider text-gray-400">
            <span className="flex-1">Item Name</span>
            <span className="w-5 text-center">Qty</span>
            <span className="w-10 text-center">Rate</span>
            <span className="w-6 text-center">Tax</span>
            <span className="w-12 text-right">Amount</span>
          </div>

          {/* Line item */}
          <div className="mb-1.5 rounded border border-gray-200 px-2 py-1.5">
            <div className="flex items-start gap-1">
              <div className="flex-1">
                <div className="text-[7.5px] font-semibold text-gray-900">Website Redesign: Phase 2</div>
                <div className="text-[6px] text-gray-400">Full homepage + 3 inner pages</div>
              </div>
              <span className="w-5 text-center text-[7px] text-gray-700">1</span>
              <span className="w-10 text-center text-[7px] text-gray-700">$2,400</span>
              <span className="w-6 text-center text-[7px] text-gray-700">0%</span>
              <span className="w-12 text-right text-[7.5px] font-semibold text-gray-900">$2,400</span>
            </div>
          </div>

          {/* Add item */}
          <div className="mb-2 flex items-center gap-0.5 text-[7px] font-semibold" style={{ color: '#1DB894' }}>
            <span>+</span><span>Add Item</span>
          </div>

          {/* Totals */}
          <div className="space-y-0.5 border-t border-gray-100 pt-1.5 text-[7.5px]">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span className="font-medium text-gray-800">$2,400</span></div>
            <div className="flex justify-between text-gray-500"><span>Tax</span><span className="font-medium text-gray-800">$0</span></div>
            <div className="flex justify-between text-gray-500">
              <span>Discount</span>
              <span className="font-semibold" style={{ color: '#1DB894' }}>+ Add Discount</span>
            </div>
            <div className="flex justify-between rounded bg-gray-100 px-2 py-1.5">
              <span className="font-bold text-gray-900">Total:</span>
              <span className="font-bold text-gray-900">$2,400</span>
            </div>
          </div>
        </div>

        {/* Right: Settings sidebar */}
        <div className="w-[38%] shrink-0 overflow-hidden bg-gray-50 p-2.5">
          <div className="mb-1.5 border-b border-gray-200 pb-1.5 text-[8px] font-bold text-gray-900">Invoice</div>

          {/* Theme colors */}
          <div className="mb-2">
            <div className="mb-1 text-[7px] font-semibold text-gray-700">Theme Color</div>
            <div className="flex gap-1">
              {['#5B6CF0', '#93C5FD', '#6EE7B7', '#C4B5FD', '#9CA3AF'].map((c, i) => (
                <div key={c} className="h-4 w-4 rounded" style={{ backgroundColor: c, outline: i === 0 ? '2px solid #1DB894' : 'none', outlineOffset: '1px' }} />
              ))}
            </div>
          </div>

          {/* Currency */}
          <div className="mb-2">
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Currency</div>
            <div className="flex items-center justify-between rounded border border-gray-200 bg-white px-1.5 py-1">
              <span className="text-[6.5px] text-gray-600">🇺🇸 United States dollar (USD)</span>
              <span className="text-[7px] text-gray-400">▾</span>
            </div>
          </div>

          {/* Payment details */}
          <div className="mb-2">
            <div className="mb-1 text-[7px] font-semibold text-gray-700">Payment Details</div>
            <div className="mb-0.5 text-[6.5px] text-gray-500">Choose How to Pay</div>
            <div className="mb-1.5 flex gap-1">
              {[{ label: 'Full Amount', sel: true }, { label: 'Partial', sel: false }].map(({ label, sel }) => (
                <div key={label} className="flex items-center gap-0.5 rounded border border-gray-200 bg-white px-1.5 py-0.5">
                  <div className="h-2 w-2 shrink-0 rounded-full" style={{ border: sel ? '2px solid #1DB894' : '1.5px solid #D1D5DB', backgroundColor: sel ? '#1DB894' : 'transparent' }} />
                  <span className="text-[6.5px] text-gray-700">{label}</span>
                </div>
              ))}
            </div>
            <div className="mb-0.5 text-[6.5px] text-gray-500">Payment Gateways</div>
            <div className="space-y-0.5">
              {gateways.map(({ label, selected }) => (
                <div key={label} className="flex items-center gap-1 rounded border border-gray-200 bg-white px-1.5 py-0.5">
                  <div className="h-2 w-2 shrink-0 rounded-full" style={{ border: selected ? '2px solid #1DB894' : '1.5px solid #D1D5DB', backgroundColor: selected ? '#1DB894' : 'transparent' }} />
                  <span className="text-[6.5px] text-gray-700">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Templates button */}
          <div className="rounded border border-gray-200 bg-white py-1.5 text-center text-[7px] font-semibold text-gray-700">
            Invoice Templates
          </div>
        </div>

      </div>
    </AppShell>
  );
}

/* ─── Client Portal: paid invoice view (no settings sidebar) ──────────────── */

export function MockupClientPortalInvoicePaid() {
  return (
    <AppShell title="Invoice: Website Redesign" noPad>
      <div className="relative overflow-hidden" style={{ height: 340 }}>
        <div className="mx-auto h-full max-w-[420px] overflow-hidden bg-white p-3">
          <div className="mb-2 text-center text-[13px] font-bold" style={{ color: '#1DB894' }}>Invoice</div>

          {/* Meta */}
          <div className="mb-2 text-right text-[6.5px]">
            <div className="text-gray-500">Invoice Number : <span className="font-semibold text-gray-800">INV-2026-Jul-007</span></div>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-gray-500">
              Issue Date :
              <span className="rounded border border-gray-200 px-1.5 py-0.5 text-gray-800">07-07-2026</span>
            </div>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-gray-500">
              Due Date :
              <span className="rounded border border-gray-200 px-1.5 py-0.5 text-gray-800">21-07-2026</span>
            </div>
          </div>

          {/* Billing from → to */}
          <div className="mb-2 flex items-center gap-1.5">
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="mb-0.5 text-[6px] text-gray-400">Billing From:</div>
              <div className="text-[7.5px] font-bold text-gray-900">Your Studio</div>
              <div className="text-[6.5px] text-gray-500">you@studio.com</div>
              <div className="text-[6.5px] text-gray-500">123 Creative Ave</div>
            </div>
            <div className="shrink-0 text-[12px] text-gray-400">→</div>
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="mb-0.5 text-[6px] text-gray-400">Billing To:</div>
              <div className="text-[7.5px] font-bold text-gray-900">Daniel Carter</div>
              <div className="text-[6.5px] text-gray-500">daniel@brightwave.io</div>
              <div className="text-[6.5px] text-gray-500">United States</div>
            </div>
          </div>

          {/* Table header */}
          <div className="mb-1 flex rounded bg-gray-50 px-2 py-1 text-[6.5px] font-bold uppercase tracking-wider text-gray-400">
            <span className="flex-1">Item Name</span>
            <span className="w-5 text-center">Qty</span>
            <span className="w-10 text-center">Rate</span>
            <span className="w-6 text-center">Tax</span>
            <span className="w-12 text-right">Amount</span>
          </div>

          {/* Line item */}
          <div className="mb-1.5 rounded border border-gray-200 px-2 py-1.5">
            <div className="flex items-start gap-1">
              <div className="flex-1">
                <div className="text-[7.5px] font-semibold text-gray-900">Website Redesign: Phase 2</div>
                <div className="text-[6px] text-gray-400">Full homepage + 3 inner pages</div>
              </div>
              <span className="w-5 text-center text-[7px] text-gray-700">1</span>
              <span className="w-10 text-center text-[7px] text-gray-700">$2,400</span>
              <span className="w-6 text-center text-[7px] text-gray-700">0%</span>
              <span className="w-12 text-right text-[7.5px] font-semibold text-gray-900">$2,400</span>
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-0.5 border-t border-gray-100 pt-1.5 text-[7.5px]">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span className="font-medium text-gray-800">$2,400</span></div>
            <div className="flex justify-between text-gray-500"><span>Tax</span><span className="font-medium text-gray-800">$0</span></div>
            <div className="flex justify-between rounded bg-gray-100 px-2 py-1.5">
              <span className="font-bold text-gray-900">Total:</span>
              <span className="font-bold text-gray-900">$2,400</span>
            </div>
            <div className="flex justify-between pt-0.5 text-gray-500"><span>Paid on 12 Jul, 2026</span><span className="font-semibold" style={{ color: '#1DB894' }}>via Stripe</span></div>
          </div>
        </div>

        {/* PAID seal — over the line-item area */}
        <div
          className="pointer-events-none absolute"
          style={{ left: '50%', top: '58%', transform: 'translate(-50%, -50%) rotate(-14deg)' }}
        >
          <span
            className="flex items-center justify-center rounded-lg px-3 py-1 text-[16px] font-black tracking-widest"
            style={{ color: '#1DB894', border: '3px solid #1DB894', opacity: 0.9 }}
          >
            PAID
          </span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Client Portal: branding settings + live branded login preview ──────── */

export function MockupClientPortalBranding() {
  return (
    <AppShell title="Client Portal: Branding" noPad>
      <div className="flex overflow-hidden" style={{ height: 340 }}>

        {/* Left: branding settings */}
        <div className="flex-1 overflow-hidden border-r border-gray-100 bg-white p-3">
          <div className="mb-2 text-[9px] font-bold text-gray-900">Client Portal Branding</div>
          <div className="mb-2.5 text-[6.5px] text-gray-400">Customize how your portal looks to clients.</div>

          <div className="mb-2.5">
            <div className="mb-1 text-[7px] font-semibold text-gray-700">Logo</div>
            <div className="flex items-center gap-2 rounded border border-gray-200 p-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[8px] font-bold text-white" style={{ backgroundColor: '#0F172A' }}>SN</span>
              <span className="text-[7px] text-gray-600">Studio Nova</span>
              <span className="ml-auto text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>Change</span>
            </div>
          </div>

          <div className="mb-2.5">
            <div className="mb-1 flex items-center gap-1 text-[7px] font-semibold text-gray-700"><Palette size={8} /> Brand Color</div>
            <div className="flex gap-1">
              {['#0F172A', '#1DB894', '#6366F1', '#F59E0B', '#EF4444'].map((c, i) => (
                <div key={c} className="h-4 w-4 rounded" style={{ backgroundColor: c, outline: i === 1 ? '2px solid #1DB894' : 'none', outlineOffset: '1px' }} />
              ))}
            </div>
          </div>

          <div className="mb-2.5">
            <div className="mb-1 flex items-center gap-1 text-[7px] font-semibold text-gray-700"><Globe size={8} /> Custom Domain</div>
            <div className="flex items-center justify-between rounded border border-gray-200 bg-gray-50 px-1.5 py-1">
              <span className="text-[6.5px] text-gray-700">portal.studionova.com</span>
              <span className="flex items-center gap-0.5 text-[6px] font-semibold" style={{ color: '#1DB894' }}><Check size={7} strokeWidth={3} /> Connected</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded border border-gray-200 px-1.5 py-1.5">
            <span className="text-[6.5px] font-semibold text-gray-700">Remove Taskip Branding</span>
            <span className="relative flex h-3 w-6 items-center rounded-full" style={{ backgroundColor: '#1DB894' }}>
              <span className="absolute h-2.5 w-2.5 rounded-full bg-white" style={{ left: 12 }} />
            </span>
          </div>
        </div>

        {/* Right: live branded login preview */}
        <div className="w-[42%] shrink-0 overflow-hidden bg-gray-50 p-2.5">
          <div className="mb-1.5 text-[6.5px] font-semibold uppercase tracking-wide text-gray-400">Live Preview</div>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-2 py-1.5">
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#28C940' }} />
              </div>
              <div className="flex flex-1 items-center justify-center">
                <div className="flex items-center gap-0.5 rounded-full border border-gray-200 bg-white px-1.5 py-0.5">
                  <Lock size={6} className="text-gray-400" />
                  <span className="text-[5.5px] text-gray-500">portal.studionova.com</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center px-3 py-4 text-center">
              <span className="flex h-6 w-6 items-center justify-center rounded-md text-[8.5px] font-bold text-white" style={{ backgroundColor: '#0F172A' }}>SN</span>
              <div className="mt-1 text-[7.5px] font-bold text-gray-900">Studio Nova</div>
              <div className="mt-2 text-[9px] font-bold text-gray-900">Welcome back!</div>
              <div className="mt-2.5 w-full text-left">
                <div className="mb-0.5 text-[5.5px] font-semibold text-gray-700">Email Address</div>
                <div className="mb-1.5 h-4 rounded border border-gray-200" />
                <div className="mb-0.5 text-[5.5px] font-semibold text-gray-700">Password</div>
                <div className="h-4 rounded border border-gray-200" />
              </div>
              <div className="mt-2 w-full rounded py-1 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>Sign In</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Invoice: Publish & one-click send ──────────────────────────────────── */

export function MockupInvoicePublish() {
  return (
    <AppShell title="taskip.net/invoice/inv-2026-jul-007" noPad>
      <div className="flex gap-2 bg-gray-50 p-2.5" style={{ height: 340 }}>

        {/* Left: public invoice document */}
        <div className="flex-1 overflow-hidden rounded-lg bg-white shadow-sm">
          {/* Indigo header band */}
          <div className="relative px-3 pb-2.5 pt-2.5" style={{ backgroundColor: '#5B5BF0' }}>
            <div className="flex items-start justify-between">
              <div className="text-[14px] font-bold text-white">Invoice</div>
              <span className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold text-white" style={{ background: 'linear-gradient(135deg,#F97362,#EF5A3C)' }}>B</span>
            </div>
            <div className="my-1.5 h-px w-full bg-white/25" />
            <div className="flex gap-3">
              <div className="flex-1">
                <div className="text-[6px] text-white/70">Bill From</div>
                <div className="text-[7.5px] font-bold text-white">Bright Studio Co</div>
                <div className="text-[6px] text-white/70">hello@brightstudio.co</div>
                <div className="text-[6px] text-white/70">123 Creative Ave, Austin, TX</div>
                <div className="text-[6px] text-white/70">United States</div>
              </div>
              <div className="flex-1">
                <div className="text-[6px] text-white/70">Bill To</div>
                <div className="text-[7.5px] font-bold text-white">Marcus Bennett</div>
                <div className="text-[6px] text-white/70">marcus@northpeak.io</div>
              </div>
            </div>
            <div className="mt-1.5">
              <div className="text-[6px] text-white/70">Subject</div>
              <div className="text-[7px] font-semibold text-white">Website Redesign Package: Design + Build</div>
            </div>
          </div>

          {/* Meta */}
          <div className="px-3 pt-2 text-[6.5px] leading-relaxed">
            <div className="flex gap-2"><span className="w-10 text-gray-400">Invoice</span><span className="text-gray-700">INV-2026-Jul-007</span></div>
            <div className="flex gap-2"><span className="w-10 text-gray-400">Issue Date</span><span className="text-gray-700">21 Jul 2026</span></div>
            <div className="flex gap-2"><span className="w-10 text-gray-400">Due Date</span><span className="text-gray-700">30 Jul 2026</span></div>
          </div>

          {/* Table */}
          <div className="px-3 pt-2">
            <div className="flex rounded-t bg-gray-50 px-1.5 py-1 text-[6px] font-bold text-gray-500">
              <span className="w-4">Id</span>
              <span className="flex-1">Item(s)</span>
              <span className="w-5 text-center">Qty</span>
              <span className="w-8 text-right">Price</span>
              <span className="w-5 text-right">Tax</span>
              <span className="w-8 text-right">Amount</span>
            </div>
            <div className="flex border-x border-b border-gray-100 px-1.5 py-1.5 text-[6.5px] text-gray-700">
              <span className="w-4">1.</span>
              <span className="flex-1 font-semibold text-gray-900">Website Redesign Package</span>
              <span className="w-5 text-center">1</span>
              <span className="w-8 text-right">$1,000</span>
              <span className="w-5 text-right">0%</span>
              <span className="w-8 text-right font-semibold text-gray-900">$1,000</span>
            </div>
          </div>

          {/* Totals */}
          <div className="mt-2 space-y-0.5 px-3 text-[7px]">
            <div className="flex justify-end gap-4 text-gray-500"><span>Subtotal</span><span className="w-10 text-right font-medium text-gray-800">$1,000</span></div>
            <div className="flex justify-end gap-4 text-gray-500"><span>Total Tax</span><span className="w-10 text-right font-medium text-gray-800">$0</span></div>
            <div className="mt-1 flex justify-end gap-4 rounded bg-gray-100 px-2 py-1">
              <span className="font-bold text-gray-900">Total</span>
              <span className="w-10 text-right font-bold text-gray-900">$1,000</span>
            </div>
          </div>

          {/* Signature */}
          <div className="px-3 pb-2 pt-3 text-right">
            <div className="text-[6px] text-gray-400">Signature</div>
            <div className="text-[13px] italic text-gray-800" style={{ fontFamily: 'Brush Script MT, cursive' }}>Alex R.</div>
          </div>
        </div>

        {/* Right: payment panel */}
        <div className="w-[42%] shrink-0 self-start overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50 px-2.5 py-2 text-[8px] font-bold text-gray-800">Invoice For Payment</div>
          <div className="px-2.5 py-2">
            <div className="flex justify-between py-0.5 text-[7.5px]"><span className="text-gray-600">Total Amount</span><span className="font-bold text-gray-900">$1,000</span></div>
            <div className="flex justify-between py-0.5 text-[7.5px]"><span className="text-gray-600">Now Payable Amount</span><span className="font-bold text-gray-900">$1,000</span></div>
            <div className="flex justify-between py-0.5 text-[7.5px]"><span className="text-gray-600">Due Amount After Payment</span><span className="font-bold text-gray-900">$0</span></div>

            <div className="mb-1 mt-2 text-[7px] font-semibold text-gray-700">Choose Payment Gateway</div>
            <div className="flex items-center justify-between rounded-md border-2 px-1.5 py-1.5" style={{ borderColor: '#1DB894' }}>
              <div className="flex items-center gap-1.5">
                <div className="flex h-2.5 w-2.5 items-center justify-center rounded-full" style={{ backgroundColor: '#1DB894' }}><div className="h-1 w-1 rounded-full bg-white" /></div>
                <span className="text-[7px] text-gray-700">Pay with Stripe payment</span>
              </div>
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded text-[7px] font-bold text-white" style={{ backgroundColor: '#635BFF' }}>S</span>
            </div>

            <div className="mt-2 rounded-md py-2 text-center text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>Confirm To Pay: $1,000</div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}

/* ─── Invoice: Custom email template ──────────────────────────────────────── */

export function MockupInvoiceEmail() {
  return (
    <AppShell title="Invoice Email Template" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-1.5 flex items-center gap-1 text-[7px] text-gray-500">
          <span className="font-semibold text-gray-700">To</span>
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-gray-700">marcus@brightstudio.co</span>
        </div>
        <div className="mb-2 flex items-center gap-1 text-[7px] text-gray-500">
          <span className="font-semibold text-gray-700">Subject</span>
          <span className="truncate text-gray-700">Invoice INV-2026-Jul-007 from Bright Studio Co</span>
        </div>

        {/* Email body preview */}
        <div className="rounded-lg border border-gray-200">
          <div className="flex items-center gap-1.5 rounded-t-lg px-3 py-2.5" style={{ background: 'linear-gradient(135deg,#1DB894,#0E9E7E)' }}>
            <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[9px] font-bold" style={{ color: '#1DB894' }}>B</span>
            <span className="text-[9px] font-bold text-white">Bright Studio Co</span>
          </div>
          <div className="p-3">
            <div className="mb-1.5 text-[8px] font-semibold text-gray-800">Hi Marcus,</div>
            <div className="mb-1 h-1 w-full rounded bg-gray-100" />
            <div className="mb-1 h-1 w-[88%] rounded bg-gray-100" />
            <div className="mb-2.5 h-1 w-[62%] rounded bg-gray-100" />
            <div className="mb-2.5 flex items-center justify-between rounded bg-gray-50 px-2.5 py-2">
              <span className="text-[8px] text-gray-500">Amount Due</span>
              <span className="text-[11px] font-bold text-gray-900">$1,000</span>
            </div>
            <div className="rounded py-2 text-center text-[8.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>View &amp; Pay Invoice</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Invoice: Partial & recurring payments ──────────────────────────────── */

export function MockupInvoicePayments() {
  return (
    <AppShell title="Invoice: Settings" noPad>
      <div className="bg-gray-50 p-3" style={{ height: 360 }}>
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-2.5">
          <div className="mb-2 text-[8px] font-bold text-gray-900">Invoice</div>

          {/* Theme color */}
          <div className="mb-1 text-[7px] font-semibold text-gray-700">Theme Color</div>
          <div className="mb-2 flex gap-1">
            {['#5B5BF0', '#6AA0E8', '#6EC0A0', '#B99BC9', '#9CA3AF'].map((c, i) => (
              <div key={c} className="h-4 w-4 rounded" style={{ backgroundColor: c, outline: i === 0 ? '2px solid #5B5BF0' : 'none', outlineOffset: '1px' }} />
            ))}
            <div className="flex h-4 w-4 items-center justify-center rounded border-2" style={{ borderColor: '#5B5BF0' }}>
              <Palette size={8} style={{ color: '#5B5BF0' }} />
            </div>
          </div>

          {/* Currency + Discount */}
          <div className="mb-2 grid grid-cols-2 gap-1.5">
            <div>
              <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Currency</div>
              <div className="flex items-center justify-between rounded border border-gray-200 px-1.5 py-1">
                <span className="text-[6.5px] text-gray-600">🇺🇸 USD ($)</span>
                <ChevronDown size={8} className="text-gray-400" />
              </div>
            </div>
            <div>
              <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Discount Type</div>
              <div className="flex items-center justify-between rounded border border-gray-200 px-1.5 py-1">
                <span className="text-[6.5px] text-gray-600">Percentage</span>
                <ChevronDown size={8} className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* Payment details — Full/Partial */}
          <div className="mb-1 text-[7.5px] font-bold text-gray-900">Payment Details</div>
          <div className="mb-1 text-[6.5px] font-semibold text-gray-500">Choose How to Pay</div>
          <div className="mb-1.5 grid grid-cols-2 gap-1.5">
            <div className="flex items-center gap-1 rounded border border-gray-200 px-1.5 py-1">
              <div className="h-2 w-2 shrink-0 rounded-full border-[1.5px] border-gray-300" />
              <span className="text-[7px] text-gray-600">Full Amount</span>
            </div>
            <div className="flex items-center gap-1 rounded border-2 px-1.5 py-1" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
              <div className="flex h-2 w-2 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: '#1DB894' }}><div className="h-0.5 w-0.5 rounded-full bg-white" /></div>
              <span className="text-[7px] font-bold" style={{ color: '#0E9E7E' }}>Partial Amount</span>
            </div>
          </div>
          <div className="mb-2 grid grid-cols-2 gap-1.5">
            <div className="rounded border border-gray-200 px-1.5 py-1 text-[7px] font-semibold text-gray-800">50</div>
            <div className="flex items-center justify-between rounded border border-gray-200 px-1.5 py-1">
              <span className="text-[6.5px] text-gray-600">Percentage</span>
              <ChevronDown size={8} className="text-gray-400" />
            </div>
          </div>

          <div className="mb-2 flex items-center justify-between rounded-md bg-gray-50 px-2 py-1 text-[6.5px]">
            <span className="text-gray-500">50% now · $500 balance due later</span>
            <span className="font-bold text-gray-900">$500</span>
          </div>

          {/* Recurring type */}
          <div className="rounded-lg border-2 p-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
            <div className="flex items-center justify-between">
              <span className="text-[7.5px] font-bold" style={{ color: '#0E9E7E' }}>Recurring Type</span>
              <div className="flex h-3.5 w-6 items-center rounded-full px-0.5" style={{ backgroundColor: '#1DB894', justifyContent: 'flex-end' }}>
                <div className="h-2.5 w-2.5 rounded-full bg-white" />
              </div>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              <div className="rounded border border-gray-200 bg-white px-1.5 py-1">
                <div className="text-[6px] text-gray-400">Billing cycle</div>
                <div className="flex items-center justify-between"><span className="text-[7px] font-semibold text-gray-800">Monthly</span><ChevronDown size={8} className="text-gray-400" /></div>
              </div>
              <div className="rounded border border-gray-200 bg-white px-1.5 py-1">
                <div className="text-[6px] text-gray-400">Next invoice</div>
                <div className="flex items-center gap-1"><Calendar size={8} className="text-gray-400" /><span className="text-[7px] font-semibold text-gray-800">01 Aug 2026</span></div>
              </div>
            </div>
            <div className="mt-1.5 text-[6px] text-gray-400">Auto-bills the client every month until cancelled.</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Invoice: Payment gateways ──────────────────────────────────────────── */

const INVOICE_GATEWAYS: { name: string; logo?: string; wordmark?: string; wmColor?: string; connected: boolean }[] = [
  { name: 'PayPal',     logo: '/icons/apps/paypal.svg',     connected: true  },
  { name: 'Stripe',     logo: '/icons/apps/stripe.svg',     connected: true  },
  { name: 'Razorpay',   logo: '/icons/apps/razorpay.svg',   connected: true  },
  { name: 'Mollie',     logo: '/icons/apps/mollie.svg',     connected: false },
  { name: 'FastSpring', logo: '/icons/apps/fastspring.png', connected: false },
  { name: 'Paytm',      wordmark: 'Paytm', wmColor: '#00BAF2', connected: false },
];

export function MockupInvoiceGateways() {
  return (
    <AppShell title="Payment Gateways" noPad>
      <div className="p-3" style={{ height: 360 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-900">Connect a Payment Gateway</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>6 supported</span>
        </div>
        <div className="mb-2 grid grid-cols-3 gap-1.5">
          {INVOICE_GATEWAYS.map((g) => (
            <div key={g.name} className="flex flex-col items-center gap-1 rounded-lg border bg-white px-1 py-1.5" style={{ borderColor: g.connected ? '#1DB894' : '#E5E7EB' }}>
              <div className="flex h-4 items-center justify-center">
                {g.logo
                  ? <img src={g.logo} alt={g.name} className="h-3.5 max-w-[44px] object-contain" />
                  : <span className="text-[10px] font-extrabold italic" style={{ color: g.wmColor }}>{g.wordmark}</span>}
              </div>
              <div className="text-[6.5px] font-medium" style={{ color: g.connected ? '#0E9E7E' : '#9CA3AF' }}>
                {g.connected ? '● Connected' : 'Connect'}
              </div>
            </div>
          ))}
        </div>

        {/* Manual payment gateway — instructions dialog + manual verify */}
        <div className="rounded-lg border-2 p-2.5" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
          <div className="mb-1.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ backgroundColor: '#E8FBF6' }}>
                <Landmark size={11} style={{ color: '#1DB894' }} />
              </span>
              <span className="text-[8px] font-bold text-gray-900">Manual Payment</span>
            </div>
            <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#FFF7ED', color: '#F97316' }}>Awaiting verification</span>
          </div>
          {/* instructions box */}
          <div className="rounded-md border border-gray-200 bg-white p-1.5">
            <div className="mb-0.5 text-[6px] font-semibold uppercase tracking-wide text-gray-400">Payment Instructions</div>
            <div className="space-y-0.5 text-[6.5px] text-gray-600">
              <div>Bank transfer to <span className="font-semibold text-gray-800">Bright Studio Co</span></div>
              <div>IBAN <span className="font-semibold text-gray-800">•••• •••• 4821</span> · Ref <span className="font-semibold text-gray-800">INV-2026-Jul-007</span></div>
            </div>
          </div>
          {/* verify action */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-[7px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
              <Check size={9} strokeWidth={3} /> Verify &amp; Mark as Paid
            </div>
            <div className="rounded-md border border-gray-200 bg-white px-2 py-1.5 text-[7px] font-semibold text-gray-600">Edit</div>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1 text-[6px] text-gray-400">
          <Lock size={7} className="text-gray-300" /> Secure, PCI-compliant online processing · manual payments verified by you
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Invoice: Multiple templates ────────────────────────────────────────── */

type TplVariant = 'band' | 'topmeta' | 'divider' | 'centered' | 'sidebar';
const INVOICE_TEMPLATES: { name: string; accent: string; variant: TplVariant; sel?: boolean }[] = [
  { name: 'Classic',   accent: '#5B5BF0', variant: 'topmeta', sel: true },
  { name: 'Bold',      accent: '#5B5BF0', variant: 'band' },
  { name: 'Minimal',   accent: '#5B5BF0', variant: 'divider' },
  { name: 'Modern',    accent: '#1DB894', variant: 'band' },
  { name: 'Elegant',   accent: '#111827', variant: 'centered' },
  { name: 'Corporate', accent: '#0F172A', variant: 'sidebar' },
  { name: 'Compact',   accent: '#F97316', variant: 'topmeta' },
];

/* tiny invoice preview — header treatment varies by template variant */
function TplThumb({ accent, variant }: { accent: string; variant: TplVariant }) {
  const line = (w: string, extra = '') => <div className={`h-0.5 rounded bg-gray-100 ${w} ${extra}`} />;
  return (
    <div className="overflow-hidden rounded border border-gray-100 bg-white">
      {/* header */}
      {variant === 'band' ? (
        <div className="flex items-center justify-between px-1.5 py-1.5" style={{ backgroundColor: accent }}>
          <div className="h-1 w-5 rounded bg-white/80" />
          <div className="h-2 w-2 rounded-sm bg-white/90" />
        </div>
      ) : variant === 'centered' ? (
        <div className="flex flex-col items-center gap-0.5 px-1.5 pt-1.5">
          <div className="h-1 w-6 rounded" style={{ backgroundColor: accent }} />
          <div className="h-0.5 w-8 rounded bg-gray-100" />
        </div>
      ) : variant === 'sidebar' ? (
        <div className="flex items-start gap-1 px-1.5 pt-1.5">
          <div className="h-full w-0.5 self-stretch rounded" style={{ backgroundColor: accent }} />
          <div className="flex flex-1 items-center justify-between">
            <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: accent }} />
            <div className="h-1 w-5 rounded bg-gray-200" />
          </div>
        </div>
      ) : (
        // topmeta + divider
        <div className="flex items-center justify-between px-1.5 pt-1.5">
          {variant === 'divider'
            ? <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: accent }} />
            : <div className="h-1 w-6 rounded bg-gray-200" />}
          {variant === 'divider'
            ? <div className="h-1 w-6 rounded bg-gray-200" />
            : <div className="h-2 w-2 rounded-sm" style={{ backgroundColor: accent }} />}
        </div>
      )}

      {/* body */}
      <div className="space-y-0.5 px-1.5 py-1.5">
        {line('w-full')}
        {line('w-2/3', 'mb-1')}
        {variant === 'divider' && <div className="my-0.5 h-px w-full" style={{ backgroundColor: accent }} />}
        <div className="flex justify-between">{line('w-7')}{line('w-2.5')}</div>
        <div className="flex justify-between">{line('w-5')}{line('w-2.5')}</div>
        <div className="flex justify-end pt-0.5"><div className="h-1 w-5 rounded" style={{ backgroundColor: accent }} /></div>
      </div>
    </div>
  );
}

export function MockupInvoiceTemplates() {
  return (
    <AppShell title="Invoice Templates" noPad>
      <div className="p-3" style={{ height: 360 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-900">Choose a Template</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>7 templates</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {INVOICE_TEMPLATES.map((t) => (
            <div key={t.name} className="rounded-lg border-2 p-1" style={{ borderColor: t.sel ? '#1DB894' : '#E5E7EB' }}>
              <TplThumb accent={t.accent} variant={t.variant} />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[6.5px] font-semibold text-gray-700">{t.name}</span>
                {t.sel && <Check size={9} strokeWidth={3} style={{ color: '#1DB894' }} />}
              </div>
            </div>
          ))}
          {/* trailing empty slot balances the 4-col grid (7 items) */}
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 text-[7px] font-semibold text-gray-400">+ New</div>
        </div>
        {/* theme + currency row */}
        <div className="mt-2.5 flex items-center gap-2 rounded-md bg-gray-50 px-2 py-1.5">
          <span className="flex items-center gap-1 text-[7px] font-semibold text-gray-600"><Palette size={9} className="text-gray-400" /> Theme</span>
          <div className="flex gap-1">
            {['#1DB894', '#5B5BF0', '#F97316', '#8B5CF6'].map((c, i) => (
              <div key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c, outline: i === 0 ? '2px solid #1DB894' : 'none', outlineOffset: '1px' }} />
            ))}
          </div>
          <span className="ml-auto rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[6.5px] text-gray-600">🇺🇸 USD</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Lead: Capture (Create Lead form) ───────────────────────────────────── */

function LeadField({ label, value, req, placeholder }: { label: string; value?: string; req?: boolean; placeholder?: string }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-0.5 text-[7px] font-semibold text-gray-700">{label}{req && <span className="text-red-500"> *</span>}</div>
      <div className="flex h-5 items-center rounded-md border border-gray-200 px-1.5 text-[7.5px]" style={{ color: value ? '#1F2937' : '#9CA3AF' }}>{value || placeholder}</div>
    </div>
  );
}

export function MockupLeadCapture() {
  return (
    <AppShell title="Create Lead" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-0.5 text-[10px] font-bold text-gray-900">Create Lead</div>
        <div className="mb-2.5 text-[7.5px] text-gray-400">Add a new lead to your workspace.</div>

        <div className="mb-1.5 flex items-center gap-1 text-[8px] font-bold text-gray-800"><ChevronDown size={9} className="text-gray-400" /> Basic Information</div>
        <div className="mb-2.5 flex gap-2">
          <LeadField label="First Name" req value="Sarah" />
          <LeadField label="Last Name" value="Connor" />
        </div>

        <div className="mb-1.5 flex items-center gap-1 text-[8px] font-bold text-gray-800"><ChevronDown size={9} className="text-gray-400" /> Contact &amp; Organization</div>
        <div className="mb-2 flex gap-2">
          <LeadField label="Email" value="sarah@brightstudio.co" />
          <div className="min-w-0 flex-1">
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Phone No</div>
            <div className="flex h-5 items-center gap-1 rounded-md border border-gray-200 px-1.5 text-[7.5px] text-gray-700"><Phone size={8} className="text-gray-400" /> +1 555 0192</div>
          </div>
        </div>
        <div className="mb-2.5 flex gap-2">
          <LeadField label="Company Name" value="Bright Studio Co" />
          <LeadField label="Website" value="brightstudio.co" />
        </div>

        {['Lead Details', 'Interaction & Ownership', 'Location', 'Additional'].map((r) => (
          <div key={r} className="flex items-center gap-1 border-t border-gray-100 py-1 text-[8px] font-semibold text-gray-700">
            <ChevronRight size={9} className="text-gray-400" /> {r}
          </div>
        ))}

        <div className="mt-2 flex justify-end gap-2">
          <div className="rounded-md border border-gray-200 px-2.5 py-1 text-[8px] font-semibold text-gray-600">Cancel</div>
          <div className="rounded-md px-2.5 py-1 text-[8px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>Create Lead</div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Lead: Activity timeline ────────────────────────────────────────────── */

const LEAD_ACTIVITY: { Icon: typeof Mail; c: string; time: string; text: string }[] = [
  { Icon: Plus,          c: '#1DB894', time: '03:39 PM', text: 'Lead created by Bright Studio Team' },
  { Icon: Mail,          c: '#3B82F6', time: '03:42 PM', text: 'Email sent: “Welcome to Taskip”' },
  { Icon: MessageSquare, c: '#8B5CF6', time: '03:55 PM', text: 'SMS sent, demo reminder' },
  { Icon: MessageCircle, c: '#22C55E', time: '04:10 PM', text: 'WhatsApp message sent' },
  { Icon: PhoneCall,     c: '#F59E0B', time: '04:30 PM', text: 'Call logged: 12 min' },
  { Icon: CalendarClock, c: '#6366F1', time: '04:45 PM', text: 'Meeting scheduled: Product demo, Jul 15' },
];

export function MockupLeadTimeline() {
  return (
    <AppShell title="Lead: Sarah Connor" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center gap-2 border-b border-gray-100 pb-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>S</span>
          <span className="text-[10px] font-bold text-gray-900">Sarah Connor</span>
          <div className="ml-auto flex items-center gap-2.5 text-[8px]">
            <span className="font-semibold" style={{ color: '#1DB894', borderBottom: '1.5px solid #1DB894', paddingBottom: 3 }}>Timeline</span>
            <span className="text-gray-400">Files</span>
            <span className="text-gray-400">Notes</span>
          </div>
        </div>
        <div className="mb-1.5 flex items-center gap-4 text-[8px]">
          <span className="font-semibold text-gray-500">History</span>
          <span className="font-semibold text-gray-800">Jul 13, 2026</span>
        </div>
        <div className="relative pl-1">
          <span className="absolute bottom-2 left-[11px] top-2 w-px bg-gray-200" />
          <div className="flex flex-col gap-2.5">
            {LEAD_ACTIVITY.map((a, i) => (
              <div key={i} className="relative flex items-center gap-2">
                <span className="z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: `${a.c}1A` }}>
                  <a.Icon size={11} style={{ color: a.c }} />
                </span>
                <span className="w-[48px] shrink-0 text-[7px] text-gray-400">{a.time}</span>
                <span className="text-[8.5px] text-gray-700">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Lead: Schedule meeting / call ──────────────────────────────────────── */

export function MockupLeadSchedule() {
  return (
    <AppShell title="Schedule Activity" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 text-[10px] font-bold text-gray-900">Schedule Activity</div>

        {/* Meeting / Call toggle */}
        <div className="mb-2.5 grid grid-cols-2 gap-1.5">
          <div className="flex items-center gap-1.5 rounded-lg border-2 px-2 py-1.5" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
            <Video size={11} style={{ color: '#0E9E7E' }} /><span className="text-[8px] font-bold" style={{ color: '#0E9E7E' }}>Meeting</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-2 py-1.5">
            <PhoneCall size={11} className="text-gray-500" /><span className="text-[8px] font-medium text-gray-600">Call</span>
          </div>
        </div>

        <div className="mb-2">
          <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Title</div>
          <div className="flex h-6 items-center rounded-md border border-gray-200 px-2 text-[8px] text-gray-800">Product demo: Sarah Connor</div>
        </div>
        <div className="mb-2 grid grid-cols-2 gap-2">
          <div>
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Date</div>
            <div className="flex h-6 items-center gap-1 rounded-md border border-gray-200 px-2 text-[8px] text-gray-800"><Calendar size={9} className="text-gray-400" /> 15 Jul 2026</div>
          </div>
          <div>
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Time</div>
            <div className="flex h-6 items-center gap-1 rounded-md border border-gray-200 px-2 text-[8px] text-gray-800"><Clock size={9} className="text-gray-400" /> 2:00 PM</div>
          </div>
        </div>

        <div className="mb-2 flex items-center justify-between">
          <div>
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Participants</div>
            <div className="flex items-center gap-1">
              {[['S', '#1DB894'], ['J', '#6366F1'], ['A', '#F59E0B']].map(([ini, c]) => (
                <span key={ini} className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white text-[6.5px] font-bold text-white" style={{ backgroundColor: c, width: 18, height: 18, marginLeft: -3 }}>{ini}</span>
              ))}
              <span className="ml-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-dashed border-gray-300"><UserPlus size={9} className="text-gray-400" /></span>
            </div>
          </div>
          <div className="text-right">
            <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Priority</div>
            <span className="rounded-md px-1.5 py-0.5 text-[7px] font-semibold" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>High</span>
          </div>
        </div>

        <div className="mb-2.5 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5">
          <Bell size={9} className="text-gray-400" /><span className="text-[7.5px] text-gray-600">Remind 30 min before</span>
          <div className="ml-auto flex h-3 w-5 items-center rounded-full px-0.5" style={{ backgroundColor: '#1DB894', justifyContent: 'flex-end' }}><div className="h-2 w-2 rounded-full bg-white" /></div>
        </div>

        <div className="rounded-md py-1.5 text-center text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>Schedule Meeting</div>
      </div>
    </AppShell>
  );
}

/* ─── Lead: Convert to client ────────────────────────────────────────────── */

export function MockupLeadConvert() {
  return (
    <AppShell title="Convert Lead" noPad>
      <div className="p-3" style={{ height: 340 }}>
        {/* lead → client */}
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 px-3 py-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: '#F59E0B' }}>S</span>
            <span className="text-[7.5px] font-semibold text-gray-800">Sarah Connor</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-500">LEAD</span>
          </div>
          <ArrowRight size={16} style={{ color: '#1DB894' }} />
          <div className="flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>S</span>
            <span className="text-[7.5px] font-semibold text-gray-800">Sarah Connor</span>
            <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>CLIENT</span>
          </div>
        </div>

        <div className="mb-1.5 text-[8px] font-bold text-gray-800">Everything transfers automatically</div>
        <div className="mb-3 space-y-1.5">
          {[
            'Full activity timeline & interaction history',
            'Notes, files, and uploaded documents',
            'Contact details & company information',
            'No data re-entry, one click',
          ].map((t) => (
            <div key={t} className="flex items-center gap-1.5 rounded-md border border-gray-100 px-2 py-1.5">
              <Check size={11} strokeWidth={3} style={{ color: '#1DB894' }} />
              <span className="text-[8px] text-gray-700">{t}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 rounded-md py-2 text-[8.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
          <UserPlus size={11} /> Convert To Client
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Quote: Manage list ─────────────────────────────────────────────────── */

const QUOTE_ROWS: { no: string; subject: string; ini: string; c: string; valid: string; amount: string; status: string; sBg: string; sCol: string; opened?: string }[] = [
  { no: 'QT-014', subject: 'Website Redesign Package', ini: 'M', c: '#F59E0B', valid: '21 Jul', amount: '$1,000', status: 'Sent',     sBg: '#EFF6FF', sCol: '#2563EB', opened: 'Opened 3×' },
  { no: 'QT-013', subject: 'Brand Identity Kickoff',   ini: 'S', c: '#EC4899', valid: '18 Jul', amount: '$3,600', status: 'Accepted', sBg: '#E6F7F1', sCol: '#0F9D74' },
  { no: 'QT-012', subject: 'SEO Retainer: Q3',        ini: 'D', c: '#3B82F6', valid: '30 Jun', amount: '$2,400', status: 'Pending',  sBg: '#FFF7ED', sCol: '#C2410C' },
  { no: 'QT-011', subject: 'Landing Page Build',       ini: 'O', c: '#6366F1', valid: '28 Jun', amount: '$1,800', status: 'Accepted', sBg: '#E6F7F1', sCol: '#0F9D74' },
  { no: 'QT-010', subject: 'Mobile App Prototype',     ini: 'E', c: '#10B981', valid: '10 Jul', amount: '$4,800', status: 'Draft',    sBg: '#F3F4F6', sCol: '#6B7280' },
];

export function MockupQuoteList() {
  return (
    <AppShell title="Quotations" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex h-6 w-[160px] items-center gap-1.5 rounded-lg border border-gray-200 px-2">
            <Search size={9} className="text-gray-400" /><span className="text-[8px] text-gray-400">Search quotations</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-[8px] text-gray-600"><SlidersHorizontal size={8} /> Filter</div>
            <div className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-[8px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={9} /> Create Quotation</div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-t-lg bg-gray-50 px-2.5 py-1.5 text-[7.5px] font-semibold text-gray-500">
          <span className="w-[54px]">Quote No</span>
          <span className="min-w-0 flex-1">Subject</span>
          <span className="w-[52px]">Valid Until</span>
          <span className="w-[44px]">Amount</span>
          <span className="w-[54px]">Status</span>
          <span className="w-3 text-right">•</span>
        </div>
        {QUOTE_ROWS.map((q) => (
          <div key={q.no} className="flex items-center gap-2 border-b border-gray-50 px-2.5 py-2">
            <span className="flex w-[54px] items-center gap-0.5 text-[7.5px] font-medium text-gray-700">{q.no}<ExternalLink size={7} style={{ color: '#1DB894' }} /></span>
            <div className="flex min-w-0 flex-1 items-center gap-1">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: q.c }}>{q.ini}</span>
              <span className="truncate text-[8px] text-gray-800">{q.subject}</span>
              {q.opened && <span className="ml-0.5 flex items-center gap-0.5 text-[6.5px] text-gray-400"><Eye size={7} /> {q.opened}</span>}
            </div>
            <span className="w-[52px] text-[7.5px] text-gray-500">{q.valid}</span>
            <span className="w-[44px] text-[7.5px] font-semibold text-gray-800">{q.amount}</span>
            <span className="w-[54px]"><span className="rounded-md px-1.5 py-0.5 text-[7px] font-semibold" style={{ backgroundColor: q.sBg, color: q.sCol }}>{q.status}</span></span>
            <span className="flex w-3 justify-end"><MoreHorizontal size={10} className="text-gray-300" /></span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─── Quote: Build (editor, no gateway) ──────────────────────────────────── */

export function MockupQuoteEditor() {
  return (
    <AppShell title="Quotation: QT-014" noPad>
      <div className="flex" style={{ height: 340 }}>
        {/* Document */}
        <div className="flex-1 overflow-hidden border-r border-gray-100 p-3">
          <div className="text-center text-[11px] font-bold" style={{ color: '#1DB894' }}>Quotation</div>
          <div className="mt-1.5 flex items-start justify-between">
            <span className="flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-black text-white" style={{ background: 'linear-gradient(135deg,#6366F1,#8B5CF6)' }}>B</span>
            <div className="text-right text-[6.5px] text-gray-500">
              <div>Quote No : <b className="text-gray-800">QT-2026-Jul-014</b></div>
              <div className="mt-0.5">Issue : <b className="text-gray-700">07 Jul 2026</b></div>
              <div className="mt-0.5">Valid Until : <b className="text-gray-700">21 Jul 2026</b></div>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="text-[6px] text-gray-400">Billing From</div>
              <div className="text-[7px] font-semibold text-gray-800">Bright Studio Co</div>
              <div className="text-[6.5px] text-gray-500">hello@brightstudio.co</div>
            </div>
            <ArrowRight size={11} className="shrink-0 text-gray-400" />
            <div className="flex-1 rounded border border-gray-200 p-1.5">
              <div className="text-[6px] text-gray-400">Billing To</div>
              <div className="text-[7px] font-semibold text-gray-800">Marcus Bennett</div>
              <div className="text-[6.5px] text-gray-500">marcus@northpeak.io</div>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 border-b border-gray-100 pb-1 text-[6.5px] font-semibold text-gray-500">
            <span className="flex-1">Item Name</span><span className="w-6">Qty</span><span className="w-10">Rate</span><span className="w-6">Tax</span><span className="w-12 text-right">Amount</span>
          </div>
          {[['Website Redesign: Phase 2', '1', '$1,000', '0%', '$1,000'], ['Brand Style Guide', '1', '$400', '0%', '$400']].map((r) => (
            <div key={r[0]} className="flex items-center gap-2 py-1 text-[7px] text-gray-700">
              <span className="flex-1 font-medium">{r[0]}</span><span className="w-6">{r[1]}</span><span className="w-10">{r[2]}</span><span className="w-6">{r[3]}</span><span className="w-12 text-right font-semibold">{r[4]}</span>
            </div>
          ))}
          <div className="flex items-center gap-1 py-0.5 text-[7px] font-semibold" style={{ color: '#1DB894' }}><Plus size={8} /> Add Item</div>
          <div className="ml-auto mt-1 w-1/2 text-[7px]">
            <div className="flex justify-between py-0.5 text-gray-500"><span>Subtotal</span><span className="font-semibold text-gray-800">$1,400</span></div>
            <div className="flex justify-between py-0.5 text-gray-500"><span>Discount (10%)</span><span className="font-semibold text-gray-800">-$140</span></div>
            <div className="mt-0.5 flex justify-between rounded bg-gray-100 px-1.5 py-1 font-bold text-gray-900"><span>Total</span><span>$1,260</span></div>
          </div>
        </div>
        {/* Sidebar — no gateway */}
        <div className="w-[110px] shrink-0 bg-gray-50 p-2">
          <div className="text-[7.5px] font-bold text-gray-900">Quotation</div>
          <div className="mb-1 mt-2 flex items-center gap-1 text-[7px] font-semibold text-gray-700"><Palette size={8} /> Theme</div>
          <div className="flex gap-1">{['#1DB894', '#5B5BF0', '#F97316', '#9CA3AF'].map((c, i) => <span key={c} className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: c, outline: i === 0 ? '1.5px solid #1DB894' : 'none', outlineOffset: 1 }} />)}</div>
          <div className="mb-0.5 mt-2 text-[7px] font-semibold text-gray-700">Currency</div>
          <div className="flex items-center justify-between rounded border border-gray-200 bg-white px-1.5 py-1 text-[6.5px] text-gray-600">USD ($) <ChevronDown size={7} /></div>
          <div className="mb-0.5 mt-2 text-[7px] font-semibold text-gray-700">Discount</div>
          <div className="flex items-center justify-between rounded border border-gray-200 bg-white px-1.5 py-1 text-[6.5px] text-gray-600">Percentage <ChevronDown size={7} /></div>
          <div className="mt-2 flex items-center gap-1 rounded border border-gray-200 bg-white px-1.5 py-1 text-[6.5px] font-semibold text-gray-600"><FileText size={8} className="text-gray-400" /> Templates</div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Quote: Templates / branding ────────────────────────────────────────── */

export function MockupQuoteTemplates() {
  const tpls = [
    { name: 'Modern',    accent: '#1DB894', variant: 'topmeta' as TplVariant, sel: true },
    { name: 'Classic',   accent: '#5B5BF0', variant: 'band' as TplVariant },
    { name: 'Minimal',   accent: '#5B5BF0', variant: 'divider' as TplVariant },
    { name: 'Elegant',   accent: '#111827', variant: 'centered' as TplVariant },
  ];
  return (
    <AppShell title="Quote Templates" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-900">Choose a Template</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>9+ templates</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {tpls.map((t) => (
            <div key={t.name} className="rounded-lg border-2 p-1" style={{ borderColor: t.sel ? '#1DB894' : '#E5E7EB' }}>
              <TplThumb accent={t.accent} variant={t.variant} />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[6.5px] font-semibold text-gray-700">{t.name}</span>
                {t.sel && <Check size={9} strokeWidth={3} style={{ color: '#1DB894' }} />}
              </div>
            </div>
          ))}
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 text-[7px] font-semibold text-gray-400">+5 more</div>
        </div>
        {/* branding row */}
        <div className="mt-2.5 flex items-center gap-2 rounded-md bg-gray-50 px-2 py-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-md text-[8px] font-bold text-white" style={{ background: 'linear-gradient(135deg,#F97362,#EF5A3C)' }}>B</span>
          <div className="min-w-0">
            <div className="text-[7px] font-semibold text-gray-700">Bright Studio Co</div>
            <div className="text-[6px] text-gray-400">Logo · signature · brand colors</div>
          </div>
          <div className="ml-auto flex gap-1">{['#1DB894', '#5B5BF0', '#F97316', '#8B5CF6'].map((c, i) => <span key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c, outline: i === 0 ? '1.5px solid #1DB894' : 'none', outlineOffset: 1 }} />)}</div>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md border border-gray-100 px-2 py-1.5">
          <span className="text-[7px] text-gray-500">Signature</span>
          <span className="text-[12px] italic text-gray-800" style={{ fontFamily: 'Brush Script MT, cursive' }}>Alex R.</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Quote: Convert to invoice ──────────────────────────────────────────── */

export function MockupQuoteConvert() {
  return (
    <AppShell title="Convert Quotation" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 px-3 py-2">
            <FileCheck2 size={16} style={{ color: '#0F9D74' }} />
            <span className="text-[7.5px] font-semibold text-gray-800">Quotation QT-014</span>
            <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E6F7F1', color: '#0F9D74' }}>ACCEPTED</span>
          </div>
          <ArrowRight size={16} style={{ color: '#1DB894' }} />
          <div className="flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
            <FileText size={16} style={{ color: '#1DB894' }} />
            <span className="text-[7.5px] font-semibold text-gray-800">Invoice INV-227</span>
            <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>DRAFT</span>
          </div>
        </div>

        <div className="mb-1.5 text-[8px] font-bold text-gray-800">Everything transfers in one click</div>
        <div className="mb-3 space-y-1.5">
          {[
            'All line items, quantities & rates',
            'Pricing, tax & discount calculations',
            'Client contact & billing details',
            'No manual re-entry into invoicing',
          ].map((t) => (
            <div key={t} className="flex items-center gap-1.5 rounded-md border border-gray-100 px-2 py-1.5">
              <Check size={11} strokeWidth={3} style={{ color: '#1DB894' }} /><span className="text-[8px] text-gray-700">{t}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-md py-2 text-[8.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
          <ArrowRight size={11} /> Convert to Invoice
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Service Catalog: Tiered packages ───────────────────────────────────── */

const SC_TIERS: { name: string; price: string; sub: string; feats: string[]; popular?: boolean }[] = [
  { name: 'Basic',    price: '$600',   sub: '3-page starter site',       feats: ['3 pages', '1 revision', '7-day delivery'] },
  { name: 'Standard', price: '$1,200', sub: 'Full redesign',              feats: ['5 pages', '3 revisions', 'SEO setup', '14-day delivery'], popular: true },
  { name: 'Premium',  price: '$2,400', sub: 'Redesign + brand kit',       feats: ['10 pages', 'Unlimited revisions', 'Brand kit', 'Priority'] },
];

export function MockupServicePackages() {
  return (
    <AppShell title="Create Packages" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-0.5 flex items-center justify-between">
          <span className="text-[10px] font-bold text-gray-900">Service Packages</span>
          <span className="flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-[7.5px] font-semibold" style={{ color: '#0E9E7E' }}><Plus size={9} /> Add Package</span>
        </div>
        <div className="mb-2.5 text-[7.5px] text-gray-400">Create different pricing tiers for your service.</div>
        <div className="grid grid-cols-3 gap-2">
          {SC_TIERS.map((t) => (
            <div key={t.name} className="relative rounded-xl border p-2" style={{ borderColor: t.popular ? '#1DB894' : '#E5E7EB', backgroundColor: t.popular ? '#F0FAF7' : 'white', borderWidth: t.popular ? 2 : 1 }}>
              {t.popular && <span className="absolute -top-1.5 right-2 rounded-full px-1.5 py-0.5 text-[6px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>POPULAR</span>}
              <div className="text-[9px] font-bold text-gray-900">{t.name}</div>
              <div className="text-[14px] font-black" style={{ color: '#1DB894' }}>{t.price}</div>
              <div className="mb-1.5 text-[6.5px] text-gray-400">{t.sub}</div>
              <div className="space-y-1">
                {t.feats.map((f) => (
                  <div key={f} className="flex items-center gap-1 text-[7px] text-gray-700">
                    <Check size={8} strokeWidth={3} style={{ color: '#1DB894' }} /> {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-md bg-gray-50 px-2 py-1.5 text-[7px] text-gray-500">
          <TagIcon size={9} className="text-gray-400" /> One-Time or Subscription · unlimited packages per service
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Service Catalog: Client intake form ────────────────────────────────── */

const SC_INTAKE_FIELDS: { label: string; type: string; Icon: typeof Mail; req?: boolean; sample: string }[] = [
  { label: 'Project Goals',     type: 'Long text',  Icon: FileText,      req: true,  sample: 'What are you trying to achieve?' },
  { label: 'Budget Range',      type: 'Dropdown',   Icon: ChevronDown,   req: true,  sample: '$1k–$5k' },
  { label: 'Brand Assets',      type: 'File upload', Icon: FileCheck2,               sample: 'logo.zip · guidelines.pdf' },
  { label: 'Preferred Timeline', type: 'Date',      Icon: Calendar,                 sample: '15 Aug 2026' },
];

export function MockupServiceIntake() {
  return (
    <AppShell title="Intake Form Builder" noPad>
      <div className="p-3" style={{ height: 340 }}>
        {/* Enable toggle */}
        <div className="mb-2.5 flex items-center justify-between rounded-lg border px-2.5 py-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
          <div className="min-w-0 pr-2">
            <div className="text-[8.5px] font-bold text-gray-900">Enable Intake Form</div>
            <div className="text-[6.5px] text-gray-500">Collect information from clients when they purchase this service</div>
          </div>
          <div className="flex h-4 w-7 shrink-0 items-center rounded-full px-0.5" style={{ backgroundColor: '#1DB894', justifyContent: 'flex-end' }}><div className="h-3 w-3 rounded-full bg-white" /></div>
        </div>

        {/* Field list */}
        <div className="space-y-1.5">
          {SC_INTAKE_FIELDS.map((f) => (
            <div key={f.label} className="flex items-center gap-2 rounded-md border border-gray-100 px-2 py-1.5">
              <Columns3 size={10} className="shrink-0 rotate-90 text-gray-300" />
              <f.Icon size={11} className="shrink-0 text-gray-400" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="text-[8px] font-semibold text-gray-800">{f.label}</span>
                  {f.req && <span className="text-[6.5px] font-bold text-red-500">Required</span>}
                </div>
                <div className="truncate text-[6.5px] text-gray-400">{f.sample}</div>
              </div>
              <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-500">{f.type}</span>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 rounded-md border border-dashed border-gray-300 px-2 py-1 text-[7.5px] font-semibold" style={{ color: '#0E9E7E' }}><Plus size={9} /> Add Field</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>11+ field types</span>
        </div>
        <div className="mt-2 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[7px] text-gray-500">
          <Check size={9} strokeWidth={3} style={{ color: '#1DB894' }} /> Requirements attach to the order, projects start with full context
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Service Catalog: Public service showcase ───────────────────────────── */

export function MockupServiceShowcase() {
  return (
    <AppShell title="brightstudio.taskip.net/website-redesign" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="flex gap-2.5">
          {/* left */}
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex h-[70px] items-center justify-center rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100">
              <ImageIcon size={20} className="text-indigo-300" />
            </div>
            <div className="text-[9px] font-bold text-gray-900">Website Redesign Package</div>
            <div className="mb-1.5 text-[6.5px] leading-relaxed text-gray-500">Full redesign with modern UI, responsive layout, and SEO-ready pages.</div>
            {/* portfolio thumbs */}
            <div className="mb-1.5 text-[7px] font-bold text-gray-700">Portfolio</div>
            <div className="mb-2 flex gap-1">
              {['#6366F1', '#EC4899', '#F59E0B', '#10B981'].map((c) => (
                <div key={c} className="h-7 flex-1 rounded" style={{ background: `linear-gradient(135deg, ${c}33, ${c}66)` }} />
              ))}
            </div>
            {/* FAQ */}
            <div className="text-[7px] font-bold text-gray-700">FAQ</div>
            {['How many revisions are included?', 'What do you need from me to start?'].map((q, i) => (
              <div key={q} className="flex items-center justify-between border-b border-gray-100 py-1 text-[7px] text-gray-600">
                {q} <ChevronDown size={8} className={i === 0 ? '' : 'text-gray-300'} />
              </div>
            ))}
          </div>
          {/* right purchase card */}
          <div className="w-[120px] shrink-0 self-start rounded-xl border border-gray-200 p-2">
            <div className="rounded-md border border-gray-100 py-1 text-center text-[7px] font-semibold text-gray-700">Standard</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[8px] font-bold text-gray-900">Standard</span>
              <span className="text-[13px] font-black text-gray-900">$1,200</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[6px] text-gray-500">
              <span className="flex items-center gap-0.5"><Clock size={7} /> 14 Days</span>
              <span>·</span><span>3 Revisions</span>
            </div>
            <div className="mt-1.5 space-y-0.5">
              {['5 custom pages', 'Mobile build', 'SEO setup'].map((f) => (
                <div key={f} className="flex items-center gap-1 text-[6.5px] text-gray-600"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> {f}</div>
              ))}
            </div>
            <div className="mt-2 rounded-md py-1.5 text-center text-[7.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>Purchase Order</div>
            <div className="mt-1 rounded-md border border-gray-200 py-1 text-center text-[7px] font-medium text-gray-600">Compare Feature</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Service Catalog: Checkout & payment ────────────────────────────────── */

export function MockupServiceCheckout() {
  return (
    <AppShell title="Checkout: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="flex gap-2.5">
          {/* left: gateways */}
          <div className="min-w-0 flex-1">
            <div className="mb-2 text-[9px] font-bold text-gray-900">Choose Payment Gateway</div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded-lg border-2 px-2.5 py-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
                <div className="flex items-center gap-1.5">
                  <span className="flex h-3 w-3 items-center justify-center rounded-full border" style={{ borderColor: '#1DB894' }}><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#1DB894' }} /></span>
                  <span className="text-[8px] font-semibold text-gray-800">Pay with Stripe</span>
                </div>
                <span className="flex h-4 w-4 items-center justify-center rounded text-[8px] font-black text-white" style={{ backgroundColor: '#635BFF' }}>S</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-gray-200 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full border border-gray-300" />
                  <span className="text-[8px] font-semibold text-gray-700">Pay with PayPal</span>
                </div>
                <span className="text-[8px] font-black"><span style={{ color: '#003087' }}>Pay</span><span style={{ color: '#009CDE' }}>Pal</span></span>
              </div>
            </div>

            {/* full / partial */}
            <div className="mt-2.5 text-[8px] font-bold text-gray-800">Payment Amount</div>
            <div className="mt-1 grid grid-cols-2 gap-1.5">
              <div className="rounded-md border-2 px-2 py-1 text-center text-[7.5px] font-semibold" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7', color: '#0E9E7E' }}>Full · $1,200</div>
              <div className="rounded-md border border-gray-200 px-2 py-1 text-center text-[7.5px] font-medium text-gray-600">Partial (50%)</div>
            </div>
          </div>

          {/* right: order summary */}
          <div className="w-[120px] shrink-0 self-start rounded-xl bg-gray-50 p-2">
            <div className="text-[8px] font-bold text-gray-900">Order Summary</div>
            <div className="mt-1.5 flex justify-between text-[7px] text-gray-500"><span>Service Type</span><span className="font-semibold text-gray-800">One-Time</span></div>
            <div className="mt-1 flex justify-between text-[7px] text-gray-500"><span>Standard × 1</span><span className="font-semibold text-gray-800">$1,200</span></div>
            <div className="mt-1.5 flex justify-between border-t border-gray-200 pt-1.5 text-[8px] font-bold text-gray-900"><span>Total</span><span>$1,200</span></div>
            <div className="mt-2 flex items-center justify-center gap-1 rounded-md py-1.5 text-[7.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
              <Lock size={8} /> Confirm To Pay
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-1 rounded-md py-1 text-[7px] font-semibold" style={{ backgroundColor: '#E6F7F1', color: '#0F9D74' }}>
              <Check size={8} strokeWidth={3} /> Project auto-created
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Dashboard (analytics overview) ─────────────────────────────────────── */

const DASH_STATS: { label: string; value: string; change: string; up: boolean; bars: number[] }[] = [
  { label: 'Total Revenue', value: '$20,994', change: '60.5%', up: true, bars: [6, 8, 7, 11, 16] },
  { label: 'Total Clients', value: '324', change: '133.1%', up: true, bars: [4, 7, 8, 11, 16] },
  { label: 'Total Invoice Send', value: '61', change: '21.8%', up: false, bars: [8, 11, 15, 11, 9] },
  { label: 'Total Project', value: '1 / 40', change: '11.1%', up: false, bars: [15, 12, 13, 11, 9] },
  { label: 'Total Deals', value: '22', change: '4.8%', up: true, bars: [7, 8, 8, 11, 14] },
];

const DASH_SALES_PATH = 'M 0,50 C 8,30 16,20 24,35 C 32,50 40,60 48,50 C 56,40 64,10 72,8 C 80,6 88,30 96,35 C 104,40 112,42 120,42';
const DASH_SALES_AREA = DASH_SALES_PATH + ' L 120,64 L 0,64 Z';
const DASH_MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const DASH_PIPELINE_BARS = [0, 34, 0, 17, 0, 17, 0, 0, 0, 0, 0, 0];

export function MockupDashboard() {
  return (
    <AppShell title="Overview" noPad>
      <div className="overflow-hidden p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[9px] font-bold text-gray-900">Overview</span>
          <span className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-1.5 py-0.5 text-[6.5px] text-gray-500">This Year ▾</span>
        </div>

        {/* Stat cards */}
        <div className="mb-2.5 grid grid-cols-5 gap-1.5">
          {DASH_STATS.map((s) => (
            <div key={s.label} className="rounded-xl border border-gray-100 p-1.5 shadow-sm">
              <div className="text-[5.5px] font-semibold leading-tight text-gray-900">{s.label}</div>
              <div className="mt-1 text-[10px] font-bold leading-none text-gray-900">{s.value}</div>
              <div className="mt-1 text-[4.5px] text-gray-400">vs last year</div>
              <div className="mt-1 flex items-end justify-between gap-1">
                <span
                  className="rounded-full px-1 py-0.5 text-[4.5px] font-semibold"
                  style={{ backgroundColor: s.up ? '#E8FBF6' : '#FFF7ED', color: s.up ? '#1DB894' : '#F97316' }}
                >
                  {s.up ? '↗' : '↘'} {s.change}
                </span>
                <div className="flex items-end gap-0.5">
                  {s.bars.map((h, i) => (
                    <div
                      key={i}
                      className="w-1"
                      style={{
                        height: h,
                        borderRadius: '2px 2px 0 0',
                        background: s.up
                          ? 'linear-gradient(180deg, #1DB894 0%, #A7F3D0 100%)'
                          : 'linear-gradient(180deg, #F97316 0%, #FED7AA 100%)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-1 text-[4.5px] font-semibold" style={{ color: '#1DB894' }}>See Details</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-2 gap-2">
          {/* Total Sales */}
          <div className="rounded-lg border border-gray-100 p-2 shadow-sm">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[7px] font-semibold text-gray-800">Total Sales</span>
              <span className="rounded border border-gray-200 px-1 py-0.5 text-[5.5px] text-gray-500">This Year ▾</span>
            </div>
            <svg viewBox="0 0 120 64" className="w-full" style={{ height: 68 }}>
              <defs>
                <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1DB894" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1DB894" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={DASH_SALES_AREA} fill="url(#dashAreaGrad)" />
              <path d={DASH_SALES_PATH} fill="none" stroke="#1DB894" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="mt-0.5 flex justify-between">
              {DASH_MONTHS.map((m, i) => (
                <span key={i} className="text-[4.5px] text-gray-400">{m}</span>
              ))}
            </div>
          </div>

          {/* All Pipelines */}
          <div className="rounded-lg border border-gray-100 p-2 shadow-sm">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[7px] font-semibold text-gray-800">All Pipelines</span>
              <span className="rounded border border-gray-200 px-1 py-0.5 text-[5.5px] text-gray-500">2026 ▾</span>
            </div>
            <div className="flex items-end justify-between gap-0.5" style={{ height: 68 }}>
              {DASH_PIPELINE_BARS.map((v, i) => (
                <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${v}%`, backgroundColor: '#1DB894', minHeight: v ? 2 : 0 }} />
              ))}
            </div>
            <div className="mt-0.5 flex justify-between">
              {DASH_MONTHS.map((m, i) => (
                <span key={i} className="text-[4.5px] text-gray-400">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Client Portal (white-labeled) ──────────────────────────────────────── */

const PORTAL_PROJECTS = [
  {
    name: 'Website Redesign: Phase 2', priority: 'Medium', pCol: '#1D4ED8',
    progress: 68, status: 'Working', sBg: '#EFF6FF', sCol: '#1D4ED8', date: 'Due 28 Jul', initial: 'J', aBg: '#3B82F6',
  },
  {
    name: 'Brand Guidelines Update', priority: 'High', pCol: '#B45309',
    progress: 100, status: 'Completed', sBg: '#F0FAF7', sCol: '#1DB894', date: 'Due 10 Jul', initial: 'S', aBg: '#8B5CF6',
  },
  {
    name: 'SEO Content Audit', priority: 'Medium', pCol: '#1D4ED8',
    progress: 22, status: 'Working', sBg: '#EFF6FF', sCol: '#1D4ED8', date: 'Due 04 Aug', initial: 'D', aBg: '#F97316',
  },
  {
    name: 'Landing Page A/B Test', priority: 'Low', pCol: '#6B7280',
    progress: 0, status: 'Draft', sBg: '#F9FAFB', sCol: '#6B7280', date: 'N/A', initial: 'Y', aBg: '#1DB894',
  },
];

const PORTAL_TICKETS = [
  {
    id: '1461', subject: 'Homepage hero copy tweak', comments: 18, requester: 'Jake Harper',
    priority: 'U', pBg: '#FEE2E2', pCol: '#DC2626',
    status: 'Replied', sBg: '#F0FAF7', sCol: '#1DB894', time: '1 week ago',
  },
  {
    id: '1629', subject: 'Favicon not updating on staging', comments: 4, requester: 'Sara Kim',
    priority: 'H', pBg: '#D1FAE5', pCol: '#059669',
    status: 'Replied', sBg: '#F0FAF7', sCol: '#1DB894', time: '5 days ago',
  },
  {
    id: '1638', subject: 'Blog category shows Chinese text', comments: 10, requester: 'Emma Wilson',
    priority: 'M', pBg: '#EDE9FE', pCol: '#7C3AED',
    status: 'In Progress', sBg: '#EFF6FF', sCol: '#1D4ED8', time: '2 days ago',
  },
  {
    id: '1645', subject: 'Add analytics tracking to footer', comments: 2, requester: 'Jake Harper',
    priority: 'M', pBg: '#EDE9FE', pCol: '#7C3AED',
    status: 'Open', sBg: '#FFF7ED', sCol: '#F97316', time: '1 day ago',
  },
];

const PORTAL_STATS: { label: string; value: string; sub: string; change: string; up: boolean; bars: number[] }[] = [
  { label: 'Project Progress', value: '68%', sub: 'vs last month', change: '12%', up: true, bars: [6, 8, 7, 11, 15] },
  { label: 'Invoice Paid', value: '$8,400', sub: 'of $12,000', change: '70%', up: true, bars: [4, 7, 9, 11, 14] },
  { label: 'Amount Spent', value: '$12,000', sub: 'lifetime total', change: '2,400', up: true, bars: [7, 8, 10, 9, 12] },
  { label: 'Support Tickets', value: '2 Open', sub: '1 resolved', change: '1', up: false, bars: [12, 10, 9, 7, 6] },
];

export function MockupClientPortal() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      {/* Custom domain address bar — signals white-label branding */}
      <div className="flex items-center gap-2.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#28C940' }} />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1">
            <Lock size={7} className="text-gray-400" strokeWidth={2.5} />
            <span className="text-[7.5px] text-gray-500">portal.studionova.com</span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden p-3" style={{ height: 420 }}>
        {/* Branded header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg text-[8.5px] font-bold text-white" style={{ backgroundColor: '#0F172A' }}>SN</div>
            <div>
              <div className="text-[8.5px] font-bold leading-tight text-gray-900">Studio Nova</div>
              <div className="text-[6px] leading-tight text-gray-400">Client Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[6.5px] text-gray-400">Welcome back, Jake</span>
            <div className="flex h-5 w-5 items-center justify-center rounded-full text-[6.5px] font-bold text-white" style={{ backgroundColor: '#3B82F6' }}>J</div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="mb-2 grid grid-cols-4 gap-1.5">
          {PORTAL_STATS.map((s) => (
            <div key={s.label} className="rounded-xl border border-gray-100 p-1.5 shadow-sm">
              <div className="text-[5.5px] font-semibold leading-tight text-gray-900">{s.label}</div>
              <div className="mt-1 text-[9.5px] font-bold leading-none text-gray-900">{s.value}</div>
              <div className="mt-1 text-[4.5px] text-gray-400">{s.sub}</div>
              <div className="mt-1 flex items-end justify-between gap-1">
                <span
                  className="rounded-full px-1 py-0.5 text-[4.5px] font-semibold"
                  style={{ backgroundColor: s.up ? '#E8FBF6' : '#FFF7ED', color: s.up ? '#1DB894' : '#F97316' }}
                >
                  {s.up ? '↗' : '↘'} {s.change}
                </span>
                <div className="flex items-end gap-0.5">
                  {s.bars.map((h, i) => (
                    <div
                      key={i}
                      className="w-1"
                      style={{
                        height: h,
                        borderRadius: '2px 2px 0 0',
                        background: s.up
                          ? 'linear-gradient(180deg, #1DB894 0%, #A7F3D0 100%)'
                          : 'linear-gradient(180deg, #F97316 0%, #FED7AA 100%)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-1 text-[4.5px] font-semibold" style={{ color: '#1DB894' }}>See Details</div>
            </div>
          ))}
        </div>

        {/* Projects table */}
        <div className="mb-2 overflow-hidden rounded-lg border border-gray-100 shadow-sm">
          <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 text-[4.5px] font-semibold uppercase tracking-wide text-gray-400">
            <span className="flex-1">Name</span>
            <span className="w-9">Priority</span>
            <span className="w-10">Progress</span>
            <span className="w-11">Status</span>
            <span className="w-3">Team</span>
          </div>
          {PORTAL_PROJECTS.map((p, i) => (
            <div
              key={p.name}
              className="flex items-center gap-1 px-2 py-1"
              style={{ borderTop: i > 0 ? '1px solid #F3F4F6' : 'none' }}
            >
              <span className="flex-1 truncate text-[5.5px] font-medium text-gray-800">{p.name}</span>
              <span className="flex w-9 items-center gap-0.5 text-[4.5px] font-medium" style={{ color: p.pCol }}>
                <Flag size={5.5} fill={p.pCol} strokeWidth={0} />
                {p.priority}
              </span>
              <span className="flex w-10 items-center gap-0.5">
                <span className="text-[4.5px] font-semibold text-gray-700">{p.progress}%</span>
                <span className="h-1 flex-1 rounded-full bg-gray-100"><span className="block h-1 rounded-full" style={{ width: `${p.progress}%`, backgroundColor: '#1DB894' }} /></span>
              </span>
              <span className="w-11">
                <span className="rounded-full px-1 py-0.5 text-[4.5px] font-semibold" style={{ backgroundColor: p.sBg, color: p.sCol }}>{p.status}</span>
              </span>
              <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full text-[4.5px] font-bold text-white" style={{ backgroundColor: p.aBg }}>{p.initial}</span>
            </div>
          ))}
        </div>

        {/* Support tickets */}
        <div className="rounded-lg border border-gray-100 p-2 shadow-sm">
          <div className="mb-1 text-[7px] font-semibold text-gray-800">Support Tickets</div>
          <div>
            {PORTAL_TICKETS.map((t, i) => (
              <div
                key={t.id}
                className="flex items-center justify-between gap-1.5 py-1"
                style={{ borderTop: i > 0 ? '1px solid #F3F4F6' : 'none' }}
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[6px] font-semibold text-gray-900">[{t.id}] {t.subject}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-[4.5px] text-gray-400">
                    <span>💬 {t.comments}</span>
                    <span>·</span>
                    <span className="truncate">{t.requester}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <span
                    className="flex h-3 w-3 items-center justify-center rounded-full text-[4.5px] font-bold"
                    style={{ backgroundColor: t.pBg, color: t.pCol }}
                  >
                    {t.priority}
                  </span>
                  <span className="rounded-full px-1.5 py-0.5 text-[4.5px] font-semibold" style={{ backgroundColor: t.sBg, color: t.sCol }}>{t.status}</span>
                  <span className="w-10 shrink-0 text-right text-[4.5px] text-gray-400">{t.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Client List ─────────────────────────────────────────────────────────── */

const CLIENT_LIST = [
  { initial: 'P', bg: '#EDE9FE', color: '#7C3AED', name: 'Priya Sharma', email: 'priya@priyahealth.com', company: 'Priya Health' },
  { initial: 'L', bg: '#DBEAFE', color: '#1D4ED8', name: 'Lucas Rivera', email: 'lucas@riveraco.com', company: 'Rivera Co' },
  { initial: 'T', bg: '#FFF7ED', color: '#C2410C', name: 'Tom Miller', email: 'tom@millerco.com', company: 'MillerCo' },
  { initial: 'N', bg: '#F0FAF7', color: '#0F766E', name: 'Nina Park', email: 'nina@ninaco.com', company: 'NinaCo' },
  { initial: 'D', bg: '#FCE7F3', color: '#BE185D', name: 'Daniel Wei', email: 'daniel@danielbrand.com', company: 'DanielBrand' },
];

export function MockupClientList() {
  return (
    <AppShell title="Clients" noPad>
      <div className="overflow-hidden p-3" style={{ height: 340 }}>
        {/* Search + actions */}
        <div className="mb-2 flex items-center gap-1.5">
          <div className="flex flex-1 items-center gap-1 rounded-lg border border-gray-200 px-2 py-1">
            <Search size={7} className="text-gray-400" strokeWidth={2.5} />
            <span className="text-[6.5px] text-gray-400">Search</span>
          </div>
          <div className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-1.5 py-1 text-[6px] text-gray-600">
            <SlidersHorizontal size={6.5} strokeWidth={2.5} /> Filters
          </div>
          <div className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-1.5 py-1 text-[6px] text-gray-600">
            <Columns3 size={6.5} strokeWidth={2.5} /> Fields
          </div>
          <div className="flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-[6px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>
            <Plus size={6.5} strokeWidth={2.5} /> Create Client <ChevronDown size={6.5} strokeWidth={2.5} />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-2 inline-flex rounded-lg bg-gray-100 p-0.5">
          <span className="rounded-md bg-white px-2 py-1 text-[6.5px] font-semibold text-gray-900 shadow-sm">Clients</span>
          <span className="px-2 py-1 text-[6.5px] font-medium text-gray-500">Companies</span>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-gray-100">
          <div className="flex items-center gap-1 bg-gray-50 px-2 py-1.5 text-[5.5px] font-semibold text-gray-500">
            <span className="flex-[1.3]">Name</span>
            <span className="flex-[1.6]">Email</span>
            <span className="flex-1">Company</span>
            <span className="w-4 text-right">···</span>
          </div>
          {CLIENT_LIST.map((c, i) => (
            <div
              key={c.email}
              className="flex items-center gap-1 px-2 py-1.5"
              style={{ borderTop: i > 0 ? '1px solid #F3F4F6' : 'none' }}
            >
              <span className="flex flex-[1.3] items-center gap-1 truncate">
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[5px] font-bold" style={{ backgroundColor: c.bg, color: c.color }}>{c.initial}</span>
                <span className="truncate text-[6px] font-medium text-gray-800">{c.name}</span>
              </span>
              <span className="flex-[1.6] truncate text-[5.5px] text-gray-500">{c.email}</span>
              <span className="flex-1 truncate text-[5.5px] text-gray-500">{c.company}</span>
              <span className="flex w-4 justify-end text-gray-300"><MoreHorizontal size={7} /></span>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-2 flex items-center justify-center gap-1 text-[5.5px] text-gray-400">
          <span>‹ Previous</span>
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded border border-gray-200 font-semibold text-gray-800">1</span>
          <span>2</span>
          <span>3</span>
          <span>···</span>
          <span>24</span>
          <span>Next ›</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Workflow ────────────────────────────────────────────────────────────── */

const DEFAULT_WORKFLOW: WorkflowMockupData = {
  steps: [
    { n: 1, label: 'New Client Signs Up', desc: 'Intake form submitted, automation starts', emoji: '⚡', iconBg: '#EDE9FE', borderColor: '#C4B5FD' },
    { n: 2, label: 'Send Welcome + Proposal', desc: 'Branded welcome email + proposal link delivered', emoji: '✉️', iconBg: '#FCE7F3', borderColor: '#F9A8D4' },
    { n: 3, label: 'Onboard to Client Portal', desc: 'Portal access auto-provisioned with project details', emoji: '🔗', iconBg: '#DBEAFE', borderColor: '#93C5FD' },
    { n: 4, label: 'Generate & Send Invoice', desc: 'First invoice created and payment link emailed', emoji: '📄', iconBg: '#FEF3C7', borderColor: '#FDE68A' },
    { n: 5, label: 'Start Project + Notify Team', desc: 'Project board ready, team notified instantly', emoji: '🔔', iconBg: '#D1FAE5', borderColor: '#6EE7B7' },
  ],
};

export function MockupWorkflow({ data }: { data?: WorkflowMockupData }) {
  const steps = (data ?? DEFAULT_WORKFLOW).steps;
  return (
    <AppShell title="Workflow Automation" noPad>
      <div
        className="relative overflow-hidden p-4"
        style={{ backgroundImage: 'radial-gradient(circle, #CBD5E1 1.5px, transparent 1.5px)', backgroundSize: '18px 18px', backgroundColor: '#F8FAFC', minHeight: 310 }}
      >
        {/* Row 1: steps 1 + 2 */}
        <div className="flex items-start gap-3">
          {[steps[0], steps[1]].map((s) => (
            <div key={s.n} className="flex-1">
              <div className="mb-1 text-[7px] font-bold uppercase tracking-widest text-gray-400">STEP {s.n}</div>
              <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 shadow-sm" style={{ borderColor: s.borderColor }}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[14px]" style={{ backgroundColor: s.iconBg }}>{s.emoji}</div>
                <div>
                  <div className="text-[9px] font-bold leading-tight text-gray-900">{s.label}</div>
                  <div className="mt-0.5 text-[7.5px] leading-tight text-gray-500">{s.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Connector 2→3 */}
        <div className="flex justify-center py-1">
          <svg width="200" height="24" viewBox="0 0 200 24" fill="none">
            <path d="M160 2 Q160 22 100 22 Q40 22 40 12" stroke="#CBD5E1" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M36 9 L40 12 L44 9" stroke="#CBD5E1" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Row 2: steps 3 + 4 */}
        <div className="flex items-start gap-3">
          {[steps[2], steps[3]].map((s) => (
            <div key={s.n} className="flex-1">
              <div className="mb-1 text-[7px] font-bold uppercase tracking-widest text-gray-400">STEP {s.n}</div>
              <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 shadow-sm" style={{ borderColor: s.borderColor }}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[14px]" style={{ backgroundColor: s.iconBg }}>{s.emoji}</div>
                <div>
                  <div className="text-[9px] font-bold leading-tight text-gray-900">{s.label}</div>
                  <div className="mt-0.5 text-[7.5px] leading-tight text-gray-500">{s.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Connector 4→5 */}
        <div className="flex justify-center py-1">
          <svg width="200" height="24" viewBox="0 0 200 24" fill="none">
            <path d="M160 2 Q160 22 100 22 Q40 22 40 12" stroke="#CBD5E1" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M36 9 L40 12 L44 9" stroke="#CBD5E1" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Row 3: step 5 centered */}
        <div className="flex justify-center">
          <div className="w-[55%]">
            <div className="mb-1 text-[7px] font-bold uppercase tracking-widest text-gray-400">STEP 5</div>
            <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 shadow-sm" style={{ borderColor: steps[4].borderColor }}>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[14px]" style={{ backgroundColor: steps[4].iconBg }}>{steps[4].emoji}</div>
              <div>
                <div className="text-[9px] font-bold leading-tight text-gray-900">{steps[4].label}</div>
                <div className="mt-0.5 text-[7.5px] leading-tight text-gray-500">{steps[4].desc}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Billing ─────────────────────────────────────────────────────────────── */

const DEFAULT_BILLING: BillingMockupData = {
  invoices: [
    { id: 'INV-001', name: 'Website Redesign', amount: '$3,600', status: 'Paid', sBg: '#F0FAF7', sCol: '#1DB894' },
    { id: 'INV-002', name: 'Brand Identity', amount: '$2,400', status: 'Pending', sBg: '#FFF7ED', sCol: '#F97316' },
    { id: 'INV-003', name: 'SEO Package', amount: '$1,200', status: 'Draft', sBg: '#F9FAFB', sCol: '#9CA3AF' },
  ],
  outstanding: '$3,600',
};

export function MockupBilling({ data }: { data?: BillingMockupData }) {
  const { invoices, outstanding } = data ?? DEFAULT_BILLING;
  return (
    <AppShell title="Invoices" noPad>
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2">
        <span className="text-[7.5px] font-bold uppercase tracking-wider text-gray-400">Invoice</span>
        <div className="flex gap-6">
          <span className="text-[7.5px] font-bold uppercase tracking-wider text-gray-400">Amount</span>
          <span className="text-[7.5px] font-bold uppercase tracking-wider text-gray-400">Status</span>
        </div>
      </div>
      {invoices.map((inv, i) => (
        <div key={inv.id} className="flex items-center justify-between px-4 py-3" style={{ borderBottom: i < invoices.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
          <div>
            <div className="text-[9.5px] font-semibold text-gray-800">{inv.id}</div>
            <div className="text-[7.5px] text-gray-400">{inv.name}</div>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[10px] font-bold text-gray-800">{inv.amount}</span>
            <span className="rounded-full px-2 py-0.5 text-[7.5px] font-semibold" style={{ backgroundColor: inv.sBg, color: inv.sCol }}>{inv.status}</span>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-3">
        <span className="text-[9px] text-gray-500">Total outstanding</span>
        <span className="text-[11px] font-bold text-gray-900">{outstanding}</span>
      </div>
    </AppShell>
  );
}

/* ─── Project Board (Kanban) ─────────────────────────────────────────────── */

export function MockupProjectBoard() {
  const COLS = [
    {
      name: 'Design', count: 4,
      cards: [
        { title: 'UX wireframes, homepage', status: 'In Progress', priority: 'High', pBg: '#FEF3C7', pCol: '#92400E', start: '01 Jul', due: '07 Jul', initial: 'D', aBg: '#3B82F6' },
        { title: 'Brand style guide update', status: 'Draft', priority: 'Medium', pBg: '#EFF6FF', pCol: '#1D4ED8', start: '03 Jul', due: '09 Jul', initial: 'Y', aBg: '#1DB894' },
      ],
    },
    {
      name: 'Development', count: 5,
      cards: [
        { title: 'Homepage frontend build', status: 'Draft', priority: 'High', pBg: '#FEF3C7', pCol: '#92400E', start: '07 Jul', due: '14 Jul', initial: 'D', aBg: '#3B82F6' },
        { title: 'Mobile responsive layout', status: 'Draft', priority: 'Medium', pBg: '#EFF6FF', pCol: '#1D4ED8', start: '08 Jul', due: '15 Jul', initial: 'D', aBg: '#3B82F6' },
      ],
    },
    {
      name: 'Review', count: 3,
      cards: [
        { title: 'Client review, v1 prototype', status: 'Draft', priority: 'High', pBg: '#FEF3C7', pCol: '#92400E', start: '15 Jul', due: '17 Jul', initial: 'D', aBg: '#3B82F6' },
        { title: 'Final QA & launch checklist', status: 'Draft', priority: 'Medium', pBg: '#EFF6FF', pCol: '#1D4ED8', start: '17 Jul', due: '21 Jul', initial: 'Y', aBg: '#1DB894' },
      ],
    },
  ];
  return (
    <AppShell title="Project Board" noPad>
      <div className="overflow-hidden bg-white" style={{ height: 390 }}>

        {/* Project header */}
        <div className="border-b border-gray-100 px-3 pb-0 pt-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[6px] text-gray-400">←</span>
              <span className="text-[9px] font-bold text-gray-900">Website Redesign: Brightwave</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>🚩 Medium</span>
              <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#DBEAFE', color: '#1E40AF' }}>Working</span>
              <span className="text-[8px] text-gray-400">···</span>
            </div>
          </div>
          {/* Progress */}
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="text-[7px] font-semibold text-gray-600">34%</span>
            <div className="flex-1 rounded-full bg-gray-200" style={{ height: 4 }}>
              <div className="rounded-full" style={{ width: '34%', height: 4, backgroundColor: '#1DB894' }} />
            </div>
            <div className="flex -space-x-0.5">
              {[{ i: 'D', c: '#3B82F6' }, { i: 'Y', c: '#1DB894' }].map((a, idx) => (
                <div key={idx} className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white ring-1 ring-white" style={{ backgroundColor: a.c }}>{a.i}</div>
              ))}
            </div>
          </div>
          {/* Tabs */}
          <div className="mt-1.5 flex gap-3 overflow-hidden">
            {['List', 'Kanban', 'Gantt', 'Calendar', 'Inbox', 'Files', 'Activity'].map((t, i) => (
              <span key={t} className="shrink-0 pb-1.5 text-[7px] font-semibold" style={{ color: i === 1 ? '#1DB894' : '#9CA3AF', borderBottom: i === 1 ? '1.5px solid #1DB894' : '1.5px solid transparent' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-1 border-b border-gray-100 bg-gray-50 px-2 py-1.5">
          <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-1.5 py-0.5">
            <svg width="6" height="6" viewBox="0 0 10 10" fill="none"><circle cx="4" cy="4" r="3" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M7 7l2 2" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span className="text-[6.5px] text-gray-400">Search tasks</span>
          </div>
          {['All Priorities', 'All Statuses', 'All Assignees'].map((f) => (
            <div key={f} className="flex items-center gap-0.5 rounded-lg border border-gray-200 bg-white px-1.5 py-0.5">
              <span className="text-[6.5px] text-gray-600">{f}</span>
              <span className="text-[6px] text-gray-400">▾</span>
            </div>
          ))}
        </div>

        {/* Kanban columns */}
        <div className="flex gap-2 overflow-hidden bg-gray-50 p-2" style={{ height: 260 }}>
          {COLS.map(({ name, count, cards }) => (
            <div key={name} className="flex min-w-0 flex-1 flex-col">
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="text-[8px] font-bold text-gray-900">{name} ({count})</span>
                <span className="text-[9px] leading-none text-gray-400">···</span>
              </div>
              <div className="space-y-1.5 overflow-hidden">
                {cards.map((card, ci) => (
                  <div key={ci} className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
                    <div className="mb-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-0.5">
                        <span className="rounded border border-gray-200 px-1 py-0.5 text-[5.5px] text-gray-600">{card.status} ▾</span>
                        <span className="rounded px-1 py-0.5 text-[5.5px] font-semibold" style={{ backgroundColor: card.pBg, color: card.pCol }}>🚩 {card.priority} ▾</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <span className="text-[7px] text-gray-300">···</span>
                        <div className="h-2.5 w-2.5 rounded border border-gray-300" />
                      </div>
                    </div>
                    <div className="mb-1.5 text-[7.5px] font-semibold leading-tight text-gray-900">{card.title}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[6px] text-gray-400">
                        <svg width="7" height="7" viewBox="0 0 14 14" fill="none"><rect x="1" y="2" width="12" height="11" rx="1.5" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M1 5h12M5 1v2M9 1v2" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>
                        <span>{card.start}</span><span>›</span><span>{card.due}</span>
                      </div>
                      <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.5px] font-bold text-white" style={{ backgroundColor: card.aBg }}>{card.initial}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex items-center gap-0.5 px-0.5 text-[7px] font-semibold" style={{ color: '#1DB894' }}>
                <span>+</span><span>Add Task</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AppShell>
  );
}

/* ─── Projects ────────────────────────────────────────────────────────────── */

const DEFAULT_PROJECTS: ProjectsMockupData = {
  title: 'Website Redesign: Project',
  columns: [
    { name: 'To Do', dot: '#D1D5DB', tasks: ['Write copy', 'Gather assets'], done: false, bg: '#F9FAFB', border: '#E5E7EB' },
    { name: 'In Progress', dot: '#60A5FA', tasks: ['UI Design', 'Dev setup'], done: false, bg: '#EFF6FF', border: '#BFDBFE' },
    { name: 'Review', dot: '#FBBF24', tasks: ['QA Test'], done: false, bg: '#FFFBEB', border: '#FDE68A' },
    { name: 'Done', dot: '#1DB894', tasks: ['Discovery', 'Wireframes'], done: true, bg: '#F0FAF7', border: 'rgba(29,184,148,0.3)' },
  ],
};

/* ─── Booking Calendar ────────────────────────────────────────────────────── */

const DEFAULT_BOOKING_CALENDAR: BookingCalendarMockupData = {
  hostName: 'Marcus Reyes',
  hostRole: 'Lead Consultant',
  headline: 'Book a 30-min discovery call.',
  description: "No sales pitch. No obligation. Come with a challenge, leave with a clear action plan, a realistic engagement scope, and an honest read on whether we're the right fit.",
  duration: '30 Minutes',
  meetingVia: 'Google Meet',
  timezone: 'America/New_York (GMT-05:00)',
  month: 'July 2026',
  selectedDayLabel: 'Thursday',
  selectedDateLabel: 'July 9',
  times: ['09:00 AM', '09:30 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '03:00 PM'],
};

const CALENDAR_WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CALENDAR_WEEKS: { day: number; faded?: boolean; selected?: boolean }[][] = [
  [{ day: 29, faded: true }, { day: 30, faded: true }, { day: 1, faded: true }, { day: 2, faded: true }, { day: 3, faded: true }, { day: 4, faded: true }, { day: 5, faded: true }],
  [{ day: 6 }, { day: 7 }, { day: 8 }, { day: 9, selected: true }, { day: 10 }, { day: 11 }, { day: 12 }],
  [{ day: 13 }, { day: 14 }, { day: 15 }, { day: 16 }, { day: 17, faded: true }, { day: 18, faded: true }, { day: 19 }],
  [{ day: 20 }, { day: 21 }, { day: 22 }, { day: 23 }, { day: 24, faded: true }, { day: 25, faded: true }, { day: 26 }],
  [{ day: 27 }, { day: 28 }, { day: 29 }, { day: 30 }, { day: 31, faded: true }, { day: 1, faded: true }, { day: 2, faded: true }],
];

export function MockupBookingCalendar({ data }: { data?: BookingCalendarMockupData }) {
  const { hostName, hostRole, headline, description, duration, meetingVia, timezone, month, selectedDayLabel, selectedDateLabel, times } =
    data ?? DEFAULT_BOOKING_CALENDAR;
  return (
    <AppShell title="Booking Calendar" noPad>
      <div className="flex overflow-hidden" style={{ height: 340 }}>

        {/* Left: host panel */}
        <div className="flex w-[30%] shrink-0 flex-col p-3" style={{ backgroundColor: '#F1653D' }}>
          <div className="flex items-center gap-1.5">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: 'rgba(255,255,255,0.25)' }}>
              {hostName.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="truncate text-[7.5px] font-semibold text-white">{hostName}</div>
              <div className="text-[6.5px] text-white/70">{hostRole ?? 'Host'}</div>
            </div>
          </div>
          <div className="mt-3 text-[11px] font-bold leading-tight text-white">{headline}</div>
          <div className="mt-2.5 border-l-2 border-white/40 pl-2 text-[6.5px] leading-relaxed text-white/80">
            {description}
          </div>
          <div className="mt-auto space-y-2 pt-3">
            <div className="flex items-center gap-1.5">
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                <Clock size={8} className="text-white" strokeWidth={2} />
              </div>
              <div>
                <div className="text-[5.5px] font-semibold uppercase tracking-wider text-white/60">Duration</div>
                <div className="text-[7px] font-semibold text-white">{duration}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white p-0.5">
                <img src="/icons/apps/googlemeet.svg" alt="" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="text-[5.5px] font-semibold uppercase tracking-wider text-white/60">Meeting via</div>
                <div className="text-[7px] font-semibold text-white">{meetingVia}</div>
              </div>
            </div>
            <div>
              <div className="text-[5.5px] font-semibold uppercase tracking-wider text-white/60">Timezone</div>
              <div className="mt-0.5 truncate rounded border border-white/30 bg-white/10 px-1.5 py-1 text-[6.5px] text-white">{timezone}</div>
            </div>
          </div>
        </div>

        {/* Middle: month calendar */}
        <div className="flex flex-1 flex-col overflow-hidden p-3">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-gray-200 text-[7px] text-gray-400">‹</span>
            <span className="text-[9px] font-bold text-gray-900">{month}</span>
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-gray-200 text-[7px] text-gray-400">›</span>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {CALENDAR_WEEKDAYS.map((d) => (
              <div key={d} className="pb-1 text-[6px] font-semibold text-gray-400">{d}</div>
            ))}
            {CALENDAR_WEEKS.flat().map((cell, i) => (
              <div
                key={i}
                className="flex h-5 items-center justify-center rounded text-[6.5px]"
                style={{
                  backgroundColor: cell.selected ? '#F1653D' : 'transparent',
                  color: cell.selected ? 'white' : cell.faded ? '#D1D5DB' : '#374151',
                  fontWeight: cell.selected ? 700 : 500,
                }}
              >
                {cell.day}
              </div>
            ))}
          </div>
        </div>

        {/* Right: time slots */}
        <div className="flex w-[26%] shrink-0 flex-col overflow-hidden border-l border-gray-100 p-2.5">
          <div className="mb-1.5">
            <div className="text-[8px] font-bold text-gray-900">{selectedDayLabel}</div>
            <div className="text-[6.5px] text-gray-400">{selectedDateLabel}</div>
          </div>
          <div className="flex-1 space-y-1 overflow-hidden">
            {times.map((t) => (
              <div key={t} className="rounded border border-gray-200 py-1 text-center text-[6.5px] font-medium text-gray-700">
                {t}
              </div>
            ))}
          </div>
          <div className="mt-1.5 rounded bg-gray-100 py-1.5 text-center text-[6.5px] font-semibold text-gray-400">
            Choose a time
          </div>
        </div>

      </div>
    </AppShell>
  );
}

/* ─── Booking: attendee timezones ────────────────────────────────────────── */

const TZ_ATTENDEES = [
  { ini: 'S', c: '#1DB894', name: 'Sarah Connor', role: 'Host', tz: 'America/New_York', time: '2:00 PM', dayNote: null as string | null },
  { ini: 'M', c: '#8B5CF6', name: 'Marcus Bennett', role: 'Client', tz: 'Asia/Dhaka', time: '12:00 AM', dayNote: '+1 day' },
  { ini: 'E', c: '#F59E0B', name: 'Elena Cho', role: 'Teammate', tz: 'Europe/London', time: '7:00 PM', dayNote: null },
];

export function MockupBookingTimezones() {
  return (
    <AppShell title="Meeting Scheduler: Time Zones" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div>
            <div className="text-[10px] font-bold text-gray-900">Book a 30-Min Strategy Call</div>
            <div className="text-[7px] text-gray-400">Tue, Jul 22, 2026</div>
          </div>
          <span className="flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-[7px] font-semibold text-gray-600"><Globe size={9} /> Auto-detected</span>
        </div>

        <div className="space-y-2">
          {TZ_ATTENDEES.map((a) => (
            <div key={a.name} className="flex items-center justify-between rounded-lg border border-gray-100 px-2.5 py-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: a.c }}>{a.ini}</span>
                <div>
                  <div className="text-[8.5px] font-semibold text-gray-900">{a.name}</div>
                  <div className="text-[7px] text-gray-400">{a.role} &middot; {a.tz}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[9px] font-bold text-gray-900">{a.time}</div>
                {a.dayNote && <div className="text-[6.5px] font-semibold" style={{ color: '#B45309' }}>{a.dayNote}</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 border-t border-gray-100 pt-2.5">
          <span className="text-[6.5px] font-semibold uppercase tracking-wide text-gray-400">Calendars</span>
          <span className="rounded-full px-2 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#F0FAF7', color: '#0F9D74' }}>30-Min Strategy Call</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[6.5px] font-semibold text-gray-600">Client Onboarding Call</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Booking: reminders & no-show reduction ─────────────────────────────── */

const REMINDER_TIMELINE = [
  { label: 'Confirmation email sent', time: 'Booked · Jul 20, 9:14 AM', done: true },
  { label: 'Reminder: 1 hour before', time: 'Jul 22, 1:00 PM', done: true },
  { label: 'Reminder: 10 min before', time: 'Jul 22, 1:50 PM', done: false },
];

export function MockupBookingReminders() {
  return (
    <AppShell title="Meeting Scheduler: Reminders" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 rounded-lg p-2.5" style={{ backgroundColor: '#F0FAF7' }}>
          <div className="text-[9.5px] font-bold text-gray-900">Book a 30-Min Strategy Call</div>
          <div className="mt-0.5 text-[7px] text-gray-500">Tue, Jul 22, 2026 &middot; 2:00 PM - 2:30 PM</div>
          <div className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[7px] text-gray-600">
            <Video size={9} style={{ color: '#0F9D74' }} /> meet.google.com/bsc-demo-call
          </div>
        </div>

        <div className="mb-1.5 text-[7px] font-bold uppercase tracking-wide text-gray-400">Automated Timeline</div>
        <div className="relative pl-1">
          <span className="absolute bottom-2 left-[11px] top-2 w-px bg-gray-200" />
          <div className="flex flex-col gap-2.5">
            {REMINDER_TIMELINE.map((r, i) => (
              <div key={i} className="relative flex items-center gap-2">
                <span
                  className="z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: r.done ? '#E6F7F1' : '#F3F4F6' }}
                >
                  {r.done ? <Check size={10} style={{ color: '#0F9D74' }} strokeWidth={3} /> : <Bell size={10} className="text-gray-400" />}
                </span>
                <div>
                  <div className="text-[8px] font-semibold text-gray-800">{r.label}</div>
                  <div className="text-[6.5px] text-gray-400">{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 text-[7px]">
          <span className="font-semibold text-gray-600">Client can Reschedule &middot; Cancel</span>
          <span className="rounded-md bg-gray-100 px-1.5 py-0.5 font-medium text-gray-500">No changes within 2 hrs</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Booking: custom intake questions ───────────────────────────────────── */

const INTAKE_QUESTIONS = [
  { q: 'What would you like to discuss on this call?', type: 'Text', Icon: AlignLeft, required: true },
  { q: 'Which service are you interested in?', type: 'Dropdown', Icon: ChevronDown, required: true },
  { q: 'Do you already have a Taskip account?', type: 'Checkbox', Icon: CheckSquare, required: false },
];

export function MockupBookingIntake() {
  return (
    <AppShell title="Booking Form: Custom Questions" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <div className="text-[9.5px] font-bold text-gray-900">Custom Questions</div>
          <span className="flex items-center gap-1 rounded-md px-2 py-1 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={8} /> Add Question</span>
        </div>

        <div className="space-y-1.5">
          {INTAKE_QUESTIONS.map((item) => (
            <div key={item.q} className="rounded-lg border border-gray-200 p-2">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[7.5px] font-semibold text-gray-800">{item.q}</p>
                <span
                  className="shrink-0 rounded-full px-1.5 py-0.5 text-[6px] font-semibold"
                  style={{ backgroundColor: item.required ? '#FEF3C7' : '#F3F4F6', color: item.required ? '#92400E' : '#6B7280' }}
                >
                  {item.required ? 'Required' : 'Optional'}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[6.5px] text-gray-500">
                <item.Icon size={8} className="text-gray-400" /> {item.type} field
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6.5px] text-gray-500">
          <Eye size={9} className="text-gray-400" /> Answers appear on the meeting detail page alongside attendee &amp; time info
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Booking: page templates & accent color branding ────────────────────── */

const BOOKING_TEMPLATES = [
  { name: 'Classic', selected: true },
  { name: 'Modern', selected: false },
  { name: 'Minimal', selected: false },
];
const BOOKING_SWATCHES = ['#1DB894', '#2563EB', '#F1653D', '#0D9488', '#8B5CF6', '#D97706'];

export function MockupBookingBranding() {
  return (
    <AppShell title="Booking Form Settings: Templates" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-1 text-[9px] font-bold text-gray-900">Meeting Templates</div>
        <div className="mb-3 text-[7px] text-gray-500">Customize the booking page layout and accent color</div>

        <div className="mb-3 flex gap-2">
          {BOOKING_TEMPLATES.map((t) => (
            <div key={t.name} className="flex-1 rounded-lg border p-1.5" style={{ borderColor: t.selected ? '#1DB894' : '#E5E7EB', borderWidth: t.selected ? 1.5 : 1 }}>
              <div className="mb-1.5 h-11 rounded-md bg-gray-50" />
              <div className="flex items-center justify-between">
                <span className="text-[7.5px] font-bold text-gray-900">{t.name}</span>
                <span className="flex h-3 w-3 items-center justify-center rounded-full border" style={{ borderColor: t.selected ? '#1DB894' : '#D1D5DB', backgroundColor: t.selected ? '#1DB894' : 'white' }}>
                  {t.selected && <Check size={7} className="text-white" strokeWidth={3.5} />}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-3 rounded-lg bg-gray-50 p-2.5">
          <div className="mb-1.5 text-[7.5px] font-bold text-gray-900">Accent Color</div>
          <div className="flex items-center gap-2">
            {BOOKING_SWATCHES.map((c) => (
              <span key={c} className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: c }}>
                {c === '#1DB894' && <Check size={9} className="text-white" strokeWidth={3} />}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-2">
          <div className="mb-1 text-[6.5px] font-semibold uppercase tracking-wide text-gray-400">Live Preview</div>
          <div className="flex items-center gap-2 rounded-md p-2" style={{ backgroundColor: '#F0FAF7' }}>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>S</span>
            <div>
              <div className="text-[7.5px] font-bold text-gray-900">Book a 30-Min Strategy Call</div>
              <div className="text-[6.5px] text-gray-500">book.brightstudio.co/book-a-30-min-call</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export function MockupProjects({ data }: { data?: ProjectsMockupData }) {
  const { title, columns } = data ?? DEFAULT_PROJECTS;
  return (
    <AppShell title={title ?? 'Project'} noPad>
      <div className="flex gap-0 border-b border-gray-100 px-4">
        {['Kanban', 'Gantt', 'Calendar'].map((t, i) => (
          <div key={t} className="px-2.5 py-2 text-[9px] font-semibold" style={{ color: i === 0 ? '#1DB894' : '#9CA3AF', borderBottom: i === 0 ? '2px solid #1DB894' : '2px solid transparent' }}>
            {t}
          </div>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-hidden p-3">
        {columns.map(({ name, dot, tasks, done, bg, border }) => (
          <div key={name} className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center gap-1 px-0.5">
              <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dot }} />
              <span className="text-[7.5px] font-bold uppercase tracking-wider text-gray-400">{name}</span>
            </div>
            {tasks.map((task) => (
              <div key={task} className="mb-1 flex items-center gap-1.5 rounded-lg border px-2 py-1.5" style={{ backgroundColor: bg, borderColor: border }}>
                <div className="flex h-3 w-3 shrink-0 items-center justify-center rounded" style={{ backgroundColor: done ? '#1DB894' : 'transparent', border: done ? 'none' : '1.5px solid #D1D5DB' }}>
                  {done && <span className="text-[6px] font-bold text-white">✓</span>}
                </div>
                <span className="text-[8px] font-medium leading-tight" style={{ color: done ? '#9CA3AF' : '#374151', textDecoration: done ? 'line-through' : 'none' }}>{task}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─── Team: Create Team form ──────────────────────────────────────────────── */

export function MockupTeamCreate() {
  return (
    <AppShell title="Create Team" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-0.5 text-[10px] font-bold text-gray-900">Create Team</div>
        <div className="mb-2.5 text-[7.5px] text-gray-400">Build a team that matches your agency structure.</div>

        <div className="mb-2">
          <LeadField label="Team Name" req value="Marketing Strategy" />
        </div>
        <div className="mb-2">
          <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Department</div>
          <div className="flex h-5 items-center justify-between rounded-md border border-gray-200 px-1.5 text-[7.5px] text-gray-700">
            <span className="flex items-center gap-1"><Building2 size={8} className="text-gray-400" /> Sales &amp; Marketing</span>
            <ChevronDown size={8} className="text-gray-400" />
          </div>
        </div>
        <div className="mb-3">
          <div className="mb-0.5 text-[7px] font-semibold text-gray-700">Description</div>
          <div className="rounded-md border border-gray-200 px-1.5 py-1.5 text-[7.5px] leading-relaxed text-gray-500" style={{ height: 34 }}>
            Handles campaigns, content, and paid growth channels for all client accounts.
          </div>
        </div>

        <div className="mb-1.5 text-[7px] font-semibold uppercase tracking-wide text-gray-400">Your Teams (6)</div>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {['Marketing Strategy', 'Developer', 'Design Team', 'Support', 'Mobile App Team', '+1 more'].map((t) => (
            <span key={t} className="rounded-full bg-gray-100 px-2 py-1 text-[7px] font-medium text-gray-600">{t}</span>
          ))}
        </div>

        <div className="mt-3 flex justify-end gap-2">
          <div className="rounded-md border border-gray-200 px-2.5 py-1 text-[8px] font-semibold text-gray-600">Cancel</div>
          <div className="flex items-center gap-1 rounded-md px-2.5 py-1 text-[8px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={9} /> Create Team</div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Team: Invite member + permissions ───────────────────────────────────── */

const TEAM_ROLES: { role: string; desc: string; sel?: boolean }[] = [
  { role: 'Administrator', desc: 'Full access to all teams, billing & settings' },
  { role: 'Manager',       desc: 'Manage team members, tasks & permissions' },
  { role: 'Team Member',   desc: 'Access assigned tasks & team workspace', sel: true },
];

export function MockupTeamInvite() {
  return (
    <AppShell title="Invite Member" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-0.5 text-[10px] font-bold text-gray-900">Invite Member</div>
        <div className="mb-2.5 text-[7.5px] text-gray-400">Invite via email and assign to teams.</div>

        <div className="mb-2.5">
          <LeadField label="Email Address" req value="noah@brightstudio.co" />
        </div>

        <div className="mb-1 text-[7px] font-semibold text-gray-700">Assign to Teams</div>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {[{ n: 'Marketing Strategy', on: true }, { n: 'Developer', on: true }, { n: 'Design Team', on: false }].map((t) => (
            <span
              key={t.n}
              className="flex items-center gap-1 rounded-full px-2 py-1 text-[7px] font-semibold"
              style={t.on ? { backgroundColor: '#F0FAF7', color: '#0E9E7E', border: '1px solid #1DB894' } : { backgroundColor: '#F9FAFB', color: '#9CA3AF', border: '1px solid #E5E7EB' }}
            >
              {t.on && <Check size={8} strokeWidth={3} />} {t.n}
            </span>
          ))}
        </div>

        <div className="mb-1.5 flex items-center gap-1 text-[7px] font-semibold text-gray-700"><ShieldCheck size={9} className="text-gray-400" /> TEAM ROLE</div>
        <div className="mb-3 flex flex-col gap-1.5">
          {TEAM_ROLES.map((r) => (
            <div
              key={r.role}
              className="flex items-center gap-2 rounded-lg px-2 py-1.5"
              style={r.sel ? { border: '1.5px solid #1DB894', backgroundColor: '#F0FAF7' } : { border: '1px solid #E5E7EB' }}
            >
              <span
                className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full"
                style={r.sel ? { backgroundColor: '#1DB894' } : { border: '1.5px solid #D1D5DB' }}
              >
                {r.sel && <Check size={7} strokeWidth={4} className="text-white" />}
              </span>
              <div className="min-w-0">
                <div className="text-[7.5px] font-semibold" style={{ color: r.sel ? '#0E9E7E' : '#374151' }}>{r.role}</div>
                <div className="truncate text-[6.5px] text-gray-400">{r.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-end gap-2">
          <div className="rounded-md border border-gray-200 px-2.5 py-1 text-[8px] font-semibold text-gray-600">Cancel</div>
          <div className="flex items-center gap-1 rounded-md px-2.5 py-1 text-[8px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><UserPlus size={9} /> Send Invite</div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Team: Team detail (Members) ─────────────────────────────────────────── */

const TEAM_DETAIL_MEMBERS: { name: string; email: string; role: string }[] = [
  { name: 'Emma Clarke', email: 'emma@brightstudio.co', role: 'Member' },
  { name: 'Liam Foster', email: 'liam@brightstudio.co', role: 'Member' },
  { name: 'Ava Patel',   email: 'ava@brightstudio.co',  role: 'Member' },
  { name: 'Noah Kim',    email: 'noah@brightstudio.co', role: 'Administrator' },
];

export function MockupTeamDetail() {
  return (
    <AppShell title="Marketing Strategy" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[10px] font-bold text-gray-900">Marketing Strategy</div>
          <div className="flex items-center gap-1 rounded-md px-2 py-1 text-[7.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={8} /> Add Member</div>
        </div>
        <div className="mb-2.5 flex items-center gap-3 border-b border-gray-100">
          <span className="pb-1.5 text-[8.5px] font-semibold" style={{ color: '#1DB894', borderBottom: '2px solid #1DB894' }}>Members</span>
          <span className="pb-1.5 text-[8.5px] font-semibold text-gray-400">Activity</span>
        </div>

        <div className="flex items-center gap-2 rounded-t-lg bg-gray-50 px-2 py-1.5 text-[7px] font-semibold text-gray-500">
          <span className="min-w-0 flex-1">Member Name</span>
          <span className="w-[110px]">Email</span>
          <span className="w-[60px]">Role</span>
        </div>
        {TEAM_DETAIL_MEMBERS.map((m, i) => (
          <div key={m.email} className="flex items-center gap-2 border-b border-gray-50 px-2 py-2">
            <span className="flex min-w-0 flex-1 items-center gap-1.5">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6.5px] font-bold text-white" style={{ backgroundColor: ['#F59E0B', '#8B5CF6', '#EC4899', '#6366F1'][i] }}>{m.name[0]}</span>
              <span className="truncate text-[8px] font-semibold text-gray-800">{m.name}</span>
            </span>
            <span className="w-[110px] truncate text-[7.5px] text-gray-600">{m.email}</span>
            <span className="w-[60px] text-[7.5px] text-gray-600">{m.role}</span>
          </div>
        ))}

        <div className="mt-2 flex items-center gap-1 text-[7px] text-gray-400"><Search size={8} /> Click any team to see members, tasks &amp; activity</div>
      </div>
    </AppShell>
  );
}

/* ─── Team: Activity log (highlighted) ────────────────────────────────────── */

const TEAM_ACTIVITY_FEED: { when: string; who: string; action: string; module: string; isNew?: boolean }[] = [
  { when: 'Jul 16, 2026, 10:45 AM', who: 'Emma Clarke', action: 'Updated task',    module: 'project', isNew: true },
  { when: 'Jul 15, 2026, 05:08 PM', who: 'Liam Foster', action: 'Created task',    module: 'project' },
  { when: 'Jul 15, 2026, 01:56 PM', who: 'Ava Patel',   action: 'Created invoice', module: 'invoice' },
  { when: 'Jul 15, 2026, 04:07 AM', who: 'Noah Kim',    action: 'Added member',    module: 'team' },
];

export function MockupTeamActivity() {
  return (
    <AppShell title="Marketing Strategy" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[10px] font-bold text-gray-900">Marketing Strategy</div>
          <div className="flex items-center gap-1 rounded-full px-2 py-1 text-[6.5px] font-bold" style={{ backgroundColor: '#F0FAF7', color: '#0E9E7E' }}><Bell size={8} /> 1 new</div>
        </div>
        <div className="mb-2.5 flex items-center gap-3 border-b border-gray-100">
          <span className="pb-1.5 text-[8.5px] font-semibold text-gray-400">Members</span>
          <span className="pb-1.5 text-[8.5px] font-semibold" style={{ color: '#1DB894', borderBottom: '2px solid #1DB894' }}>Activity</span>
        </div>

        <div className="flex items-center gap-2 rounded-t-lg bg-gray-50 px-2 py-1.5 text-[7px] font-semibold text-gray-500">
          <span className="w-[86px]">When</span>
          <span className="min-w-0 flex-1">Who</span>
          <span className="w-[64px]">Action</span>
          <span className="w-[44px]">Module</span>
        </div>
        {TEAM_ACTIVITY_FEED.map((a, i) => (
          <div
            key={i}
            className="flex items-center gap-2 border-b border-gray-50 px-2 py-1.5 text-[7.5px]"
            style={a.isNew ? { backgroundColor: '#F0FAF7', boxShadow: 'inset 2px 0 0 #1DB894' } : undefined}
          >
            <span className="w-[86px] text-gray-500">{a.when}</span>
            <span className="min-w-0 flex-1 truncate font-medium text-gray-700">{a.who}</span>
            <span className="w-[64px]" style={a.isNew ? { color: '#0E9E7E', fontWeight: 700 } : { color: '#374151' }}>{a.action}</span>
            <span className="w-[44px]"><span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-blue-600">{a.module}</span></span>
          </div>
        ))}

        <div className="mt-2 flex items-center gap-1 text-[7px] text-gray-400"><Search size={8} /> Every action, logged in real time, full audit trail</div>
      </div>
    </AppShell>
  );
}

/* ─── Team: Invoice team member time ──────────────────────────────────────── */

const TEAM_TIME: { name: string; hours: string; rate: string; amount: string }[] = [
  { name: 'Emma Clarke', hours: '18.5h', rate: '$45/hr', amount: '$832.50' },
  { name: 'Liam Foster', hours: '22.0h', rate: '$55/hr', amount: '$1,210.00' },
  { name: 'Ava Patel',   hours: '14.0h', rate: '$40/hr', amount: '$560.00' },
];

export function MockupTeamBilling() {
  return (
    <AppShell title="Invoice Team Time" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-0.5 flex items-center gap-1.5 text-[10px] font-bold text-gray-900"><Clock size={11} style={{ color: '#1DB894' }} /> Billable Hours: Marketing Strategy</div>
        <div className="mb-2.5 text-[7.5px] text-gray-400">Jul 1 – Jul 15, 2026 · Website Redesign Package</div>

        <div className="flex items-center gap-2 rounded-t-lg bg-gray-50 px-2 py-1.5 text-[7px] font-semibold text-gray-500">
          <span className="min-w-0 flex-1">Member</span>
          <span className="w-[46px] text-right">Hours</span>
          <span className="w-[46px] text-right">Rate</span>
          <span className="w-[60px] text-right">Amount</span>
        </div>
        {TEAM_TIME.map((r) => (
          <div key={r.name} className="flex items-center gap-2 border-b border-gray-50 px-2 py-1.5 text-[7.5px]">
            <span className="min-w-0 flex-1 truncate font-medium text-gray-700">{r.name}</span>
            <span className="w-[46px] text-right text-gray-600">{r.hours}</span>
            <span className="w-[46px] text-right text-gray-600">{r.rate}</span>
            <span className="w-[60px] text-right font-semibold text-gray-800">{r.amount}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 px-2 py-1.5 text-[7.5px]">
          <span className="min-w-0 flex-1 font-bold text-gray-900">Total Billable</span>
          <span className="w-[152px] text-right font-bold" style={{ color: '#1DB894' }}>$2,602.50</span>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-md py-2 text-[8.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
          <DollarSign size={11} /> Generate Invoice
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Projects dashboard ─────────────────────────────── */

const PM_PROJECTS: { name: string; client: string; ini: string; c: string; progress: number; status: string; sBg: string; sCol: string }[] = [
  { name: 'Website Redesign Package', client: 'Bright Studio Co', ini: 'B', c: '#6366F1', progress: 45, status: 'Working', sBg: '#EFF6FF', sCol: '#2563EB' },
  { name: 'Brand Identity Kit', client: 'Quinlan Media', ini: 'Q', c: '#F59E0B', progress: 70, status: 'Working', sBg: '#EFF6FF', sCol: '#2563EB' },
  { name: 'SEO Audit & Strategy', client: 'Vertex Labs', ini: 'V', c: '#10B981', progress: 20, status: 'Draft', sBg: '#F3F4F6', sCol: '#6B7280' },
  { name: 'Social Media Management', client: 'Nova Corp', ini: 'N', c: '#EC4899', progress: 100, status: 'Completed', sBg: '#DCFCE7', sCol: '#16A34A' },
];

export function MockupProjectDashboard() {
  return (
    <AppShell title="All Projects" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex h-6 w-[120px] items-center gap-1.5 rounded-lg border border-gray-200 px-2">
            <Search size={9} className="text-gray-400" />
            <span className="text-[7px] text-gray-400">Search projects</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-lg border border-gray-200 px-2 py-1 text-[7px] text-gray-600"><SlidersHorizontal size={8} /> Filter</span>
            <span className="flex items-center gap-1 rounded-lg px-2 py-1 text-[7px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={8} /> Create Project</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {PM_PROJECTS.map((p) => (
            <div key={p.name} className="rounded-xl border border-gray-100 p-2.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: p.c }}>{p.ini}</span>
                <span className="rounded px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: p.sBg, color: p.sCol }}>{p.status}</span>
              </div>
              <p className="truncate text-[8px] font-bold text-gray-900">{p.name}</p>
              <p className="mb-1.5 truncate text-[6.5px] text-gray-400">{p.client}</p>
              <div className="flex items-center gap-1.5">
                <span className="block h-1 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <span className="block h-full rounded-full" style={{ width: `${p.progress}%`, backgroundColor: '#1DB894' }} />
                </span>
                <span className="text-[6.5px] font-semibold text-gray-600">{p.progress}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-gray-50 px-2.5 py-1.5 text-[7px] text-gray-500">
          <span>4 active projects · 1 completed this month</span>
          <span className="flex items-center gap-0.5 font-semibold" style={{ color: '#1DB894' }}>View all <ChevronRight size={9} /></span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Task detail with custom fields ─────────────────── */

const PM_SUBTASKS: { label: string; done: boolean }[] = [
  { label: 'Collect reference sites & moodboard', done: true },
  { label: 'Sketch low-fidelity layout', done: true },
  { label: 'Build high-fidelity Figma frames', done: false },
];

export function MockupTaskManage() {
  return (
    <AppShell title="Task: Homepage wireframes" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-1.5 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-900">Homepage wireframes</p>
            <p className="mt-0.5 text-[6.5px] text-gray-400">Website Redesign Package</p>
          </div>
          <MoreHorizontal size={11} className="text-gray-400" />
        </div>
        <div className="mb-2.5 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5 rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-blue-700"><Flag size={7} fill="#3B82F6" color="#3B82F6" /> High</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-blue-700">Working</span>
          <span className="ml-auto flex items-center gap-1 text-[6.5px] text-gray-500"><Calendar size={8} /> Due 18 Jul 2026</span>
        </div>

        <p className="mb-1 text-[7.5px] font-bold text-gray-700">Subtasks (2/3)</p>
        <div className="mb-2.5 space-y-1">
          {PM_SUBTASKS.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded border" style={{ borderColor: s.done ? '#1DB894' : '#D1D5DB', backgroundColor: s.done ? '#1DB894' : 'white' }}>
                {s.done && <Check size={8} className="text-white" strokeWidth={3} />}
              </span>
              <span className={`text-[7px] ${s.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{s.label}</span>
            </div>
          ))}
        </div>

        <p className="mb-1 text-[7.5px] font-bold text-gray-700">Tags &amp; Dependencies</p>
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#F0FAF7', color: '#0E9E7E' }}>Design</span>
          <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-600">Client-facing</span>
          <span className="flex items-center gap-0.5 rounded-full bg-amber-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-amber-700"><Link2 size={7} /> Blocked by: Competitor research</span>
        </div>

        <p className="mb-1 text-[7.5px] font-bold text-gray-700">Time Tracking</p>
        <div className="flex items-center gap-1.5">
          <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
            <span className="block h-full rounded-full" style={{ width: '55%', backgroundColor: '#1DB894' }} />
          </span>
          <span className="whitespace-nowrap text-[6.5px] font-semibold text-gray-600">3h 20m / 6h est.</span>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#6366F1' }}>S</span>
          <span className="text-[6.5px] text-gray-600">Assigned to <strong className="text-gray-800">Sophia Reyes</strong></span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Project inbox thread ────────────────────────────── */

export function MockupProjectInboxThread() {
  return (
    <AppShell title="Inbox: Website Redesign Package" noPad>
      <div className="flex" style={{ height: 340 }}>
        <div className="flex w-[90px] shrink-0 flex-col gap-1 border-r border-gray-100 p-2">
          <span className="mb-0.5 text-[6px] font-bold uppercase tracking-wide text-gray-400">Pinned</span>
          {['staging-site.com', 'brand-kit.fig'].map((f) => (
            <div key={f} className="flex items-center justify-between gap-1 rounded-md border border-gray-200 bg-gray-50 px-1.5 py-1">
              <span className="truncate text-[6px] text-gray-600">{f}</span>
              <Pin size={6.5} className="shrink-0 text-gray-400" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col p-2.5">
          <div className="flex gap-1.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gray-200 text-[6px] font-bold text-gray-700">AM</span>
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-baseline gap-1">
                <span className="text-[7.5px] font-semibold text-gray-900">Alex Morgan</span>
                <span className="text-[6px] text-gray-400">10:24 AM</span>
              </div>
              <p className="text-[7px] leading-relaxed text-gray-700">
                <span className="rounded px-0.5 font-semibold" style={{ backgroundColor: '#F0FAF7', color: '#0E9E7E' }}>@Sophia</span> can you share the latest wireframes before our call?
              </p>
            </div>
          </div>

          <div className="mt-2.5 flex justify-end">
            <div className="max-w-[150px] rounded-lg rounded-tr-sm px-2 py-1.5" style={{ backgroundColor: '#1DB894' }}>
              <p className="text-[7px] text-white">Attached below, let me know your thoughts!</p>
              <div className="mt-1 flex items-center gap-1 rounded bg-white/15 px-1.5 py-1">
                <FileText size={9} className="text-white" />
                <span className="truncate text-[6.5px] text-white">homepage-wireframes-v2.fig</span>
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6.5px] text-gray-500">
            <Bell size={9} className="text-gray-400" /> 3 mentions today · updates sync to the Activity feed
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Views switcher ──────────────────────────────────── */

const PM_VIEW_COLS: { title: string; count: number; color: string }[] = [
  { title: 'To Do', count: 2, color: '#94A3B8' },
  { title: 'In Progress', count: 2, color: '#3B82F6' },
  { title: 'Done', count: 1, color: '#1DB894' },
];

export function MockupProjectViews() {
  return (
    <AppShell title="Views: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center gap-3 border-b border-gray-100 pb-1.5 text-[7.5px] font-semibold text-gray-400">
          <span className="flex items-center gap-1 pb-1" style={{ color: '#9CA3AF' }}><List size={9} /> List</span>
          <span className="flex items-center gap-1 pb-1" style={{ color: '#9CA3AF' }}><Columns3 size={9} /> Kanban</span>
          <span className="flex items-center gap-1 border-b-2 pb-1" style={{ color: '#1DB894', borderColor: '#1DB894' }}><TrendingUp size={9} /> Gantt</span>
          <span className="flex items-center gap-1 pb-1" style={{ color: '#9CA3AF' }}><Calendar size={9} /> Calendar</span>
        </div>

        <div className="text-[7px] font-semibold text-gray-600 mb-2 flex items-center justify-between">
          <span>August 2026</span>
          <span className="text-gray-400 text-[6px]">MO 10: SA 21</span>
        </div>

        <div className="space-y-2">
          {[
            { name: 'Setup SMTP / Email & Contact Form', color: '#1DB894', start: 0, width: 50 },
            { name: 'Branding Setup, QA & Handover', color: '#D1E7F0', start: 15, width: 30 },
            { name: 'Catalog Conversion & Inquiry Module', color: '#C8E6C9', start: 12, width: 25 },
            { name: 'Top Bar & Header Customization', color: '#C8E6C9', start: 35, width: 28 },
          ].map((task, i) => (
            <div key={i} className="flex items-center gap-1.5 text-[6.5px]">
              <span className="w-24 truncate text-gray-700 font-medium">{task.name}</span>
              <div className="flex-1 h-4 bg-gray-50 rounded relative overflow-hidden border border-gray-100">
                <div
                  className="h-full rounded"
                  style={{ backgroundColor: task.color, marginLeft: `${task.start}%`, width: `${task.width}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Files ───────────────────────────────────────────── */

const PM_MOCKUP_FILES: { name: string; size: string; ext: string; color: string; date: string; ini: string; c: string; by: string }[] = [
  { name: 'homepage-wireframes-v2.fig', size: '1.2 MB', ext: 'FIG', color: '#A855F7', date: '18-07-2026', ini: 'S', c: '#6366F1', by: 'Sophia Reyes' },
  { name: 'brand-guidelines.pdf', size: '860 KB', ext: 'PDF', color: '#EF4444', date: '16-07-2026', ini: 'M', c: '#3B82F6', by: 'Marcus Bennett' },
  { name: 'logo-final.svg', size: '497 B', ext: 'SVG', color: '#F59E0B', date: '10-07-2026', ini: 'S', c: '#6366F1', by: 'Sophia Reyes' },
];

export function MockupProjectFiles() {
  const recent = PM_MOCKUP_FILES[0];
  return (
    <AppShell title="Files: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-bold text-gray-900">Recent Files</span>
          <span className="flex items-center gap-1 rounded-lg px-2 py-1 text-[7px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Upload size={8} /> Upload File</span>
        </div>
        <div className="mb-3 flex w-[130px] items-center gap-1.5 rounded-lg bg-gray-50 p-2">
          <span className="relative flex h-7 w-6 shrink-0 items-center justify-center rounded bg-gray-100">
            <FileText size={14} className="text-gray-400" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded px-1 text-[5px] font-bold text-white" style={{ backgroundColor: recent.color }}>{recent.ext}</span>
          </span>
          <div className="min-w-0">
            <p className="truncate text-[7px] font-semibold text-gray-800">{recent.name}</p>
            <p className="text-[6px] uppercase text-gray-400">{recent.size} · {recent.ext}</p>
          </div>
        </div>

        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-800">All Files</span>
          <div className="flex h-5 w-[100px] items-center gap-1 rounded-lg border border-gray-200 px-1.5">
            <Search size={7} className="text-gray-400" />
            <span className="text-[6.5px] text-gray-400">Search files...</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-t-md bg-gray-50 px-2 py-1.5 text-[6.5px] font-semibold text-gray-500">
          <span className="min-w-0 flex-1">Name</span>
          <span className="w-[46px]">Size</span>
          <span className="w-[56px]">Date</span>
          <span className="w-[70px]">Uploaded By</span>
        </div>
        {PM_MOCKUP_FILES.map((f) => (
          <div key={f.name} className="flex items-center gap-2 border-b border-gray-50 px-2 py-1.5">
            <span className="min-w-0 flex-1 truncate text-[7px] font-medium text-gray-800">{f.name}</span>
            <span className="w-[46px] text-[6.5px] text-gray-600">{f.size}</span>
            <span className="w-[56px] text-[6.5px] text-gray-500">{f.date}</span>
            <span className="flex w-[70px] items-center gap-1">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.5px] font-bold text-white" style={{ backgroundColor: f.c }}>{f.ini}</span>
              <span className="truncate text-[6.5px] text-gray-600">{f.by}</span>
            </span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Timesheet ───────────────────────────────────────── */

const PM_MOCKUP_TIME: { task: string; date: string; start: string; end: string; duration: string; type: string; ini: string; c: string; name: string }[] = [
  { task: 'Competitor research', date: '16 Jul 2026', start: '10:00 AM', end: '12:15 PM', duration: '2h 15m', type: 'Manual', ini: 'M', c: '#3B82F6', name: 'Marcus Bennett' },
  { task: 'Homepage wireframes', date: '18 Jul 2026', start: '9:00 AM', end: '1:30 PM', duration: '4h 30m', type: 'Automatic', ini: 'S', c: '#6366F1', name: 'Sophia Reyes' },
  { task: 'Design system setup', date: '22 Jul 2026', start: '1:00 PM', end: '6:00 PM', duration: '5h 00m', type: 'Automatic', ini: 'S', c: '#6366F1', name: 'Sophia Reyes' },
];

export function MockupProjectTimesheet() {
  return (
    <AppShell title="Timesheet: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex h-6 w-[140px] items-center gap-1.5 rounded-lg border border-gray-200 px-2">
          <Search size={9} className="text-gray-400" />
          <span className="text-[7.5px] text-gray-400">Search time tracks...</span>
        </div>
        <div className="flex items-center gap-2 rounded-t-md bg-gray-50 px-2 py-1.5 text-[6.5px] font-semibold text-gray-500">
          <span className="min-w-0 flex-1">Task</span>
          <span className="w-[52px]">Date</span>
          <span className="w-[44px]">Start</span>
          <span className="w-[44px]">End</span>
          <span className="w-[40px]">Duration</span>
          <span className="w-[36px]">Type</span>
          <span className="w-[64px]">Tracked By</span>
        </div>
        {PM_MOCKUP_TIME.map((tt) => (
          <div key={tt.task} className="flex items-center gap-2 border-b border-gray-50 px-2 py-1.5">
            <span className="min-w-0 flex-1 truncate text-[7px] font-medium text-gray-800">{tt.task}</span>
            <span className="w-[52px] text-[6.5px] text-gray-600">{tt.date}</span>
            <span className="w-[44px] text-[6.5px] font-medium text-gray-700">{tt.start}</span>
            <span className="w-[44px] text-[6.5px] font-medium text-gray-700">{tt.end}</span>
            <span className="w-[40px] text-[6.5px] font-medium text-gray-700">{tt.duration}</span>
            <span className="w-[36px]">
              <span
                className="inline-flex items-center rounded px-1.5 py-0.5 text-[6px] font-semibold"
                style={tt.type === 'Automatic' ? { backgroundColor: '#DCFCE7', color: '#16A34A' } : { backgroundColor: '#EFF6FF', color: '#2563EB' }}
              >
                {tt.type}
              </span>
            </span>
            <span className="flex w-[64px] items-center gap-1">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.5px] font-bold text-white" style={{ backgroundColor: tt.c }}>{tt.ini}</span>
              <span className="truncate text-[6.5px] text-gray-600">{tt.name}</span>
            </span>
          </div>
        ))}
        <div className="mt-3 flex items-center justify-center gap-2 text-[6.5px] font-medium text-gray-400">
          <span>‹ Previous</span>
          <span className="flex h-4 w-4 items-center justify-center rounded border border-gray-200 text-gray-700">1</span>
          <span>Next ›</span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6.5px] text-gray-500">
          <DollarSign size={9} className="text-gray-400" /> Tracked time syncs straight to client invoices, no manual entry
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Activity log ────────────────────────────────────── */

type PMActivityIcon = 'edit' | 'plus' | 'repeat';
const PM_MOCKUP_ACTIVITY: { icon: PMActivityIcon; text: string; ini: string; c: string; who: string; when: string; tag: string }[] = [
  { icon: 'edit', text: "Task 'Homepage wireframes' was marked as complete.", ini: 'S', c: '#6366F1', who: 'Sophia Reyes', when: '2 hours ago', tag: 'Task Operations' },
  { icon: 'plus', text: "Task 'Client review call' was created.", ini: 'M', c: '#3B82F6', who: 'Marcus Bennett', when: '1 day ago', tag: 'Task Operations' },
  { icon: 'repeat', text: "Task 'Sitemap & IA' status changed from 'Draft' to 'In Review'.", ini: 'S', c: '#6366F1', who: 'Sophia Reyes', when: '2 days ago', tag: 'Task Operations' },
  { icon: 'plus', text: "Project 'Website Redesign Package' was created.", ini: 'S', c: '#6366F1', who: 'Sarah Connor', when: '4 weeks ago', tag: 'Project Operations' },
];

export function MockupProjectActivity() {
  return (
    <AppShell title="Activity Log: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[9px] font-bold text-gray-900">Activity Log ({PM_MOCKUP_ACTIVITY.length})</span>
          <span className="flex items-center gap-0.5 rounded-lg border border-gray-200 px-1.5 py-0.5 text-[6.5px] text-gray-600">All Activities <ChevronDown size={6} /></span>
        </div>
        <div className="space-y-2.5">
          {PM_MOCKUP_ACTIVITY.map((a, i) => (
            <div key={i} className="flex gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: '#1DB894' }}>
                {a.icon === 'edit' && <Pencil size={8} />}
                {a.icon === 'plus' && <Plus size={9} />}
                {a.icon === 'repeat' && <Repeat size={8} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[7.5px] leading-snug text-gray-800">{a.text}</p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="flex h-3 w-3 items-center justify-center rounded-full text-[5px] font-bold text-white" style={{ backgroundColor: a.c }}>{a.ini}</span>
                  <span className="text-[6.5px] font-medium text-gray-600">{a.who}</span>
                  <span className="text-[6.5px] text-gray-400">{a.when}</span>
                  <span className="rounded px-1.5 py-0.5 text-[6px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>{a.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Project Management: Per-project overview ─────────────────────────────── */

const PM_STAGE_STATS: { label: string; count: number; bg: string }[] = [
  { label: 'To Do', count: 2, bg: '#FEFCE8' },
  { label: 'In Progress', count: 2, bg: '#EFF6FF' },
  { label: 'Review', count: 1, bg: '#F5F3FF' },
  { label: 'Done', count: 1, bg: '#FDF2F8' },
];
const PM_ASSIGNEES: { name: string; ini: string; c: string; assigned: number; inprogress: number; completed: number; pct: number }[] = [
  { name: 'Marcus Bennett', ini: 'M', c: '#DBEAFE', assigned: 3, inprogress: 2, completed: 1, pct: 33 },
  { name: 'Sophia Reyes', ini: 'S', c: '#E0E7FF', assigned: 3, inprogress: 1, completed: 2, pct: 67 },
];

export function MockupProjectOverview() {
  return (
    <AppShell title="Overview: Website Redesign Package" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <p className="mb-1.5 text-[8px] font-bold text-gray-800">Project Breakdown</p>
        <div className="mb-2.5 grid grid-cols-4 gap-1.5">
          {PM_STAGE_STATS.map((s) => (
            <div key={s.label} className="rounded-lg py-2 text-center" style={{ backgroundColor: s.bg }}>
              <p className="text-[11px] font-bold text-gray-800">{s.count}</p>
              <p className="text-[6.5px] text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="mb-1.5 text-[8px] font-bold text-gray-800">Assignee Performance</p>
        <div className="grid grid-cols-2 gap-2">
          {PM_ASSIGNEES.map((a) => (
            <div key={a.name} className="rounded-lg border border-gray-100 p-2">
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: a.c === '#DBEAFE' ? '#3B82F6' : '#6366F1' }}>{a.ini}</span>
                <span className="truncate text-[7.5px] font-semibold text-gray-800">{a.name}</span>
              </div>
              <div className="mt-1 text-[6.5px] text-gray-500">Assigned: {a.assigned} · In Progress: {a.inprogress} · Done: {a.completed}</div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(#1DB894 ${a.pct * 3.6}deg, #E5E7EB 0deg)` }}>
                  <span className="absolute h-4 w-4 rounded-full bg-white" />
                  <span className="relative text-[5.5px] font-bold text-gray-800">{a.pct}%</span>
                </span>
                <span className="text-[6.5px] text-gray-400">Performance</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1.5 text-[7px] text-red-700">
          <AlertTriangle size={9} /> Marcus Bennett is at 2 in-progress tasks, spot bottlenecks before they slip
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Documents: upload + placed signature fields ────────────────────────── */

export function MockupDocFields() {
  return (
    <AppShell title="New Document: Service Agreement" noPad>
      <div className="flex" style={{ height: 340 }}>
        <div className="flex-1 overflow-hidden bg-gray-50 p-3">
          <div className="mx-auto w-[210px] rounded-md bg-white p-2.5 shadow-sm">
            <p className="text-[9px] font-bold text-gray-900">Service Agreement</p>
            <p className="mt-1 text-[7px] leading-relaxed text-gray-400">
              This agreement is entered into between Bright Studio Co and the undersigned client, effective as of the date signed below.
            </p>
            <div className="mt-2 flex items-center gap-1 rounded border-2 border-dashed px-1.5 py-1.5" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
              <PenLine size={8} style={{ color: '#1DB894' }} />
              <span className="text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>Sign Here: Bright Studio Co</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1 rounded border-2 border-dashed px-1.5 py-1.5" style={{ borderColor: '#8B5CF6', backgroundColor: '#FAF5FF' }}>
              <PenLine size={8} style={{ color: '#8B5CF6' }} />
              <span className="text-[6.5px] font-semibold" style={{ color: '#8B5CF6' }}>Sign Here: Marcus Bennett</span>
            </div>
            <div className="mt-1.5 flex w-16 items-center gap-1 rounded border border-dashed border-gray-300 px-1.5 py-1">
              <Calendar size={8} className="text-gray-400" />
              <span className="text-[6.5px] text-gray-400">Date</span>
            </div>
          </div>
        </div>
        <div className="w-[120px] shrink-0 border-l border-gray-100 bg-white p-2">
          <p className="mb-1.5 text-[8px] font-bold text-gray-900">Signers</p>
          <div className="mb-1 rounded-md p-1.5" style={{ borderLeft: '2.5px solid #1DB894', backgroundColor: '#F0FAF7' }}>
            <p className="truncate text-[7px] font-semibold text-gray-800">Bright Studio Co</p>
            <p className="truncate text-[6px] text-gray-400">hello@brightstudio.co</p>
          </div>
          <div className="mb-2 rounded-md p-1.5" style={{ borderLeft: '2.5px solid #8B5CF6', backgroundColor: '#FAF5FF' }}>
            <p className="truncate text-[7px] font-semibold text-gray-800">Marcus Bennett</p>
            <p className="truncate text-[6px] text-gray-400">marcus@northpeak.io</p>
          </div>
          <p className="mb-1 text-[7px] font-semibold text-gray-500">Drag fields onto the doc</p>
          <div className="grid grid-cols-2 gap-1">
            {[{ l: 'Signature', i: PenLine }, { l: 'Date', i: Calendar }, { l: 'Initials', i: FileCheck2 }, { l: 'Checkbox', i: Check }].map(({ l, i: Icon }) => (
              <div key={l} className="flex items-center gap-1 rounded border border-gray-200 px-1 py-1">
                <Icon size={8} className="shrink-0 text-gray-400" />
                <span className="truncate text-[6.5px] text-gray-600">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Documents: legal compliance certificate (ESIGN + eIDAS) ───────────── */

const DOC_AUDIT_ROWS: { name: string; email: string; time: string; ip: string }[] = [
  { name: 'Bright Studio Co', email: 'hello@brightstudio.co', time: '17 Jul 2026, 11:41 PM', ip: '203.0.113.42' },
  { name: 'Marcus Bennett', email: 'marcus@northpeak.io', time: '17 Jul 2026, 11:58 PM', ip: '198.51.100.17' },
];

export function MockupDocCompliance() {
  return (
    <AppShell title="Signature Certificate: SA-2026-014" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ backgroundColor: '#E6F7F1' }}>
            <FileCheck2 size={12} style={{ color: '#0F9D74' }} />
          </span>
          <div>
            <p className="text-[8.5px] font-bold text-gray-900">Certificate of Completion</p>
            <p className="text-[6.5px] text-gray-400">Service Agreement · SA-2026-014</p>
          </div>
        </div>

        <div className="mt-2.5 space-y-1.5">
          {DOC_AUDIT_ROWS.map((r) => (
            <div key={r.email} className="rounded-md border border-gray-100 p-2">
              <div className="flex items-center justify-between">
                <p className="text-[7px] font-semibold text-gray-800">{r.name}</p>
                <span className="flex items-center gap-0.5 text-[6px] font-semibold" style={{ color: '#0F9D74' }}><Check size={7} strokeWidth={3} /> Verified</span>
              </div>
              <p className="mt-0.5 text-[6px] text-gray-400">{r.email}</p>
              <p className="mt-0.5 font-mono text-[5.5px] text-gray-400">Signed {r.time} · IP {r.ip}</p>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center gap-1 rounded-md bg-gray-50 px-2 py-1.5">
          <Lock size={8} className="shrink-0 text-gray-400" />
          <span className="truncate font-mono text-[5.5px] text-gray-500">SHA-256 3f9a1c…e21b7 · tamper-evident, sealed on completion</span>
        </div>

        <p className="mb-1.5 mt-3 text-[7px] font-semibold text-gray-600">Legally binding everywhere you do business</p>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 py-2 text-center">
            <ShieldCheck size={13} style={{ color: '#1DB894' }} />
            <span className="text-[6px] font-semibold text-gray-700">ESIGN Act (US)</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 py-2 text-center">
            <Globe size={13} style={{ color: '#1DB894' }} />
            <span className="text-[6px] font-semibold text-gray-700">eIDAS (EU)</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 py-2 text-center">
            <Lock size={13} style={{ color: '#1DB894' }} />
            <span className="text-[6px] font-semibold text-gray-700">Tamper-Evident</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Documents: template gallery ─────────────────────────────────────────── */

export function MockupDocTemplates() {
  const tpls = [
    { name: 'Service Agreement', accent: '#1DB894', variant: 'topmeta' as TplVariant, sel: true },
    { name: 'NDA', accent: '#5B5BF0', variant: 'band' as TplVariant },
    { name: 'Freelance Contract', accent: '#5B5BF0', variant: 'divider' as TplVariant },
    { name: 'Proposal', accent: '#111827', variant: 'centered' as TplVariant },
  ];
  return (
    <AppShell title="Document Templates" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-900">Choose a Template</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>Contracts, NDAs &amp; more</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {tpls.map((t) => (
            <div key={t.name} className="rounded-lg border-2 p-1" style={{ borderColor: t.sel ? '#1DB894' : '#E5E7EB' }}>
              <TplThumb accent={t.accent} variant={t.variant} />
              <div className="mt-1 flex items-center justify-between">
                <span className="truncate text-[6.5px] font-semibold text-gray-700">{t.name}</span>
                {t.sel && <Check size={9} strokeWidth={3} style={{ color: '#1DB894' }} />}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-md bg-gray-50 px-2 py-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-md text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>B</span>
          <div className="min-w-0">
            <p className="text-[7px] font-semibold text-gray-700">Bright Studio Co</p>
            <p className="text-[6px] text-gray-400">Save your own templates for repeat sends</p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md border border-gray-100 px-2 py-1.5">
          <span className="text-[7px] text-gray-500">Saved templates</span>
          <span className="text-[7px] font-semibold text-gray-800">12</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Documents: public client signing view ──────────────────────────────── */

export function MockupDocSign() {
  return (
    <AppShell title="brightstudio.taskip.net/sign/SA-2026-014" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mx-auto w-[220px] rounded-md border border-gray-200 bg-white p-2.5 shadow-sm">
          <p className="text-[8px] font-bold text-gray-900">Service Agreement</p>
          <p className="mt-1 text-[6.5px] leading-relaxed text-gray-400">
            This agreement is entered into between Bright Studio Co and Marcus Bennett, effective as of the date signed below.
          </p>
          <div className="mt-2 flex items-center gap-1 rounded-md border-2 px-1.5 py-2" style={{ borderColor: '#8B5CF6', backgroundColor: '#FAF5FF', animation: 'docSignPulse 1.4s ease-in-out infinite' }}>
            <PenLine size={9} style={{ color: '#8B5CF6' }} />
            <span className="text-[6.5px] font-semibold" style={{ color: '#8B5CF6' }}>Tap to add your signature</span>
          </div>
        </div>

        <div className="mx-auto mt-3 flex w-[220px] items-center justify-between text-[6.5px] text-gray-500">
          <span>2 of 3 fields completed</span>
          <span className="font-semibold" style={{ color: '#1DB894' }}>67%</span>
        </div>
        <div className="mx-auto mt-1 h-1 w-[220px] overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full" style={{ width: '67%', backgroundColor: '#1DB894' }} />
        </div>

        <div className="mx-auto mt-3 flex w-[220px] items-center justify-center gap-1.5 rounded-full py-2 text-[8px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
          <Send size={9} /> Accept &amp; Sign
        </div>
        <p className="mx-auto mt-1.5 w-[220px] text-center text-[6px] text-gray-400">No account or download needed, signed in under 2 minutes</p>
        <style>{`
          @keyframes docSignPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(139,92,246,0.35); }
            50%      { box-shadow: 0 0 0 4px rgba(139,92,246,0); }
          }
        `}</style>
      </div>
    </AppShell>
  );
}

/* ─── Documents: status tracking + reminders ─────────────────────────────── */

const DOC_TRACK_ROWS: { name: string; ini: string; c: string; status: 'Signed' | 'Pending'; step: number }[] = [
  { name: 'Bright Studio Co', ini: 'B', c: '#1DB894', status: 'Signed', step: 3 },
  { name: 'Marcus Bennett', ini: 'M', c: '#8B5CF6', status: 'Pending', step: 1 },
];

export function MockupDocTracking() {
  return (
    <AppShell title="Service Agreement: Status" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="flex items-center gap-3">
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ background: 'conic-gradient(#1DB894 180deg, #E5E7EB 0deg)' }}>
            <span className="absolute h-8 w-8 rounded-full bg-white" />
            <span className="relative text-[9px] font-bold text-gray-900">50%</span>
          </span>
          <div>
            <p className="text-[8px] font-bold text-gray-900">1 of 2 signed</p>
            <p className="text-[6.5px] text-gray-400">Auto-reminders sent every 2 days until complete</p>
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          {DOC_TRACK_ROWS.map((r) => (
            <div key={r.name} className="rounded-md p-1.5" style={{ borderLeft: `2.5px solid ${r.status === 'Signed' ? '#1DB894' : r.c}` }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: r.c }}>{r.ini}</span>
                  <span className="text-[7px] font-semibold text-gray-800">{r.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: r.status === 'Signed' ? '#E6F7F1' : '#F3F4F6', color: r.status === 'Signed' ? '#0F9D74' : '#6B7280' }}>
                    {r.status}
                  </span>
                  {r.status === 'Pending' && <span className="flex items-center gap-0.5 text-[6px] font-semibold" style={{ color: '#1DB894' }}><Bell size={7} /> Remind</span>}
                </div>
              </div>
              <div className="mt-1 flex items-center gap-1 pl-5">
                {[1, 2, 3].map((n) => (
                  <span key={n} className="flex h-2.5 w-2.5 items-center justify-center rounded-full" style={{ backgroundColor: n <= r.step ? '#1DB894' : '#E5E7EB' }}>
                    {n <= r.step && <Check size={6} className="text-white" strokeWidth={4} />}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6.5px] text-gray-500">
          <Clock size={8} className="shrink-0 text-gray-400" /> Expires 22 Aug 2026, auto-voided if unsigned by then
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Forms: drag-and-drop builder canvas ────────────────────────────────── */
const FORM_PALETTE_MINI: { l: string; i: typeof Phone }[] = [
  { l: 'Name', i: User }, { l: 'Email', i: Mail }, { l: 'Phone', i: Phone },
  { l: 'Radio Group', i: Radio }, { l: 'Checkbox', i: CheckSquare }, { l: 'Dropdown', i: SlidersHorizontal },
];

export function MockupFormBuilderCanvas() {
  return (
    <AppShell title="Discovery Call Booking: Builder" noPad>
      <div className="flex" style={{ height: 340 }}>
        <div className="w-[86px] shrink-0 overflow-hidden border-r border-gray-100 bg-gray-50/60 p-1.5">
          <p className="mb-1.5 px-0.5 text-[6px] leading-tight text-gray-400">Click to add:</p>
          <div className="space-y-1">
            {FORM_PALETTE_MINI.map((p) => (
              <div key={p.l} className="flex items-center gap-1 rounded-md border border-gray-200 bg-white px-1 py-1">
                <p.i size={8} className="shrink-0 text-gray-500" />
                <span className="truncate text-[6px] font-medium text-gray-600">{p.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 overflow-hidden bg-gray-50/40 p-2.5">
          <div className="mx-auto w-[210px] space-y-2">
            <div className="flex items-start gap-1.5">
              <Grip size={9} className="mt-2 shrink-0 text-gray-300" />
              <div className="flex-1 rounded-lg border border-gray-200 bg-white p-1.5">
                <p className="text-[6.5px] font-semibold text-gray-700">Company Name *</p>
                <div className="mt-0.5 h-4 rounded border border-gray-200 px-1 text-[6px] leading-4 text-gray-300">Enter company name</div>
              </div>
            </div>
            <div className="flex items-start gap-1.5">
              <Grip size={9} className="mt-2 shrink-0 text-gray-300" />
              <div className="flex-1 rounded-lg border border-gray-200 bg-white p-1.5">
                <p className="text-[6.5px] font-semibold text-gray-700">Email *</p>
                <div className="mt-0.5 h-4 rounded border border-gray-200 px-1 text-[6px] leading-4 text-gray-300">Enter your email address</div>
              </div>
            </div>
            <div
              className="flex items-start gap-1.5 rounded-lg border-2 border-dashed p-1"
              style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7', animation: 'formDropPulse 1.3s ease-in-out infinite' }}
            >
              <Radio size={9} className="mt-1 shrink-0" style={{ color: '#1DB894' }} />
              <div className="flex-1">
                <p className="text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>Drop &quot;Radio Group&quot; here</p>
                <p className="text-[5.5px]" style={{ color: '#1DB894' }}>Reorder any field just by dragging it</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md bg-white px-1.5 py-1 text-[6px] text-gray-500">
              <span>Required field</span>
              <span className="relative flex h-3 w-5 items-center rounded-full" style={{ backgroundColor: '#1DB894' }}>
                <span className="absolute h-2 w-2 rounded-full bg-white" style={{ left: 10 }} />
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes formDropPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(29,184,148,0.35); }
          50%      { box-shadow: 0 0 0 4px rgba(29,184,148,0); }
        }
      `}</style>
    </AppShell>
  );
}

/* ─── Forms: field-type library ──────────────────────────────────────────── */
const FORM_FIELD_TYPES: { l: string; i: typeof Phone }[] = [
  { l: 'Name', i: User }, { l: 'Email', i: Mail }, { l: 'Phone', i: Phone }, { l: 'Address', i: MapPin },
  { l: 'Single Line Text', i: Minus }, { l: 'Multiple Line Text', i: AlignLeft }, { l: 'Number', i: Hash },
  { l: 'Radio Group', i: Radio }, { l: 'Checkbox', i: CheckSquare }, { l: 'Checkbox Multiple', i: ListChecks },
  { l: 'Dropdown', i: SlidersHorizontal }, { l: 'File Upload', i: FileUp }, { l: 'Date Picker', i: Calendar },
  { l: 'Recaptcha', i: ScanFace },
];

export function MockupFormFieldTypes() {
  return (
    <AppShell title="Field Library" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[8.5px] font-bold text-gray-900">Every Field You Need</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#0E9E7E' }}>13+ types</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {FORM_FIELD_TYPES.map((f) => (
            <div key={f.l} className="flex items-center gap-1 rounded-md border border-gray-200 bg-white px-1.5 py-1.5">
              <f.i size={9} className="shrink-0 text-gray-500" />
              <span className="truncate text-[6.5px] font-medium text-gray-600">{f.l}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6.5px] text-gray-500">
          <ShieldCheck size={9} className="shrink-0 text-gray-400" /> Built-in Recaptcha keeps spam submissions out
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Forms: dashboard list w/ row actions ───────────────────────────────── */
type FormRow = { name: string; subs: number; status: 'Publish' | 'Draft'; date: string; open?: boolean };
const FORMS_DASH_ROWS: FormRow[] = [
  { name: 'Discovery Call Booking',  subs: 18, status: 'Publish', date: '15-Jul-2026', open: true },
  { name: 'Brand Discovery Intake',  subs: 6,  status: 'Publish', date: '12-Jul-2026' },
  { name: 'Website Feedback Survey', subs: 14, status: 'Publish', date: '08-Jul-2026' },
  { name: 'Referral Partner Signup', subs: 2,  status: 'Draft',   date: '02-Jul-2026' },
];

export function MockupFormsDashboard() {
  return (
    <AppShell title="Forms" noPad>
      <div className="relative p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8.5px] font-bold text-gray-900">Forms</span>
          <span className="flex items-center gap-1 rounded-md px-2 py-1 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Plus size={8} /> Create Form</span>
        </div>
        <div className="flex items-center gap-2 rounded-t-md bg-gray-50 px-2 py-1 text-[6px] font-semibold text-gray-500">
          <span className="min-w-0 flex-1">Name</span>
          <span className="w-[46px]">Responses</span>
          <span className="w-[40px]">Status</span>
          <span className="w-[14px] text-right">•••</span>
        </div>
        {FORMS_DASH_ROWS.map((r) => (
          <div key={r.name} className="flex items-center gap-2 border-b border-gray-50 px-2 py-1.5">
            <span className="min-w-0 flex-1 truncate text-[7px] font-semibold text-gray-800">{r.name}</span>
            <span className="w-[46px] text-[6.5px] text-gray-600">{r.subs}</span>
            <span className="w-[40px]">
              <span className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: r.status === 'Publish' ? '#E6F7F1' : '#F3F4F6', color: r.status === 'Publish' ? '#0F9D74' : '#6B7280' }}>{r.status}</span>
            </span>
            <span className="relative flex w-[14px] justify-end">
              <MoreHorizontal size={10} className="text-gray-300" />
              {r.open && (
                <div className="absolute right-0 top-4 z-10 w-[76px] rounded-md border border-gray-100 bg-white p-1 shadow-lg">
                  {['Edit', 'Duplicate', 'Share Link', 'Archive'].map((a) => (
                    <div key={a} className="rounded px-1.5 py-1 text-[6px] text-gray-600 first:font-semibold first:text-gray-800">{a}</div>
                  ))}
                </div>
              )}
            </span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}

/* ─── Forms: responses organized automatically ───────────────────────────── */
const FORM_RESPONSE_ROWS: { l: string; v: string }[] = [
  { l: 'First Name',    v: 'Sarah' },
  { l: 'Last Name',     v: 'Connor' },
  { l: 'Company Name',  v: 'Bright Studio Co' },
  { l: 'Email',         v: 'sarah@brightstudio.co' },
  { l: 'Project Type',  v: 'Website Redesign' },
  { l: 'Est. Budget',   v: '$5,000' },
];

export function MockupFormResponses() {
  return (
    <AppShell title="Discovery Call Booking: Responses" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between rounded-md px-2 py-1.5" style={{ backgroundColor: '#F0FAF7' }}>
          <span className="flex items-center gap-1.5 text-[6.5px] font-semibold" style={{ color: '#0E9E7E' }}><Bell size={9} /> New response from Sarah Connor · just now</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold text-gray-900">Response #19</span>
          <span className="flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1 text-[6.5px] font-semibold text-gray-600"><Download size={8} /> Export CSV</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {FORM_RESPONSE_ROWS.map((r) => (
            <div key={r.l} className="flex items-center justify-between rounded-md border border-gray-100 px-2 py-1.5">
              <span className="text-[6.5px] text-gray-500">{r.l}</span>
              <span className="text-[6.5px] font-semibold text-gray-800">{r.v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-md border border-gray-100 px-2 py-1.5">
            <span className="flex items-center gap-1 text-[6.5px] text-gray-500"><FileUp size={8} /> Attached File</span>
            <span className="text-[6.5px] font-semibold text-gray-800">brief.pdf</span>
          </div>
        </div>
        <div className="mt-2.5 text-[6px] text-gray-400">18 total responses · every required field validated before submit</div>
      </div>
    </AppShell>
  );
}

/* ─── Forms: share + brand ────────────────────────────────────────────────── */
export function MockupFormShare() {
  return (
    <AppShell title="Discovery Call Booking: Share" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <p className="mb-1 text-[6.5px] font-semibold text-gray-700">Public Link</p>
        <div className="mb-2.5 flex items-center justify-between rounded-md border border-gray-200 px-2 py-1.5 text-[6.5px] text-gray-600">
          <span className="truncate">brightstudio.taskip.net/forms/discovery-call</span>
          <Copy size={9} className="shrink-0 text-gray-400" />
        </div>

        <p className="mb-1 text-[6.5px] font-semibold text-gray-700">Embed on Your Site</p>
        <div className="mb-2.5 flex items-center gap-1.5 rounded-md bg-gray-900 px-2 py-1.5 font-mono text-[6px] text-gray-300">
          <Code2 size={9} className="shrink-0 text-gray-500" /> {'<iframe src="…/discovery-call" />'}
        </div>

        <div className="mb-2.5 grid grid-cols-3 gap-2">
          <div><p className="mb-0.5 text-[6px] font-semibold text-gray-700">Button Color</p><div className="h-3.5 w-9 rounded border border-gray-200" style={{ backgroundColor: '#FFFFFF' }} /></div>
          <div><p className="mb-0.5 text-[6px] font-semibold text-gray-700">Button Background</p><div className="h-3.5 w-9 rounded border border-gray-200" style={{ backgroundColor: '#0F172A' }} /></div>
          <div><p className="mb-0.5 text-[6px] font-semibold text-gray-700">Background</p><div className="h-3.5 w-9 rounded border border-gray-200" style={{ backgroundColor: '#DDE6F0' }} /></div>
        </div>

        <p className="mb-1 text-[6.5px] font-semibold text-gray-700">Recipients</p>
        <div className="mb-2.5 flex h-5 items-center rounded-md border border-gray-200 px-1.5 text-[6.5px] text-gray-600">sarah@brightstudio.co, team@brightstudio.co</div>

        <div className="flex h-8 items-center justify-center gap-1 rounded-md border border-dashed border-gray-300 bg-gray-50 text-[6px] text-gray-400">
          <ImageIcon size={9} /> Cover image: 640×160 recommended
        </div>
      </div>
    </AppShell>
  );
}

/* ─── WhatsApp: team inbox — Open/Pending/Closed ─────────────────────────── */

const WA_INBOX_ROWS: { ini: string; c: string; name: string; preview: string; status: string; sBg: string; sCol: string }[] = [
  { ini: 'S', c: '#16A34A', name: 'Sarah Connor',   preview: 'Sounds good, thanks!',              status: 'Open',    sBg: '#DCFCE7', sCol: '#15803D' },
  { ini: 'M', c: '#16A34A', name: 'Marcus Bennett', preview: 'Can you resend the invoice link?',  status: 'Pending', sBg: '#FEF3C7', sCol: '#92400E' },
  { ini: 'D', c: '#0D9488', name: 'Daniel Cole',    preview: 'Ok thanks',                          status: 'Closed',  sBg: '#F3F4F6', sCol: '#6B7280' },
  { ini: 'P', c: '#7C3AED', name: 'Priya Kapoor',   preview: 'Document · Service Agreement',       status: 'Open',    sBg: '#DCFCE7', sCol: '#15803D' },
  { ini: 'T', c: '#16A34A', name: 'Tom Reyes',      preview: 'Okay, got it',                       status: 'Pending', sBg: '#FEF3C7', sCol: '#92400E' },
];

export function MockupWaTeamInbox() {
  return (
    <AppShell title="WhatsApp: Team Inbox" noPad>
      <div className="flex flex-col" style={{ height: 340 }}>
        <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2">
          <span className="flex items-center gap-1 text-[7.5px] font-semibold text-gray-800"><MessageCircle size={10} style={{ color: '#25D366' }} /> Connected · +1 415 555 0182</span>
          <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>No branding</span>
        </div>
        <div className="flex items-center gap-3 border-b border-gray-100 px-3 py-1.5 text-[7.5px] font-semibold">
          <span className="border-b-2 pb-1" style={{ borderColor: '#25D366', color: '#25D366' }}>All 5</span>
          <span className="text-gray-400">Open 2</span>
          <span className="text-gray-400">Pending 2</span>
          <span className="text-gray-400">Closed 1</span>
        </div>
        <div className="flex-1 overflow-hidden">
          {WA_INBOX_ROWS.map((r) => (
            <div key={r.name} className="flex items-center gap-2 border-b border-gray-50 px-3 py-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: r.c }}>{r.ini}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[8px] font-semibold text-gray-800">{r.name}</p>
                <p className="truncate text-[7px] text-gray-400">{r.preview}</p>
              </div>
              <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: r.sBg, color: r.sCol }}>{r.status}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 px-3 py-1.5 text-[6.5px] text-gray-400">Whole team gets access, one shared inbox, invisible to contacts</div>
      </div>
    </AppShell>
  );
}

/* ─── WhatsApp: assign, tag, private notes ───────────────────────────────── */

export function MockupWaAssignTag() {
  return (
    <AppShell title="WhatsApp: Sarah Connor" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: '#16A34A' }}>S</span>
            <div>
              <p className="text-[9px] font-bold text-gray-900">Sarah Connor</p>
              <p className="text-[7px] text-gray-400">+1 415 555 0193</p>
            </div>
          </div>
          <span className="rounded-full px-2 py-0.5 text-[7px] font-semibold" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>Open</span>
        </div>

        <p className="mb-1 text-[7px] font-bold uppercase tracking-wider text-gray-500">Assignees</p>
        <div className="mb-3 flex items-center gap-1.5 rounded-md bg-gray-50 p-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-bold" style={{ backgroundColor: '#FEF3C7', color: '#B45309' }}>A</span>
          <span className="flex-1 text-[7.5px] font-medium text-gray-700">Ava Sinclair</span>
          <UserPlus size={9} className="text-gray-400" />
        </div>

        <p className="mb-1 text-[7px] font-bold uppercase tracking-wider text-gray-500">Tags</p>
        <div className="mb-3 flex flex-wrap gap-1">
          <span className="flex items-center gap-1 rounded-full bg-gray-800 px-2 py-0.5 text-[7px] font-medium text-white"><TagIcon size={7} /> Potential client</span>
          <span className="rounded-full px-2 py-0.5 text-[7px] font-medium" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>Priority</span>
          <span className="rounded-full border border-dashed border-gray-300 px-2 py-0.5 text-[7px] text-gray-500">+ New Tag</span>
        </div>

        <p className="mb-1 flex items-center gap-1 text-[7px] font-bold uppercase tracking-wider text-gray-500"><Lock size={7.5} /> Private Notes</p>
        <div className="rounded-md border border-gray-100 bg-gray-50 p-2">
          <p className="text-[7.5px] leading-relaxed text-gray-700">Client asked for a pricing breakdown, sent proposal, following up Friday.</p>
        </div>
        <p className="mt-1 text-[6.5px] text-gray-400">Only your team can see this, never visible to the client</p>
      </div>
    </AppShell>
  );
}

/* ─── WhatsApp: AI summary + AI-drafted reply ────────────────────────────── */

export function MockupWaAiSummary() {
  return (
    <AppShell title="WhatsApp: AI Assist" noPad>
      <div className="grid grid-cols-2 gap-3 p-3" style={{ height: 340 }}>
        <div className="flex flex-col rounded-lg border p-2.5" style={{ borderColor: '#DDD6FE', backgroundColor: '#FAF5FF' }}>
          <p className="mb-1.5 flex items-center gap-1 text-[8px] font-bold" style={{ color: '#7C3AED' }}><Sparkles size={9} /> AI Summary</p>
          <ul className="space-y-1.5">
            {[
              'Client asked for a pricing breakdown on the redesign project.',
              'Sent proposal, awaiting sign-off, follow up expected Friday.',
              'Sentiment: positive, ready to move forward this week.',
            ].map((line) => (
              <li key={line} className="flex items-start gap-1 text-[7px] leading-relaxed text-gray-700">
                <span className="mt-0.5 shrink-0" style={{ color: '#7C3AED' }}>•</span> {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-lg border border-gray-200 p-2.5">
          <p className="mb-1.5 flex items-center gap-1 text-[8px] font-bold" style={{ color: '#7C3AED' }}><Sparkles size={9} /> AI Write</p>
          <div className="mb-1.5 min-h-[38px] rounded-md border border-gray-200 bg-white p-1.5 text-[7px] text-gray-400">What do you want to say?</div>
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1 text-[6.5px] text-gray-600">Friendly <ChevronDown size={7} /></span>
            <span className="flex-1 rounded-md py-1 text-center text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#7C3AED' }}>✦ Generate</span>
          </div>
          <div className="flex-1 rounded-md bg-gray-50 p-1.5 text-[7px] leading-relaxed text-gray-700">
            &ldquo;Thanks so much for your patience, Sarah! I&rsquo;ve put together a clear pricing breakdown for you, sending it over now.&rdquo;
          </div>
          <p className="mt-1 text-[6.5px] text-gray-400">Drafted in your tone, review before sending</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── WhatsApp: chat → CRM lead conversion ───────────────────────────────── */

export function MockupWaConvert() {
  return (
    <AppShell title="Convert Chat to Lead" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 px-3 py-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ backgroundColor: '#DCFCE7' }}><MessageCircle size={13} style={{ color: '#25D366' }} /></span>
            <span className="text-[7.5px] font-semibold text-gray-800">Sarah Connor</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-500">WHATSAPP CHAT</span>
          </div>
          <ArrowRight size={16} style={{ color: '#1DB894' }} />
          <div className="flex flex-col items-center gap-1 rounded-lg border-2 px-3 py-2" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>S</span>
            <span className="text-[7.5px] font-semibold text-gray-800">Sarah Connor</span>
            <span className="rounded-full px-1.5 py-0.5 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>CRM LEAD</span>
          </div>
        </div>

        <div className="mb-1.5 text-[8px] font-bold text-gray-800">Everything carries over automatically</div>
        <div className="mb-3 space-y-1.5">
          {[
            'Notes, tags & assignee history attached',
            'Full conversation thread, text, voice, images, docs',
            'No copy-paste, no re-entry, one click',
          ].map((t) => (
            <div key={t} className="flex items-center gap-1.5 rounded-md border border-gray-100 px-2 py-1.5">
              <Check size={11} strokeWidth={3} style={{ color: '#1DB894' }} />
              <span className="text-[8px] text-gray-700">{t}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 rounded-md py-2 text-[8.5px] font-bold text-white" style={{ backgroundColor: '#1DB894' }}>
          <UserPlus size={11} /> Convert To Lead
        </div>
      </div>
    </AppShell>
  );
}

/* ─── WhatsApp: team access without handing over your phone ─────────────── */

const WA_ACCESS_TEAM = [
  { ini: 'A', c: '#1DB894', name: 'Ava Sinclair' },
  { ini: 'O', c: '#3B82F6', name: 'Owen Brant' },
  { ini: 'N', c: '#7C3AED', name: 'Nora Bianchi' },
];

export function MockupWaTeamAccess() {
  return (
    <AppShell title="Why It's a Game-Changer" noPad>
      <div className="flex flex-col items-center p-3" style={{ height: 340 }}>
        <div className="flex flex-col items-center gap-1 rounded-lg border-2 px-4 py-2.5" style={{ borderColor: '#1DB894', backgroundColor: '#F0FAF7' }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: '#DCFCE7' }}>
            <Lock size={14} style={{ color: '#0F9D74' }} />
          </span>
          <span className="text-[8.5px] font-bold text-gray-900">Your WhatsApp</span>
          <span className="text-[6.5px] text-gray-500">Only your phone ever scans the QR</span>
        </div>

        <div className="my-1.5 h-4 w-px bg-gray-300" />

        <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ backgroundColor: '#0F172A' }}>
          <MessageCircle size={10} className="text-white" />
          <span className="text-[7.5px] font-semibold text-white">Taskip, every message routes through here</span>
        </div>

        <div className="my-1.5 h-4 w-px bg-gray-300" />

        <div className="flex gap-3">
          {WA_ACCESS_TEAM.map((m) => (
            <div key={m.name} className="flex flex-col items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: m.c }}>{m.ini}</span>
              <span className="text-[7px] font-semibold text-gray-800">{m.name}</span>
              <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>Manages via Taskip</span>
            </div>
          ))}
        </div>

        <div className="mt-3 w-full space-y-1.5">
          {[
            'No shared logins, no shared phones, ever',
            'Zero access to your personal chats or contacts',
            'Revoke any team member instantly, the WhatsApp link stays live',
          ].map((t) => (
            <div key={t} className="flex items-center gap-1.5 rounded-md border border-gray-100 px-2 py-1.5">
              <Check size={10} strokeWidth={3} style={{ color: '#1DB894' }} />
              <span className="text-[7.5px] text-gray-700">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Emails: matched to contact, full history in view ───────────────────── */

const EMAIL_HISTORY = [
  { icon: Mail, label: 'Homepage Redesign Feedback', time: 'Just now', highlight: true },
  { icon: Mail, label: 'Re: Kickoff call notes', time: '4 days ago' },
  { icon: PhoneCall, label: 'Discovery call: 28 min', time: '1 week ago' },
  { icon: Mail, label: 'Welcome to Bright Studio Co', time: '2 weeks ago' },
];

export function MockupEmailContext() {
  return (
    <AppShell title="Emails: Olivia Hart" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50 p-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: '#0EA5E9' }}>O</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[8.5px] font-bold text-gray-900">Olivia Hart</p>
            <p className="truncate text-[7px] text-gray-500">olivia@coastalbrands.io · Coastal Brands</p>
          </div>
          <span className="shrink-0 rounded-full px-2 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}>Matched contact</span>
        </div>

        <p className="mb-1.5 text-[7px] font-bold uppercase tracking-wider text-gray-500">Full history, one view</p>
        <div className="flex-1 space-y-1.5 overflow-hidden">
          {EMAIL_HISTORY.map(({ icon: Icon, label, time, highlight }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-md border px-2 py-1.5"
              style={{ borderColor: highlight ? '#1DB894' : '#F3F4F6', backgroundColor: highlight ? '#F0FAF7' : 'white' }}
            >
              <Icon size={10} style={{ color: highlight ? '#1DB894' : '#9CA3AF' }} />
              <span className="min-w-0 flex-1 truncate text-[7.5px] font-medium text-gray-800">{label}</span>
              <span className="shrink-0 text-[6.5px] text-gray-400">{time}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">Every new message auto-attaches here, no manual linking</p>
      </div>
    </AppShell>
  );
}

/* ─── Emails: AI summary + smart reply ───────────────────────────────────── */

export function MockupEmailAiSummary() {
  return (
    <AppShell title="Emails: AI Assist" noPad>
      <div className="grid grid-cols-2 gap-3 p-3" style={{ height: 340 }}>
        <div className="flex flex-col rounded-lg border p-2.5" style={{ borderColor: '#C7D2FE', backgroundColor: '#EEF2FF' }}>
          <p className="mb-1.5 flex items-center gap-1 text-[8px] font-bold" style={{ color: '#4F46E5' }}><Sparkles size={9} /> Email Summary</p>
          <p className="mb-1 text-[6.3px] font-bold uppercase tracking-wide text-gray-400">Key Points</p>
          <ul className="space-y-1">
            {[
              'Approved the new homepage direction.',
              'Requested hero copy tweaks.',
              'Wants the pricing table simplified.',
            ].map((line) => (
              <li key={line} className="flex items-start gap-1 text-[7px] leading-snug text-gray-700">
                <span className="mt-0.5 shrink-0" style={{ color: '#4F46E5' }}>•</span> {line}
              </li>
            ))}
          </ul>
          <p className="mb-1 mt-1.5 text-[6.3px] font-bold uppercase tracking-wide text-gray-400">Action Items</p>
          <p className="text-[7px] leading-snug text-gray-700">• Update copy and pricing before Friday's call.</p>
        </div>

        <div className="flex flex-col rounded-lg border border-gray-200 p-2.5">
          <p className="mb-1.5 flex items-center gap-1 text-[8px] font-bold" style={{ color: '#4F46E5' }}><Sparkles size={9} /> Smart Reply</p>
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1 text-[6.5px] text-gray-600">Friendly <ChevronDown size={7} /></span>
            <span className="flex-1 rounded-md py-1 text-center text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#4F46E5' }}>✦ Generate</span>
          </div>
          <div className="flex-1 rounded-md bg-gray-50 p-1.5 text-[7px] leading-relaxed text-gray-700">
            &ldquo;Hi Olivia, thanks so much for the feedback! We&rsquo;ll update the hero copy and simplify the pricing table today.&rdquo;
          </div>
          <p className="mt-1 text-[6.5px] text-gray-400">Drafted in your tone, review before sending</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Emails: webmail (DNS verify) + connect Gmail/Outlook/IMAP ──────────── */

const EMAIL_CONNECTED_ACCOUNTS: { ini: string; c: string; addr: string; kind: string }[] = [
  { ini: 'G', c: '#EA4335', addr: 'sarah@brightstudio.co', kind: 'Gmail' },
  { ini: 'G', c: '#EA4335', addr: 'team@brightstudio.co', kind: 'Gmail' },
  { ini: 'O', c: '#2563EB', addr: 'hello@brightstudio.co', kind: 'Outlook' },
  { ini: 'I', c: '#6B7280', addr: 'billing@brightstudio-legacy.com', kind: 'IMAP' },
];

export function MockupEmailDomains() {
  return (
    <AppShell title="Emails: Connect Accounts" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-2.5">
          <div className="flex items-center gap-2">
            <Globe size={12} className="text-gray-500" />
            <div>
              <p className="text-[8px] font-bold text-gray-900">Webmail, brightstudio.co</p>
              <p className="text-[6.5px] text-gray-500">Your own domain · requires DNS verification</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[6.5px] font-semibold" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>
            <ShieldCheck size={8} /> DNS Verified
          </span>
        </div>

        <p className="mb-1.5 text-[7px] font-bold uppercase tracking-wider text-gray-500">Connected Accounts</p>
        <div className="space-y-1.5">
          {EMAIL_CONNECTED_ACCOUNTS.map((a) => (
            <div key={a.addr} className="flex items-center gap-2 rounded-md border border-gray-100 px-2 py-1.5">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: a.c }}>{a.ini}</span>
              <span className="min-w-0 flex-1 truncate text-[7.5px] font-medium text-gray-800">{a.addr}</span>
              <span className="shrink-0 rounded-full bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-semibold text-gray-500">{a.kind}</span>
              <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>Active</span>
            </div>
          ))}
          <div className="flex items-center justify-center gap-1 rounded-md border border-dashed py-1.5 text-[7px] font-semibold" style={{ borderColor: '#1DB894', color: '#1DB894' }}>
            <Plus size={8.5} /> Connect Gmail · Outlook · IMAP
          </div>
        </div>

        <p className="mt-2.5 text-[6.5px] text-gray-400">Add as many accounts as you need, every one routes into the same shared inbox</p>
      </div>
    </AppShell>
  );
}

/* ─── Emails: activity timeline, never lose an interaction ───────────────── */

const EMAIL_TIMELINE = [
  { icon: Mail, label: 'Sent: Following up on last week\'s proposal', time: 'Today, 2:14 PM', tag: 'Email' },
  { icon: StickyNote, label: 'Note: Wants updated mockups before Friday', time: 'Today, 11:02 AM', tag: 'Note' },
  { icon: Mail, label: 'Received: Homepage Redesign Feedback', time: 'Today, 9:40 AM', tag: 'Email' },
  { icon: PhoneCall, label: 'Discovery call logged: 28 min', time: '1 week ago', tag: 'Call' },
];

export function MockupEmailTimeline() {
  return (
    <AppShell title="Olivia Hart: Activity" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[8px] font-bold text-gray-900">Activity Timeline</p>
          <div className="flex items-center gap-1">
            <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}>All</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-semibold text-gray-500">Emails</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-semibold text-gray-500">Calls</span>
            <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-semibold text-gray-500">Notes</span>
          </div>
        </div>

        <div className="relative flex-1 space-y-3 overflow-hidden pl-3">
          <div className="absolute bottom-1 left-[7px] top-1 w-px bg-gray-200" />
          {EMAIL_TIMELINE.map(({ icon: Icon, label, time, tag }) => (
            <div key={label} className="relative flex items-start gap-2">
              <span className="absolute -left-3 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white ring-2 ring-gray-100">
                <Icon size={8} className="text-gray-500" />
              </span>
              <div className="ml-2.5 min-w-0 flex-1">
                <p className="truncate text-[7.5px] font-medium text-gray-800">{label}</p>
                <p className="text-[6.5px] text-gray-400">{time} · <span className="font-semibold text-gray-500">{tag}</span></p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">Visible to the whole team, no more &ldquo;who talked to them last?&rdquo;</p>
      </div>
    </AppShell>
  );
}

/* ─── Support Tickets: dashboard overview ─────────────────────────────────── */

const TICKET_STATS = [
  { label: 'Total Tickets', value: '128', icon: Ticket, bg: '#F5F3FF', c: '#8B5CF6' },
  { label: 'Pending', value: '34', icon: Clock, bg: '#FEF3C7', c: '#D97706' },
  { label: 'Solved', value: '89', icon: Check, bg: '#DCFCE7', c: '#16A34A' },
];

const TICKET_ROWS = [
  { subject: 'Homepage layout breaking on mobile', client: 'Marcus', ini: 'M', c: '#8B5CF6', priority: 'Urgent', pc: '#EF4444', status: 'Replied', sBg: '#DCFCE7', sC: '#15803D' },
  { subject: "Can't reset password", client: 'Sophia', ini: 'S', c: '#F472B6', priority: 'Urgent', pc: '#EF4444', status: 'In Progress', sBg: '#DBEAFE', sC: '#1D4ED8' },
  { subject: 'Wrong currency shown on invoice', client: 'Daniel', ini: 'D', c: '#60A5FA', priority: 'Medium', pc: '#8B5CF6', status: 'In Progress', sBg: '#DBEAFE', sC: '#1D4ED8' },
];

export function MockupTicketDashboard() {
  return (
    <AppShell title="Support Tickets" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex gap-2">
          {TICKET_STATS.map(({ label, value, icon: Icon, bg, c }) => (
            <div key={label} className="flex flex-1 items-center gap-1.5 rounded-lg border border-gray-100 px-2 py-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md" style={{ backgroundColor: bg }}>
                <Icon size={11} style={{ color: c }} />
              </span>
              <div>
                <p className="text-[6.5px] font-medium text-gray-500">{label}</p>
                <p className="text-[11px] font-bold text-gray-900">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-hidden rounded-lg border border-gray-100">
          {TICKET_ROWS.map((r) => (
            <div key={r.subject} className="flex items-center gap-2 border-b border-gray-50 px-2.5 py-2 last:border-0">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white" style={{ backgroundColor: r.c }}>{r.ini}</span>
              <p className="min-w-0 flex-1 truncate text-[7.5px] font-medium text-gray-800">{r.subject}</p>
              <span className="flex shrink-0 items-center gap-0.5 text-[7px] font-bold" style={{ color: r.pc }}><Flag size={8} fill={r.pc} /></span>
              <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[6px] font-semibold" style={{ backgroundColor: r.sBg, color: r.sC }}>{r.status}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">Every ticket carries client, priority, and status in one glance</p>
      </div>
    </AppShell>
  );
}

/* ─── Support Tickets: client replies from email, ticket updates itself ──── */

export function MockupTicketEmailReply() {
  return (
    <AppShell title="Ticket #1042: Client Replied by Email" noPad>
      <div className="flex flex-col gap-2 p-3" style={{ height: 340 }}>
        <div className="rounded-lg border border-gray-200 bg-white p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1 text-[6.5px] font-semibold text-gray-500"><Mail size={9} className="text-gray-400" /> Client&rsquo;s email inbox</span>
            <span className="text-[6px] text-gray-400">marcus@northpeak.io</span>
          </div>
          <p className="text-[7px] font-semibold text-gray-800">Re: [Ticket #1042] Homepage layout breaking on mobile</p>
          <p className="mt-1 text-[6.8px] leading-snug text-gray-600">Thanks for the quick fix, just checked on my phone and it looks perfect now!</p>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[6.5px] font-semibold" style={{ color: '#1DB894' }}>
          <span>&darr;</span> Attaches to the ticket automatically <span>&darr;</span>
        </div>

        <div className="rounded-lg bg-gray-50 px-2.5 py-2">
          <p className="mb-1 flex items-center gap-1 text-[7.5px] font-semibold text-gray-800">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#8B5CF6' }}>M</span>
            Marcus Bennett <span className="font-normal text-gray-400">Just now</span>
            <span className="ml-auto flex shrink-0 items-center gap-0.5 rounded-full border border-gray-200 bg-white px-1.5 py-0.5 text-[5.6px] font-semibold text-gray-500"><Mail size={7} /> via email</span>
          </p>
          <p className="text-[7px] leading-snug text-gray-700">Thanks for the quick fix, just checked on my phone and it looks perfect now!</p>
        </div>

        <p className="mt-auto text-[6.5px] text-gray-400">No portal login, no forwarding, the reply just shows up on the ticket</p>
      </div>
    </AppShell>
  );
}

/* ─── Support Tickets: thread + private internal notes ────────────────────── */

export function MockupTicketThreadNotes() {
  return (
    <AppShell title="#1042: Homepage layout breaking on mobile" noPad>
      <div className="flex flex-col gap-2 p-3" style={{ height: 340 }}>
        <div className="rounded-lg bg-gray-50 px-2.5 py-2">
          <p className="mb-1 flex items-center gap-1 text-[7.5px] font-semibold text-gray-800">
            <span className="flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#F59E0B' }}>S</span>
            Sarah Connor <span className="font-normal text-gray-400">1 week ago</span>
          </p>
          <p className="text-[7px] leading-snug text-gray-700">Hi Marcus, we&rsquo;ve pushed a fix for the mobile layout issue, could you confirm it&rsquo;s resolved on your end?</p>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5" style={{ borderColor: '#C7D2FE', backgroundColor: '#EEF2FF' }}>
          <Sparkles size={10} style={{ color: '#4F46E5' }} />
          <p className="flex-1 text-[6.5px] leading-snug" style={{ color: '#4F46E5' }}>AI suggests: &ldquo;Confirmed, the mobile fix is live. Let us know if anything else comes up.&rdquo;</p>
        </div>

        <div className="rounded-lg border-l-2 p-2" style={{ borderColor: '#F59E0B', backgroundColor: '#FFFBEB' }}>
          <p className="flex items-center gap-1 text-[6.5px] font-semibold text-gray-700"><Lock size={7} /> Private note, not visible to client</p>
          <p className="mt-1 text-[6.5px] leading-snug text-gray-600">Client is on the Growth plan, confirm nothing else broke before closing this ticket.</p>
        </div>

        <div className="mt-auto flex items-center gap-1.5 rounded-lg border border-gray-200 px-2 py-1.5">
          <p className="flex-1 text-[6.5px] text-gray-300">Type a message&hellip;</p>
          <span className="flex items-center gap-1 rounded-md px-2 py-1 text-[6.5px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}><Send size={7} /> Send</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Support Tickets: full activity history ──────────────────────────────── */

const TICKET_HISTORY = [
  { time: '01:43 PM', label: 'Reply added by', who: 'Bright Studio Co' },
  { time: '10:03 AM', label: 'Reply added by', who: 'Sarah Connor' },
  { time: '09:16 AM', label: 'Status changed to', who: 'In Progress' },
  { time: '08:08 AM', label: 'Ticket created by', who: 'Marcus Bennett' },
];

export function MockupTicketHistory() {
  return (
    <AppShell title="Ticket #1042: History" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <p className="mb-2 text-[7px] font-bold uppercase tracking-wider text-gray-400">Jul 13, 2026</p>
        <div className="relative flex-1 space-y-3 overflow-hidden pl-3">
          <div className="absolute bottom-1 left-[3px] top-1 w-px bg-gray-200" />
          {TICKET_HISTORY.map((h) => (
            <div key={h.time} className="relative">
              <span className="absolute -left-3 top-0.5 h-2 w-2 rounded-full border-2 border-white bg-gray-300" />
              <p className="text-[6.5px] text-gray-400">{h.time}</p>
              <p className="text-[7.5px] text-gray-700">{h.label} <span className="font-semibold text-gray-900">{h.who}</span></p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">Every reply, status change, and assignment logged automatically</p>
      </div>
    </AppShell>
  );
}

/* ─── Support Tickets: email intake ────────────────────────────────────────── */

export function MockupTicketEmailIntake() {
  return (
    <AppShell title="Support Settings: Support Email" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <p className="mb-1 text-[7px] font-semibold text-gray-700">Support Email</p>
        <div className="mb-2.5 flex items-center justify-between rounded-md bg-gray-50 px-2.5 py-2">
          <span className="text-[7.5px] text-gray-700">support@brightstudio.taskip.email</span>
          <Mail size={9} className="text-gray-400" />
        </div>

        <div className="space-y-1 rounded-md border-l-2 bg-gray-50 p-2" style={{ borderColor: '#1DB894' }}>
          <p className="flex gap-1 text-[6.5px] leading-snug text-gray-600"><span className="shrink-0 text-gray-400">&bull;</span> Any email sent to this address becomes a ticket instantly</p>
          <p className="flex gap-1 text-[6.5px] leading-snug text-gray-600"><span className="shrink-0 text-gray-400">&bull;</span> Client replies from their inbox attach to the same ticket</p>
          <p className="flex gap-1 text-[6.5px] leading-snug text-gray-600"><span className="shrink-0 text-gray-400">&bull;</span> No portal login required on either side</p>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <p className="text-[7px] font-semibold text-gray-700">Auto Reply</p>
          <div className="relative h-3.5 w-6 rounded-full" style={{ backgroundColor: '#1DB894' }}>
            <div className="absolute top-0.5 h-2.5 w-2.5 translate-x-[11px] rounded-full bg-white shadow-sm" />
          </div>
        </div>
        <div className="mt-1.5 rounded-md border border-gray-200 p-2 text-[6.5px] leading-snug text-gray-600">
          Hi {'{{client_name}}'}, thanks for reaching out! Your ticket #{'{{ticket_id}}'} has been created and our team will get back to you within 24&ndash;48 hours.
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">Clients get an instant reply while your team picks up the ticket</p>
      </div>
    </AppShell>
  );
}

/* ─── Workflow Automation: node carries complete information ─────────────── */

const WF_FIELD_MAP = [
  { label: 'First Name Field', required: true, value: 'First Name' },
  { label: 'Last Name Field', required: false, value: '' },
  { label: 'Email Field', required: true, value: '' },
  { label: 'Phone Field', required: false, value: '' },
  { label: 'Lead Source', required: false, value: '', placeholder: 'Select lead source' },
];

export function MockupWorkflowBuilder() {
  return (
    <AppShell title="Create Lead: Node Configuration" noPad>
      <div className="flex flex-col overflow-hidden p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-start justify-between">
          <div>
            <p className="text-[9px] font-bold text-gray-900">Create Lead Configuration</p>
            <p className="text-[6px] text-gray-400">Edit the properties of the selected node</p>
          </div>
          <X size={9} className="text-gray-400" />
        </div>

        <div className="mb-2 flex items-center gap-1.5 rounded-md px-2 py-1.5" style={{ backgroundColor: '#DB2777' }}>
          <Play size={9} className="text-white" />
          <span className="text-[7px] font-bold text-white">Action</span>
        </div>

        <div className="mb-1.5 flex gap-1.5">
          <div className="flex-1">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Label</p>
            <div className="flex h-5 items-center rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-800">Create Lead</div>
          </div>
          <div className="flex-1">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Description</p>
            <div className="flex h-5 items-center truncate rounded-md border border-gray-200 px-1.5 text-[5.6px] text-gray-600">Create a new lead from form data</div>
          </div>
        </div>

        <p className="mb-1.5 mt-1 text-center text-[6.5px] font-bold text-gray-800">Action Configuration</p>

        <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Action Type</p>
        <div className="mb-1 flex h-5 items-center justify-between rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-800">Create Lead <ChevronDown size={7} className="text-gray-400" /></div>
        <p className="mb-1.5 text-[5.2px] leading-snug text-gray-400">Map each lead field to the corresponding form field from your submission.</p>

        <div className="flex-1 space-y-1 overflow-hidden">
          {WF_FIELD_MAP.map((f) => (
            <div key={f.label}>
              <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">{f.label} {f.required && <span className="text-red-500">*</span>}</p>
              <div className="flex h-5 items-center justify-between rounded-md border border-gray-200 px-1.5 text-[6px]">
                <span className={f.value ? 'text-gray-800' : 'text-gray-300'}>{f.value || f.placeholder || 'Select form field'}</span>
                <ChevronDown size={7} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[6px] font-semibold text-red-500"><Trash2 size={8} /> Delete Node</span>
          <span className="rounded-md px-2 py-1 text-[6.3px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>Save Configuration</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Workflow Automation: five node types, branch and delay logic ───────── */

const WF_NODE_TYPES = [
  { label: 'Trigger', icon: Zap, color: '#8B5CF6', bg: '#F5F3FF' },
  { label: 'Condition', icon: GitBranch, color: '#D97706', bg: '#FFFBEB' },
  { label: 'Delay', icon: Clock, color: '#2563EB', bg: '#EFF6FF' },
  { label: 'Action', icon: Play, color: '#DB2777', bg: '#FDF2F8' },
];

export function MockupWorkflowNodeTypes() {
  return (
    <AppShell title="Condition: Lead Source" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2 grid grid-cols-4 gap-1">
          {WF_NODE_TYPES.map((n) => (
            <div key={n.label} className="flex flex-col items-center gap-1 rounded-md border border-gray-100 py-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded" style={{ backgroundColor: n.bg }}>
                <n.icon size={10} style={{ color: n.color }} />
              </span>
              <p className="text-[5.6px] font-semibold text-gray-700">{n.label}</p>
            </div>
          ))}
        </div>

        <div
          className="relative flex-1 overflow-hidden rounded-lg border border-gray-100"
          style={{ backgroundImage: 'radial-gradient(circle, #D6DCE5 1px, transparent 1px)', backgroundSize: '12px 12px', backgroundColor: '#FAFBFC' }}
        >
          {/* Condition node */}
          <div className="absolute left-[30%] top-[6%] w-[124px] rounded-lg border bg-white px-2 py-1.5 shadow-sm" style={{ borderColor: '#FCD34D' }}>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded" style={{ backgroundColor: '#FFFBEB' }}>
                <GitBranch size={9} className="text-amber-600" />
              </span>
              <div className="min-w-0">
                <p className="text-[6.3px] font-bold text-gray-900">Lead Source Check</p>
                <p className="truncate text-[5px] text-gray-400">If Lead Source = Website</p>
              </div>
            </div>
          </div>

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 200" fill="none">
            <circle cx="120" cy="42" r="2.2" fill="#D97706" />
            <path d="M120 42 C90 62, 60 66, 46 84" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" fill="none" />
            <circle cx="46" cy="84" r="2.2" fill="#2563EB" />
            <text x="66" y="66" fontSize="6" fill="#15803D" fontWeight="700">Then</text>

            <circle cx="150" cy="42" r="2.2" fill="#D97706" />
            <path d="M150 42 C190 66, 210 92, 220 116" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" fill="none" />
            <circle cx="220" cy="116" r="2.2" fill="#DB2777" />
            <text x="182" y="76" fontSize="6" fill="#6B7280" fontWeight="700">Else</text>
          </svg>

          {/* Delay node (Then branch) */}
          <div className="absolute left-[5%] top-[41%] w-[108px] rounded-lg border bg-white px-2 py-1.5 shadow-sm" style={{ borderColor: '#93C5FD' }}>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded" style={{ backgroundColor: '#EFF6FF' }}>
                <Clock size={9} className="text-blue-500" />
              </span>
              <div className="min-w-0">
                <p className="text-[6px] font-bold text-gray-900">Wait 15 min</p>
                <p className="text-[5px] text-gray-400">Delay</p>
              </div>
            </div>
          </div>

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 200" fill="none">
            <circle cx="46" cy="98" r="2.2" fill="#2563EB" />
            <path d="M46 98 C46 110, 46 116, 46 128" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" fill="none" />
            <circle cx="46" cy="128" r="2.2" fill="#DB2777" />
          </svg>

          {/* Then action node — with retry badge */}
          <div className="absolute left-[2%] top-[64%] w-[118px] rounded-lg border bg-white px-2 py-1.5 shadow-sm" style={{ borderColor: '#F9A8D4' }}>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded" style={{ backgroundColor: '#FDF2F8' }}>
                <Play size={9} className="text-pink-600" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[6.3px] font-bold text-gray-900">Assign to Sales Rep</p>
                <p className="truncate text-[5px] text-gray-400">Action</p>
              </div>
            </div>
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-pink-500">
              <Repeat size={7} className="text-white" />
            </span>
          </div>

          {/* Else action node */}
          <div className="absolute left-[68%] top-[58%] w-[110px] rounded-lg border bg-white px-2 py-1.5 shadow-sm" style={{ borderColor: '#E5E7EB' }}>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gray-100">
                <Play size={9} className="text-gray-400" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[6.3px] font-bold text-gray-700">Add to Nurture List</p>
                <p className="truncate text-[5px] text-gray-400">Action</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-2 text-[6.5px] text-gray-400">Four node types cover every branch, delay, and retry your process needs</p>
      </div>
    </AppShell>
  );
}

/* ─── Workflow Automation: visual execution timeline ──────────────────────── */

const WF_RUN_EVENTS = [
  { time: '09:14:02', label: 'Trigger fired', who: 'Form Submitted', c: '#15803D', Icon: CheckCircle2 },
  { time: '09:14:02', label: 'Condition passed', who: 'Lead Source = Website', c: '#15803D', Icon: CheckCircle2 },
  { time: '09:14:17', label: 'Delay elapsed', who: '15 minute wait', c: '#2563EB', Icon: Clock },
  { time: '09:29:18', label: 'Notification sent', who: 'Email to Sales Rep', c: '#15803D', Icon: CheckCircle2 },
  { time: '09:29:19', label: 'Action failed', who: 'Create Lead, retrying', c: '#B91C1C', Icon: AlertTriangle },
];

export function MockupWorkflowTimeline() {
  return (
    <AppShell title="Form Submission → Create Lead: Execution Log" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2.5 flex gap-1.5">
          <span className="rounded-full px-1.5 py-0.5 text-[6px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>All</span>
          <span className="rounded-full border border-gray-200 px-1.5 py-0.5 text-[6px] font-medium text-gray-500">Success</span>
          <span className="rounded-full border border-gray-200 px-1.5 py-0.5 text-[6px] font-medium text-gray-500">Error</span>
        </div>
        <div className="relative flex-1 space-y-2.5 overflow-hidden pl-3">
          <div className="absolute bottom-1 left-[7px] top-1 w-px bg-gray-200" />
          {WF_RUN_EVENTS.map((e, i) => (
            <div key={i} className="relative flex items-start gap-1.5">
              <span className="absolute -left-3 top-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white" style={{ backgroundColor: `${e.c}1A` }}>
                <e.Icon size={8} style={{ color: e.c }} />
              </span>
              <div className="ml-1.5">
                <p className="text-[6px] text-gray-400">{e.time}</p>
                <p className="text-[7px] text-gray-800">{e.label} <span className="font-semibold text-gray-600">&mdash; {e.who}</span></p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[6.5px] text-gray-400">See exactly what ran, what failed, and why, every single time</p>
      </div>
    </AppShell>
  );
}

/* ─── Workflow Automation: node config panel — webhook action ─────────────── */

const WF_WEBHOOK_RESPONSE = `{
  "lead_id": "8f3a1c2e-6b9d-4e21-9f0a-2d7c5b1a44e0",
  "name": "Marcus Bennett",
  "email": "marcus@northpeak.io",
  "source": "Website",
  "created_at": "6 seconds ago"
}`;

export function MockupWorkflowIntegrations() {
  return (
    <AppShell title="Create Lead: Node Configuration" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-start justify-between">
          <div>
            <p className="text-[9px] font-bold text-gray-900">Create Lead Configuration</p>
            <p className="text-[6px] text-gray-400">Edit the properties of the selected node</p>
          </div>
          <X size={9} className="text-gray-400" />
        </div>

        <div className="mb-2 flex items-center gap-1.5 rounded-md px-2 py-1.5" style={{ backgroundColor: '#DB2777' }}>
          <Play size={9} className="text-white" />
          <span className="text-[7px] font-bold text-white">Action</span>
        </div>

        <div className="mb-1.5 flex gap-1.5">
          <div className="flex-1">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Label</p>
            <div className="flex h-5 items-center rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-800">Create Lead</div>
          </div>
          <div className="flex-1">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Description</p>
            <div className="flex h-5 items-center truncate rounded-md border border-gray-200 px-1.5 text-[5.6px] text-gray-600">Create a new lead from form data</div>
          </div>
        </div>

        <p className="mb-1.5 mt-1 text-center text-[6.5px] font-bold text-gray-800">Action Configuration</p>

        <div className="mb-1.5 flex gap-1.5">
          <div className="flex-1">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Action Type</p>
            <div className="flex h-5 items-center justify-between rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-800">Webhook Call <ChevronDown size={7} className="text-gray-400" /></div>
          </div>
          <div className="w-[54px]">
            <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Method</p>
            <div className="flex h-5 items-center justify-between rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-800">GET <ChevronDown size={7} className="text-gray-400" /></div>
          </div>
        </div>

        <p className="mb-0.5 text-[5.6px] font-semibold text-gray-600">Webhook URL</p>
        <div className="mb-1.5 flex h-5 items-center rounded-md border border-gray-200 px-1.5 text-[6px] text-gray-300">https://hooks.brightstudio.co/lead-created</div>

        <div className="mb-1 flex items-center justify-between text-[5.6px] font-medium text-gray-400">
          <span>Hide response object</span>
          <span>Add a header</span>
        </div>

        <pre className="flex-1 overflow-hidden rounded-md bg-gray-50 p-1.5 text-[5.2px] leading-snug" style={{ color: '#15803D' }}>{WF_WEBHOOK_RESPONSE}</pre>

        <div className="mt-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[6px] font-semibold text-red-500"><Trash2 size={8} /> Delete Node</span>
          <span className="rounded-md px-2 py-1 text-[6.3px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>Save Configuration</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ── Reporting & Analytics — "How Reporting Works" section mockups ── */

const RPT_FUNNEL = [
  { label: 'Quotes Sent', value: 42 },
  { label: 'Accepted', value: 31 },
  { label: 'Invoiced', value: 28 },
];

export function MockupReportingRevenue() {
  return (
    <AppShell title="Revenue Report: Filtered" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2 flex items-center gap-1.5">
          {['Client: All', 'Service: All', 'This Month'].map((f) => (
            <span key={f} className="flex items-center gap-1 rounded-md border border-gray-200 px-1.5 py-1 text-[6px] font-medium text-gray-600">
              {f} <ChevronDown size={7} className="text-gray-400" />
            </span>
          ))}
        </div>

        <div className="mb-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-gray-100 px-2 py-2">
            <p className="text-[5.6px] font-semibold uppercase tracking-wide text-gray-400">Paid</p>
            <p className="mt-0.5 text-[12px] font-bold" style={{ color: '#16A34A' }}>$18,240</p>
          </div>
          <div className="rounded-lg border border-gray-100 px-2 py-2">
            <p className="text-[5.6px] font-semibold uppercase tracking-wide text-gray-400">Pending</p>
            <p className="mt-0.5 text-[12px] font-bold" style={{ color: '#D97706' }}>$4,120</p>
          </div>
          <div className="rounded-lg border border-gray-100 px-2 py-2">
            <p className="text-[5.6px] font-semibold uppercase tracking-wide text-gray-400">Overdue</p>
            <p className="mt-0.5 text-[12px] font-bold" style={{ color: '#DC2626' }}>$2,685</p>
          </div>
        </div>

        <p className="mb-1.5 text-[7px] font-bold text-gray-900">Quote &rarr; Invoice Conversion</p>
        <div className="mb-3 flex items-center gap-1.5">
          {RPT_FUNNEL.map((s, i) => (
            <div key={s.label} className="flex flex-1 items-center gap-1.5">
              <div className="flex-1 rounded-md bg-gray-50 px-2 py-2 text-center">
                <p className="text-[10px] font-bold text-gray-900">{s.value}</p>
                <p className="text-[5.4px] text-gray-500">{s.label}</p>
              </div>
              {i < RPT_FUNNEL.length - 1 && <TrendingUp size={9} className="shrink-0 text-gray-300" />}
            </div>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-1.5 rounded-md border-l-2 bg-red-50 px-2 py-1.5" style={{ borderColor: '#DC2626' }}>
          <AlertTriangle size={9} className="shrink-0 text-red-500" />
          <p className="text-[6px] leading-snug text-gray-700">Outstanding balance: <span className="font-semibold">$6,805</span> across 9 invoices</p>
        </div>
      </div>
    </AppShell>
  );
}

const RPT_PROJECTS = [
  { name: 'Website Redesign Package', client: 'Bright Studio Co', health: '#22C55E', risk: 'On Track', pct: 72 },
  { name: 'Brand Identity Kit', client: 'North Peak Co', health: '#F59E0B', risk: 'At Risk', pct: 44 },
  { name: 'SEO Audit & Strategy', client: 'Lumen Agency', health: '#22C55E', risk: 'On Track', pct: 88 },
  { name: 'Social Media Management', client: 'Bright Path Co', health: '#EF4444', risk: 'Overdue', pct: 31 },
];

export function MockupReportingProjectHealth() {
  return (
    <AppShell title="Project Health: All Active" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <p className="mb-1.5 text-[7px] font-bold text-gray-900">Project Health</p>
        <div className="flex-1 space-y-1.5 overflow-hidden">
          {RPT_PROJECTS.map((p) => (
            <div key={p.name} className="rounded-lg border border-gray-100 px-2 py-1.5">
              <div className="mb-1 flex items-center justify-between gap-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: p.health }} />
                  <div className="min-w-0">
                    <p className="truncate text-[6.3px] font-semibold text-gray-800">{p.name}</p>
                    <p className="truncate text-[5.2px] text-gray-400">{p.client}</p>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-1.5 py-0.5 text-[5px] font-semibold"
                  style={{
                    backgroundColor: p.risk === 'On Track' ? '#DCFCE7' : p.risk === 'At Risk' ? '#FEF3C7' : '#FEE2E2',
                    color: p.risk === 'On Track' ? '#15803D' : p.risk === 'At Risk' ? '#B45309' : '#DC2626',
                  }}
                >
                  {p.risk}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full" style={{ width: `${p.pct}%`, backgroundColor: p.health }} />
                </div>
                <span className="w-[20px] shrink-0 text-right text-[5.4px] font-medium text-gray-500">{p.pct}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1.5 rounded-md border-l-2 bg-amber-50 px-2 py-1.5" style={{ borderColor: '#D97706' }}>
          <AlertTriangle size={9} className="shrink-0 text-amber-600" />
          <p className="text-[6px] leading-snug text-gray-700"><span className="font-semibold">3 tasks</span> blocked for more than 5 days across active projects</p>
        </div>
      </div>
    </AppShell>
  );
}

const RPT_SERVICES = [
  { rank: 1, name: 'Website Redesign Package', units: 14, revenue: '$16,800' },
  { rank: 2, name: 'SEO Audit & Strategy', units: 11, revenue: '$6,600' },
  { rank: 3, name: 'Brand Identity Kit', units: 8, revenue: '$4,800' },
  { rank: 4, name: 'Social Media Management', units: 6, revenue: '$3,000' },
];

export function MockupReportingServices() {
  return (
    <AppShell title="Service Analytics: This Quarter" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <div className="mb-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-gray-100 px-2 py-2">
            <p className="text-[5.6px] font-semibold uppercase tracking-wide text-gray-400">Avg Order Value</p>
            <p className="mt-0.5 text-[12px] font-bold text-gray-900">$840</p>
          </div>
          <div className="rounded-lg border border-gray-100 px-2 py-2">
            <p className="flex items-center gap-1 text-[5.6px] font-semibold uppercase tracking-wide text-gray-400"><TrendingUp size={7} className="text-green-500" /> Conversion Rate</p>
            <p className="mt-0.5 text-[12px] font-bold text-gray-900">34%</p>
          </div>
        </div>

        <p className="mb-1.5 text-[7px] font-bold text-gray-900">Best-Selling Services</p>
        <div className="mb-2.5 space-y-1">
          {RPT_SERVICES.map((s) => (
            <div key={s.name} className="flex items-center gap-1.5 rounded-md border border-gray-100 px-1.5 py-1">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[5.4px] font-bold text-white" style={{ backgroundColor: s.rank === 1 ? '#1DB894' : '#94A3B8' }}>
                {s.rank}
              </span>
              <p className="min-w-0 flex-1 truncate text-[6px] font-medium text-gray-700">{s.name}</p>
              <span className="shrink-0 text-[5.4px] text-gray-400">{s.units} sold</span>
              <span className="shrink-0 text-[6px] font-semibold text-gray-900">{s.revenue}</span>
            </div>
          ))}
        </div>

        <p className="mb-1.5 text-[7px] font-bold text-gray-900">Basic vs Standard vs Premium</p>
        <div className="flex items-end gap-2" style={{ height: 32 }}>
          {[{ l: 'Basic', v: 22, c: '#94A3B8' }, { l: 'Standard', v: 44, c: '#6366F1' }, { l: 'Premium', v: 34, c: '#1DB894' }].map((b) => (
            <div key={b.l} className="flex h-full flex-1 flex-col items-center justify-end gap-0.5">
              <div className="w-full rounded-t-sm" style={{ height: `${(b.v / 44) * 100}%`, backgroundColor: b.c }} />
              <span className="shrink-0 text-[5px] text-gray-400">{b.l}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

const RPT_TEAM = [
  { name: 'Owen Brant', ini: 'O', c: '#6366F1', pct: 108, hrs: 38 },
  { name: 'Nora Bianchi', ini: 'N', c: '#F59E0B', pct: 64, hrs: 22 },
  { name: 'Ava Sinclair', ini: 'A', c: '#EC4899', pct: 92, hrs: 34 },
];

export function MockupReportingWorkload() {
  return (
    <AppShell title="Team Workload: This Month" noPad>
      <div className="flex flex-col p-3" style={{ height: 340 }}>
        <p className="mb-1.5 flex items-center gap-1 text-[7px] font-bold text-gray-900"><Users size={9} className="text-gray-400" /> Workload &mdash; Over / Under Capacity</p>
        <div className="mb-2.5 space-y-1.5">
          {RPT_TEAM.map((m) => {
            const over = m.pct > 100;
            return (
              <div key={m.name} className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: m.c }}>{m.ini}</span>
                <div className="min-w-0 flex-1">
                  <div className="mb-0.5 flex items-center justify-between">
                    <span className="truncate text-[6px] font-medium text-gray-700">{m.name}</span>
                    <span className="shrink-0 text-[5.6px] font-semibold" style={{ color: over ? '#DC2626' : '#16A34A' }}>{m.pct}%</span>
                  </div>
                  <div className="h-[5px] overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(m.pct, 100)}%`, backgroundColor: over ? '#EF4444' : '#22C55E' }} />
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-0.5 text-[5.6px] text-gray-400"><Clock size={7} /> {m.hrs}h</span>
              </div>
            );
          })}
        </div>

        <div className="mb-2.5 rounded-lg border border-gray-100 px-2 py-1.5">
          <p className="text-[5.6px] font-semibold uppercase tracking-wide text-gray-400">Cost This Month</p>
          <p className="mt-0.5 text-[10px] font-bold text-gray-900">$5,240 <span className="text-[5.6px] font-normal text-gray-400">across 3 active projects</span></p>
        </div>

        <div className="mt-auto flex items-center gap-1.5 rounded-md border-l-2 bg-[#F0FAF7] px-2 py-1.5" style={{ borderColor: '#1DB894' }}>
          <Zap size={9} className="shrink-0" style={{ color: '#1DB894' }} />
          <p className="text-[6px] leading-snug text-gray-700"><span className="font-semibold">Workflow success rate: 92%</span> &mdash; 128 automation runs this month</p>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Embeds ──────────────────────────────────────────────────────────────── */

function EmbedFrameChrome({ title, iconSrc, alt }: { title: string; iconSrc: string; alt: string }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-[8px] font-bold text-gray-900">
        <Image src={iconSrc} alt={alt} width={11} height={11} /> {title}
      </span>
      <span className="flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[5.6px] font-semibold" style={{ borderColor: '#1DB894', color: '#0E9E7E', backgroundColor: '#F0FAF7' }}>
        <Users size={7} /> Members &amp; Clients only
      </span>
    </div>
  );
}

function ZoomControls() {
  return (
    <div className="absolute bottom-2 right-2 flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center border-b border-gray-100 text-gray-500"><ZoomIn size={9} /></span>
      <span className="flex h-5 w-5 items-center justify-center text-gray-500"><ZoomOut size={9} /></span>
    </div>
  );
}

export function MockupEmbedFigma() {
  return (
    <AppShell title="Client Onboarding Flow" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <EmbedFrameChrome title="Client Onboarding Flow: Figma" iconSrc="/icons/apps/figma.svg" alt="" />
        <div className="relative h-[260px] overflow-hidden rounded-xl border border-gray-200" style={{ backgroundColor: '#1B2559' }}>
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <p className="text-[18px] font-extrabold text-white">Bright Studio Co</p>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[6px] font-medium text-white/70">Prototype · Page 3 of 8</span>
          </div>
          <span className="absolute bottom-2 left-2 flex h-4 w-4 items-center justify-center rounded-full text-[6px] font-bold text-white" style={{ backgroundColor: '#F59E0B' }}>S</span>
          <ZoomControls />
        </div>
        <p className="mt-2 flex items-center gap-1 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> Client reviews and comments, no Figma account or login screen</p>
      </div>
    </AppShell>
  );
}

const GDOC_LINES = [
  { w: '88%', b: false }, { w: '95%', b: false }, { w: '70%', b: false },
];

export function MockupEmbedGoogleDoc() {
  return (
    <AppShell title="Q3 Proposal" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <EmbedFrameChrome title="Q3 Proposal: Google Doc" iconSrc="/icons/apps/googledrive.svg" alt="" />
        <div className="relative h-[260px] overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-3">
          <div className="mx-auto h-full w-[78%] rounded-md bg-white p-3 shadow-sm">
            <p className="mb-1.5 text-[9px] font-bold text-gray-900">Q3 Growth Proposal: Bright Studio Co</p>
            <p className="mb-2.5 text-[6px] text-gray-400">Shared with Marcus Bennett · View only</p>
            {GDOC_LINES.map((l, i) => (
              <div key={i} className="mb-1.5 h-[5px] rounded-full bg-gray-100" style={{ width: l.w }} />
            ))}
            <div className="my-2.5 h-14 rounded-md bg-gradient-to-br from-blue-50 to-indigo-100" />
            {GDOC_LINES.map((l, i) => (
              <div key={`b-${i}`} className="mb-1.5 h-[5px] rounded-full bg-gray-100" style={{ width: l.w }} />
            ))}
          </div>
          <ZoomControls />
        </div>
        <p className="mt-2 flex items-center gap-1 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> Works with Docs, Sheets, and Slides, edits show up live, no re-share needed</p>
      </div>
    </AppShell>
  );
}

const NOTION_BLOCKS = ['Getting Started', 'Brand Guidelines', 'Access & Tools', 'Weekly Check-in'];

export function MockupEmbedNotion() {
  return (
    <AppShell title="Onboarding SOP" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <EmbedFrameChrome title="Onboarding SOP: Notion" iconSrc="/icons/apps/notion.svg" alt="" />
        <div className="relative h-[260px] overflow-hidden rounded-xl border border-gray-200 bg-white p-3">
          <ClipboardCheckIcon size={13} className="mb-1 text-gray-700" />
          <p className="mb-2.5 text-[9px] font-bold text-gray-900">Client Onboarding SOP</p>
          <div className="space-y-1.5">
            {NOTION_BLOCKS.map((b) => (
              <div key={b} className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-gray-50">
                <ChevronRight size={8} className="text-gray-300" />
                <span className="text-[7px] font-medium text-gray-800">{b}</span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 rounded-md bg-gray-50 px-2 py-1.5 text-[6px] leading-snug text-gray-500">
            Loom walkthroughs, Airtable bases, internal dashboards, if it has a URL, it embeds.
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> Not a fixed list of apps, paste any link and it wraps in a frame</p>
      </div>
    </AppShell>
  );
}

const EA_MEMBERS = [{ name: 'Sarah Connor', ini: 'S', c: '#F59E0B' }];
const EA_CLIENTS = [{ name: 'Marcus Bennett', ini: 'M', c: '#8B5CF6' }];

export function MockupEmbedAccess() {
  return (
    <AppShell title="Who Can See This Embed" noPad>
      <div className="p-3" style={{ height: 340 }}>
        <p className="mb-0.5 text-[9px] font-bold text-gray-900">Client Onboarding Flow</p>
        <p className="mb-3 text-[6.5px] text-gray-400">Access is assigned per person, never a public link.</p>

        <p className="mb-1 text-[6.5px] font-semibold text-gray-700">Team Members</p>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {EA_MEMBERS.map((m) => (
            <span key={m.name} className="flex items-center gap-1 rounded-full border border-gray-200 py-1 pl-1 pr-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.6px] font-bold text-white" style={{ backgroundColor: m.c }}>{m.ini}</span>
              <span className="text-[6.5px] font-medium text-gray-700">{m.name}</span>
              <X size={7} className="text-gray-300" />
            </span>
          ))}
          <span className="flex items-center gap-1 rounded-full border border-dashed border-gray-300 px-2 py-1 text-[6px] font-semibold text-gray-400"><Plus size={7} /> Add</span>
        </div>

        <p className="mb-1 text-[6.5px] font-semibold text-gray-700">Clients</p>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {EA_CLIENTS.map((m) => (
            <span key={m.name} className="flex items-center gap-1 rounded-full border border-gray-200 py-1 pl-1 pr-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[5.6px] font-bold text-white" style={{ backgroundColor: m.c }}>{m.ini}</span>
              <span className="text-[6.5px] font-medium text-gray-700">{m.name}</span>
              <X size={7} className="text-gray-300" />
            </span>
          ))}
          <span className="flex items-center gap-1 rounded-full border border-dashed border-gray-300 px-2 py-1 text-[6px] font-semibold text-gray-400"><Plus size={7} /> Add</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-md border-l-2 bg-red-50 px-2 py-1.5" style={{ borderColor: '#EF4444' }}>
          <ShieldOff size={9} className="shrink-0 text-red-500" />
          <p className="text-[6px] leading-snug text-gray-700">No public URL, anyone not on this list gets an access-denied screen, even with the link.</p>
        </div>

        <div className="mt-3 flex justify-end">
          <span className="rounded-md border border-red-200 px-2.5 py-1.5 text-[6.5px] font-semibold text-red-600">Revoke Access</span>
        </div>
      </div>
    </AppShell>
  );
}

/* ─── Taspi AI Agent — sidebar chat-panel chrome (matches hero mockup) ──────── */

function TaspiPanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: '#5B5BD6' }}>
          <Sparkles size={13} className="text-white" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[11px] font-bold text-gray-900">Taspi</span>
          <span className="text-[8px] text-gray-400">AI Agent · ⚡1,338/4,000</span>
        </div>
        <div className="ml-auto flex items-center gap-1.5 text-gray-300">
          <RotateCcwIcon size={11} />
          <HistoryIcon size={11} />
          <X size={11} />
        </div>
      </div>
      <div className="px-3 py-3" style={{ minHeight: 300 }}>
        {children}
      </div>
      <div className="flex items-center gap-2 border-t border-gray-100 px-3 py-2">
        <span className="flex-1 text-[10px] text-gray-400">Ask anything...</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: '#5B5BD6' }}>
          <Send size={11} className="text-white" />
        </span>
      </div>
    </div>
  );
}

function TaspiUserMsg({ text }: { text: string }) {
  return (
    <div className="mb-2.5 flex items-end justify-end gap-1.5">
      <div className="max-w-[220px] rounded-2xl rounded-br-sm px-2.5 py-1.5 text-[9px] leading-snug text-white" style={{ backgroundColor: '#5B5BD6' }}>
        {text}
      </div>
      <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gray-200 text-[6.5px] font-bold text-gray-600">U</div>
    </div>
  );
}

function TaspiAiMsg({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-1.5">
      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: '#5B5BD6' }}>
        <Sparkles size={10} className="text-white" />
      </div>
      <div className="max-w-[260px] rounded-2xl rounded-bl-sm bg-[#F4F4F5] px-2.5 py-2">{children}</div>
    </div>
  );
}

const TASPI_MODULES = [
  { icon: FileText, label: 'Invoices', c: '#7C3AED', bg: '#F5F3FF' },
  { icon: UserPlus, label: 'Leads', c: '#2563EB', bg: '#EFF6FF' },
  { icon: GitBranch, label: 'Pipeline', c: '#DB2777', bg: '#FDF2F8' },
  { icon: Columns3, label: 'Projects', c: '#EA580C', bg: '#FFF7ED' },
  { icon: Ticket, label: 'Support', c: '#D97706', bg: '#FFFBEB' },
  { icon: Mail, label: 'Email', c: '#0891B2', bg: '#ECFEFF' },
  { icon: MessageCircle, label: 'WhatsApp', c: '#16A34A', bg: '#F0FDF4' },
];

export function MockupTaspiModules() {
  return (
    <TaspiPanelShell>
      <TaspiUserMsg text="What can you actually do in here?" />
      <TaspiAiMsg>
        <p className="mb-2 text-[9px] font-semibold text-gray-800">Same chat, every part of your workspace:</p>
        <div className="grid grid-cols-2 gap-1.5">
          {TASPI_MODULES.map(({ icon: Icon, label, c, bg }) => (
            <div key={label} className="flex items-center gap-1 rounded-lg px-1.5 py-1" style={{ backgroundColor: bg }}>
              <Icon size={10} style={{ color: c }} className="shrink-0" />
              <span className="text-[7px] font-bold text-gray-800">{label}</span>
            </div>
          ))}
        </div>
      </TaspiAiMsg>
      <p className="mt-2.5 flex items-center gap-1 pl-6 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> One agent, not seven separate bots, no switching tools or tabs</p>
    </TaspiPanelShell>
  );
}

const TASPI_ACTIONS = [
  { module: 'Pipeline', before: 'Proposal Sent', after: 'Negotiation', c: '#DB2777' },
  { module: 'Support', before: 'Open', after: 'Resolved', c: '#D97706' },
  { module: 'Projects', before: 'Unassigned', after: 'Sarah Connor', c: '#EA580C' },
];

export function MockupTaspiAction() {
  return (
    <TaspiPanelShell>
      <TaspiUserMsg text="Move the Acme deal to Negotiation" />
      <TaspiAiMsg>
        <p className="mb-2 text-[9px] font-semibold text-gray-800">Done, and here's what else I've handled today:</p>
        <div className="flex flex-col gap-1.5">
          {TASPI_ACTIONS.map((a) => (
            <div key={a.module} className="rounded-lg bg-white p-1.5">
              <span className="rounded-full px-1.5 py-0.5 text-[5.5px] font-bold uppercase tracking-wide text-white" style={{ backgroundColor: a.c }}>{a.module}</span>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[6.5px] font-medium text-gray-400 line-through">{a.before}</span>
                <ArrowRight size={8} className="text-gray-300" />
                <span className="flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[6.5px] font-bold text-emerald-700">
                  <Check size={7} strokeWidth={3} /> {a.after}
                </span>
              </div>
            </div>
          ))}
        </div>
      </TaspiAiMsg>
      <p className="mt-2.5 flex items-center gap-1 pl-6 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> Every action updates the real record, no copy-pasting results back in</p>
    </TaspiPanelShell>
  );
}

const TASPI_CHANNELS = [
  { icon: Mail, label: 'Email', c: '#0891B2', bg: '#ECFEFF', from: 'Olivia Hart', kind: 'Draft', out: '"Of course: Friday works. I\'ll update the timeline today."' },
  { icon: MessageCircle, label: 'WhatsApp', c: '#16A34A', bg: '#F0FDF4', from: 'Marcus Bennett', kind: 'Summary', out: 'Asked about invoice status, approved the homepage draft, wants a call Thursday.' },
  { icon: Ticket, label: 'Support Ticket', c: '#D97706', bg: '#FFFBEB', from: 'Sophia Reyes', kind: 'Draft', out: '"Fixed, please clear your cache and try again. Let us know if it persists."' },
];

export function MockupTaspiChannels() {
  return (
    <TaspiPanelShell>
      <TaspiUserMsg text="Catch me up across all the client channels" />
      <TaspiAiMsg>
        <div className="flex flex-col gap-1.5">
          {TASPI_CHANNELS.map((c) => (
            <div key={c.label} className="rounded-lg bg-white p-1.5">
              <div className="flex items-center gap-1.5">
                <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: c.bg }}>
                  <c.icon size={9} style={{ color: c.c }} />
                </div>
                <p className="min-w-0 flex-1 truncate text-[6.5px] font-bold text-gray-800">{c.from} <span className="font-normal text-gray-400">· {c.label}</span></p>
                <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[5.5px] font-bold text-white" style={{ backgroundColor: '#5B5BD6' }}>{c.kind}</span>
              </div>
              <p className="mt-1 text-[6.5px] leading-snug text-gray-600">{c.out}</p>
            </div>
          ))}
        </div>
      </TaspiAiMsg>
      <p className="mt-2.5 flex items-center gap-1 pl-6 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> Drafts every reply, you always review before it sends</p>
    </TaspiPanelShell>
  );
}

const TASPI_ASK_STATS = [
  { label: 'Overdue Invoices', value: '2', sub: '$1,900 total', c: '#7C3AED', bg: '#F5F3FF' },
  { label: 'Open Tickets', value: '4', sub: '1 urgent', c: '#D97706', bg: '#FFFBEB' },
  { label: 'In Negotiation', value: '$18.4k', sub: '3 deals', c: '#DB2777', bg: '#FDF2F8' },
];

export function MockupTaspiAsk() {
  return (
    <TaspiPanelShell>
      <TaspiUserMsg text="How's the business looking this week?" />
      <TaspiAiMsg>
        <p className="mb-2 text-[8px] font-semibold text-gray-800">Pulled from Invoices, Support &amp; Pipeline:</p>
        <div className="grid grid-cols-3 gap-1.5">
          {TASPI_ASK_STATS.map((s) => (
            <div key={s.label} className="rounded-lg p-1.5" style={{ backgroundColor: s.bg }}>
              <p className="text-[9px] font-extrabold" style={{ color: s.c }}>{s.value}</p>
              <p className="mt-0.5 text-[5.5px] font-semibold leading-snug text-gray-600">{s.label}</p>
              <p className="text-[5px] text-gray-400">{s.sub}</p>
            </div>
          ))}
        </div>
      </TaspiAiMsg>
      <p className="mt-2.5 flex items-center gap-1 pl-6 text-[6px] text-gray-400"><Check size={7} strokeWidth={3} style={{ color: '#1DB894' }} /> No dashboards to build first, grounded answers, straight from your data</p>
    </TaspiPanelShell>
  );
}
