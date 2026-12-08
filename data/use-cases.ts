/* Use-case page content, based on live taskip.net/use-cases/ pages */

import { SITE_STATS } from '@/lib/site';

export type UseCase = {
  slug: string;
  industry: string;
  seoTitle: string;
  metaDescription: string;
  definition?: string;
  hero: { headline: string; sub: string };
  intro: { heading: string; text: string };
  featureSections: { title: string; desc?: string; bullets: string[] }[];
  stats: { value: string; label: string }[];
  extraFeatures: { title: string; bullets: string[] }[];
  testimonials: { name: string; role: string; quote: string; photo?: string }[];
  faqs: { q: string; a: string }[];
  relatedCaseStudy?: string;
  /** Curated /features/ slugs most relevant to this industry, rendered as a linked pill row */
  relatedFeatures?: string[];
  mockupData?: UseCaseMockupData;
  /** Explicit per-section mockup order override, bypasses default index-based rotation */
  mockupKeys?: MockupKey[];
};

export type MockupKey =
  | 'pipeline' | 'inbox' | 'discussion' | 'discussionThreads' | 'discussionAI' | 'channelSettings' | 'workflow'
  | 'invoice' | 'billing' | 'projects' | 'projectBoard'
  | 'bookingCalendar' | 'dashboard' | 'clientPortal' | 'clientList'
  | 'dealDetail' | 'dealActivity' | 'dealFiles'
  | 'invoicePublish' | 'invoiceEmail' | 'invoicePayments' | 'invoiceGateways' | 'invoiceTemplates'
  | 'leadCapture' | 'leadTimeline' | 'leadSchedule' | 'leadConvert'
  | 'quoteList' | 'quoteEditor' | 'quoteTemplates' | 'quoteConvert'
  | 'servicePackages' | 'serviceIntake' | 'serviceShowcase' | 'serviceCheckout'
  | 'clientPortalInvoicePaid' | 'clientPortalBranding'
  | 'teamCreate' | 'teamInvite' | 'teamActivity' | 'teamDetail' | 'teamBilling'
  | 'projectDashboard' | 'taskManage' | 'projectInboxThread' | 'projectViews'
  | 'projectFiles' | 'projectTimesheet' | 'projectActivity' | 'projectOverview'
  | 'docFields' | 'docCompliance' | 'docTemplates' | 'docSign' | 'docTracking'
  | 'formBuilderCanvas' | 'formFieldTypes' | 'formDashboard' | 'formResponses' | 'formShare'
  | 'waTeamInbox' | 'waAssignTag' | 'waAiSummary' | 'waConvert' | 'waTeamAccess'
  | 'emailContext' | 'emailAiSummary' | 'emailDomains' | 'emailTimeline'
  | 'bookingTimezones' | 'bookingReminders' | 'bookingIntake' | 'bookingBranding'
  | 'ticketDashboard' | 'ticketEmailReply' | 'ticketThreadNotes' | 'ticketHistory' | 'ticketEmailIntake'
  | 'workflowBuilder' | 'workflowNodeTypes' | 'workflowTimeline' | 'workflowIntegrations'
  | 'reportingRevenue' | 'reportingProjectHealth' | 'reportingServices' | 'reportingWorkload'
  | 'embedFigma' | 'embedGoogleDoc' | 'embedNotion' | 'embedAccess'
  | 'taspiModules' | 'taspiAction' | 'taspiChannels' | 'taspiAsk';

/* ─── Mockup data types ──────────────────────────────────────────────────── */

export type PipelineCard = {
  temp: string; tBg: string; tCol: string;
  name: string; initial: string; person: string; amount: string;
  highlight?: boolean;
};
export type PipelineColumn = {
  name: string; count: number; total: string; dot: string; bar: string;
  cards: PipelineCard[];
};
export type PipelineMockupData = { title?: string; cols: PipelineColumn[] };

export type InboxEmail = {
  initial: string; bg: string; sender: string; addr: string; time: string;
  subject: string; preview: string;
  tag?: string | null; tagColor?: string;
  selected: boolean; bold: boolean;
};
export type InboxDetail = {
  subject: string; senderName: string; senderEmail: string;
  toEmail: string; time: string;
  headerBg: string; headerLabel: string; headerLabelColor: string; headerTitle: string;
  fields: { label: string; value: string; color?: string }[];
  replyName: string;
};
export type InboxMockupData = { emails: InboxEmail[]; notification?: string; detail: InboxDetail };

export type DiscussionMessage = {
  initial: string; bg: string; name: string; time: string; content: string;
  reactions?: { emoji: string; count: number };
  threadCount?: number;
};
export type DiscussionMockupData = {
  activeChannel: string;
  channels: string[];
  messages: DiscussionMessage[];
};

export type WorkflowStep = {
  n: number; label: string; desc: string; emoji: string;
  iconBg: string; borderColor: string;
};
export type WorkflowMockupData = { steps: [WorkflowStep, WorkflowStep, WorkflowStep, WorkflowStep, WorkflowStep] };

export type BillingInvoice = {
  id: string; name: string; amount: string; status: string; sBg: string; sCol: string;
};
export type BillingMockupData = { invoices: BillingInvoice[]; outstanding: string };

export type ProjectsColumn = {
  name: string; dot: string; tasks: string[]; done: boolean; bg: string; border: string;
};
export type ProjectsMockupData = { title?: string; columns: ProjectsColumn[] };

export type BookingCalendarMockupData = {
  hostName: string;
  hostRole?: string;
  hostPhoto?: string;
  headline: string;
  description: string;
  duration: string;
  meetingVia: string;
  timezone: string;
  month: string;
  selectedDayLabel: string;
  selectedDateLabel: string;
  times: string[];
};

export type UseCaseMockupData = {
  pipeline?: PipelineMockupData;
  inbox?: InboxMockupData;
  discussion?: DiscussionMockupData;
  workflow?: WorkflowMockupData;
  invoiceMockup?: boolean;
  projectBoardMockup?: boolean;
  billing?: BillingMockupData;
  projects?: ProjectsMockupData;
  bookingCalendar?: BookingCalendarMockupData;
};

const AGENCY_STATS = [
  { value: '7h', label: 'saved per week by cutting down on admin work' },
  { value: '85%', label: 'of agencies see smoother teamwork and faster execution' },
  { value: '25%', label: 'increase in on-time client deliverables' },
  { value: '12%', label: 'more projects handled without adding workload' },
];

const LEGAL_STATS = [
  { value: '30%', label: 'more efficient workflows' },
  { value: '40%', label: 'faster client onboarding' },
  { value: '25%', label: 'reduction in missed deadlines' },
  { value: '12%', label: 'stress reduction across the team' },
];

/* Real reviewers, G2 + site testimonials */
const AGENCY_TESTIMONIALS = [
  { name: 'Karlo R.', role: 'WordPress Developer & Marketing Consultant', photo: '/images/karlo-rivera.png', quote: 'Unlike many apps that "ship and forget," this team possesses a relentless improvement mindset. Responses are fast, and they turn user suggestions into reality.' },
  { name: 'Aminul I.', role: 'CEO · Small Business', photo: '/images/aminul-i.png', quote: 'The interface is clean and intuitive, task management feels smooth and straightforward, and the collaboration features work flawlessly.' },
  { name: 'Abdur Rahman', role: 'Founder, QuomodoSoft', photo: '/images/abdur-rahman.jpg', quote: 'Moving under one roof from managing multiple tools is life-saving for me. I am using this for my agency and my team can also contribute and help me to manage business and clients.' },
];

const LEGAL_TESTIMONIALS = [
  { name: 'Ramie C.', role: 'Owner, Kinetic Timing', quote: 'The team is very personable and genuinely want you to have the best experience with the system. I look forward to streamlining all my client data, contracts, invoicing and reminders for business.' },
  { name: 'Bulbul Ahmed', role: 'Founder, BinaryFusion', photo: '/images/bulbul.png', quote: 'This serves as an all-in-one agency management solution for me. I enjoy communicating with clients and team members directly within this app.' },
  { name: 'Kurban Ali', role: 'Founder, NexaBD', photo: '/images/kurban.png', quote: 'Taskip offers great features at a low cost, streamlining workflows, boosting team collaboration, and ensuring smooth client communication.' },
];

const FREELANCER_TESTIMONIALS = [
  { name: 'Subrata S.', role: 'Chief Executive Officer', photo: '/images/subrata.png', quote: 'My day used to be a constant juggle between deep coding sessions and urgent client updates. Taskip has been a game-changer, streamlining my entire workflow.' },
  { name: 'Karlo R.', role: 'Freelance WordPress Developer', photo: '/images/karlo-rivera.png', quote: 'It helps me keep everything in one place: CRM, task management, a client portal to collaborate with clients, forms for content collection, and document management.' },
  { name: 'Nurul Amin', role: 'Founder, Bitcommerz', photo: '/images/nurul.png', quote: 'Taskip has transformed how we manage projects. Its intuitive tools streamline workflows, save hours weekly, and make client handovers seamless.' },
];

const AGENCY_FAQS = (who: string) => [
  { q: `What is Taskip, and how does it help ${who}?`, a: `Taskip is an all-in-one CRM tool designed to tackle the common challenges ${who} face, including managing projects, enhancing client communication, and tracking results. Instead of juggling five disconnected tools, your pipeline, projects, invoicing, and a branded client portal live in one workspace, the same setup behind ${SITE_STATS.trustedByCount} workspaces created by agencies and freelancers in ${SITE_STATS.countries} countries.` },
  { q: 'Can Taskip handle multiple projects at once?', a: "Yes. Track multiple projects across various clients seamlessly with Taskip's task and progress management tools. Kanban boards, custom stages, and automated reminders keep every project stage visible, so nothing slips through the cracks even when you're running a dozen projects in parallel." },
  { q: 'Can my team use Taskip for collaboration?', a: 'Absolutely. Taskip fosters team collaboration by centralizing communication, assigning tasks, and sharing updates in real-time. Team members see the same boards, deadlines, and client threads, so everyone works from a single source of truth instead of scattered chats and email forwards.' },
  { q: 'Is Taskip suitable for small agencies?', a: "Taskip is designed for agencies of all sizes. Whether you're managing 5 or 50 clients, Taskip scales to meet your needs, start solo on the $12/month plan, add team members as you grow, and never migrate platforms again. Real customers have tripled project capacity on the same setup." },
  { q: 'Does Taskip include AI features?', a: `Yes. Taskip includes Taspi, a built-in AI agent that automates repetitive tasks, summarizes project status, drafts responses, and surfaces insights across your client work. It's the reason ${SITE_STATS.trustedByCount} agencies describe Taskip as their AI-first client portal, the intelligence is built in, not bolted on.` },
];

const EXTRA_AGENCY = [
  { title: 'Effortless Meeting Scheduling', bullets: ['No more endless back-and-forth, set your availability and let clients book directly', 'Automated confirmations ensure your team and clients stay aligned', 'Free up your schedule for strategy and creative work, not coordination'] },
  { title: 'A Centralized Hub for All Client Documents', bullets: ['Store proposals, campaign briefs, and contracts in one organized location', 'Instantly share docs with clients to keep projects moving forward', 'Never lose files in long email threads again'] },
  { title: 'Invoicing That Keeps You Paid and Professional', bullets: ['Create and send branded invoices in just a few clicks', 'Track payments, due dates, and client billing history from one place', 'Save time with recurring invoices and automatic reminders'] },
  { title: 'Client Forms That Collect What Matters', bullets: ['Collect project briefs, feedback, or client info with zero back-and-forth', "Customize fields and styling to match your agency's brand", 'Get everything you need before the work starts, no delays, no confusion'] },
];

/** Every legacy /use-cases/ page has migrated to /client-portal/ — kept as an empty array
 *  (rather than deleted) so the shared UseCase type, /use-cases/ hub page, and Navbar's
 *  fallback-merge logic don't need a separate code path if a new page is ever added here
 *  ahead of its /client-portal/ migration. */
export const USE_CASES: UseCase[] = [];

