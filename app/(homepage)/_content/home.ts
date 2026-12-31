/* All homepage copy and data, exactly as in the Figma "Taskip Redesign" file.
 * Sections read from here so text changes never touch layout code. */
import {
  BadgeCheck, BookOpen, BookOpenCheck, Braces, Briefcase, Building2, Calculator, CalendarDays, ChartColumn,
  ClipboardList, Code, CodeXml, Download, FileText, FolderKanban, Handshake, History, LayoutDashboard,
  LayoutTemplate, LifeBuoy, Lightbulb, Magnet, Mail, Map as MapIcon, Megaphone, MessageCircle, MessagesSquare,
  MousePointerClick, Newspaper, Package, Palette, PenLine, PenTool, PiggyBank, Plug, Presentation, Puzzle,
  ReceiptText, Scale, Search, Share2, Smartphone, Sparkles, Timer, TrendingUp, Trophy, UserRound, Users,
  Workflow, Wrench, type LucideIcon,
} from 'lucide-react';
import { FEATURES, FEATURE_CATEGORIES } from '@/data/features';
import { CLIENT_PORTAL_NICHES, NICHE_GROUP_LABELS } from '@/data/client-portal';
import { REGISTER_URL, LOGIN_URL } from '@/lib/site';

export const LINKS = {
  register: REGISTER_URL,
  login: LOGIN_URL,
  demo: '/book-a-demo/',
  pricing: '/price-plan/',
  support: '/contact/',
};

/* ── Navigation ── */
export type NavLink = { label: string; href: string; external?: boolean; desc?: string; icon?: LucideIcon };
export type NavGroup = { heading: string; links: NavLink[] };
export type NavItem = {
  label: string;
  href?: string;
  groups?: NavGroup[];
  /** Desktop mega-menu columns: group headings stacked in each column. Defaults to one group per column. */
  columns?: string[][];
  /** Footer strip of the mega menu. */
  footer?: { text: string; cta: { label: string; href: string } };
};

/* One-line descriptions and icons shown in the mega menu, keyed by feature slug. */
const FEATURE_MENU: Record<string, { desc: string; icon: LucideIcon }> = {
  'sales-pipeline': { desc: 'Track every deal from lead to close', icon: TrendingUp },
  'invoicing-software': { desc: 'Get paid faster, branded and automatic', icon: ReceiptText },
  'lead-management': { desc: 'Capture, nurture and convert prospects', icon: Magnet },
  'quotation-software': { desc: 'Branded quotes that convert to invoices', icon: FileText },
  'time-tracking': { desc: 'Timers, timesheets and billing sync', icon: Timer },
  'service-catalog': { desc: 'Package and sell your services', icon: Package },
  'client-portal': { desc: 'A white label home for your clients', icon: LayoutDashboard },
  'team-management': { desc: 'Roles, access and team workload', icon: Users },
  'project-management': { desc: 'Tasks, boards and milestones', icon: FolderKanban },
  'e-signatures': { desc: 'Contracts with built in eSignatures', icon: PenLine },
  'form-builder': { desc: 'Intake and onboarding forms', icon: ClipboardList },
  'project-profitability': { desc: 'See the margin on every project', icon: PiggyBank },
  'project-budget-approval': { desc: 'Get client sign off on budgets', icon: BadgeCheck },
  whatsapp: { desc: 'A shared WhatsApp inbox for your team', icon: MessageCircle },
  'email-management': { desc: 'Client emails in one shared inbox', icon: Mail },
  'team-chat': { desc: 'Channels and threads for every project', icon: MessagesSquare },
  'meeting-scheduler': { desc: 'Booking pages with reminders', icon: CalendarDays },
  'support-tickets': { desc: 'A help desk tied to every client', icon: LifeBuoy },
  'workflow-automation': { desc: 'Automate the busywork, no code', icon: Workflow },
  'taspi-ai-agent': { desc: 'Your AI agent that gets work done', icon: Sparkles },
  'mcp-server': { desc: 'Connect Taskip to your AI tools', icon: Plug },
  'embed-widgets': { desc: 'Embed Figma, Google Docs and Notion', icon: CodeXml },
  'reporting-analytics': { desc: 'Revenue, workload and project health', icon: ChartColumn },
};

const NICHE_ICONS: Record<string, LucideIcon> = {
  'web-development-agencies': Code,
  'digital-marketing-agencies': Megaphone,
  'advertising-agencies': Presentation,
  'seo-agencies': Search,
  'ppc-agencies': MousePointerClick,
  'social-media-agencies': Share2,
  'content-marketing-agencies': PenTool,
  'app-development-agencies': Smartphone,
  'design-agencies': Palette,
  'creative-agencies': Lightbulb,
  'professional-services-firms': Briefcase,
  'consulting-firms': Handshake,
  'law-firms': Scale,
  'accounting-firms': Calculator,
  'bookkeeping-firms': BookOpenCheck,
  freelancers: UserRound,
};

export const NAV: NavItem[] = [
  {
    label: 'Features',
    groups: FEATURE_CATEGORIES.map((category) => ({
      heading: category,
      links: FEATURES.filter((f) => f.category === category).map((f) => ({
        label: f.name,
        href: `/features/${f.slug}/`,
        desc: FEATURE_MENU[f.slug]?.desc,
        icon: FEATURE_MENU[f.slug]?.icon,
      })),
    })),
    footer: {
      text: 'One workspace for clients, projects, billing and support.',
      cta: { label: 'Book a demo', href: LINKS.demo },
    },
  },
  {
    label: 'Use Cases',
    groups: (Object.keys(NICHE_GROUP_LABELS) as (keyof typeof NICHE_GROUP_LABELS)[])
      .map((group) => ({
        heading: NICHE_GROUP_LABELS[group],
        links: CLIENT_PORTAL_NICHES.filter((n) => n.group === group).map((n) => ({
          label: n.industry,
          href: `/client-portal/${n.group}/${n.slug}/`,
          icon: NICHE_ICONS[n.slug],
        })),
      }))
      .filter((g) => g.links.length > 0),
    columns: [
      ['Agencies'],
      ['Professional Services'],
      ['Creative', 'Independent Professionals', 'Construction & Trades', 'Real Estate'],
    ],
    footer: {
      text: 'Not sure how Taskip fits the way you work?',
      cta: { label: 'Talk to us', href: LINKS.support },
    },
  },
  { label: 'Pricing', href: LINKS.pricing },
  {
    label: 'Resources',
    groups: [
      {
        heading: 'Learn',
        links: [
          { label: 'Blog', href: 'https://taskip.net/blog/', external: true, desc: 'Guides for running a service business', icon: Newspaper },
          { label: 'Case Studies', href: '/case-studies/', desc: 'How agencies grow with Taskip', icon: Trophy },
          { label: 'Documentation', href: 'https://docs.taskip.net/', external: true, desc: 'Set up and use every feature', icon: BookOpen },
          { label: 'Public API Docs', href: 'https://public-api-doc.taskip.net/', external: true, desc: 'Build on top of Taskip', icon: Braces },
        ],
      },
      {
        heading: 'Explore',
        links: [
          { label: 'Integrations', href: '/integrations/', desc: 'Connect the tools you already use', icon: Puzzle },
          { label: 'Templates', href: '/templates/', desc: 'Ready made workflows and documents', icon: LayoutTemplate },
          { label: 'Free Tools', href: '/tools/', desc: 'Free generators and calculators', icon: Wrench },
          { label: 'Download Apps', href: '/download/', desc: 'Desktop and mobile apps', icon: Download },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About Us', href: '/about-us/', desc: 'The team behind Taskip', icon: Building2 },
          { label: 'Roadmap', href: 'https://roadmap.taskip.net/', external: true, desc: 'What we are building next', icon: MapIcon },
          { label: 'Changelog', href: 'https://roadmap.taskip.net/t/changelog', external: true, desc: 'Latest releases and fixes', icon: History },
        ],
      },
    ],
    footer: {
      text: 'Need a hand getting set up?',
      cta: { label: 'Get support', href: LINKS.support },
    },
  },
  { label: 'Get Support', href: LINKS.support },
];

/* ── Hero ── */
export const HERO = {
  titleLines: ['Run Your Entire Agency', 'by Asking'],
  badge: '“do it”',
  sub: 'Replace 8+ disconnected tools with one AI first, white label workspace. Taskip keeps your clients, projects, proposals, invoices, and support connected in one place, with client portal software your clients log in to.',
  primaryCta: 'Try Taskip for free',
  secondaryCta: 'Book a demo call',
  g2: { score: '4.9/5', label: 'reviews on G2' },
  tabs: [
    { id: 'taspi', label: 'Taspi (Ai Assistant)' },
    { id: 'platform', label: 'All in one Platform' },
    { id: 'workflow', label: 'Workflow Automation' },
  ],
  cards: {
    invoicePaid: { title: 'Invoice paid $2,600', sub: 'Acme Corp via Stripe' },
    quotations: { title: 'Quotations' },
    portal: { title: 'portal.northwindstudio.com', sub: 'Your logo, colors and domain' },
    mcp: { title: 'Connected to Claude via MCP', sub: 'Also ChatGPT and Cursor' },
  },
};

/* ── Logo wall ── */
export const LOGO_WALL = {
  title: 'Industry leaders using Taskip globally',
  g2: { score: '20+', label: 'reviews on G2' },
};

/* Shared heading pieces: plain text plus coloured words. */
export type RichText = (string | { text: string; color: string })[];

/* ── Manage your business ── */
export const MANAGE = {
  title: [
    'Manage your business with Taskip, the all in one platform for ',
    { text: 'Services', color: '#0284C7' },
    ', ',
    { text: 'Projects', color: '#9333EA' },
    ', and ',
    { text: 'Clients', color: '#4F46E5' },
    '.',
  ] as RichText,
  cta: 'Try Taskip for free',
  items: [
    { id: 'publish', title: 'Publish Services', text: 'List your services with clear details so leads know exactly what you offer.' },
    { id: 'shared', title: 'Shared Projects', text: 'Work with clients in real time. Share updates, files, and progress in one place.' },
    { id: 'close', title: 'Close Projects', text: 'Track every step of your pipeline and convert leads into clients faster.' },
  ],
};

/* ── Leads → Pipeline → Clients ── */
export const LEADS = {
  title: [
    'Bring your ',
    { text: 'Leads', color: '#0284C7' },
    ' into Taskip, move them to the ',
    { text: 'Pipeline', color: '#9333EA' },
    ', and turn them into ',
    { text: 'Clients', color: '#4F46E5' },
    '.',
  ] as RichText,
  cta: 'Try Taskip for free',
  capture: { title: 'Capture Your Leads', text: 'Add and organize all your business leads in one place. Keep every contact and detail easy to find.' },
  pipeline: { title: 'Manage Your Pipeline', lines: ['Track leads through each stage with clarity.', 'Always know what’s next and what needs attention.'] },
  close: { title: 'Close More Clients', text: 'Turn leads into paying clients faster. Stay on top of deals and grow your business.' },
};

/* ── Doc & Sign, Invoice, Payment ── */
export const DOCSIGN = {
  title: [
    { text: 'Doc & Sign', color: '#0284C7' },
    ' for agreement, send ',
    { text: 'Invoice ', color: '#9333EA' },
    'to client get instant ',
    { text: 'Payment', color: '#4F46E5' },
  ] as RichText,
  primaryCta: 'Try Taskip for free',
  secondaryCta: 'Book a demo call',
  tabs: [
    { id: 'agreements', label: 'Agreements with Doc & Sign' },
    { id: 'invoice', label: 'Send Invoice to Clients' },
    { id: 'paid', label: 'Get Paid Instantly' },
  ],
  defaultTab: 'invoice',
};

/* ── Results ── */
export const RESULTS = {
  title: 'Focus on growth. Let Taskip handle the rest.',
  sub: 'Real results from teams who made the switch.',
  stats: [
    { value: '40%', label: 'Faster Client Onboarding & Handover', bg: '#D0FBE8' },
    { value: '10h', label: 'Save Hours Per Week', bg: '#F1F1F1' },
    { value: '30%', label: 'More Team Collaboration Efficiency', bg: '#E0F2FE' },
    { value: '25%', label: 'Faster Project Delivery', bg: '#F1F1F1' },
  ],
  quote: {
    text: 'Taskip has transformed how we manage projects at BitByte Technology. Its intuitive tools streamline workflows, save hours weekly, and make client handovers seamless. A must have for any growing agency.',
    name: 'Nurul Amin',
    role: 'Founder - Bitcommerz',
  },
};

/* ── Replace 8+ tools ── */
export const REPLACE = {
  title: 'Replace 8+ Tools with One Platform',
  sub: 'Stop paying for a dozen subscriptions. Taskip gives you everything in one unified workspace.',
  othersLabel: 'Multiple Individual Tools',
  tools: [
    { name: 'Hubspot CRM', kind: 'CRM Tool', price: '$9', unit: 'user/month', icon: 'hubspot' },
    { name: 'Trello', kind: 'Project Management', price: '$10', unit: 'user/month', icon: 'trello' },
    { name: 'Slack', kind: 'Communication', price: '$18', unit: '/month', icon: 'slack' },
    { name: 'DocuSign', kind: 'Document Signing', price: '$15', unit: 'user/month', icon: 'docusign' },
    { name: 'Invoice Ninja', kind: 'Invoicing', price: '$14', unit: 'user/month', icon: 'invoiceNinja' },
    { name: 'Calendly', kind: 'Meeting Scheduling', price: '$12', unit: '/month', icon: 'calendly' },
    { name: 'Typeform', kind: 'Form Builder', price: '$39', unit: '/month', icon: 'typeform' },
    { name: 'Zendesk', kind: 'Support', price: '$25', unit: 'user/month', icon: 'zendesk' },
    { name: 'Dropbox', kind: 'Storage', price: '$15', unit: '/month', icon: 'dropbox' },
    { name: 'Notion', kind: 'Documentation', price: '$12', unit: 'user/month', icon: 'notion' },
  ],
  total: { label: 'Total Cost', price: '$150+', unit: '/month' },
  features: [
    { lines: ['Email', 'Inbox'], icon: 'email' },
    { lines: ['Taspi', 'AI Feature'], icon: 'taspi', badge: { text: 'New', bg: '#D0FBE8', color: '#00B289' } },
    { lines: ['Service', 'Catalog'], icon: 'service' },
    { lines: ['Taskip', 'CRM'], icon: 'crm', badge: { text: 'Most Used', bg: '#E0F2FE', color: '#0284C7' } },
    { lines: ['Project', 'Management'], icon: 'project' },
    { lines: ['Proposal'], icon: 'proposal' },
    { lines: ['Workflow', 'Automation'], icon: 'workflow' },
    { lines: ['Client', 'Portal'], icon: 'portal' },
    { lines: ['Quotation'], icon: 'quotation' },
    { lines: ['Invoicing'], icon: 'invoicing' },
    { lines: ['Document'], icon: 'document' },
    { lines: ['Meeting', 'Scheduler'], icon: 'meeting' },
    { lines: ['Teams'], icon: 'teams' },
    { lines: ['Discussion'], icon: 'discussion' },
    { lines: ['Forms'], icon: 'forms' },
    { lines: ['Support', 'Ticket'], icon: 'support' },
  ],
  price: { lead: 'All for', amount: '$12/m', tail: 'only', note: 'Starting for 1 user' },
  cta: 'Try Taskip free',
};

/* ── Built for everyone ── */
export const BUILT_FOR = {
  title: 'Built for Everyone Who Works with Clients',
  sub: 'No matter your industry, Taskip adapts to how your team works, from solo freelancers to 200 person agencies.',
  cta: 'Try Taskip for free',
  /* Figma designs the Digital Marketing content; the other tabs use the live site's copy and
     customer stories for that industry. `screen` picks the app screen shown for the tab. */
  defaultTab: 'digital-marketing',
  industries: [
    {
      id: 'digital-marketing',
      label: 'Digital Marketing Agency',
      eyebrow: 'For Digital Marketing Teams',
      heading: 'Streamline Campaigns & Automate Client Tasks for Faster Results',
      desc: 'Streamline campaign management and automate client tasks for faster results. Run every account, deliverable, and report from a single workspace, with no more tool hopping.',
      bullets: [
        'Centralise all client campaigns, leads, and deliverables in one place',
        'Automate reporting, follow ups, and recurring client tasks',
        'Share live dashboards with clients through the branded portal',
        'Bill clients accurately with milestone linked invoices',
      ],
      screen: 'dashboard',
      story: { kind: 'figma' },
    },
    {
      id: 'advertising',
      label: 'Advertising Agency',
      eyebrow: 'For Advertising Teams',
      heading: 'Run Campaigns, Approvals & Billing from One Place',
      desc: 'Keep media plans, creative approvals, and client sign offs moving. Every brief, asset, and invoice lives in one workspace your whole team can see.',
      bullets: [
        'Track every campaign brief from pitch to delivery',
        'Collect client approvals with eSigned documents',
        'Keep budgets and invoices tied to each campaign',
        'Give clients one portal for files, feedback, and billing',
      ],
      screen: 'agreement',
      story: { kind: 'review', quote: '“The dashboard instantly gives you clarity over your revenue, clients, and projects.”', person: 'Verified User', role: 'Marketing & Advertising agency' },
    },
    {
      id: 'design',
      label: 'Design Agency',
      eyebrow: 'For Design Studios',
      heading: 'Deliver Design Projects Without the Back and Forth',
      desc: 'From brief to final handover: organize revisions, share previews, and get paid without chasing emails or juggling five different tools.',
      bullets: [
        'Manage design requests and revisions on one board',
        'Share work in progress with clients in the portal',
        'Turn approved scopes into invoices in one click',
        'Keep briefs, assets, and feedback in a single thread',
      ],
      screen: 'kanban',
      story: { kind: 'case', brand: 'Panze Studio', stat: '3×', label: 'project capacity, from 5 to 15 concurrent projects', person: 'Mahmudul Hasan', role: 'Founder', photo: 'panze', href: '/case-studies/panze-studio/' },
    },
    {
      id: 'creative',
      label: 'Creative Agency',
      eyebrow: 'For Creative Teams',
      heading: 'Keep Every Creative Project on Brief and on Time',
      desc: 'Campaigns, content calendars, and client feedback, all in one place. Spend time creating, not coordinating.',
      bullets: [
        'Plan shoots, launches, and deliverables on one calendar',
        'Route client feedback straight to the right task',
        'Automate recurring retainers and status updates',
        'Onboard new clients with ready made intake forms',
      ],
      screen: 'inbox',
      story: { kind: 'review', quote: '“I look forward to streamlining all my client data, contracts, and invoicing.”', person: 'Ramie C.', role: 'Owner, Kinetic Timing' },
    },
    {
      id: 'development',
      label: 'Development Agency',
      eyebrow: 'For Development Teams',
      heading: 'Ship Client Projects Faster with Clear Scope & Billing',
      desc: 'Scope, sprints, and support in one workspace. Tie every ticket to a client, every milestone to an invoice, and every release to a happy handover.',
      bullets: [
        'Track sprints and client tickets side by side',
        'Lock scope with eSigned proposals and agreements',
        'Invoice by milestone the moment work is accepted',
        'Give clients a portal for tickets, docs, and payments',
      ],
      screen: 'invoice',
      story: { kind: 'case', brand: 'CoderMoon', stat: '2×', label: 'client capacity, plus 5+ hours saved weekly on admin', person: 'Eyasin Sheikh Rony', role: 'CEO & Founder', photo: 'codermoon', href: '/case-studies/codermoon/' },
    },
  ],
  /* Figma story card (Digital Marketing tab). */
  story: { quote: '“Taskip helped me to unsubscribe 9+ paid tools”', cta: 'Read their story', href: '/case-studies/' },
  reviewCta: 'Read reviews on G2',
};

/* ── Integrations ── */
export const INTEGRATIONS = {
  title: 'Connects with 20+ Tools You Already Use',
  sub: 'Native integrations for payments, meetings, email, marketing, and accounting, plus Zapier and Active pieces for everything else.',
  href: '/integrations/',
};

/* ── Case study ── Figma designs the Rivera slide; the arrows page through the published case studies. */
export const CASE_STUDY = {
  eyebrow: 'Case Study',
  cta: 'Read full case study',
  slides: [
    {
      title: 'How Rivera Marketing Improved Client Delivery and Team Efficiency by 40%',
      quote: '“Before Taskip, I was a good web designer with a messy backend. Now my process matches the quality of my work”',
      person: 'Karlo Rivera Velasquez',
      role: 'Founder, RIVERA Marketing',
      image: 'figma:rivera',
      href: '/case-studies/rivera-marketing/',
    },
    {
      title: 'From Scattered Tools to One System: How Panze Studio Scaled Operations with Taskip',
      quote: null,
      person: 'Mahmudul Hasan',
      role: 'Founder, Panze Studio',
      image: '/images/panze-studio-case-study-taskip.webp',
      href: '/case-studies/panze-studio/',
    },
    {
      title: 'How Codermoon Streamlined Client Workflows and Delivered Faster with Taskip',
      quote: '“Taskip gave me back the time I was losing to admin every week. I now put that time into building better websites for clients around the world.”',
      person: 'Eyasin Sheikh Rony',
      role: 'CEO & Founder, CoderMoon',
      image: '/images/codermoon-case-study-taskip.webp',
      href: '/case-studies/codermoon/',
    },
  ],
};

/* ── Languages ── */
export const LANGUAGES = {
  title: 'We support 13+ languages',
  sub: 'All Taskip features work seamlessly across 13+ languages, ensuring smooth collaboration no matter where you are. Enjoy a consistent experience with support for diverse languages, making teamwork effortless and inclusive.',
  countries: [
    { name: 'Japan', flag: 'japan' },
    { name: 'Canada', flag: 'canada' },
    { name: 'Netherlands', flag: 'netherlands' },
    { name: 'Germany', flag: 'germany' },
    { name: 'Spain', flag: 'spain' },
    { name: 'USA', flag: 'usa' },
    { name: 'Finland', flag: 'finland' },
    { name: 'Portugal', flag: 'portugal' },
    { name: 'England', flag: 'england' },
    { name: 'France', flag: 'france' },
    { name: 'Italy', flag: 'italy' },
    { name: 'China', flag: 'china' },
    { name: 'Bangladesh', flag: 'bangladesh' },
  ],
  request: 'Request',
};

/* ── Download apps ── */
export const DOWNLOAD = {
  desktop: {
    title: 'Download for Desktop',
    text: 'Taskip is officially available on iOS and Android. Stay connected wherever you are. Download now never miss a beat.',
  },
  mobile: {
    title: 'Download for Mobile',
    text: 'Taskip is officially available on iOS and Android. Stay connected wherever you are. Download now never miss a beat.',
  },
};

/* ── Testimonials ── (video tiles left out until real videos exist) */
export type Review = { source: 'g2' | 'gmail' | 'quote'; text: string; name: string; role: string; avatar?: 'aminul' | 'abdur' | 'karlo' | 'nurul' };
export const TESTIMONIALS = {
  title: 'Agencies Love Taskip',
  sub: 'Taskip fits your team’s style perfectly, whether your’re a solo frellancer or a 200 person agency.',
  columns: [
    [
      { source: 'g2', text: 'The interface is clean and intuitive, task management feels smooth and straightforward, and the collaboration features work flawlessly. Everything feels well thought out, dependable, and genuinely reliable.', name: 'Aminul l.', role: 'CEO - Small Business', avatar: 'aminul' },
      { source: 'gmail', text: 'Moving under one from managing multiple tools is life saving for me. I am using this for  my agency and my team can also contribute and help me to manage business and clients.', name: 'Abdur Rahman', role: 'Founder, QuomodoSoft', avatar: 'abdur' },
    ],
    [
      { source: 'g2', text: 'Unlike many apps that “ship and forget,” this team possesses a relentless improvement mindset. It is easily one of the most reactive teams i’ve encountered. Responses are fast, and they turn use suggestions into reality.', name: 'Karlo Rivera Velasquez', role: 'Founder, RIVERA Marketing', avatar: 'karlo' },
      { source: 'g2', text: 'May day used to be a constant juggle between deep coding sessions and urgent client updates. Taskip has been a game changer, streamlining my entire workflow.', name: 'Subrata S.', role: 'Chief Executive Officer', avatar: 'abdur' },
    ],
    [
      { source: 'gmail', text: 'Taskip has transfored how we manage projects. Its intuitive tools streamline workflows, save hours weekly, and make client handovers seamless.', name: 'Nurul Amin', role: 'Founder, Bitcommerze', avatar: 'nurul' },
      { source: 'quote', text: 'The team is very personable and genuinely want you to have the best experience with the system. I look forward to streamlining all my client data, contracts, invoicing and reminders for business.', name: 'Ramie C.', role: 'Owner, Kinetic Timing' },
    ],
  ] as Review[][],
};

/* ── FAQ ── Figma shows one open answer; the other answers come from the live site's FAQ. */
export const FAQ = {
  title: 'Frequently asked questions',
  sub: "Find answers to common questions about Taskip and how it can support your team's workflow.",
  defaultOpen: 2,
  items: [
    {
      q: 'What exactly is Taskip and who is it built for?',
      a: 'Taskip is an all in one client portal and business management platform built for agencies, freelancers, and service businesses. It brings CRM, projects, invoicing, contracts, and client communication together in one place, so you can run your entire operation without juggling multiple tools.',
    },
    {
      q: 'Can I white label Taskip with my own brand?',
      a: 'Yes. You can run your client portal under your own custom domain with your logo and brand colors, so clients see your agency front and center, not Taskip. White labeling covers the portal, documents, and invoices.',
    },
    {
      q: "What's included in the free trial?",
      a: 'The free trial gives you full access to all features, including client portal, projects, invoicing, CRM, automation, and more. No credit card required to start. We also offer a 30 day money back guarantee on all paid plans so you can try risk free.',
    },
    {
      q: 'How does client access work? Do they need to pay?',
      a: 'No. Clients join your portal for free through an invitation link. They never need a paid seat. Inside the portal they can view project progress, approve and eSign documents, share files, open support tickets, and pay invoices through 6+ payment gateways including Stripe and PayPal. You control exactly what each client can see.',
    },
    {
      q: 'Is my data secure in Taskip?',
      a: 'Yes. Your data is encrypted in transit and at rest, protected with role based access controls, and backed up regularly. Taskip is GDPR compliant and offers EU data hosting, and you stay in control of exactly which team members and clients can see each project, document, or invoice.',
    },
  ],
  support: { name: 'Sharifur here', wave: ' 👋', text: 'Join with me for instant support', cta: 'Join Discord', href: 'https://discord.gg/T5d4PVTm9R' },
};

/* ── Footer ── */
export const FOOTER = {
  cta: {
    eyebrow: 'Meet Taspi, your AI agent',
    titleLines: ['Transform your workflow with', 'smart automation, insights and tasks your team can rely on.'],
    text: 'See how Taskip helps your team manage work faster, stay organised, and get better results without extra effort.',
    button: 'Try Taskip for free',
  },
  about: 'Taskip is an all in one agency management and client portal platform that helps solopreneurs and digital agencies manage clients, projects, billing, and support effortlessly.',
  community: [
    { label: 'Join Discord', href: 'https://discord.gg/T5d4PVTm9R' },
    { label: 'Join Facebook Community', href: 'https://www.facebook.com/groups/946760807258378' },
  ],
  columns: [
    [
      {
        heading: 'Company',
        links: [
          { label: 'About Us', href: '/about-us/' },
          { label: 'Contact Us', href: '/contact/' },
          { label: 'Privacy Policy', href: '/legal/privacy-policy/' },
          { label: 'Terms of Use', href: '/legal/terms-of-use/' },
          { label: 'Refund Policy', href: '/legal/refund-policy/' },
          { label: 'Legal', href: '/legal/' },
        ],
      },
      {
        heading: 'Important LInks',
        links: [
          { label: 'Blogs', href: 'https://taskip.net/blog/' },
          { label: 'Integrations', href: '/integrations/' },
          { label: 'Documentation', href: 'https://docs.taskip.net/' },
          { label: 'Public API Docs', href: 'https://public-api-doc.taskip.net/' },
          { label: 'Roadmap', href: 'https://roadmap.taskip.net/' },
          { label: 'Changelog', href: 'https://roadmap.taskip.net/t/changelog' },
          { label: 'Migration', href: '/migration/' },
          { label: 'Become an affiliate', href: '/affiliates/' },
          { label: 'Brand Assets', href: '/brand-assets/' },
          { label: 'Status', href: 'https://status.taskip.net/' },
        ],
      },
    ],
    [
      {
        heading: 'Features',
        links: [
          { label: 'Service Catalog', href: '/features/service-catalog/' },
          { label: 'Leads', href: '/features/lead-management/' },
          { label: 'Sales Pipeline', href: '/features/sales-pipeline/' },
          { label: 'Quotations', href: '/features/quotation-software/' },
          { label: 'Invoice', href: '/features/invoicing-software/' },
          { label: 'Client Portal', href: '/features/client-portal/' },
          { label: 'Teams', href: '/features/team-management/' },
          { label: 'Project', href: '/features/project-management/' },
          { label: 'Documents', href: '/features/e-signatures/' },
          { label: 'Forms', href: '/features/form-builder/' },
          { label: 'Email', href: '/features/email-management/' },
          { label: 'Discussions', href: '/features/team-chat/' },
          { label: 'Meetings', href: '/features/meeting-scheduler/' },
          { label: 'Support Ticket', href: '/features/support-tickets/' },
          { label: 'Workflow', href: '/features/workflow-automation/' },
        ],
      },
    ],
    [
      {
        heading: 'Compare',
        links: [
          { label: 'Taskip vs Bonsai', href: '/comparison/taskip-vs-hello-bonsai/' },
          { label: 'Taskip vs Service Provider Pro', href: '/comparison/taskip-vs-wayfront/' },
          { label: 'Taskip vs Kitchen.co', href: '/comparison/taskip-vs-kitchen-co/' },
          { label: 'Taskip vs Zendo', href: '/comparison/' },
          { label: 'Taskip vs Honeybook', href: '/comparison/taskip-vs-honeybook/' },
          { label: 'Taskip vs ManyRequest', href: '/comparison/taskip-vs-manyrequests/' },
          { label: 'Taskip vs Moxie', href: '/comparison/taskip-vs-moxie/' },
          { label: 'Taskip vs SuiteDash', href: '/comparison/taskip-vs-suitedash/' },
        ],
      },
      {
        heading: 'Tools',
        links: [
          { label: 'Free Invoice Generator Online', href: '/tools/free-invoice-generator/' },
          { label: 'Free Online Quotation Generator', href: '/tools/free-quotation-generator/' },
          { label: 'Free Online Expense Report Generator', href: '/tools/free-expense-report-generator/' },
          { label: 'Free AI Based Online Contract Generator', href: '/tools/online-contract-generator/' },
        ],
      },
    ],
  ],
  legal: [
    { label: 'Privacy Policy', href: '/legal/privacy-policy/' },
    { label: 'Terms of Use', href: '/legal/terms-of-use/' },
    { label: 'GDPR', href: '/legal/gdpr-compliance/' },
  ],
  social: [
    { label: 'X', href: 'https://x.com/taskipapp', icon: 'x' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/taskipapp', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://www.youtube.com/@taskipapp', icon: 'youtube' },
    { label: 'GitHub', href: 'https://github.com/Taskip-CRM', icon: 'github' },
    { label: 'Facebook', href: 'https://www.facebook.com/taskipapp', icon: 'facebook' },
  ],
};
