'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  Flag,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Paperclip,
  Phone,
  Plus,
  Search,
  StickyNote,
  Upload,
  UserPlus,
  UserRoundCheck,
  Video,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, T, Toast, WhatsApp, rise } from '../../(homepage)/_mockups/app/ui';

/*
 * The four lead screens of the lead management page, one per step of "How Leads Works":
 * capturing leads (CSV import with field mapping), the activity timeline, scheduling a meeting
 * from the lead, and converting the lead to a client. Each is a page of the live app.
 */

const W = 1440;
const H = 860;

/* ── Shared bits ── */

function useCur() {
  return useState<CursorState>(CURSOR_HIDDEN);
}

function Expand({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function Overlay({ on }: { on: boolean }) {
  return <div className="absolute inset-0 transition-opacity duration-300" style={{ background: 'rgba(30,27,22,.28)', opacity: on ? 1 : 0, pointerEvents: 'none' }} />;
}

function Modal({ on, w, top = 110, children }: { on: boolean; w: number; top?: number; children: ReactNode }) {
  return (
    <div
      className="absolute left-1/2 rounded-[14px] bg-white"
      style={{
        top,
        width: w,
        boxShadow: '0 24px 60px rgba(30,27,22,.25)',
        opacity: on ? 1 : 0,
        transform: `translateX(-50%) ${on ? 'scale(1)' : 'scale(.96)'}`,
        transition: 'opacity .3s ease, transform .3s ease',
        pointerEvents: 'none',
      }}
    >
      {children}
    </div>
  );
}

const STATUS: Record<string, { bg: string; fg: string }> = {
  New: { bg: '#E0EBFF', fg: '#1D4ED8' },
  Contacted: { bg: '#FFF1DC', fg: '#B45309' },
  Qualified: { bg: '#EDE7FE', fg: '#6D28D9' },
  Client: { bg: '#DCF5E5', fg: '#15803D' },
};

function StatusPill({ s, t, style }: { s: string; t?: string; style?: CSSProperties }) {
  return (
    <span data-t={t} className="inline-flex items-center gap-[5px] rounded-full px-[9px] py-[3px] text-[12px] font-medium whitespace-nowrap transition-[background,color] duration-500" style={{ background: STATUS[s].bg, color: STATUS[s].fg, ...style }}>
      <span className="size-[6px] rounded-full" style={{ background: STATUS[s].fg }} />
      {s}
      {t && <ChevronDown className="size-[12px]" strokeWidth={2} />}
    </span>
  );
}

function SourceChip({ s }: { s: string }) {
  const c: Record<string, [string, string]> = {
    'Website form': ['#E0EBFF', '#1D4ED8'],
    'CSV import': ['#E6F6EC', '#15803D'],
    Referral: ['#FCE7F3', '#BE185D'],
    LinkedIn: ['#E0F2FE', '#0369A1'],
    WhatsApp: ['#DCFCE7', '#15803D'],
  };
  const [bg, fg] = c[s] ?? [T.soft, T.text];
  return (
    <span className="rounded-[6px] px-[7px] py-[3px] text-[11.5px] font-medium whitespace-nowrap" style={{ background: bg, color: fg }}>
      {s}
    </span>
  );
}

/* ── 1. Capture: leads list + CSV import ── */

type Lead = { n: string; m: string; co: string; src: string; st: string; bud: string; l: string; bg: string; fg: string };
const LEADS: Lead[] = [
  { n: 'Daniel Reyes', m: 'daniel@acme.co', co: 'Acme Co', src: 'Website form', st: 'Contacted', bud: '$8k–10k', l: 'D', bg: '#FEF3C7', fg: '#B45309' },
  { n: 'Maya Collins', m: 'maya@collins.studio', co: 'Collins Studio', src: 'Referral', st: 'Qualified', bud: '$4k–6k', l: 'M', bg: '#E0EBFF', fg: '#1D4ED8' },
  { n: 'Arjun Mehta', m: 'arjun@peakfit.in', co: 'PeakFit', src: 'LinkedIn', st: 'New', bud: '$12k+', l: 'A', bg: '#DCF5E5', fg: '#15803D' },
  { n: 'Sofia Laurent', m: 'sofia@maison-l.fr', co: 'Maison L', src: 'WhatsApp', st: 'Contacted', bud: '$6k–8k', l: 'S', bg: '#FCE7F3', fg: '#BE185D' },
  { n: 'Tom Becker', m: 'tom@nordlicht.de', co: 'Nordlicht', src: 'Website form', st: 'New', bud: '$3k–5k', l: 'T', bg: '#EDE7FE', fg: '#6D28D9' },
];
const IMPORTED: Lead[] = [
  { n: 'Hannah Price', m: 'hannah@brightpath.io', co: 'Brightpath', src: 'CSV import', st: 'New', bud: '$5k–7k', l: 'H', bg: '#E0F2FE', fg: '#0369A1' },
  { n: 'Leo Carter', m: 'leo@carterlegal.com', co: 'Carter Legal', src: 'CSV import', st: 'New', bud: '$10k+', l: 'L', bg: '#FEF3C7', fg: '#B45309' },
  { n: 'Nadia Rahman', m: 'nadia@greenroot.co', co: 'Greenroot', src: 'CSV import', st: 'New', bud: '$4k–6k', l: 'N', bg: '#DCF5E5', fg: '#15803D' },
];
const MAPPING = [
  { from: 'Full Name', to: 'Name' },
  { from: 'Email', to: 'Email' },
  { from: 'Phone', to: 'Phone' },
  { from: 'Company', to: 'Company' },
  { from: 'Where did you hear', to: 'Lead source' },
  { from: 'Budget', to: 'Budget', custom: true },
];

type CapState = { importPressed: boolean; open: boolean; file: boolean; prog: boolean; mapped: number; importing: boolean; done: boolean; toast: boolean };
const CAP_START: CapState = { importPressed: false, open: false, file: false, prog: false, mapped: 0, importing: false, done: false, toast: false };
const CAP_DONE: CapState = { ...CAP_START, done: true };

/** Leads list: a CSV is imported, its columns map to lead fields (source and a custom field included), and the new leads land in the list. */
export function LeadCaptureScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<CapState>(CAP_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<CapState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'import');
      set({ importPressed: true });
      await k.wait(150);
      set({ importPressed: false, open: true });
      await k.wait(700);
      await clickOn(k, root, setCur, 'browse');
      set({ file: true });
      await k.wait(100);
      set({ prog: true });
      await k.wait(1100);
      for (let i = 1; i <= MAPPING.length; i++) {
        set({ mapped: i });
        await k.wait(260);
      }
      await k.wait(500);
      await clickOn(k, root, setCur, 'do-import');
      set({ importing: true });
      await k.wait(900);
      set({ importing: false, open: false, done: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3400);
    },
    {
      reset: () => {
        setS(CAP_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(CAP_DONE),
      loopDelay: 400,
    },
  );

  const rows: { lead: Lead; fresh: boolean }[] = [...IMPORTED.map((lead) => ({ lead, fresh: true })), ...LEADS.map((lead) => ({ lead, fresh: false }))];

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['CRM', 'Leads']}>
          <div className="px-[28px] pt-[20px]">
            <div className="flex items-center gap-[12px]">
              <span className="text-[22px] font-semibold">Leads</span>
              <span className="rounded-full px-[9px] py-[2px] text-[12.5px] font-medium tabular-nums" style={{ background: T.soft, color: T.text }}>
                {s.done ? 29 : 5}
              </span>
              <span className="ml-auto flex items-center gap-[8px]">
                <span className="flex h-[36px] w-[240px] items-center gap-[8px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                  <Search className="size-[14px]" strokeWidth={1.8} /> Search leads
                </span>
                <Btn t="import" pressed={s.importPressed}>
                  <Upload className="size-[14px]" strokeWidth={1.8} /> Import
                </Btn>
                <Btn kind="primary">
                  <Plus className="size-[14px]" strokeWidth={2} /> Add lead
                </Btn>
              </span>
            </div>
            <div className="mt-[18px] overflow-hidden rounded-[10px] border bg-white" style={{ borderColor: T.line }}>
              <div className="grid grid-cols-[2.2fr_1.3fr_1.1fr_1fr_1fr_0.8fr] px-[18px] py-[11px] text-[12.5px] font-medium" style={{ background: T.soft, color: T.muted }}>
                {['Name', 'Company', 'Lead source', 'Status', 'Budget', 'Owner'].map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
              {rows.map(({ lead: r, fresh }, i) => {
                const on = !fresh || s.done;
                return (
                  <div key={r.n} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <div className="overflow-hidden">
                      <div
                        className="grid grid-cols-[2.2fr_1.3fr_1.1fr_1fr_1fr_0.8fr] items-center border-t px-[18px] py-[11px] text-[13.5px] transition-colors duration-700"
                        style={{ borderColor: T.line, background: fresh && s.toast ? T.greenSoft : undefined, ...rise(on, 8, 450 + i * 80) }}
                      >
                        <span className="flex items-center gap-[10px]">
                          <Avatar l={r.l} size={32} bg={r.bg} fg={r.fg} />
                          <span className="leading-[1.3]">
                            <span className="block font-medium">{r.n}</span>
                            <span className="block text-[12px]" style={{ color: T.muted }}>
                              {r.m}
                            </span>
                          </span>
                        </span>
                        <span>{r.co}</span>
                        <span>
                          <SourceChip s={r.src} />
                        </span>
                        <span>
                          <StatusPill s={r.st} />
                        </span>
                        <span className="tabular-nums">{r.bud}</span>
                        <span>
                          <Avatar l="E" size={26} bg="#EDE7FE" fg="#6D28D9" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AppShell>

        <Overlay on={s.open} />
        <Modal on={s.open} w={640} top={96}>
          <div className="flex items-center gap-[10px] border-b px-[22px] py-[16px]" style={{ borderColor: T.line }}>
            <FileSpreadsheet className="size-[18px]" style={{ color: T.blue }} strokeWidth={1.8} />
            <span className="text-[17px] font-semibold">Import leads</span>
            <span className="ml-auto text-[12.5px]" style={{ color: T.muted }}>
              CSV or Excel
            </span>
          </div>
          <div className="px-[22px] py-[18px]">
            <Expand on={!s.file}>
              <div className="flex flex-col items-center rounded-[10px] border-2 border-dashed py-[26px]" style={{ borderColor: '#CFCBC4' }}>
                <Upload className="size-[22px]" style={{ color: T.muted }} strokeWidth={1.8} />
                <p className="mt-[8px] text-[14px] font-medium">Drop your spreadsheet here</p>
                <Btn t="browse" className="mt-[12px]">
                  Browse files
                </Btn>
              </div>
            </Expand>
            <Expand on={s.file}>
              <div className="flex items-center gap-[12px] rounded-[10px] border px-[14px] py-[12px]" style={{ borderColor: T.line }}>
                <span className="flex size-[36px] items-center justify-center rounded-[8px]" style={{ background: T.greenSoft, color: T.green }}>
                  <FileSpreadsheet className="size-[18px]" strokeWidth={1.8} />
                </span>
                <div className="flex-1">
                  <p className="flex justify-between text-[13.5px] font-medium">
                    leads-december.csv
                    <span className="text-[12.5px] font-normal" style={{ color: T.muted }}>
                      24 rows · 6 columns
                    </span>
                  </p>
                  <div className="mt-[7px] h-[5px] overflow-hidden rounded-full" style={{ background: T.soft }}>
                    <div className="h-full rounded-full transition-[width] duration-1000 ease-out" style={{ width: s.prog ? '100%' : '0%', background: T.blueHi }} />
                  </div>
                </div>
              </div>
            </Expand>
            <p className="mt-[16px] text-[12.5px] font-semibold tracking-[.04em]" style={{ color: T.muted }}>
              MATCH COLUMNS TO LEAD FIELDS
            </p>
            <div className="mt-[8px] flex flex-col gap-[6px]">
              {MAPPING.map((m, i) => {
                const on = s.mapped > i;
                return (
                  <div key={m.from} className="grid grid-cols-[1fr_24px_1fr_22px] items-center gap-[10px] text-[13px]">
                    <span className="rounded-[6px] px-[10px] py-[8px]" style={{ background: T.bg, border: `1px solid ${T.line}` }}>
                      {m.from}
                    </span>
                    <ArrowRight className="size-[15px]" style={{ color: on ? T.blue : T.faint }} strokeWidth={1.8} />
                    <span className="flex items-center gap-[8px] rounded-[6px] border bg-white px-[10px] py-[8px] transition-[border-color] duration-300" style={{ borderColor: on ? T.blueHi : T.line }}>
                      <span style={{ color: on ? T.ink : T.faint }}>{on ? m.to : 'Choose field'}</span>
                      {m.custom && on && (
                        <span className="rounded-[4px] px-[5px] py-[1px] text-[10.5px] font-semibold" style={{ background: T.blueSoft, color: T.blue }}>
                          CUSTOM FIELD
                        </span>
                      )}
                      <ChevronDown className="ml-auto size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    </span>
                    <span className="flex size-[20px] items-center justify-center rounded-full transition-transform duration-300" style={{ background: T.green, transform: on ? 'scale(1)' : 'scale(0)' }}>
                      <Check className="size-[12px] text-white" strokeWidth={3} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex items-center justify-between border-t px-[22px] py-[14px]" style={{ borderColor: T.line }}>
            <span className="text-[12.5px]" style={{ color: T.muted }}>
              Duplicates are skipped by email
            </span>
            <span className="flex gap-[8px]">
              <Btn>Cancel</Btn>
              <Btn t="do-import" kind="primary" pressed={s.importing} style={{ minWidth: 150, opacity: s.mapped >= MAPPING.length ? 1 : 0.5, transition: 'opacity .3s' }}>
                {s.importing ? <Spinner size={14} /> : <Upload className="size-[14px]" strokeWidth={1.9} />} Import 24 leads
              </Btn>
            </span>
          </div>
        </Modal>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          24 leads imported · source set to CSV import
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── Lead profile, shared by the next three screens ── */

type Kind = 'email' | 'sms' | 'whatsapp' | 'call' | 'note' | 'file' | 'meeting' | 'status' | 'client';
type Entry = { id: string; kind: Kind; title: string; body?: string; by: string; time: string; auto?: boolean };

const KIND: Record<Kind, { I: (p: { className?: string; style?: CSSProperties; strokeWidth?: number }) => ReactNode; bg: string; fg: string; label: string }> = {
  email: { I: Mail, bg: '#E0EBFF', fg: '#1D4ED8', label: 'Email' },
  sms: { I: MessageSquare, bg: '#EDE7FE', fg: '#6D28D9', label: 'SMS' },
  whatsapp: { I: ({ className, style }) => <WhatsApp className={className} style={style} />, bg: '#DCFCE7', fg: '#16A34A', label: 'WhatsApp' },
  call: { I: Phone, bg: '#FFF1DC', fg: '#B45309', label: 'Calls' },
  note: { I: StickyNote, bg: '#FEF9C3', fg: '#A16207', label: 'Notes' },
  file: { I: Paperclip, bg: T.soft, fg: T.text, label: 'Files' },
  meeting: { I: CalendarDays, bg: '#CCFBF1', fg: '#0F766E', label: 'Meetings' },
  status: { I: Flag, bg: '#EDE7FE', fg: '#6D28D9', label: 'Status' },
  client: { I: UserRoundCheck, bg: '#DCF5E5', fg: '#15803D', label: 'Status' },
};

const HISTORY: Entry[] = [
  { id: 'h1', kind: 'note', title: 'Note by Emma Wilson', body: 'Wants the new brand live before the March trade show. Budget approved by CFO.', by: 'Emma Wilson', time: 'Yesterday' },
  { id: 'h2', kind: 'call', title: 'Call · 18 min', body: 'Walked through scope and timeline. Follow up with a proposal.', by: 'Emma Wilson', time: 'Dec 17' },
  { id: 'h3', kind: 'file', title: 'brand-brief.pdf uploaded', by: 'Daniel Reyes', time: 'Dec 16' },
  { id: 'h4', kind: 'email', title: 'Email · Re: Brand refresh enquiry', body: 'Thanks Emma, sharing our current brand guide.', by: 'Daniel Reyes', time: 'Dec 15' },
];

function TimelineItem({ e, on = true, hi }: { e: Entry; on?: boolean; hi?: boolean }) {
  const k = KIND[e.kind];
  return (
    <Expand on={on}>
      <div className="pb-[10px]" style={rise(on, -8)}>
        <div className="flex items-start gap-[12px] rounded-[10px] border bg-white px-[14px] py-[12px] transition-[border-color,box-shadow] duration-500" style={{ borderColor: hi ? T.blueHi : T.line, boxShadow: hi ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined }}>
          <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full" style={{ background: k.bg, color: k.fg }}>
            <k.I className="size-[15px]" strokeWidth={1.9} style={{ color: k.fg }} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-[8px] text-[13.5px] font-medium">
              {e.title}
              {e.auto && (
                <span className="rounded-[4px] px-[5px] py-[1px] text-[10.5px] font-semibold" style={{ background: T.soft, color: T.muted }}>
                  LOGGED AUTOMATICALLY
                </span>
              )}
            </p>
            {e.body && (
              <p className="mt-[3px] text-[12.5px] leading-[1.5]" style={{ color: T.text }}>
                {e.body}
              </p>
            )}
            <p className="mt-[3px] text-[11.5px]" style={{ color: T.muted }}>
              {e.by}
            </p>
          </div>
          <span className="text-[12px] whitespace-nowrap" style={{ color: T.muted }}>
            {e.time}
          </span>
        </div>
      </div>
    </Expand>
  );
}

function InfoRow({ I, children }: { I: typeof Mail; children: ReactNode }) {
  return (
    <p className="flex items-center gap-[9px] text-[13px]" style={{ color: T.text }}>
      <I className="size-[14px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />
      {children}
    </p>
  );
}

function LeadAside({ status, client }: { status: string; client?: boolean }) {
  return (
    <div className="flex w-[300px] shrink-0 flex-col gap-[12px]">
      <div className="rounded-[10px] border bg-white p-[16px]" style={{ borderColor: T.line }}>
        <div className="flex items-center gap-[12px]">
          <Avatar l="D" size={46} bg="#FEF3C7" fg="#B45309" />
          <div>
            <p className="text-[15.5px] font-semibold">Daniel Reyes</p>
            <p className="text-[12.5px]" style={{ color: T.muted }}>
              Marketing Director · Acme Co
            </p>
          </div>
        </div>
        <div className="mt-[10px] flex items-center gap-[6px]">
          <StatusPill s={status} />
          <span className="rounded-full px-[8px] py-[3px] text-[11.5px] font-medium" style={{ background: T.soft, color: T.text }}>
            {client ? 'Client since today' : 'Lead score 82'}
          </span>
        </div>
        <div className="mt-[14px] flex flex-col gap-[9px] border-t pt-[12px]" style={{ borderColor: T.line }}>
          <InfoRow I={Mail}>daniel@acme.co</InfoRow>
          <InfoRow I={Phone}>+1 (415) 555-0148</InfoRow>
          <InfoRow I={Building2}>Acme Co · 50–200 staff</InfoRow>
          <InfoRow I={Globe}>acme.co</InfoRow>
          <InfoRow I={MapPin}>San Francisco, CA</InfoRow>
        </div>
      </div>
      <div className="rounded-[10px] border bg-white p-[16px] text-[13px]" style={{ borderColor: T.line }}>
        <p className="mb-[10px] font-semibold">Details</p>
        {[
          ['Lead source', <SourceChip key="s" s="Website form" />],
          ['Owner', <span key="o" className="flex items-center gap-[6px]"><Avatar l="E" size={20} bg="#EDE7FE" fg="#6D28D9" />Emma Wilson</span>],
          ['Budget', '$8k–10k'],
          ['Service', 'Brand refresh'],
          ['Timeline', 'Before March 2027'],
        ].map(([k, v]) => (
          <p key={k as string} className="flex items-center justify-between py-[5px]">
            <span style={{ color: T.muted }}>{k}</span>
            <span className="font-medium">{v}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function LeadHeader({ status, schedPressed, convertPressed, client }: { status: string; schedPressed?: boolean; convertPressed?: boolean; client?: boolean }) {
  return (
    <div className="flex items-center gap-[12px] border-b pb-[14px]" style={{ borderColor: T.line }}>
      <span className="flex size-[34px] items-center justify-center rounded-[6px] border bg-white" style={{ borderColor: T.line }}>
        <ArrowLeft className="size-[15px]" strokeWidth={1.8} />
      </span>
      <span className="text-[20px] font-semibold">Daniel Reyes</span>
      <StatusPill s={status} t="status" />
      <span className="ml-auto flex items-center gap-[8px]">
        <Btn>
          <Phone className="size-[14px]" strokeWidth={1.8} /> Log call
        </Btn>
        <Btn t="sched" pressed={schedPressed}>
          <CalendarDays className="size-[14px]" strokeWidth={1.8} /> Schedule
        </Btn>
        <Btn t="convert" kind={client ? 'soft' : 'primary'} pressed={convertPressed}>
          {client ? <Check className="size-[14px]" strokeWidth={2.2} /> : <UserPlus className="size-[14px]" strokeWidth={1.9} />}
          {client ? 'Client' : 'Convert to client'}
        </Btn>
      </span>
    </div>
  );
}

function Upcoming({ meeting }: { meeting: boolean }) {
  return (
    <div className="flex w-[280px] shrink-0 flex-col gap-[12px]">
      <div className="rounded-[10px] border bg-white p-[16px]" style={{ borderColor: T.line }}>
        <p className="mb-[10px] text-[13.5px] font-semibold">Upcoming</p>
        <Expand on={!meeting}>
          <p className="rounded-[8px] border border-dashed px-[12px] py-[12px] text-[12.5px]" style={{ borderColor: '#CFCBC4', color: T.muted }}>
            No meetings or calls booked
          </p>
        </Expand>
        <Expand on={meeting}>
          <div className="rounded-[8px] px-[12px] py-[11px]" style={{ background: '#F0FDFA', border: '1px solid #99F6E4', ...rise(meeting, 6) }}>
            <p className="flex items-center gap-[6px] text-[13px] font-semibold" style={{ color: '#0F766E' }}>
              <Video className="size-[14px]" strokeWidth={1.9} /> Discovery call
            </p>
            <p className="mt-[3px] text-[12px]" style={{ color: T.text }}>
              Fri, Jan 8 · 10:30 AM · 45 min
            </p>
            <div className="mt-[8px] flex items-center gap-[6px]">
              <Avatar l="D" size={22} bg="#FEF3C7" fg="#B45309" />
              <Avatar l="E" size={22} bg="#EDE7FE" fg="#6D28D9" />
              <span className="ml-auto flex items-center gap-[4px] text-[11.5px]" style={{ color: T.muted }}>
                <Bell className="size-[11px]" strokeWidth={2} /> 15 min before
              </span>
            </div>
          </div>
        </Expand>
      </div>
      <div className="rounded-[10px] border bg-white p-[16px]" style={{ borderColor: T.line }}>
        <p className="mb-[10px] text-[13.5px] font-semibold">Files</p>
        {['brand-brief.pdf', 'current-brand-guide.pdf', 'moodboard.fig'].map((f) => (
          <p key={f} className="flex items-center gap-[8px] py-[5px] text-[12.5px]">
            <FileText className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
            {f}
          </p>
        ))}
      </div>
    </div>
  );
}

const FILTERS: { k: 'all' | Kind; label: string }[] = [
  { k: 'all', label: 'All' },
  { k: 'email', label: 'Email' },
  { k: 'sms', label: 'SMS' },
  { k: 'whatsapp', label: 'WhatsApp' },
  { k: 'call', label: 'Calls' },
  { k: 'note', label: 'Notes' },
  { k: 'meeting', label: 'Meetings' },
];

function Filters({ value }: { value: string }) {
  return (
    <div className="flex flex-wrap gap-[6px]">
      {FILTERS.map((f) => {
        const on = value === f.k;
        return (
          <span
            key={f.k}
            data-t={`f-${f.k}`}
            className="rounded-full border px-[11px] py-[4px] text-[12.5px] font-medium transition-[background,color,border-color] duration-300"
            style={on ? { background: T.blue, color: '#fff', borderColor: 'transparent' } : { background: '#fff', color: T.text, borderColor: T.line }}
          >
            {f.label}
          </span>
        );
      })}
    </div>
  );
}

/** Profile page frame: header, aside, the timeline in the middle and the right column. */
function LeadPage({ header, status, client, center, right }: { header: ReactNode; status: string; client?: boolean; center: ReactNode; right: ReactNode }) {
  return (
    <div className="px-[24px] pt-[16px]">
      {header}
      <div className="mt-[16px] flex gap-[18px]">
        <LeadAside status={status} client={client} />
        <div className="min-w-0 flex-1">{center}</div>
        {right}
      </div>
    </div>
  );
}

/* ── 2. Timeline ── */

const LIVE: Entry[] = [
  { id: 'l1', kind: 'whatsapp', title: 'WhatsApp message', body: 'Hi Emma! Can we add packaging design to the scope?', by: 'Daniel Reyes', time: 'Just now', auto: true },
  { id: 'l2', kind: 'email', title: 'Email · Re: Proposal for Acme Co', body: 'Looks great. Two small questions on the timeline.', by: 'Daniel Reyes', time: 'Just now', auto: true },
  { id: 'l3', kind: 'sms', title: 'SMS sent', body: 'Thanks Daniel, I’ll send the revised scope by 5 PM.', by: 'Emma Wilson', time: 'Just now', auto: true },
];
const STATUS_ENTRY: Entry = { id: 'st', kind: 'status', title: 'Status changed: Contacted → Qualified', by: 'Emma Wilson', time: 'Just now' };

type TlState = { live: number; filter: string; status: string; menu: boolean; hover?: string; logged: boolean };
const TL_START: TlState = { live: 0, filter: 'all', status: 'Contacted', menu: false, logged: false };
const TL_DONE: TlState = { ...TL_START, live: 3, status: 'Qualified', logged: true };

/** Lead profile: email, SMS and WhatsApp messages land on the timeline by themselves, it is filtered by type, and the status moves on. */
export function LeadActivityScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TlState>(TL_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<TlState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      for (let i = 1; i <= LIVE.length; i++) {
        await k.wait(1000);
        set({ live: i });
      }
      await k.wait(1100);
      await clickOn(k, root, setCur, 'f-whatsapp');
      set({ filter: 'whatsapp' });
      await k.wait(1300);
      await clickOn(k, root, setCur, 'f-all');
      set({ filter: 'all' });
      await k.wait(800);
      await clickOn(k, root, setCur, 'status');
      set({ menu: true });
      await k.wait(550);
      await clickOn(k, root, setCur, 'st-Qualified', { travel: 450 });
      set({ hover: 'st-Qualified' });
      await k.wait(160);
      set({ menu: false, hover: undefined, status: 'Qualified', logged: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(TL_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(TL_DONE),
      loopDelay: 400,
    },
  );

  const show = (e: Entry) => s.filter === 'all' || e.kind === s.filter;
  const newest = LIVE.slice(0, s.live).reverse();

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['CRM', 'Leads', 'Daniel Reyes']}>
          <LeadPage
            header={<LeadHeader status={s.status} />}
            status={s.status}
            right={<Upcoming meeting={false} />}
            center={
              <div className="rounded-[10px] border p-[16px]" style={{ borderColor: T.line, background: T.bg }}>
                <div className="mb-[12px] flex items-center justify-between">
                  <p className="text-[15px] font-semibold">Activity timeline</p>
                  <span className="text-[12px]" style={{ color: T.muted }}>
                    {4 + s.live + (s.logged ? 1 : 0)} activities
                  </span>
                </div>
                <Filters value={s.filter} />
                <div className="mt-[14px]">
                  <TimelineItem e={STATUS_ENTRY} on={s.logged && s.filter === 'all'} hi />
                  {LIVE.slice()
                    .reverse()
                    .map((e) => (
                      <TimelineItem key={e.id} e={e} on={newest.includes(e) && show(e)} hi={newest[0] === e && !s.logged} />
                    ))}
                  {HISTORY.map((e) => (
                    <TimelineItem key={e.id} e={e} on={show(e)} />
                  ))}
                </div>
              </div>
            }
          />
        </AppShell>

        {/* Status menu under the header pill */}
        <div
          className="absolute z-30 w-[190px] rounded-[10px] border bg-white p-[6px]"
          style={{ left: 72 + 24 + 196, top: 72 + 16 + 46, borderColor: T.line, boxShadow: '0 12px 32px rgba(30,27,22,.16)', ...rise(s.menu, -6, 220), pointerEvents: 'none' }}
        >
          {Object.keys(STATUS)
            .filter((k) => k !== 'Client')
            .map((k) => (
              <div key={k} data-t={`st-${k}`} className="flex h-[34px] items-center gap-[9px] rounded-[6px] px-[10px] text-[13.5px]" style={{ background: s.hover === `st-${k}` ? T.soft : undefined }}>
                <span className="size-[7px] rounded-full" style={{ background: STATUS[k].fg }} />
                {k}
                {k === s.status && <Check className="ml-auto size-[15px]" style={{ color: T.blue }} strokeWidth={2.2} />}
              </div>
            ))}
        </div>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 3. Schedule a meeting ── */

const MEET_TITLE = 'Discovery call: brand refresh';
const MEET_ENTRY: Entry = { id: 'm', kind: 'meeting', title: 'Meeting scheduled · Discovery call', body: 'Fri, Jan 8 · 10:30 AM · Google Meet · invites sent to Daniel and Emma', by: 'Emma Wilson', time: 'Just now' };
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '3:30 PM'];

type SchState = { pressed: boolean; open: boolean; type: string; titleFocus: boolean; title: string; day?: number; slot?: string; emma: boolean; prio?: string; saving: boolean; booked: boolean; toast: boolean };
const SCH_START: SchState = { pressed: false, open: false, type: 'Meeting', titleFocus: false, title: '', emma: false, saving: false, booked: false, toast: false };
const SCH_DONE: SchState = { ...SCH_START, title: MEET_TITLE, day: 8, slot: '10:30 AM', emma: true, prio: 'High', booked: true };

/** From the lead: book a meeting with a date, slot, participant, reminder and priority; it shows as upcoming and on the timeline. */
export function LeadScheduleScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<SchState>(SCH_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<SchState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'sched');
      set({ pressed: true });
      await k.wait(150);
      set({ pressed: false, open: true });
      await k.wait(600);
      await clickOn(k, root, setCur, 'm-title');
      set({ titleFocus: true });
      await k.type((v) => set({ title: v }), MEET_TITLE, 30);
      set({ titleFocus: false });
      await k.wait(300);
      await clickOn(k, root, setCur, 'day-8');
      set({ day: 8 });
      await k.wait(500);
      await clickOn(k, root, setCur, 'slot-10:30 AM');
      set({ slot: '10:30 AM' });
      await k.wait(500);
      await clickOn(k, root, setCur, 'add-p');
      set({ emma: true });
      await k.wait(500);
      await clickOn(k, root, setCur, 'prio-High');
      set({ prio: 'High' });
      await k.wait(600);
      await clickOn(k, root, setCur, 'm-save');
      set({ saving: true });
      await k.wait(800);
      set({ saving: false, open: false, booked: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3200);
    },
    {
      reset: () => {
        setS(SCH_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(SCH_DONE),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['CRM', 'Leads', 'Daniel Reyes']}>
          <LeadPage
            header={<LeadHeader status="Qualified" schedPressed={s.pressed} />}
            status="Qualified"
            right={<Upcoming meeting={s.booked} />}
            center={
              <div className="rounded-[10px] border p-[16px]" style={{ borderColor: T.line, background: T.bg }}>
                <p className="mb-[12px] text-[15px] font-semibold">Activity timeline</p>
                <Filters value="all" />
                <div className="mt-[14px]">
                  <TimelineItem e={MEET_ENTRY} on={s.booked} hi />
                  {HISTORY.map((e) => (
                    <TimelineItem key={e.id} e={e} />
                  ))}
                </div>
              </div>
            }
          />
        </AppShell>

        <Overlay on={s.open} />
        <Modal on={s.open} w={620} top={84}>
          <div className="flex items-center gap-[10px] border-b px-[22px] py-[15px]" style={{ borderColor: T.line }}>
            <CalendarDays className="size-[18px]" style={{ color: T.blue }} strokeWidth={1.8} />
            <span className="text-[17px] font-semibold">Schedule with Daniel Reyes</span>
          </div>
          <div className="flex flex-col gap-[14px] px-[22px] py-[16px] text-[13px]">
            <div className="flex rounded-[7px] p-[3px]" style={{ background: T.soft }}>
              {[
                { k: 'Meeting', I: Video },
                { k: 'Call', I: Phone },
              ].map(({ k, I }) => (
                <span key={k} className="flex h-[32px] flex-1 items-center justify-center gap-[6px] rounded-[5px] font-medium" style={s.type === k ? { background: '#fff', color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.1)' } : { color: T.muted }}>
                  <I className="size-[14px]" strokeWidth={1.9} /> {k}
                </span>
              ))}
            </div>
            <div
              data-t="m-title"
              className="flex h-[40px] items-center rounded-[6px] border px-[12px] text-[14px]"
              style={{ borderColor: s.titleFocus ? T.blueHi : T.line, background: T.bg, boxShadow: s.titleFocus ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined, color: s.title ? T.ink : T.muted }}
            >
              {s.title || 'Meeting title'}
              <Caret on={s.titleFocus} />
            </div>
            <div className="flex gap-[16px]">
              <div className="w-[250px] shrink-0 rounded-[8px] border p-[10px]" style={{ borderColor: T.line }}>
                <p className="mb-[6px] text-center text-[12.5px] font-semibold">January 2027</p>
                <div className="grid grid-cols-7 gap-[2px] text-center text-[11.5px]">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                    <span key={i} style={{ color: T.muted }}>
                      {d}
                    </span>
                  ))}
                  {[0, 0, 0, 0].map((_, i) => (
                    <span key={`e${i}`} />
                  ))}
                  {DAYS.map((d) => (
                    <span
                      key={d}
                      data-t={`day-${d}`}
                      className="mx-auto flex size-[26px] items-center justify-center rounded-full transition-colors duration-300"
                      style={s.day === d ? { background: T.blue, color: '#fff', fontWeight: 600 } : { color: d < 4 ? T.faint : T.text }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-[10px]">
                <span className="font-medium">Time · 45 min</span>
                <div className="grid grid-cols-2 gap-[6px]">
                  {SLOTS.map((t) => (
                    <span
                      key={t}
                      data-t={`slot-${t}`}
                      className="flex h-[34px] items-center justify-center rounded-[6px] border font-medium transition-colors duration-300"
                      style={s.slot === t ? { background: T.blueSoft, borderColor: T.blueHi, color: T.blue } : { borderColor: T.line, opacity: s.day ? 1 : 0.5 }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-[4px] font-medium">Participants</span>
                <div className="flex items-center gap-[6px]">
                  <span className="flex items-center gap-[5px] rounded-full py-[2px] pr-[9px] pl-[2px]" style={{ background: T.soft }}>
                    <Avatar l="D" size={22} bg="#FEF3C7" fg="#B45309" /> Daniel
                  </span>
                  <span className="flex items-center gap-[5px] rounded-full py-[2px] pr-[9px] pl-[2px] transition-all duration-300" style={{ background: T.soft, opacity: s.emma ? 1 : 0, width: s.emma ? 'auto' : 0, overflow: 'hidden' }}>
                    <Avatar l="E" size={22} bg="#EDE7FE" fg="#6D28D9" /> Emma
                  </span>
                  <span data-t="add-p" className="flex size-[26px] items-center justify-center rounded-full border border-dashed" style={{ borderColor: '#BDB9B2', color: T.muted }}>
                    <Plus className="size-[13px]" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-[16px]">
              <div className="flex flex-1 items-center gap-[8px] rounded-[6px] border px-[10px] py-[8px]" style={{ borderColor: T.line }}>
                <Bell className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} /> Remind 15 min before
                <ChevronDown className="ml-auto size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
              </div>
              <div className="flex gap-[6px]">
                {[
                  ['Low', '#64748B'],
                  ['Medium', '#D97706'],
                  ['High', '#DC2626'],
                ].map(([p, c]) => (
                  <span
                    key={p}
                    data-t={`prio-${p}`}
                    className="flex items-center gap-[5px] rounded-full border px-[10px] py-[5px] font-medium transition-colors duration-300"
                    style={s.prio === p ? { background: c, borderColor: c, color: '#fff' } : { borderColor: T.line, color: T.text }}
                  >
                    <Flag className="size-[12px]" strokeWidth={2} /> {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-[8px] border-t px-[22px] py-[14px]" style={{ borderColor: T.line }}>
            <Btn>Cancel</Btn>
            <Btn t="m-save" kind="primary" pressed={s.saving} style={{ minWidth: 140 }}>
              {s.saving ? <Spinner size={14} /> : <CalendarDays className="size-[14px]" strokeWidth={1.9} />} Book meeting
            </Btn>
          </div>
        </Modal>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Meeting booked · invites sent to Daniel and Emma
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 4. Convert to client ── */

const MOVES = [
  { I: Building2, l: 'Contact & company details' },
  { I: MessageSquare, l: '14 activities · emails, calls & messages' },
  { I: StickyNote, l: '5 notes' },
  { I: Paperclip, l: '3 files' },
  { I: CalendarDays, l: '1 upcoming meeting' },
];
const CLIENT_ENTRY: Entry = { id: 'c', kind: 'client', title: 'Converted to client', body: 'All history, notes and files kept. Nothing re-entered.', by: 'Emma Wilson', time: 'Just now' };

type ConvState = { pressed: boolean; open: boolean; converting: boolean; moved: number; client: boolean; toast: boolean };
const CONV_START: ConvState = { pressed: false, open: false, converting: false, moved: 0, client: false, toast: false };
const CONV_DONE: ConvState = { ...CONV_START, moved: MOVES.length, client: true };

/** One click: the lead becomes a client and everything on the profile comes along. */
export function LeadConvertScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<ConvState>(CONV_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<ConvState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(800);
      await clickOn(k, root, setCur, 'convert');
      set({ pressed: true });
      await k.wait(150);
      set({ pressed: false, open: true });
      await k.wait(900);
      await clickOn(k, root, setCur, 'do-convert');
      set({ converting: true });
      setCur((c) => ({ ...c, shown: false }));
      for (let i = 1; i <= MOVES.length; i++) {
        await k.wait(330);
        set({ moved: i });
      }
      await k.wait(600);
      set({ converting: false, open: false, client: true, toast: true });
      await k.wait(3400);
    },
    {
      reset: () => {
        setS(CONV_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(CONV_DONE),
      loopDelay: 400,
    },
  );

  const status = s.client ? 'Client' : 'Qualified';

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={s.client ? ['CRM', 'Clients', 'Daniel Reyes'] : ['CRM', 'Leads', 'Daniel Reyes']}>
          <LeadPage
            header={<LeadHeader status={status} convertPressed={s.pressed} client={s.client} />}
            status={status}
            client={s.client}
            right={<Upcoming meeting />}
            center={
              <div className="rounded-[10px] border p-[16px]" style={{ borderColor: T.line, background: T.bg }}>
                <p className="mb-[12px] text-[15px] font-semibold">Activity timeline</p>
                <Filters value="all" />
                <div className="mt-[14px]">
                  <TimelineItem e={CLIENT_ENTRY} on={s.client} hi />
                  <TimelineItem e={MEET_ENTRY} />
                  {HISTORY.map((e) => (
                    <TimelineItem key={e.id} e={e} />
                  ))}
                </div>
              </div>
            }
          />
        </AppShell>

        <Overlay on={s.open} />
        <Modal on={s.open} w={520} top={150}>
          <div className="px-[24px] pt-[22px]">
            <span className="flex size-[44px] items-center justify-center rounded-full" style={{ background: T.greenSoft, color: T.green }}>
              <UserRoundCheck className="size-[22px]" strokeWidth={1.9} />
            </span>
            <p className="mt-[12px] text-[18px] font-semibold">Convert Daniel Reyes to a client?</p>
            <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>
              Everything on this lead moves with it. No re-entry needed.
            </p>
            <div className="mt-[14px] flex flex-col gap-[6px]">
              {MOVES.map((m, i) => {
                const done = s.moved > i;
                return (
                  <div key={m.l} className="flex items-center gap-[10px] rounded-[8px] px-[12px] py-[9px] text-[13px] transition-colors duration-300" style={{ background: done ? T.greenSoft : T.bg }}>
                    <m.I className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
                    {m.l}
                    <span className="ml-auto flex size-[20px] items-center justify-center rounded-full transition-[background] duration-300" style={{ background: done ? T.green : 'transparent', border: done ? undefined : `1.5px solid ${T.line}` }}>
                      {done && <Check className="size-[12px] text-white" strokeWidth={3} />}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-[18px] flex justify-end gap-[8px] border-t px-[24px] py-[14px]" style={{ borderColor: T.line }}>
            <Btn>Cancel</Btn>
            <Btn t="do-convert" kind="primary" pressed={s.converting} style={{ minWidth: 150 }}>
              {s.converting ? <Spinner size={14} /> : <UserPlus className="size-[14px]" strokeWidth={1.9} />} {s.converting ? 'Converting…' : 'Convert to client'}
            </Btn>
          </div>
        </Modal>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Daniel Reyes is now a client · all history moved
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
