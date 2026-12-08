import {
  ChevronUp,
  ChevronsUpDown,
  Code,
  Copy,
  FileText,
  Folder,
  Layers,
  LayoutGrid,
  MessageCircle,
  Plus,
  Search,
  Settings,
  SunMedium,
  Ticket,
  type LucideIcon,
} from 'lucide-react';
import { B } from '../../../_mockups/kit';
import { D } from './ClientDashboard';

/* The expanded client-portal menu drawn over the dashboard (Figma "preview-nav", 287x1080). */

type Row = { label: string; Icon: LucideIcon; y: number; dot?: boolean };
type Group = { title: string; Icon: LucideIcon; y: number; bar: string; rows: Row[] };

const GROUPS: Group[] = [
  {
    title: 'MAIN MENU',
    Icon: Layers,
    y: 264,
    bar: '#3B82F6',
    rows: [
      { label: 'Dashboard', Icon: LayoutGrid, y: 301, dot: true },
      { label: 'Discussions', Icon: MessageCircle, y: 339 },
      { label: 'Projects', Icon: Folder, y: 377 },
    ],
  },
  {
    title: 'DOCS & FINANCE',
    Icon: FileText,
    y: 416,
    bar: '#E5484D',
    rows: [
      { label: 'Quotations', Icon: FileText, y: 453 },
      { label: 'Invoices', Icon: FileText, y: 491 },
      { label: 'Documents', Icon: FileText, y: 529 },
      { label: 'All Files', Icon: Copy, y: 567 },
      { label: 'Embeds', Icon: Code, y: 605 },
    ],
  },
  {
    title: 'ADMINISTRATIVE',
    Icon: SunMedium,
    y: 644,
    bar: '#6B6A66',
    rows: [
      { label: 'Tickets', Icon: Ticket, y: 681 },
      { label: 'Settings', Icon: Settings, y: 719 },
    ],
  },
];

export default function NavPanel() {
  return (
    <div className="absolute inset-0 text-left" style={{ background: '#EAE8E1', color: D.ink }}>
      <B x={28} y={13} w={219} h={47} className="flex items-center gap-[8px] rounded-[12px] bg-white px-[13px] shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
        <span className="flex size-[28px] items-center justify-center rounded-[6px] text-[17px] font-bold text-white" style={{ background: D.brand }}>
          N
        </span>
        <span className="flex-1 text-[15px] font-semibold">Northwind Studio</span>
        <ChevronsUpDown className="size-[13px]" style={{ color: D.muted }} strokeWidth={1.6} />
      </B>
      <B x={10} y={85} w={266} h={35} className="flex items-center gap-[8px] rounded-[8px] border px-[11px] text-[14px]" style={{ background: '#F3F1EC', borderColor: '#E2DFD8', color: D.muted }}>
        <Search className="size-[14px]" strokeWidth={1.6} />
        <span className="flex-1">Search</span>
        <span className="rounded-[4px] px-[6px] py-[1px] text-[10px]" style={{ background: '#E2DFD8' }}>
          Ctrl K
        </span>
      </B>
      <B x={15} y={142} className="text-[10.5px] font-medium tracking-[0.02em]" style={{ color: D.muted }}>
        QUICK ACCESS
      </B>
      <B x={20} y={168} className="flex items-center gap-[12px] text-[15px]">
        <LayoutGrid className="size-[15px]" strokeWidth={1.6} /> Dashboard
      </B>
      <B x={20} y={204} className="flex items-center gap-[6px] text-[11px]" style={{ color: D.muted }}>
        <Plus className="size-[10px]" strokeWidth={1.6} /> Pin a page
      </B>
      <B x={15} y={238} w={257} h={1} style={{ background: '#DCD9D1' }} />

      {GROUPS.map((g) => (
        <div key={g.title}>
          <B x={0} y={g.y - 14} w={3} h={29} style={{ background: g.bar }} />
          <B x={20} y={g.y - 9} className="flex items-center gap-[10px] text-[12.5px] font-bold">
            <g.Icon className="size-[14px]" strokeWidth={1.7} />
            {g.title}
          </B>
          <B x={258} y={g.y - 6}>
            <ChevronUp className="size-[12px]" style={{ color: D.muted }} strokeWidth={1.6} />
          </B>
          {g.rows.map((r) => (
            <B key={r.label} x={36} y={r.y - 10} w={236} className="flex items-center gap-[10px] text-[14.5px]" style={{ color: D.text }}>
              <r.Icon className="size-[13px]" strokeWidth={1.6} />
              <span className="flex-1">{r.label}</span>
              {r.dot && <span className="mr-[4px] size-[6px] rounded-full" style={{ background: D.brand }} />}
            </B>
          ))}
        </div>
      ))}
    </div>
  );
}
