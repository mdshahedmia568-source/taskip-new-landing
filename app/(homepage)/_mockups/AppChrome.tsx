import Image from 'next/image';
import clsx from 'clsx';
import {
  Archive,
  Bell,
  CalendarDays,
  ChevronRight,
  ChevronsLeft,
  ClipboardList,
  ClipboardPen,
  Contact,
  Copyright,
  File,
  FileBadge,
  FolderOpen,
  Funnel,
  HeartHandshake,
  Inbox,
  LayoutGrid,
  Mail,
  MessageSquareText,
  Package,
  ReceiptText,
  Settings,
  Ticket,
  User,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { ASSETS } from '../_content/assets';
import { C } from './kit';

/* The Taskip app's left menu and top bar, as drawn in the Figma screens (1440px wide app). */

type Item = { label: string; Icon: LucideIcon } | { section: string };

const MENU: Item[] = [
  { section: 'MAIN MENU' },
  { label: 'Dashboard', Icon: LayoutGrid },
  { label: 'My Task', Icon: ClipboardList },
  { label: 'Booking Calendar', Icon: CalendarDays },
  { section: 'Sales & CRM' },
  { label: 'Leads', Icon: User },
  { label: 'Sales Pipeline', Icon: Funnel },
  { label: 'Project', Icon: FolderOpen },
  { label: 'Clients', Icon: Contact },
  { label: 'Service', Icon: HeartHandshake },
  { label: 'Order', Icon: Package },
  { label: 'Email', Icon: Mail },
  { label: 'Discussion', Icon: MessageSquareText },
  { label: 'Quotations', Icon: FileBadge },
  { label: 'Invoices', Icon: ReceiptText },
  { section: 'Teams & Documents' },
  { label: 'Teams', Icon: Users },
  { label: 'Workflows', Icon: Workflow },
  { label: 'Documents', Icon: File },
  { label: 'Forms', Icon: ClipboardPen },
  { section: 'Administrative' },
  { label: 'Tickets', Icon: Ticket },
  { label: 'Archives', Icon: Archive },
  { label: 'Settings', Icon: Settings },
];

/* Centre line (y) of every row above, measured on the Figma screens. */
const MENU_Y = [87, 122, 162, 202, 239, 274, 314, 354, 394, 434, 474, 514, 554, 594, 634, 671, 706, 746, 786, 826, 863, 898, 938, 978];

export const SIDEBAR_W = 256;

/** Left menu, 256px wide. `active` is the highlighted item's label. */
export function AppSidebar({ active, height = 1080 }: { active: string; height?: number }) {
  return (
    <aside className="absolute top-0 left-0 flex flex-col border-r" style={{ width: SIDEBAR_W, height, background: C.soft, borderColor: C.line }}>
      <div className="flex h-[70px] shrink-0 items-center justify-between border-b pr-[16px] pl-[18px]" style={{ borderColor: C.line }}>
        <Image src="/logo.svg" alt="" width={131} height={40} className="h-[31px] w-auto" />
        <ChevronsLeft className="size-[18px]" style={{ color: C.muted }} strokeWidth={1.75} />
      </div>
      <nav>
        {MENU.map((item, i) =>
          'section' in item ? (
            <p
              key={item.section}
              className="absolute left-[20px] -translate-y-1/2 text-[13px] leading-[16px] font-medium"
              style={{ top: MENU_Y[i], color: '#52525B' }}
            >
              {item.section}
            </p>
          ) : (
            <span
              key={item.label}
              className="absolute right-[12px] left-[12px] flex h-[32px] -translate-y-1/2 items-center gap-[8px] rounded-[6px] pl-[8px] text-[17px] tracking-[-0.01em]"
              style={{
                top: MENU_Y[i],
                background: item.label === active ? '#fff' : undefined,
                color: item.label === active ? C.green : C.text,
              }}
            >
              <item.Icon className="size-[20px] shrink-0" strokeWidth={1.6} />
              {item.label}
            </span>
          ),
        )}
      </nav>
      <div className="mt-auto px-[20px] pb-[4px]">
        <span className="flex h-[36px] items-center justify-center rounded-[6px] border bg-white text-[15px] font-medium" style={{ borderColor: C.line, color: C.ink }}>
          Upgrade Plan
        </span>
      </div>
      <p className="flex h-[42px] items-center justify-center gap-[6px] border-t text-[15px]" style={{ borderColor: C.line, color: C.muted }}>
        <Copyright className="size-[16px]" strokeWidth={1.6} /> Taskip 2025
      </p>
    </aside>
  );
}

/** Top bar with breadcrumbs and the bell / inbox / avatar buttons. */
export function AppTopbar({ crumbs, height = 70 }: { crumbs: string[]; height?: number }) {
  return (
    <header className="absolute top-0 right-0 flex items-center justify-between border-b pr-[40px] pl-[40px]" style={{ left: SIDEBAR_W, height, borderColor: C.line }}>
      <ol className="flex items-center gap-[10px] text-[15px]">
        {crumbs.map((c, i) => (
          <li key={c} className="flex items-center gap-[10px]" style={{ color: i === crumbs.length - 1 ? C.ink : C.muted }}>
            {i > 0 && <ChevronRight className="size-[15px]" style={{ color: C.muted }} strokeWidth={1.6} />}
            {c}
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-[16px]">
        {[Bell, Inbox].map((Icon, i) => (
          <span key={i} className="flex size-[40px] items-center justify-center rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)]">
            <Icon className="size-[18px]" style={{ color: C.text }} strokeWidth={1.6} />
          </span>
        ))}
        <Image src={ASSETS.mockups.avatar} alt="" width={80} height={80} className="size-[40px] rounded-full" />
      </div>
    </header>
  );
}
