import Screen from './Screen';
import { LISTS, type ListKey } from './lists';
import { isBare, type ScreenId } from './meta';
import { VISUALS, DEFAULT_VISUALS } from '../_content/visuals';

/* Window title for each screen: the page of the new app it shows. */
const TITLES: Record<string, string> = {
  tour: 'Dashboard',
  pipeline: 'Deals',
  leadCreate: 'Contacts: New Lead',
  leadTimeline: 'Contacts: Timeline',
  agreement: 'Documents',
  invoiceEdit: 'Invoices: Edit',
  invoicePaid: 'Invoice',
  service: 'Services',
  projectShared: 'Shared Projects',
  projectClose: 'Projects',
  workflow: 'Workflows',
  taspi: 'Taspi',
  integrations: 'Settings: Integrations',
  time: 'Time Tracking',
  booking: 'Booking',
  'inbox:email': 'Emails',
  'inbox:whatsapp': 'WhatsApp',
  'inbox:discussion': 'Discussions',
};

function titleOf(id: ScreenId) {
  const [kind, arg] = id.split(':');
  if (kind === 'list') return LISTS[arg as ListKey].title;
  if (kind === 'report') return 'Reports';
  return TITLES[id] ?? TITLES[kind] ?? '';
}

/** The new-app screen shown beside feature section `i` of a feature page. */
export function sectionScreen(slug: string, i: number): ScreenId {
  const list = (VISUALS[slug] ?? DEFAULT_VISUALS).sections;
  return list[i % list.length];
}

/*
 * Section visual: the same window the original mini mockups sit in (rounded card, traffic
 * lights, title bar), now holding an animated screen of the new app. `framed={false}` keeps
 * the mockups that had no title bar without one.
 */
export default function SectionScreen({ id, framed = true }: { id: ScreenId; framed?: boolean }) {
  const body = isBare(id) ? <div className="bg-[#F4F3F0] p-3"><Screen id={id} /></div> : <Screen id={id} />;
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      {framed && (
        <div className="flex items-center gap-2.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
            <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
            <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#28C940' }} />
          </div>
          <span className="text-[11px] font-semibold text-gray-500">{titleOf(id)}</span>
        </div>
      )}
      {body}
    </div>
  );
}
