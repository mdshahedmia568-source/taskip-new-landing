/* Feature page content — based on live taskip.net individual feature pages, redesigned */

import type { MockupKey, UseCaseMockupData } from '@/data/use-cases';

export type FeatureCategory = 'Sales & CRM' | 'Client Delivery' | 'Communication' | 'Automation & AI';

export type Feature = {
  slug: string;
  name: string;
  category: FeatureCategory;
  /** Overrides the category pill above the H1 when the page needs a keyword-bearing eyebrow */
  eyebrow?: string;
  /** ISO date (YYYY-MM-DD) this page's content was last meaningfully edited — drives sitemap lastModified per-page instead of a shared build timestamp */
  updatedAt?: string;
  /** /comparison/ slugs shown as a "Compare Taskip" strip on the feature page */
  relatedComparisons?: string[];
  /** Real product screenshots shown right after the hero. The first one is eager-loaded (LCP); the rest lazy-load. */
  screenshots?: { src: string; alt: string; width: number; height: number; caption: string }[];
  /** Extra H2 sections rendered as a card grid after the mockup-paired featureSections */
  extraSections?: { heading: string; intro?: string; items: { title: string; text: string }[] }[];
  seoTitle: string;
  metaDescription: string;
  definition?: string;
  authorityLink?: { label: string; url: string };
  hero: { headline: string; sub: string };
  intro: { heading: string; text: string };
  comparisonRows: { aspect: string; without: string; with: string }[];
  featureSections: { title: string; desc?: string; bullets: string[] }[];
  /** Literal sequential setup steps for HowTo schema — overrides the featureSections-derived fallback when the sections aren't actually onboarding steps */
  howToSteps?: { name: string; text: string }[];
  stats: { value: string; label: string }[];
  extraFeatures: { title: string; bullets: string[] }[];
  faqs: { q: string; a: string }[];
  mockupData?: UseCaseMockupData;
  /** Explicit per-section mockup order override — bypasses default index-based rotation */
  mockupKeys?: MockupKey[];
  /** Curated slugs of workflow-adjacent features, rendered as a "Related Features" block — distinct from the auto-generated "Explore More Features" grid (which lists all others) */
  related?: string[];
  /** Opt-in inline contextual links rendered inside intro.text via linkTerms() — {term} must appear verbatim (case-insensitive) in intro.text */
  contextualLinks?: { term: string; slug: string }[];
};

export const FEATURE_CATEGORIES: FeatureCategory[] = ['Sales & CRM', 'Client Delivery', 'Communication', 'Automation & AI'];

export const FEATURES: Feature[] = [
  {
    slug: 'sales-pipeline',
    name: 'Deals',
    category: 'Sales & CRM',
    related: ['lead-management', 'quotation-software', 'invoicing-software', 'reporting-analytics'],
    updatedAt: '2026-10-15',
    extraSections: [
      {
        heading: 'Deal Stages for Agencies: A Starter Template',
        intro: 'Most agencies start with these six stages and rename them to match their own sales process.',
        items: [
          { title: '1. New lead', text: 'An enquiry from a form, referral or email. Qualify it quickly or move it to Lost.' },
          { title: '2. Discovery call', text: 'You have booked or held a call to understand scope, budget and timeline.' },
          { title: '3. Proposal sent', text: 'A proposal or quote is with the client. Track opens and follow up on a schedule.' },
          { title: '4. Negotiation', text: 'Scope, price or terms are being adjusted before the client commits.' },
          { title: '5. Won', text: 'The client accepted. Convert the quote to an invoice and start the project.' },
          { title: '6. Lost', text: 'Record why the deal was lost so you can spot patterns in pricing or fit.' },
        ],
      },
    ],
    seoTitle: 'Sales Pipeline Software for Agencies & Freelancers | Taskip',
    metaDescription: 'Track every deal from lead to won in a visual pipeline built for service businesses: proposals, AI deal summaries and one-click quote to invoice.',
    definition: 'Taskip Deals is a visual deal-tracking system built for agencies and freelancers. It replaces scattered spreadsheets and inboxes with drag-and-drop Kanban stages, deal timelines, AI-generated descriptions, and team-wide visibility into every opportunity, from first contact to closed won.',
    authorityLink: { label: 'Learn about the sales process on Wikipedia', url: 'https://en.wikipedia.org/wiki/Sales_process' },
    hero: {
      headline: 'Close More Deals with a Visual Sales Pipeline',
      sub: 'Track every opportunity from first contact to closed deal with drag-and-drop stages, automated follow-ups, and AI-powered deal summaries.',
    },
    intro: {
      heading: 'Never Let a Deal Slip Through the Cracks Again',
      text: 'Without a proper deals board, valuable opportunities disappear into inboxes and spreadsheets. Taskip gives you one source of truth for every deal, from the lead that starts it to the quote that closes it and the invoice that gets you paid.',
    },
    contextualLinks: [
      { term: 'lead', slug: 'lead-management' },
      { term: 'quote', slug: 'quotation-software' },
      { term: 'invoice', slug: 'invoicing-software' },
    ],
    comparisonRows: [
      { aspect: 'Tracking deals', without: 'Deal info scattered across spreadsheets and email threads', with: 'Visual Kanban deals board with every deal in one place' },
      { aspect: 'Follow-ups', without: 'Manual reminders, easy to forget a lead', with: 'AI-generated summaries and an activity timeline keep every deal on track' },
      { aspect: 'Reporting', without: 'No visibility into total deal value', with: 'Real-time deal value and stage totals at a glance' },
    ],
    featureSections: [
      {
        title: 'Create Deals That Match Your Exact Sales Process',
        desc: 'Build from scratch or use prebuilt templates. Define your own stages, such as Qualification, Proposal, Negotiation, and Closed Won, whatever fits your workflow. Most agencies run two: one deals board for new-business deals, another for active-client upsells and renewals.',
        bullets: [
          'Start from scratch or use ready-made templates',
          'Custom open and closed stages to match your process',
          'Manage multiple deal boards for different workflows and teams',
          'Drag and reorder stages anytime',
        ],
      },
      {
        title: 'See Every Deal at a Glance with Kanban & List Views',
        desc: 'Drag deals on a visual Kanban board or manage them in a detailed list. Hot, warm, and cold badges help you prioritize at a glance.',
        bullets: [
          'Drag-and-drop Kanban board for visual tracking',
          'Detailed list view with sorting and filtering',
          'Instant lead priority with temperature badges',
          'Track deal value across every stage in real time',
        ],
      },
      {
        title: 'Capture Every Detail Before Work Begins',
        desc: 'Comprehensive deal records with everything you need, including company, contacts, value, priority, and custom fields. AI helps you write descriptions instantly.',
        bullets: [
          'Company & contact linking',
          'Deal amount & currency tracking',
          'AI-powered deal descriptions',
          'Custom fields for your workflow',
        ],
      },
      {
        title: 'Track Every Interaction with Timeline & Activities',
        desc: 'See the complete history of every deal, including stage changes, notes, files, and team activity. Schedule meetings and calls right from the deal view. Paired with hot, warm, and cold temperature badges, AI summaries mean you always know which deal needs attention first.',
        bullets: [
          'Complete activity timeline',
          'Schedule meetings & calls from the deal',
          'AI-generated deal summaries',
          'Filter timeline by activity type',
        ],
      },
    ],
    howToSteps: [
      { name: 'Set up your deal stages', text: 'Start from scratch or choose a prebuilt template, then define your stages, such as Qualification, Proposal, Negotiation, and Closed Won.' },
      { name: 'Add your first deal', text: 'Create a deal record with company, contact, value, and priority. Use AI to generate a description in seconds.' },
      { name: 'Move deals through stages', text: 'Drag deals across your Kanban board, or update the stage from the list view as opportunities progress.' },
      { name: 'Track activity and follow up', text: 'Log calls and meetings, add notes, and let AI summarize deal history so nothing falls through the cracks.' },
    ],
    mockupKeys: ['pipeline', 'dealDetail', 'dealActivity', 'dealFiles'],
    mockupData: {
      pipeline: {
        title: 'Pipeline',
        cols: [
          {
            name: 'Qualification', count: 2, total: '$4,800 potential',
            dot: '#8B5CF6', bar: '#8B5CF6',
            cards: [
              { temp: 'Warm', tBg: '#FEF3C7', tCol: '#92400E', name: 'Website Redesign for FreshStart', initial: 'A', person: 'Alex Chen', amount: '$2,400' },
              { temp: 'Cold', tBg: '#F1F5F9', tCol: '#475569', name: 'SEO Retainer for Nolan Co', initial: 'J', person: 'Jamie Nolan', amount: '$2,400' },
            ],
          },
          {
            name: 'Proposal Sent', count: 2, total: '$7,800 potential',
            dot: '#3B82F6', bar: '#3B82F6',
            cards: [
              { temp: 'Hot', tBg: '#FEE2E2', tCol: '#991B1B', name: 'Brand Identity for Priya Health', initial: 'P', person: 'Priya Sharma', amount: '$3,600', highlight: true },
              { temp: 'Hot', tBg: '#FEE2E2', tCol: '#991B1B', name: 'Ad Campaign for Rivera Group', initial: 'L', person: 'Lucas Rivera', amount: '$4,200' },
            ],
          },
          {
            name: 'Closed Won', count: 2, total: '$6,400 contracted',
            dot: '#1DB894', bar: '#1DB894',
            cards: [
              { temp: 'Won', tBg: '#F0FAF7', tCol: '#065F46', name: 'Content Strategy for MillerCo', initial: 'T', person: 'Tom Miller', amount: '$2,400' },
              { temp: 'Won', tBg: '#F0FAF7', tCol: '#065F46', name: 'PPC Campaign for DanielBrand', initial: 'D', person: 'Daniel Wei', amount: '$4,000' },
            ],
          },
        ],
      },
    },
    stats: [
      { value: '3x', label: 'faster deal closing with a visual deals board' },
      { value: '100%', label: 'deal visibility across the whole team' },
      { value: '60%', label: 'more deals closed with timely follow-ups' },
      { value: '100%', label: 'team alignment on who owns what deal' },
    ],
    extraFeatures: [
      {
        title: 'Deals Management',
        bullets: [
          'Kanban board and list view for flexible deal management',
          'Complete history of all deal activities and details',
          'Hot, warm, cold badges for prioritization',
          'Generate descriptions and tasks with AI',
        ],
      },
      {
        title: 'Team & Collaboration',
        bullets: [
          'Schedule meetings and calls directly from deals',
          'Assign multiple team members to a deal',
          'Upload files or connect Google Drive',
          'Rich-text notes with attachments',
        ],
      },
    ],
    faqs: [
      { q: 'What is the Deals feature?', a: 'Deals is a visual deal-tracking system that helps you manage opportunities from first contact to closed won. You can create custom stages, track deal values, assign team members, and manage all activities in one place.' },
      { q: 'Can I create multiple deal boards for different workflows?', a: 'Yes. You can create unlimited deal boards for different sales processes, project types, or teams. Each deal board can have its own custom stages and settings.' },
      { q: 'What AI features are included in Deals?', a: 'Taskip’s AI helps you write deal descriptions, generate task lists from deal context, and provides smart summaries of deal activity, saving hours of manual work while keeping your deals well-documented.' },
      { q: 'How does team collaboration work on deals?', a: 'You can assign multiple team members to any deal, track who did what in the timeline, share notes and files, and coordinate activities. Everyone stays aligned with complete visibility into deal progress.' },
      { q: 'Can I attach files from Google Drive to a deal?', a: 'Yes. You can upload files directly, connect your Google Drive to attach files, or add external links. All files are organized per deal for easy access.' },
    ],
  },
  {
    slug: 'invoicing-software',
    updatedAt: '2026-08-12',
    name: 'Invoices',
    category: 'Sales & CRM',
    related: ['quotation-software', 'sales-pipeline', 'e-signatures', 'reporting-analytics', 'project-budget-approval'],
    seoTitle: 'Invoicing Software for Agencies: 6 Payment Gateways | Taskip',
    metaDescription: 'Invoicing software for agencies & freelancers: get paid via Stripe, PayPal & 4 more gateways, recurring or partial billing. 7 templates, multi-currency.',
    definition: 'Taskip Invoices is a professional invoicing tool that helps agencies and freelancers create, send, and track invoices. It includes custom branding, multiple templates, automatic tax and discount calculations, online payments, and real-time payment status, all inside the same workspace as your clients, projects, and deals.',
    authorityLink: { label: 'Learn about invoices on Wikipedia', url: 'https://en.wikipedia.org/wiki/Invoice' },
    hero: {
      headline: 'Get Paid Faster with Professional Invoicing Software',
      sub: 'Create branded invoices with customizable templates, online payments, recurring billing, and real-time payment tracking.',
    },
    intro: {
      heading: 'Send Invoices, Get Paid, Grow Your Business',
      text: 'Turn an accepted quote into an invoice in one click, then get paid on time, without spreadsheet formulas or chasing payments by email. Every invoice stays linked to the client, project, and deal it came from.',
    },
    contextualLinks: [
      { term: 'quote', slug: 'quotation-software' },
      { term: 'client', slug: 'client-portal' },
      { term: 'project', slug: 'project-management' },
      { term: 'deal', slug: 'sales-pipeline' },
    ],
    comparisonRows: [
      { aspect: 'Creating invoices', without: 'Formatting in Word or Excel, different every time', with: 'Branded templates with automatic tax and discount calculations' },
      { aspect: 'Getting paid', without: 'Manual bank transfers and payment chasing', with: 'Card and bank transfer payments online, one click' },
      { aspect: 'Status tracking', without: 'No idea what\'s paid, pending, or overdue', with: 'Real-time payment status dashboard' },
    ],
    featureSections: [
      {
        title: 'Publish & Send Invoices in One Click',
        desc: 'Every invoice gets its own secure public link. Share the URL or email it to your client in one click, no PDF attachments, no back-and-forth.',
        bullets: [
          'Each invoice publishes to a secure public URL',
          'Send to the client with a single click',
          'Clients open, review & pay straight from the link',
          'No login required for clients to view or pay',
        ],
      },
      {
        title: 'Send With Your Own Branded Email Template',
        desc: 'Customise the email that carries each invoice. Match your brand, add a personal note, and reuse saved templates for every send.',
        bullets: [
          'Fully customisable invoice email template',
          'Add your logo, brand colors & message',
          'Save and reuse templates across clients',
          'Preview exactly what the client receives',
        ],
      },
      {
        title: 'Flexible Payments, Partial & Recurring',
        desc: 'Let clients pay in full, split into instalments, or bill on a recurring schedule. Ideal for deposits, milestone billing, and retainer clients.',
        bullets: [
          'Accept partial payments and deposits',
          'Split a large invoice into instalments',
          'Set up recurring invoices for retainers',
          'Auto-bill on a weekly, monthly, or custom cycle',
        ],
      },
      {
        title: 'Get Paid Through Any Gateway',
        desc: 'Connect the payment gateway your clients already use, not the one processor a single-gateway tool locks you into. Taskip supports six major providers plus a manual option, so you can collect payments anywhere, any way.',
        bullets: [
          'Every client picks their own gateway, most invoicing tools force one processor on everyone',
          'PayPal, Stripe, Razorpay, Mollie, Paytm & FastSpring',
          'Manual payment: add your own instructions and verify offline payments yourself',
          'Online payments auto-marked as received on your dashboard',
          'Secure, PCI-compliant processing with local & international coverage',
        ],
      },
      {
        title: 'Choose From Multiple Invoice Templates',
        desc: 'Pick from 7 professionally designed invoice templates. Set your theme color and currency to match your brand, switch anytime, no re-entering data.',
        bullets: [
          '7 professionally designed templates to choose from',
          'Set theme color and currency per invoice',
          'Switch layouts without re-entering data',
          'Preview before you send',
        ],
      },
    ],
    mockupKeys: ['invoicePublish', 'invoiceEmail', 'invoicePayments', 'invoiceGateways', 'invoiceTemplates'],
    mockupData: {
      billing: {
        invoices: [
          { id: 'INV-104', name: 'Website Redesign for FreshStart', amount: '$2,400', status: 'Paid', sBg: '#F0FAF7', sCol: '#1DB894' },
          { id: 'INV-105', name: 'Brand Identity for Priya Health', amount: '$3,600', status: 'Pending', sBg: '#FFF7ED', sCol: '#F97316' },
          { id: 'INV-106', name: 'SEO Retainer for Nolan Co', amount: '$1,200', status: 'Overdue', sBg: '#FEF2F2', sCol: '#DC2626' },
        ],
        outstanding: '$4,800',
      },
    },
    stats: [
      { value: '2x', label: 'faster payments with online checkout' },
      { value: '85%', label: 'of invoices paid within 7 days' },
      { value: '8hrs', label: 'saved per month on billing admin' },
      { value: '0', label: 'calculation errors, taxes & discounts automated' },
    ],
    extraFeatures: [
      {
        title: 'Invoice Creation',
        bullets: [
          'Line items, taxes & discounts with automatic calculations',
          'Multiple professionally designed templates',
          'Custom branding, logo, theme colors, signature',
          'Convert accepted quotes to invoices in one click',
        ],
      },
      {
        title: 'Payments & Tracking',
        bullets: [
          'Accept card and bank transfer payments online',
          'Real-time payment status, paid, pending, overdue',
          'Multi-currency invoicing with automatic tax adjustment',
          'Download as PDF, print, or share via payment link',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Invoices?', a: 'Taskip Invoices is a professional invoicing tool that helps you create, send, and track invoices. It includes custom branding, templates, automatic calculations, online payments, and real-time payment tracking.' },
      { q: 'Can I accept online payments?', a: 'Yes. Clients can pay your invoices online via credit card, debit card, or bank transfer. Payments are processed securely and automatically marked as received in your dashboard.' },
      { q: 'Can I customize invoices with my branding?', a: 'Yes. Upload your company logo, choose custom theme colors, add your digital signature, and pick from multiple templates. Every invoice looks professionally branded.' },
      { q: 'How do I send invoices to clients?', a: 'You can send invoices directly via email from Taskip, generate a shareable payment link, or download as PDF to send manually. You can also print invoices if needed.' },
      { q: 'Can I convert quotes to invoices?', a: 'Yes. If you’ve created a quotation in Taskip, you can convert it to an invoice with one click when the client accepts. All line items and details transfer automatically.' },
      { q: 'Can I invoice for extra hours before the work is done?', a: 'Yes, when a project reaches its hours or money budget. The team asks the client for more, and if the workspace owner has allowed invoice first, an invoice is sent when the client approves and work continues once it is paid. Invoice first needs a billing contact and an hourly rate. See [Budget Approval](/features/project-budget-approval/).' },
      { q: 'Does it support multiple currencies?', a: 'Yes. Taskip supports multiple currencies, so you can invoice international clients in their preferred currency. Tax calculations adjust automatically based on your settings.' },
      { q: 'Which payment gateways does Taskip support?', a: 'Taskip supports six online payment gateways, PayPal, Stripe, Razorpay, Mollie, Paytm, and FastSpring, plus a manual payment option. With manual payment you add your own instructions (such as bank transfer details) and verify offline payments yourself once received.' },
      { q: 'Does Taskip support recurring and partial payments?', a: 'Yes. You can set invoices to recur automatically on a weekly, monthly, or custom cycle, ideal for retainers. You can also accept partial payments, letting clients pay a deposit or split a large invoice into instalments with the balance due later.' },
      { q: 'How many invoice templates does Taskip offer?', a: 'Taskip includes seven professionally designed invoice templates. You can set a theme color and currency per invoice to match your brand, preview exactly what the client sees, and switch layouts anytime without re-entering any data.' },
      { q: 'Can I share an invoice with a public link?', a: 'Yes. Every invoice publishes to its own secure public URL. You can copy the link or send it to your client in one click, no PDF attachments needed. Clients open, review, and pay directly from the link without logging in.' },
    ],
  },
  {
    slug: 'lead-management',
    updatedAt: '2026-08-12',
    name: 'Leads',
    category: 'Sales & CRM',
    related: ['sales-pipeline', 'whatsapp', 'email-management', 'workflow-automation'],
    seoTitle: 'Lead Management Software for Agencies & Freelancers | Taskip',
    metaDescription: 'Capture, track & convert leads with Taskip’s CRM, featuring email, SMS & WhatsApp outreach, activity timeline, meeting scheduling, and one-click conversion.',
    definition: 'Taskip Leads is a CRM built for agencies and freelancers to capture, track, and nurture prospects from first contact to signed client. Every lead gets a complete profile, contact info, activity timeline, files, and scheduled meetings, with one-click conversion to a client when they’re ready, no re-entering data.',
    authorityLink: { label: 'Learn about lead generation on Wikipedia', url: 'https://en.wikipedia.org/wiki/Lead_generation' },
    hero: {
      headline: 'Lead Management That Turns Every Lead Into a Loyal Client',
      sub: 'Capture, organize, and nurture leads with custom pipelines, activity tracking, and automated follow-ups from one CRM.',
    },
    intro: {
      heading: 'From Lead to Client in 4 Simple Steps',
      text: 'Reach out by email or WhatsApp straight from the lead profile, move qualified leads into your pipeline, and convert to a client in one click, no more scattered spreadsheets.',
    },
    contextualLinks: [
      { term: 'email', slug: 'email-management' },
      { term: 'WhatsApp', slug: 'whatsapp' },
      { term: 'pipeline', slug: 'sales-pipeline' },
    ],
    comparisonRows: [
      { aspect: 'Capturing leads', without: 'Contact info scattered across emails and sticky notes', with: 'Every lead in one CRM profile with custom fields' },
      { aspect: 'Follow-ups', without: 'Hot leads go cold, no reminders', with: 'Visual timeline with scheduled meetings and calls' },
      { aspect: 'Converting', without: 'Re-entering all info when a lead becomes a client', with: 'One-click conversion, all history carries over' },
    ],
    featureSections: [
      {
        title: 'Capture Leads With Complete Information',
        desc: 'Add leads manually or import from spreadsheets. Store all contact information, company details, and custom fields in one organized profile.',
        bullets: [
          'Complete contact & company information',
          'Custom fields for your workflow',
          'Lead source tracking',
          'Bulk import from CSV',
        ],
      },
      {
        title: 'Track Every Interaction in a Visual Timeline',
        desc: 'See the complete history of every lead, including calls, meetings, notes, and file uploads, plus every email, SMS, and WhatsApp message, logged automatically. Never forget what was discussed or promised.',
        bullets: [
          'Email, SMS & WhatsApp messages logged to the timeline automatically',
          'Complete activity timeline',
          'Visual status indicators',
          'Team collaboration history',
          'Filter by activity type',
        ],
      },
      {
        title: 'Schedule Meetings & Calls Right From the Lead',
        desc: 'Book calls and meetings, set reminders, invite participants, and assign priorities, all without leaving the lead profile.',
        bullets: [
          'Built-in meeting scheduler',
          'Call scheduling with reminders',
          'Invite team members & participants',
          'Priority levels for activities',
        ],
      },
      {
        title: 'Convert Leads to Clients Instantly',
        desc: 'When a lead is ready, convert them to a client with one click. All history, notes, and files transfer automatically, no re-entry needed.',
        bullets: [
          'One-click conversion',
          'All history transfers automatically',
          'Notes & files preserved',
          'No data re-entry needed',
        ],
      },
    ],
    mockupKeys: ['leadCapture', 'leadTimeline', 'leadSchedule', 'leadConvert'],
    stats: [
      { value: '42%', label: 'higher conversion rate' },
      { value: '60%', label: 'faster follow-up time' },
      { value: '0', label: 'leads lost to scattered spreadsheets' },
      { value: '12hrs', label: 'saved per week on lead admin' },
    ],
    extraFeatures: [
      {
        title: 'Lead Profiles & Tracking',
        bullets: [
          'Complete contact & company info in one place',
          'Visual activity timeline of every interaction',
          'Lead scoring to prioritize by potential',
          'Custom fields for your workflow',
        ],
      },
      {
        title: 'Scheduling & Conversion',
        bullets: [
          'Book calls & meetings with reminders',
          'Invite team members & participants',
          'Upload files or connect Google Drive',
          'One-click lead-to-client conversion',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Lead Management?', a: 'Taskip Lead Management is a CRM that helps you capture, track, nurture, and convert leads into clients, all in one intuitive dashboard.' },
      { q: 'Can I track all interactions with a lead?', a: 'Yes. Taskip logs calls, meetings, notes, and file uploads in a visual timeline for easy tracking and team collaboration.' },
      { q: 'Can I schedule meetings and calls within Taskip?', a: 'Yes. Built-in scheduling lets you book calls and meetings, set reminders, invite participants, and assign priorities in one place.' },
      { q: 'How do I manage files and documents for a lead?', a: 'Upload proposals, contracts, and other files directly to a lead. Connect Google Drive or add links, everything stays centralized and secure.' },
      { q: 'How do I convert a lead into a client?', a: 'Qualified leads are converted into clients in one click. All history and notes transfer automatically with no re-entry needed.' },
      { q: 'Can I email, text, or WhatsApp a lead from Taskip?', a: 'Yes. You can reach leads over email, SMS, and WhatsApp directly from their profile, and every message is logged automatically to the lead’s activity timeline alongside calls and meetings, so your whole team sees the full conversation history in one place.' },
      { q: 'Can I import my existing leads into Taskip?', a: 'Yes. Add leads manually or bulk-import them from a CSV or spreadsheet. Each lead gets a complete profile with contact details, company info, custom fields, and lead-source tracking, so nothing is lost when you move your pipeline into Taskip.' },
    ],
  },
  {
    slug: 'quotation-software',
    updatedAt: '2026-10-15',
    name: 'Quotations',
    category: 'Sales & CRM',
    related: ['sales-pipeline', 'invoicing-software', 'e-signatures', 'client-portal'],
    extraSections: [
      {
        heading: 'Free Quotation Templates and Tools',
        intro: 'Not ready for quotation software yet? Start with a free template or the online generator, then move to Taskip when you send quotes every week.',
        items: [
          { title: 'Quotation templates', text: 'Standard, service, freelance, GST and construction [quotation templates](/templates/quotation-template/) in Word, Excel and PDF, plus a filled sample.' },
          { title: 'Quotation format in Word', text: 'Editable .docx files with the full [quotation format in Word](/templates/quotation-template/word/), ready to fill in and save as PDF.' },
          { title: 'Free quotation generator', text: 'Build and download a quote online with the [free quotation generator](/tools/free-quotation-generator/), no signup needed.' },
          { title: 'Service quotation formats', text: 'Project, hourly, retainer and AMC [service quotation formats](/templates/service-quotation-format/) with a filled GST sample.' },
        ],
      },
    ],
    seoTitle: 'Quotation Software: Quote to Invoice in One Click | Taskip',
    metaDescription: 'Quotation software for agencies & freelancers: send branded quotes, collect e-signatures, convert accepted quotes to invoices in one click. Multi-currency.',
    definition: 'Taskip Quotations lets agencies and freelancers generate branded, professional quotes in minutes and convert accepted quotes into invoices with a single click. Templates, automatic tax and discount calculations, and a public shareable link replace unprofessional Word-doc quotes and manual re-entry into invoicing.',
    authorityLink: { label: 'Learn about requests for quotation on Wikipedia', url: 'https://en.wikipedia.org/wiki/Request_for_quotation' },
    hero: {
      headline: 'Professional Quotation Software That Wins Clients',
      sub: 'Create professional quotations with reusable templates, flexible pricing, and one-click conversion to invoices after approval.',
    },
    intro: {
      heading: 'Create Stunning Quotes, Close More Deals',
      text: 'Close the deal, then make it official. Quotes that win over every client, one click to add a signature, and one click to convert to an invoice, no more ugly Word documents or manual re-creation.',
    },
    contextualLinks: [
      { term: 'deal', slug: 'sales-pipeline' },
      { term: 'client', slug: 'client-portal' },
      { term: 'signature', slug: 'e-signatures' },
      { term: 'invoice', slug: 'invoicing-software' },
    ],
    comparisonRows: [
      { aspect: 'Creating quotes', without: 'Ugly Word documents, hours of formatting', with: '9+ branded templates with automatic calculations' },
      { aspect: 'Sending', without: 'Email attachments with no view tracking', with: 'Shareable link with read receipts' },
      { aspect: 'Closing', without: 'Re-creating the invoice from scratch after acceptance', with: 'One-click quote-to-invoice conversion' },
    ],
    featureSections: [
      {
        title: 'Manage All Your Quotations in One Place',
        desc: 'See all your quotes at a glance. Filter by date, status, or client, know exactly which quotes are pending, sent, or need follow-up.',
        bullets: [
          'Single dashboard for every quote',
          'Filter by date, status, or client',
          'Status tracking, pending, sent, accepted',
          'View tracking when clients open a quote',
        ],
      },
      {
        title: 'Build Professional Quotes in Minutes',
        desc: 'Create detailed quotations with line items, quantities, rates, taxes, and discounts. Automatic calculations eliminate errors and save time.',
        bullets: [
          'Line items, quantities & rates',
          'Automatic tax and discount calculations',
          'Multi-currency support for international clients',
          'Duplicate quotes for similar projects',
        ],
      },
      {
        title: 'Make Every Quote Look Like Your Brand',
        desc: 'Upload your logo, choose theme colors, and add your signature. Quotes that reinforce your professional identity with every send.',
        bullets: [
          'Upload your logo and set brand colors',
          'Add a digital signature',
          '9+ professionally designed templates',
          'Preview exactly what the client will see',
        ],
      },
      {
        title: 'Convert Accepted Quotes to Invoices Instantly',
        desc: 'When your client says yes, convert the quotation to an invoice with one click. All line items, pricing, and client details transfer automatically.',
        bullets: [
          'One-click quote-to-invoice conversion',
          'All line items & pricing transfer automatically',
          'Share via email, PDF, or public link',
          'No manual re-entry into invoicing',
        ],
      },
    ],
    mockupKeys: ['quoteList', 'quoteEditor', 'quoteTemplates', 'quoteConvert'],
    mockupData: {
      billing: {
        invoices: [
          { id: 'QT-021', name: 'Brand Identity for Priya Health', amount: '$3,600', status: 'Sent', sBg: '#EFF6FF', sCol: '#1D4ED8' },
          { id: 'QT-022', name: 'SEO Retainer for Nolan Co', amount: '$2,400', status: 'Accepted', sBg: '#F0FAF7', sCol: '#1DB894' },
          { id: 'QT-023', name: 'Website Redesign for FreshStart', amount: '$4,800', status: 'Pending', sBg: '#FFF7ED', sCol: '#F97316' },
        ],
        outstanding: '$7,200',
      },
    },
    stats: [
      { value: '58%', label: 'higher quote acceptance rate' },
      { value: '3hrs', label: 'saved per day on quote creation' },
      { value: '80%', label: 'faster quote creation' },
      { value: '0', label: 'calculation errors, taxes & discounts automated' },
    ],
    extraFeatures: [
      {
        title: 'Branding & Templates',
        bullets: [
          'Upload logo & custom theme colors',
          '9+ professionally designed templates',
          'Digital signature for authenticity',
          'Duplicate quotes for similar projects',
        ],
      },
      {
        title: 'Pricing & Conversion',
        bullets: [
          'Automatic tax & discount calculations',
          'Multi-currency support for international clients',
          'Public shareable URL with view tracking',
          'Convert accepted quotes to invoices in one click',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Quotations?', a: 'Taskip Quotations is a professional quoting tool that helps you create, customize, and send beautiful quotes to clients. It includes templates, custom branding, automatic calculations, and one-click invoice conversion.' },
      { q: 'Can I add my own branding to quotes?', a: 'Yes. You can upload your company logo, choose custom theme colors, and add your digital signature. Every quote looks like it came directly from your brand.' },
      { q: 'How many templates are available?', a: 'Taskip includes 9+ professionally designed quotation templates. Each template can be customized with your branding, and you can switch templates at any time.' },
      { q: 'Can I convert a quote to an invoice?', a: 'Yes. When a client accepts your quote, you can convert it to an invoice with one click. All line items, pricing, and client details transfer automatically.' },
      { q: 'How do I send quotes to clients?', a: 'You can send directly via email, generate a shareable public URL, or download as PDF to attach manually. You can also print quotes if needed.' },
      { q: 'Does it support multiple currencies?', a: 'Yes. Taskip supports multiple currencies, so you can create quotes for international clients in their preferred currency. Tax calculations adjust automatically.' },
      { q: 'Can I track when a client opens my quote?', a: 'Yes. When you share a quote by public link, Taskip records when the client opens it and how many times, so you know exactly when to follow up. Statuses update from sent to accepted as the client responds, right on your quotations dashboard.' },
      { q: 'Can I set an expiry or validity date on a quote?', a: 'Yes. Every quotation has a “Valid Until” date, so clients see how long your pricing stands. This creates gentle urgency to accept, and expired quotes are clearly marked so you can follow up or reissue them in a click.' },
    ],
  },
  {
    slug: 'service-catalog',
    updatedAt: '2026-08-12',
    name: 'Service Catalog',
    category: 'Client Delivery',
    related: ['quotation-software', 'client-portal', 'project-management', 'workflow-automation'],
    seoTitle: 'Service Catalog Software for Agencies & Freelancers | Taskip',
    metaDescription: 'Turn your services into sellable products with tiered packages, custom intake forms, and 24/7 client checkout, no sales calls needed.',
    definition: 'Taskip’s Service Catalog turns your agency’s services into sellable products with their own page, featuring tiered pricing, a custom intake form, and instant checkout. Clients browse, self-select a package, and pay, while the intake form collects everything you need to start work with full context, no discovery call required.',
    authorityLink: { label: 'Learn about service catalogs on Wikipedia', url: 'https://en.wikipedia.org/wiki/Service_catalog' },
    hero: {
      headline: 'A Service Catalog That Turns Your Services Into Sellable Products',
      sub: 'Publish branded service pages with customizable packages, intake forms, and online ordering to simplify client onboarding.',
    },
    intro: {
      heading: 'From Idea to First Sale in 4 Simple Steps',
      text: 'The moment a client orders, Taskip auto-creates the project, generates the invoice, sends a portal invite, and kicks off the right automation workflow, no manual setup, no back-and-forth emails.',
    },
    contextualLinks: [
      { term: 'project', slug: 'project-management' },
      { term: 'invoice', slug: 'invoicing-software' },
      { term: 'portal', slug: 'client-portal' },
      { term: 'workflow', slug: 'workflow-automation' },
    ],
    comparisonRows: [
      { aspect: 'Selling', without: 'Custom proposals written from scratch for every lead', with: 'One service page, published once, sold repeatedly' },
      { aspect: 'Scoping', without: 'Back-and-forth emails to clarify requirements', with: 'Custom intake form collects everything upfront' },
      { aspect: 'Payment', without: 'Manual invoicing after a verbal agreement', with: 'Instant checkout, client pays on the spot' },
      { aspect: 'Onboarding', without: 'Manually create the project, invoice, and portal login', with: 'Project, invoice, and portal invite auto-created on order' },
    ],
    featureSections: [
      {
        title: 'Build Tiered Packages That Sell Themselves',
        desc: 'Create Basic, Standard, and Premium tiers with clear pricing and inclusions so clients can choose the best value without a call.',
        bullets: [
          'One-time or subscription-based pricing',
          'Unlimited packages per service',
          'Clear feature checklist per tier',
          'Cover image and detailed description',
        ],
      },
      {
        title: 'Collect Everything You Need Before Work Begins',
        desc: 'Custom intake forms collect all requirements upfront, so every project starts with clarity, no back-and-forth emails.',
        bullets: [
          '13+ field types, text, dropdowns, file uploads, and more',
          'Required fields and drag-and-drop reordering',
          'Requirements attached directly to the order',
          'Projects start automatically with full context',
        ],
      },
      {
        title: 'Present Your Services With Portfolio-Quality Showcases',
        desc: 'Add cover images, descriptions, FAQs, and past-work portfolios to each service so clients trust you before they buy.',
        bullets: [
          'Portfolio section with project examples',
          'FAQs answer objections before they book',
          'Mobile-optimized service pages',
          'Share a single link, embed or send in proposals',
        ],
      },
      {
        title: 'Get Paid the Moment a Client Orders',
        desc: 'Clients pay through secure checkout via Stripe, PayPal, or bank transfer, full or partial payments accepted.',
        bullets: [
          'Stripe, PayPal, or bank transfer checkout',
          'Full or partial payment options',
          'Draft services until they’re ready to publish',
          'Service analytics, best sellers, conversion rate',
        ],
      },
      {
        title: 'Automate Client Onboarding From the First Order',
        desc: 'The moment a client pays, Taskip kicks off everything, no manual setup. A project is created, an invoice is issued, and the client is invited to their portal automatically.',
        bullets: [
          'Auto-create the project with intake answers attached',
          'Auto-generate and send the invoice for the package',
          'Instantly invite the client to their branded portal',
          'Notify the assigned owner and collaborators',
        ],
      },
    ],
    mockupKeys: ['servicePackages', 'serviceIntake', 'serviceShowcase', 'serviceCheckout', 'workflow'],
    stats: [
      { value: '3x', label: 'faster client onboarding' },
      { value: '60%', label: 'less back-and-forth before work starts' },
      { value: '24/7', label: 'clients can order anytime, no sales call' },
      { value: '100%', label: 'secure payment on every order' },
    ],
    extraFeatures: [
      {
        title: 'Service Presentation',
        bullets: [
          'Portfolio image galleries per service',
          'Recurring/subscription billing for retainers',
          'Draft & publish workflow, archive old services',
          'Mobile-optimized browsing and checkout',
        ],
      },
      {
        title: 'Sales & Analytics',
        bullets: [
          'Service analytics, best sellers, conversion rate',
          'Share via single link, embed on your website',
          'Custom intake forms with 13+ field types',
          'Full or partial secure payments',
        ],
      },
    ],
    faqs: [
      { q: 'What is a service catalog?', a: 'A service catalog is a centralized page where an agency showcases every service it sells with clear pricing, tiered packages, delivery timelines, FAQs, and instant checkout. Clients browse the catalog, self-select the package that fits, and order 24/7, no proposal, sales call, or back-and-forth email required to buy.' },
      { q: 'How do I create a service catalog in Taskip?', a: 'Creating a service catalog takes four steps and only a few minutes. First, add a service with a name, description, cover image, and price. Second, build tiered packages (Basic, Standard, Premium) with inclusions and delivery times. Third, add an intake form, FAQs, and portfolio, then set automations. Fourth, publish. Your service page gets a shareable link clients can order from immediately.' },
      { q: 'What is a service intake form?', a: 'A service intake form is a custom questionnaire attached to a service that collects everything you need before work begins, project goals, budget, brand assets, and timelines. Taskip’s builder offers 13+ field types (text, dropdowns, checkboxes, file uploads), required fields, and drag-and-drop ordering. Answers attach directly to the order, so every project starts with full context and no discovery call.' },
      { q: 'Can clients order and pay without creating an account?', a: 'Yes. Clients can browse a published service, choose a package, fill out the intake form, and pay through secure checkout without signing up first. After payment, Taskip automatically invites them to their branded client portal, so the account is created for them as part of onboarding.' },
      { q: 'Does Taskip automate client onboarding after an order?', a: 'Yes. The moment a client pays, Taskip runs onboarding automatically, it creates the project with the intake-form answers attached, generates and sends the first invoice, invites the client to their branded portal, and notifies the assigned owner and team. The whole handoff happens in seconds with zero manual setup.' },
      { q: 'Can I sell one-time and subscription services?', a: 'Yes. You can offer one-time services or recurring subscription plans with flexible billing, and choose whether new subscriptions create orders with or without existing tasks. Packages are unlimited per service, so a single catalog can mix project work and monthly retainers.' },
      { q: 'How does package-based pricing work?', a: 'You can create multiple service packages, for example Basic, Standard, and Premium, each with its own custom pricing, delivery timeline, number of revisions, and feature checklist. There is no limit on packages per service, so clients can compare tiers side by side and self-select the best value without a sales call.' },
      { q: 'What payment options are supported?', a: 'Clients can pay using Stripe, PayPal, or bank transfer, and you can accept full or partial payments on any order. Taskip also lets clients upload payment receipts and add payment notes for manual methods, so every transaction stays tracked against the order and its auto-generated invoice.' },
    ],
  },
  {
    slug: 'client-portal',
    name: 'Client Portal',
    category: 'Client Delivery',
    related: ['service-catalog', 'invoicing-software', 'e-signatures', 'embed-widgets', 'project-budget-approval'],
    eyebrow: 'Client Portal · White-label · Unlimited clients',
    updatedAt: '2026-11-14',
    relatedComparisons: ['taskip-vs-suitedash', 'taskip-vs-wayfront', 'taskip-vs-manyrequests', 'taskip-vs-agencyhandy'],
    seoTitle: 'White-Label Client Portal Software | Taskip',
    metaDescription: 'White-label client portal software: projects, files, invoices, e-sign and chat on your own domain, with unlimited client accounts. Free plan available.',
    definition: 'Taskip’s Client Portal is a fully white-labeled hub where clients track project progress, message your team, view and pay invoices, and approve deliverables, all under your own logo, colors, and custom domain, with no Taskip branding visible on the Growing Agency plan and up. Clients log in through a secure link with zero setup on their end, and a single portal scales to unlimited client accounts.',
    hero: {
      headline: 'Client Portal Software Your Clients Will Actually Use',
      sub: 'A secure, white-label client portal for agencies and freelancers. Each client gets one login for projects, files, invoices, approvals and messages, on your own domain.',
    },
    intro: {
      heading: 'Turn Chaos Into Clarity in 4 Simple Steps',
      text: 'After a client orders from your service catalog, they land in one branded portal to pay an invoice and add a signature to approve deliverables, matching every embed across your site under the same brand.',
    },
    contextualLinks: [
      { term: 'service catalog', slug: 'service-catalog' },
      { term: 'invoice', slug: 'invoicing-software' },
      { term: 'signature', slug: 'e-signatures' },
      { term: 'embed', slug: 'embed-widgets' },
    ],
    comparisonRows: [
      { aspect: 'Status updates', without: '\'Can you email me an update?\' every few days', with: 'Real-time project status clients check themselves' },
      { aspect: 'Files', without: 'Digging through email threads for attachments', with: 'Every file organized by project, one click away' },
      { aspect: 'Branding', without: 'Generic tools with someone else\'s logo', with: 'Fully white-labeled, your logo, colors, domain' },
      { aspect: 'Approvals', without: 'Sign-off buried in email replies and chat screenshots', with: 'One-click approvals on each deliverable, with a timestamped record' },
      { aspect: 'Payments', without: 'Chasing invoices by email and waiting on bank transfers', with: 'Clients view and pay invoices online by card, PayPal or bank transfer' },
    ],
    featureSections: [
      {
        title: 'Clients Track Project Progress Without Asking',
        desc: 'No more “where are we at” emails. Clients log in to see real-time status, upcoming milestones, and completed tasks, automatically updated.',
        bullets: [
          'Live project status and progress tracking',
          'Milestone and deadline visibility',
          'Task completion updates in real time',
          'Custom status labels for your workflow',
        ],
      },
      {
        title: 'All Communication in One Place, No More Email Threads',
        desc: 'Clients message you directly in the portal, with full conversation history and context always available.',
        bullets: [
          'Real-time chat with instant notifications',
          'Reply via email, messages sync to the portal',
          'Full conversation history, searchable',
          'Team-wide visibility for multi-stakeholder accounts',
        ],
      },
      {
        title: 'Clients View & Pay Invoices, Right in the Portal',
        desc: 'No more chasing payments. Clients see all invoices, payment history, and outstanding balances, and pay in one click.',
        bullets: [
          'View all invoices and payment history',
          'Pay online with card or bank transfer',
          'Download invoices as PDF',
          'See outstanding balance at a glance',
        ],
      },
      {
        title: 'Your Brand, Your Domain, No Taskip Branding',
        desc: 'Custom domain, your logo everywhere, brand colors, and emails from your domain. Unlike client-portal tools that keep clients on someone else\'s domain, your clients never see any URL but your own.',
        bullets: [
          'Custom domain (portal.youragency.com), not a customized URL slug on someone else\'s domain',
          'Your logo, colors, and custom favicon',
          'Emails sent from your own domain',
          'Taskip branding removed (included on Growing Agency and Agency Pro, add-on on Freelancer and Startup Team)',
        ],
      },
    ],
    mockupKeys: ['clientPortal', 'discussion', 'clientPortalInvoicePaid', 'clientPortalBranding'],
    stats: [],
    extraFeatures: [
      {
        title: 'Client Experience',
        bullets: [
          'Personal dashboard, projects, activity, invoices at a glance',
          'Full activity timeline, zero confusion',
          'Instant notifications on updates, files, and approvals',
          'One-click approval workflow with feedback threads',
        ],
      },
      {
        title: 'Control & Scale',
        bullets: [
          'Role-based permissions for what clients can view and do',
          'Unlimited clients, scales with your business',
          'Meeting scheduling and document signing built in',
          'Global search across all clients instantly',
        ],
      },
    ],
    screenshots: [
      { src: '/images/client-portal/client-portal-dashboard.webp', alt: 'Taskip client portal dashboard showing projects, tickets and invoices for a client', width: 1568, height: 688, caption: 'The client dashboard: balance, projects, files, tickets and invoices at a glance.' },
      { src: '/images/client-portal/client-portal-project-board.webp', alt: 'Client portal project board with tasks grouped by stage and assigned team members', width: 1568, height: 688, caption: 'A project board where clients follow task progress without asking for updates.' },
      { src: '/images/client-portal/client-portal-invoice-payment.webp', alt: 'Client paying an invoice with Stripe inside the Taskip client portal', width: 1568, height: 688, caption: 'An invoice page where clients pay online with Stripe.' },
      { src: '/images/client-portal/client-portal-custom-domain.webp', alt: 'Custom domain settings for a white-label client portal', width: 1568, height: 643, caption: 'Custom domain settings: serve the portal from your own domain.' },
      { src: '/images/client-portal/client-portal-menu-visibility.webp', alt: 'Client portal menu visibility settings choosing which modules clients see in the sidebar', width: 1158, height: 578, caption: 'Menu visibility: choose which modules appear in the portal sidebar for clients.' },
    ],
    extraSections: [
      {
        heading: 'Client Portal Security and Permissions',
        intro: 'A client portal holds contracts, invoices and project files, so access control matters. This is what Taskip does today.',
        items: [
          { title: 'Each client sees only their own work', text: 'Clients log in to a personal dashboard that shows only their own projects, files and invoices. Other clients and your internal work stay hidden.' },
          { title: 'Role-based client permissions', text: 'The Client role controls what clients can view and do in each module, such as invoices, tasks and tickets. Changes apply to every client at once.' },
          { title: 'Encrypted and backed up', text: 'Data is encrypted in transit and at rest, protected with role-based access controls, and backed up regularly.' },
          { title: 'GDPR compliance with EU data hosting', text: 'Taskip is GDPR compliant and offers EU data hosting. Read the details on our [GDPR compliance](/legal/gdpr-compliance/) page.' },
        ],
      },
      {
        heading: 'White-Label Client Portal on Your Own Domain',
        intro: 'A white-label client portal means clients see your agency, not ours. New to the idea? Read [what a white label client portal is](/what-is-a-white-label-client-portal/). Custom domain and emails from your own domain are included on every paid plan, and full white label is included on the Growing Agency and Agency Pro plans. Freelancer and Startup Team can add it with a paid add-on.',
        items: [
          { title: 'Custom domain', text: 'Serve the portal from an address like portal.youragency.com so clients never see a Taskip URL. A custom domain is available on every plan. Here is [how to set up a white label client portal](/how-to-set-up-a-white-label-client-portal/).' },
          { title: 'Your logo, colors and favicon', text: 'Match the portal to your brand so it feels like part of your own product. Clients see your logo on the login page, the dashboard and every screen they open.' },
          { title: 'Branded email and your own SMTP', text: 'Invitations, notifications and invoice emails can be sent from your own domain through your own SMTP server, so messages arrive from your agency and not from a shared sender. Custom email and SMTP are available on every plan.' },
          { title: 'Portal SEO and custom sign-in', text: 'Set the sign-in experience and the page details clients see, so the login page reads as your agency, not a generic tool. Portal SEO and custom sign-in are available on every plan.' },
          { title: 'Remove Taskip branding', text: 'White-label branding removes Taskip branding from the portal. It is included on Growing Agency and Agency Pro, and available as a paid add-on on Freelancer and Startup Team.' },
          { title: 'Client portal customization', text: 'Go beyond a logo and change the colors, layout and copy clients see. Portal customization is included on Growing Agency and Agency Pro, and available as a paid add-on on Freelancer and Startup Team.' },
          { title: 'What clients see', text: 'Each client sees only their own projects, files, invoices and messages, under your brand. They log in from an emailed invitation link, they never pay Taskip anything, and you do not pay per client.' },
          { title: 'What you control', text: 'You choose which menu items clients can open, what each project shares and which invoices are visible. Role-based permissions on the Client role apply to every client at once, so one change updates the whole client list.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip’s Client Portal?', a: 'A branded hub where your clients log in to track project progress, browse files, view and pay invoices, and message your team directly, all in one professional, white-labeled interface. Instead of scattered emails and shared drives, every client gets a single organized dashboard that reflects your agency’s brand, not Taskip’s.' },
      { q: 'Is the Taskip client portal white-label?', a: 'Yes. Clients see your logo, colors and custom domain, and portal email can go out from your own domain and SMTP server. A custom domain and custom email are on every plan. Full white-label branding, which removes Taskip branding, and portal customization are included on Growing Agency and Agency Pro, and available as paid add-ons on Freelancer and Startup Team.' },
      { q: 'Can I use my own domain and branding?', a: 'Yes. Connect your own custom domain (like portal.youragency.com), upload your logo, set your brand colors, and send emails from your own domain on any paid plan. Full white label, which removes Taskip branding, is included on Growing Agency and Agency Pro, and Freelancer and Startup Team can add it with a paid add-on. Clients experience the portal as if your agency built it in-house.' },
      { q: 'How do clients access the portal?', a: 'Clients receive an email invitation with a secure login link, or they’re registered automatically the moment they purchase a service through your catalog. There’s no app to download and no setup required on their end; they click the link, set a password, and land on their personal dashboard.' },
      { q: 'Can I control what each client sees?', a: 'Yes. Role-based permissions on the Client role control what clients can view and do in each module, such as invoices, tasks and tickets, and clients only see their own projects and files. Changes to the role apply to every client at once.' },
      { q: 'Is there a limit to how many clients I can add?', a: 'No. You can add as many clients as you need; the portal scales from a handful of clients to hundreds without extra setup, migration, or slowdown. Whether you’re a freelancer with three clients or an agency managing a hundred accounts, every client gets the same branded, organized experience.' },
      { q: 'Is Client Portal included in my plan, or is it an extra cost?', a: 'The Client Portal itself is included on every Taskip plan, starting at $12/month; there’s no separate add-on fee. A custom portal domain and emails from your own domain are included on every paid plan. Full white-label branding, which removes Taskip branding, is included on Growing Agency ($59/month) and Agency Pro, and available as a paid add-on on Freelancer and Startup Team. See the pricing page for the full breakdown by plan.' },
      { q: 'Which industries use Taskip’s client portal?', a: 'Agencies and professional service firms of every kind, including web development, digital marketing, SEO, PPC, advertising, content and design agencies, plus consulting, accounting, bookkeeping and law firms. Each industry page below shows the portal set up for that kind of client work.' },
      { q: 'Can clients pay invoices and sign documents inside the portal?', a: 'Yes. Clients can view and pay invoices online, sign proposals and contracts with e-signatures, and approve deliverables without leaving the portal, so the whole engagement stays in one branded place.' },
      { q: 'Can clients approve extra project hours or see project finances?', a: 'Yes, when you allow it. A project’s client can approve or decline a request for more budget in a Budget approval card on their project Overview. Showing finances to the client is off by default and set per project: when on, the client sees what has been invoiced and paid, never your costs or profit. See [Budget Approval](/features/project-budget-approval/) and [Project Profitability](/features/project-profitability/).' },
      { q: 'Is Taskip white-label client portal software?', a: 'Yes. The portal runs on your domain on every plan, with your logo and colors. Full white-label, which removes Taskip branding, is included on Growing Agency and Agency Pro and is a paid add-on on lower plans. It covers projects, files, invoices, e-sign and chat, with unlimited client accounts. See [client portal for agencies](/client-portal/agencies/) for the agency workflow, and [compare Taskip](/comparison/) if you are choosing a product.' },
      { q: 'Is there a free client portal software?', a: 'Yes. Taskip has a free Starter plan with no credit card required, and every paid plan starts with a 7-day trial of premium features. White-label branding and larger limits come with the paid plans. See the [pricing page](/price-plan/) for what each plan includes.' },
      { q: 'Is there a client portal app?', a: 'Yes. Your clients can use the web portal in any browser, and there are official mobile apps for iOS and Android. Get [Client Portal by Taskip on the App Store](https://apps.apple.com/us/app/client-portal-by-taskip/id6755669555) or on [Google Play](https://play.google.com/store/apps/details?id=com.taskip). Clients do not need to install anything to get started.' },
      { q: 'Is a client portal secure?', a: 'A good client portal keeps each client in their own workspace, uses role-based permissions, and encrypts data. Taskip encrypts data in transit and at rest, backs it up regularly, is GDPR compliant and offers EU data hosting. Read more in the security section above.' },
      { q: 'What is a client portal?', a: 'A client portal is a private, login-protected place where a business shares projects, files, invoices and messages with its clients, instead of using scattered email threads and shared drives.' },
    ],
  },
  {
    slug: 'team-management',
    updatedAt: '2026-08-12',
    name: 'Teams',
    category: 'Client Delivery',
    related: ['project-management', 'workflow-automation', 'reporting-analytics', 'team-chat'],
    seoTitle: 'Team Management & Workload Software for Agencies | Taskip',
    metaDescription: 'Build organized teams by department, assign tasks, and track workload and billable time with Taskip. Role-based permissions, invoice team time to clients.',
    definition: 'Taskip Teams lets agencies organize members into departments, such as Design, Development, Marketing, or any structure, with role-based permissions (Administrator, Manager, Team Member), real-time activity tracking, workload visibility across the team, and time tracking that can be invoiced directly to clients for full billing transparency.',
    authorityLink: { label: 'Learn about teams on Wikipedia', url: 'https://en.wikipedia.org/wiki/Team' },
    hero: {
      headline: 'Team Management for Agencies That Deliver Better Work',
      sub: 'Create teams, assign members, manage responsibilities, and track progress from one centralized workspace.',
    },
    intro: {
      heading: 'From Chaos to Clarity in 4 Simple Steps',
      text: 'See who\'s overloaded before a project slips, chat with your team without leaving the workspace, and turn tracked hours into a client-ready report, no more spreadsheets, Slack threads, or guesswork.',
    },
    contextualLinks: [
      { term: 'project', slug: 'project-management' },
      { term: 'chat', slug: 'team-chat' },
      { term: 'report', slug: 'reporting-analytics' },
    ],
    comparisonRows: [
      { aspect: 'Structure', without: 'Member details live in spreadsheets and Slack', with: 'Teams organized by department, one screen' },
      { aspect: 'Workload', without: 'No visibility into who\'s overloaded', with: 'Workload view shows capacity across the team' },
      { aspect: 'Billing', without: 'No way to bill client work accurately by team member', with: 'Time tracked per member, invoiced directly to clients' },
    ],
    featureSections: [
      {
        title: 'Create Teams by Department in Seconds',
        desc: 'Build teams that match your agency structure, Design, Development, Marketing, or whatever you need.',
        bullets: [
          'Create unlimited teams',
          'Organize by department',
          'Add team descriptions',
          'Edit and delete teams anytime',
        ],
      },
      {
        title: 'Add Team Members & Manage Permissions',
        desc: 'Invite members via email, assign them to specific teams, and control what they can see and do. Unlike tools built for a single freelancer, structure teams the way your agency actually works, by department, with real per-role access control.',
        bullets: [
          'Invite members via email',
          'Assign to multiple teams',
          'Role-based permissions, Administrator, Manager, Team Member',
          'Member profiles and details',
        ],
      },
      {
        title: 'Stay on Top of Team Activity',
        desc: 'See every action your team takes, logged in real time, with a daily digest so you never miss what changed.',
        bullets: [
          'Real-time activity log per team',
          'Daily summary digest',
          'Track who did what, and when',
          'Full audit trail for accountability',
        ],
      },
      {
        title: 'Dive Deep Into Team Details',
        desc: 'Click into any team to see all members, their tasks, department info, and team activity in one place.',
        bullets: [
          'Complete team profile',
          'All members and their roles',
          'Team task overview',
          'Quick actions, add member, edit team',
        ],
      },
      {
        title: 'Invoice Team Member Time to Clients',
        desc: 'Track time by team member and bill clients accurately with complete transparency.',
        bullets: [
          'Invoice team member time',
          'Track billable hours by member',
          'Cost tracking per team',
          'Detailed billing reports',
        ],
      },
    ],
    mockupKeys: ['teamCreate', 'teamInvite', 'teamActivity', 'teamDetail', 'teamBilling'],
    stats: [
      { value: '40%', label: 'better workload distribution' },
      { value: '3x', label: 'faster task assignment' },
      { value: '100%', label: 'task visibility across the team' },
      { value: '5hrs', label: 'saved per week on team admin' },
    ],
    extraFeatures: [
      {
        title: 'Team Structure',
        bullets: [
          'Unlimited teams, organized by department',
          'Role permissions per member',
          'Grid & list views for teams',
          'Activity history over time',
        ],
      },
      {
        title: 'Workload & Billing',
        bullets: [
          'Workload view, who’s over or under capacity',
          'Invoice member time to clients',
          'Email invites, live in seconds',
          'Detailed billing reports per team',
        ],
      },
    ],
    faqs: [
      { q: 'How do I create a new team?', a: 'Go to the Teams section and click Create Team. Enter a team name, select a department (Design, Development, Marketing, or any structure that fits your agency), and add an optional description. Once the team is created, you can immediately add members and assign tasks, no extra setup required.' },
      { q: 'How do I add team members?', a: 'Go to Team → Members to invite new members via email. Assign each member to one or more specific teams, then set their role (Administrator, Manager, or Team Member), which controls what they can see and do across projects, invoices, and client accounts.' },
      { q: 'Can a member belong to multiple teams?', a: 'Yes. A team member can belong to multiple teams at once, for example, both a “Development Team” and a specific “Project X Team”, giving you flexibility in how work is organized. Permissions and role assignments can differ per team, so access stays precise even as team structures grow.' },
      { q: 'Can I track billable time by team member?', a: 'Yes. Taskip tracks time by team member across every project and task, then lets you invoice that time directly to clients with full transparency on rates, hours logged, and exactly what each person worked on, no spreadsheets or manual timesheets required.' },
      { q: 'Can I see who is overloaded or underutilized?', a: 'Yes. The workload view shows capacity across your entire team at a glance, so you can see who’s stretched thin and who has room for more work. Rebalance tasks before deadlines slip, instead of discovering bottlenecks after a project is already behind.' },
      { q: 'Can I see an activity log for my team?', a: 'Yes. Every team action (task updates, invoices created, members added) is logged in real time with a full audit trail, plus a daily summary digest so you can catch up fast. Filter by member or module to see exactly who did what, and when.' },
      { q: 'Is team management included in my plan?', a: 'Yes, on every plan, but the number of team members you can add depends on your tier. Freelancer includes 1 team member, Startup Team includes 10, Growing Agency includes 25, and Agency Pro includes unlimited team members. Upgrade anytime as your agency grows.' },
    ],
  },
  {
    slug: 'project-management',
    updatedAt: '2026-12-27',
    name: 'Project Management',
    category: 'Client Delivery',
    related: ['team-management', 'form-builder', 'reporting-analytics', 'workflow-automation', 'time-tracking', 'project-profitability', 'project-budget-approval'],
    seoTitle: 'Project Management Software for Agencies | Taskip',
    metaDescription: 'Plan, track, and deliver projects on time with Taskip. Kanban, list, timeline & calendar views, task dependencies, project inbox, and time tracking.',
    definition: 'Taskip Project Management gives agencies a single workspace to plan, assign, and track work, Kanban boards, lists, timelines, and calendars, task dependencies, a project-specific inbox for context-attached discussion, and time tracking that connects directly to quotations, invoices, and client communication.',
    authorityLink: { label: 'Learn about project management on Wikipedia', url: 'https://en.wikipedia.org/wiki/Project_management' },
    hero: {
      headline: 'Project Management for Client Work, Deadlines and Delivery',
      sub: 'Plan, manage, and deliver projects with task management, real-time collaboration, milestones, and deadline tracking.',
    },
    intro: {
      heading: 'Get Started in Minutes, Not Months',
      text: 'Assign work to the right team, build a custom intake form for new requests, and turn time tracking into a report clients can see, all without leaving the project.',
    },
    contextualLinks: [
      { term: 'team', slug: 'team-management' },
      { term: 'form', slug: 'form-builder' },
      { term: 'report', slug: 'reporting-analytics' },
      { term: 'time tracking', slug: 'time-tracking' },
    ],
    comparisonRows: [
      { aspect: 'Visibility', without: 'Files in Dropbox, tasks in spreadsheets, chat in Slack', with: 'One dashboard for every project' },
      { aspect: 'Communication', without: 'Context lost switching between apps', with: 'Project-specific inbox attached to the right tasks' },
      { aspect: 'Views', without: 'Locked into one way of viewing work', with: 'Kanban, list, timeline, and calendar views' },
      { aspect: 'File Management', without: 'Files scattered across Dropbox, Drive, and email attachments', with: 'Every file lives inside its project, no folder-digging' },
      { aspect: 'Time & Billing', without: 'Manual timesheets that never make it into invoices', with: 'Time tracked per task, connected straight to invoicing' },
    ],
    featureSections: [
      {
        title: 'Navigate Every Project From One Dashboard',
        desc: 'Get a bird’s-eye view of every project in your workspace. Filter by status, team, or deadline, and switch between projects instantly.',
        bullets: [
          'Unified project dashboard',
          'Quick search and filters',
          'Customizable project views',
          'Recent projects for fast access',
        ],
      },
      {
        title: 'Create and Manage Tasks With Powerful Flexibility',
        desc: 'Break down complex projects into actionable tasks. Add subtasks, set priorities, assign team members, and track everything in real time.',
        bullets: [
          'Drag-and-drop task boards',
          'Custom fields and tags',
          'Task dependencies and blockers',
          'Time tracking and estimates',
        ],
      },
      {
        title: 'Plan What Comes Next With the Backlog',
        desc: 'Keep ideas and requests off the board until they are ready. Rank them by importance, then start each one when your team has room.',
        bullets: [
          'Quick add with a type and priority',
          'Drag to rank, or sort by priority, newest or estimate',
          'AI can suggest an order for you to approve',
          'Start an item in any stage, with assignees and an estimate',
        ],
      },
      {
        title: 'Hit Every Deadline With Milestones',
        desc: 'Split a project into dated checkpoints. Each milestone shows when it is due, how many tasks it holds and how far along they are.',
        bullets: [
          'Due dates, with overdue milestones marked in red',
          'Progress counted from the milestone’s tasks',
          'Drag to reorder, then complete or reopen',
          'Choose whether clients can see each milestone',
        ],
      },
      {
        title: 'Communicate in Context With the Project Inbox',
        desc: 'Stop switching between apps. Use the built-in inbox for project-specific discussions, file sharing, and real-time updates, all attached to relevant tasks.',
        bullets: [
          'Threaded conversations',
          '@mentions and notifications',
          'File attachments and previews',
          'Activity feed and updates',
        ],
      },
      {
        title: 'Switch Between Kanban, List, Gantt & Calendar',
        desc: 'Work the way you prefer. Real-time dashboards show project health, team velocity, and deadline risk at a glance.',
        bullets: [
          'Kanban boards, lists, Gantt charts, and calendar views',
          'Real-time progress dashboards',
          'Deadline-risk indicators',
          'Team analytics and bottleneck detection',
        ],
      },
      {
        title: 'Keep Every File in Context',
        desc: 'Stop hunting through Dropbox or Drive for the right version. Every file lives inside the project it belongs to, with instant previews and no folder-digging.',
        bullets: [
          'Centralized file storage per project',
          'In-app previews for documents and images',
          'Full file history, name, size, upload date, who uploaded it',
          'One-click download and sharing',
        ],
      },
      {
        title: 'Full Audit Trail With the Activity Log',
        desc: 'Every task created, edited, or moved is logged automatically, so you always know what changed, who changed it, and when, without micromanaging your team.',
        bullets: [
          'Every change logged automatically, in real time',
          'Task creation, edits, and status changes tracked',
          'Team accountability without micromanaging',
          'Filter activity by type or team member',
        ],
      },
      {
        title: 'Track Time and Bill Accurately',
        desc: 'Know exactly where every hour goes. Automatic or manual time tracking on every task feeds straight into client invoices, no spreadsheets, no guesswork.',
        bullets: [
          'Automatic and manual time tracking per task',
          'Start time, end time, and duration logged per entry',
          'Time entries tied to the team member who tracked them',
          'Tracked time connects directly to invoicing',
        ],
      },
      {
        title: 'See Team Performance at a Glance',
        desc: 'Spot bottlenecks before deadlines slip. A per-project overview breaks down work by stage and shows exactly how each teammate is performing.',
        bullets: [
          'Stage-by-stage project breakdown (To Do, In Progress, Review, Done)',
          'Per-assignee performance rings',
          'Assigned vs. in-progress vs. completed at a glance',
          'Spot overloaded teammates before deadlines slip',
        ],
      },
    ],
    mockupKeys: ['projectDashboard', 'taskManage', 'projectInboxThread', 'projectViews', 'projectFiles', 'projectTimesheet', 'projectActivity', 'projectOverview'],
    stats: [
      { value: '87%', label: 'of project teams struggle with scattered tools; Taskip fixes it' },
      { value: '100%', label: 'single source of truth for every project' },
      { value: '0', label: 'context switching between separate apps' },
      { value: '4', label: 'project views: Kanban, List, Gantt and Calendar' },
    ],
    extraFeatures: [
      {
        title: 'Planning & Views',
        bullets: [
          'Project creation from templates or scratch',
          'Kanban, list, timeline & calendar views',
          'File management with in-project previews',
          'Custom workflows and permissions per project',
        ],
      },
      {
        title: 'Tracking & Collaboration',
        bullets: [
          'Real-time progress and deadline-risk dashboards',
          'Team analytics and productivity reports',
          'Client collaboration without exposing internal threads',
          'Time tracking connected to billing',
        ],
      },
    ],
    faqs: [
      { q: 'What is Project Management in Taskip?', a: 'Taskip Project Management is a single workspace where agencies plan, assign, and track work from start to finish. It combines Kanban boards, lists, timelines, and calendars with task dependencies, file storage, time tracking, and a project-specific inbox, so your team, your files, and your client communication never live in five different tools.' },
      { q: 'How is Taskip different from tools like Asana or Trello?', a: 'Unlike general task tools, Taskip is built specifically for agencies and client-based teams. Every project connects directly to quotations, invoices, support tickets, and client communication, plus built-in time tracking that feeds straight into billing and an activity log that keeps your whole team accountable, without needing a separate app for each piece.' },
      { q: 'Is there built-in team communication?', a: 'Yes. Each project includes a dedicated inbox where your team can start threaded discussions, use @mentions, share files, and see real-time updates, all attached to the relevant tasks. Every message and file lives inside the project it belongs to, so nothing gets lost in a general team chat.' },
      { q: 'Can clients access project updates?', a: 'Yes. You can invite clients to collaborate, review progress, and leave feedback directly inside their project, without exposing your team’s internal discussions, activity log, or time-tracking data. Clients see exactly what you choose to share, keeping collaboration transparent and your internal workflow private.' },
      { q: 'Does Taskip offer time tracking?', a: 'Yes. Every task supports automatic or manual time tracking, logging the start time, end time, and duration for each entry. Tracked time is tied to the team member who logged it and connects directly to invoicing, so billable hours turn into client invoices without a spreadsheet in between.' },
      { q: 'Does time tracking connect to invoicing?', a: 'Yes. Every time entry logged against a task, automatic or manual, feeds directly into Taskip’s invoicing system. You can bill clients for the exact hours worked without exporting timesheets or re-entering data into a separate billing tool.' },
      { q: 'Can clients see the project’s activity log?', a: 'No, by default. The activity log tracks internal changes (task creation, edits, status updates) for your team’s accountability. Clients only see what you explicitly share with them, keeping your internal workflow visible to your team without exposing it externally.' },
      { q: 'Is there a limit on file storage per project?', a: 'File storage limits depend on your plan. All plans include in-app file previews, upload history, and centralized storage per project, so your team always knows where the latest version of a document lives without digging through shared drives.' },
      { q: 'Can I see whether a project makes money?', a: 'Yes. Each project has a Finance tab, for people who are allowed to see it, showing revenue, labor, expenses, profit and margin, and the budget used. Expenses and profit across projects are in the Expense tracker and the Profit tracker. See [Project Profitability](/features/project-profitability/), and [Budget Approval](/features/project-budget-approval/) for what happens when a project reaches its budget.' },
      { q: 'How does team performance tracking work?', a: 'Each project includes an overview showing tasks broken down by stage (To Do, In Progress, Review, Done) alongside per-assignee performance rings. You can see at a glance how many tasks each teammate has assigned, in progress, and completed, helping you spot overloaded team members before deadlines slip.' },
    ],
  },
  {
    slug: 'e-signatures',
    name: 'Documents',
    category: 'Client Delivery',
    related: ['invoicing-software', 'quotation-software', 'client-portal', 'form-builder'],
    updatedAt: '2026-10-15',
    seoTitle: 'E-Signature Software for Agencies & Freelancers | Taskip',
    metaDescription: 'Send contracts, NDAs and proposals for legally binding e-signature from your client portal. Track status, auto-remind signers and store signed copies.',
    definition: 'Taskip Documents lets agencies get contracts, NDAs, proposals, and agreements signed electronically in minutes. Upload a file or start from a template, add signers, send, and track signature status automatically. Every e-signature is time-stamped, tamper-evident, and legally binding under the US ESIGN Act, EU eIDAS regulation, and equivalent laws worldwide.',
    authorityLink: { label: 'Learn about the eIDAS Regulation (EU) on Wikipedia', url: 'https://en.wikipedia.org/wiki/EIDAS' },
    hero: {
      headline: 'E-Signatures That Get Documents Signed in Minutes, Not Days',
      sub: 'Send documents for legally binding e-signatures, track signing progress, and manage approvals without external tools.',
    },
    intro: {
      heading: 'From Upload to E-Signature in 5 Simple Steps',
      text: 'Send a quote or invoice for signature, let clients sign right from their portal, and start from a ready-made template instead of building a form from scratch, no printing, scanning, or chasing signatures.',
    },
    contextualLinks: [
      { term: 'quote', slug: 'quotation-software' },
      { term: 'invoice', slug: 'invoicing-software' },
      { term: 'portal', slug: 'client-portal' },
      { term: 'form', slug: 'form-builder' },
    ],
    comparisonRows: [
      { aspect: 'Signing', without: 'Print, sign, scan, email, every time', with: 'Upload, add signers, send, signed in minutes' },
      { aspect: 'Templates', without: 'Recreating the same contract from scratch', with: 'Save templates, reuse for consistent branding' },
      { aspect: 'Tracking', without: 'No visibility into who signed and when', with: 'Status tracking, pending, signed, expired' },
    ],
    featureSections: [
      {
        title: 'Get Documents Signed in Minutes, Not Days',
        desc: 'Upload from your PC or Google Drive, then drag signature, date, and checkbox fields exactly where you need them, no printer, scanner, or back-and-forth email required.',
        bullets: [
          'Upload from PC or import from Google Drive',
          'Drag signature, date & checkbox fields onto the page',
          'Fields auto-assign to the right signer',
          'Get notified the instant a document is opened or signed',
        ],
      },
      {
        title: 'Legally Binding Everywhere You Do Business',
        desc: 'Every signature is time-stamped, IP-logged, and sealed the moment it’s completed, so you have real legal proof, not just a checkbox.',
        bullets: [
          'Compliant with the US ESIGN Act and EU eIDAS regulation',
          'Every signature is time-stamped and IP-logged',
          'Documents are cryptographically sealed, tamper-evident after signing',
          'Download a signature certificate as legal proof for every document',
        ],
      },
      {
        title: 'Start From Professional Templates',
        desc: 'Contracts, NDAs, proposals, and more, edit and customize, then save your own templates for consistent branding on repeat sends.',
        bullets: [
          'Ready-made contract & NDA templates',
          'Edit and customize template content',
          'Save your own custom templates',
          'Reuse for consistent branding',
        ],
      },
      {
        title: 'Clients Sign in Under 2 Minutes',
        desc: 'Signers get a professional email with a full document preview and can sign in seconds, no printer, scanner, or account required.',
        bullets: [
          'Professional email notification',
          'Full document preview before signing',
          'Type, draw, or upload a signature',
          'Accept and sign with one click',
        ],
      },
      {
        title: 'Never Chase a Signature Again',
        desc: 'Real-time status on every document, see who’s opened it, who’s signed, and who still needs a nudge, with reminders sent automatically.',
        bullets: [
          'Real-time status, pending, viewed, signed, expired',
          'Automatic reminders sent until the document is signed',
          'Full audit trail and activity history per document',
          'Search, filter, and download signed copies anytime',
        ],
      },
    ],
    mockupKeys: ['docFields', 'docCompliance', 'docTemplates', 'docSign', 'docTracking'],
    stats: [
      { value: '10x', label: 'faster than paper signatures' },
      { value: '80%', label: 'signed same day' },
      { value: '0%', label: 'lost documents' },
      { value: '5hrs', label: 'saved per week chasing signatures' },
    ],
    extraFeatures: [
      {
        title: 'Signing Options',
        bullets: [
          'Upload from PC or import from Google Drive',
          'Template library, contracts, NDAs, proposals',
          '3 signature styles, type, draw, or upload',
          'Checkbox fields for consent',
        ],
      },
      {
        title: 'Tracking & Compliance',
        bullets: [
          'Email notifications the moment a document is signed',
          'File attachment requests from signers',
          'Legally binding e-signatures (ESIGN, eIDAS & equivalent)',
          'Full document status history',
        ],
      },
    ],
    faqs: [
      { q: 'Are e-signatures legally binding?', a: 'Yes. E-signatures created in Taskip are legally binding in most countries, including the US under the ESIGN Act, the EU under the eIDAS Regulation, and equivalent laws in the UK, Canada, and Australia. Each signature is time-stamped and IP-logged at the moment of signing, and both parties automatically receive a copy of the completed document as their legal record.' },
      { q: 'Is there proof a document wasn’t altered after signing?', a: 'Yes. Once every signer has completed a document, Taskip seals it with a tamper-evident cryptographic hash, any change to the file after that point invalidates the seal. You can also download a signature certificate for each document showing every signer, their timestamp, and IP address as legal proof of completion.' },
      { q: 'What signature options do signers have?', a: 'Signers can type their name and choose from several signature fonts, draw their signature by hand with a mouse or touchscreen, or upload an image of their existing signature. Whichever method they choose, the signature is embedded into the document and locked in place once the document is fully signed.' },
      { q: 'Can I upload documents from Google Drive?', a: 'Yes. You can upload documents directly from your computer or import them straight from Google Drive without downloading a local copy first. PDF and other common document formats are supported, and the file is converted into a signable document automatically once uploaded.' },
      { q: 'Can I create and save my own templates?', a: 'Yes. Start from a ready-made contract, NDA, or proposal template, or build your own from scratch. Edit the content, placeholders, and signature fields to match how you work, then save it as a reusable template so every future send keeps the same structure and branding.' },
      { q: 'How do I know when a document is signed?', a: 'You’ll receive an email notification the instant a document is opened and again the moment it’s fully signed, so you’re never left guessing. You can also check live status anytime from your document list (pending, viewed, signed, or expired), and both parties automatically receive a copy of the signed document.' },
    ],
  },
  {
    slug: 'form-builder',
    updatedAt: '2026-08-12',
    name: 'Forms',
    category: 'Client Delivery',
    related: ['lead-management', 'e-signatures', 'project-management', 'service-catalog'],
    seoTitle: 'Custom Form Builder for Agencies | Taskip',
    metaDescription: 'Build drag-and-drop forms to collect client information, briefs, and files, no coding required. 13+ field types, public links, real-time responses.',
    definition: 'Taskip Forms is a drag-and-drop form builder for collecting client information, project briefs, and files without email back-and-forth. Share a public link or embed the form, and responses, including uploaded files, flow into one organized dashboard in real time.',
    authorityLink: { label: 'Learn about web forms on Wikipedia', url: 'https://en.wikipedia.org/wiki/Web_form' },
    hero: {
      headline: 'A Form Builder That Creates Beautiful Forms in Minutes',
      sub: 'Build custom forms with drag-and-drop fields, conditional logic, and automated submissions to collect client information and feedback.',
    },
    intro: {
      heading: 'From Empty Screen to Collecting Data in 5 Steps',
      text: 'Route a new response into a lead, attach it to a project, add a signature field to turn a brief into a signed agreement, or use it as the intake form behind a service catalog order.',
    },
    contextualLinks: [
      { term: 'lead', slug: 'lead-management' },
      { term: 'project', slug: 'project-management' },
      { term: 'signature', slug: 'e-signatures' },
      { term: 'service catalog', slug: 'service-catalog' },
    ],
    comparisonRows: [
      { aspect: 'Building', without: 'Clunky generic forms that don\'t match your brand', with: 'Drag-and-drop builder with custom branding' },
      { aspect: 'Collecting', without: 'Email back-and-forth for basic contact info', with: 'One link, structured fields, required-field validation' },
      { aspect: 'Files', without: 'Email attachments are a nightmare to organize', with: 'File upload field built into the form' },
    ],
    featureSections: [
      {
        title: 'Drag-and-Drop Form Building',
        desc: 'Build forms visually on a live canvas. Click a field type to add it, drag to reorder, and mark anything required, changes save instantly, no code required.',
        bullets: [
          'Click any field type in the palette to drop it onto the canvas',
          'Reorder fields by dragging, no rebuilding from scratch',
          'Toggle any field required or optional with one switch',
          'Preview desktop and mobile layouts before you publish',
        ],
      },
      {
        title: 'Every Field Type You Need',
        desc: '13+ field types cover contact info, choices, content, and files, everything from a one-line question to a full document upload.',
        bullets: [
          'Contact fields, Name, Email, Phone, Address',
          'Choice fields, Radio Group, Checkbox, Checkbox Multiple, Dropdown',
          'Content fields, Single/Multiple Line Text, Number, Date Picker, File Upload',
          'Built-in Recaptcha blocks spam submissions automatically',
        ],
      },
      {
        title: 'Every Form in One Dashboard',
        desc: 'See every form you’ve built, its response count, and its status at a glance, no digging through folders or email threads.',
        bullets: [
          'Response count and Publish/Draft status on every row',
          'Duplicate a high-performing form instead of rebuilding it',
          'Edit, share, or archive a form from the same row menu',
          'Search and filter as your form library grows',
        ],
      },
      {
        title: 'Every Submission Organized Automatically',
        desc: 'Client answers and uploaded files land in one place the moment they submit, view each response, or export the whole set in one click.',
        bullets: [
          'Real-time notification the instant a client submits',
          'Every answer and uploaded file stored per response',
          'Required-field validation guarantees complete submissions',
          'Export all responses to CSV whenever you need them',
        ],
      },
      {
        title: 'Share and Brand Your Way',
        desc: 'Publish a public link, embed the form on your own site, and style it to match your brand, right down to the button color and cover image.',
        bullets: [
          'Share via a public link or embed directly on your website',
          'Match your brand, button color, background, and cover image',
          'Custom submit message tells clients exactly what happens next',
          'Route new-response notifications to the right team inbox',
        ],
      },
    ],
    mockupKeys: ['formBuilderCanvas', 'formFieldTypes', 'formDashboard', 'formResponses', 'formShare'],
    stats: [
      { value: '5x', label: 'faster data collection' },
      { value: '90%', label: 'complete submissions' },
      { value: '0', label: 'email back-and-forth for basic info' },
      { value: '3hrs', label: 'saved per week on data collection' },
    ],
    extraFeatures: [
      {
        title: 'Building & Sharing',
        bullets: [
          '13+ field types, including file upload',
          'Share via public link or embed on your site',
          'Custom branding to match your identity',
          'Duplicate any form instantly',
        ],
      },
      {
        title: 'Responses & Notifications',
        bullets: [
          'Real-time notifications on new submissions',
          'Export responses to CSV',
          'Download uploaded files directly',
          'Required fields ensure complete submissions',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need any coding experience to use the Form Builder?', a: 'No. The builder is completely drag-and-drop, create, customize, and publish forms without writing a single line of code.' },
      { q: 'Can I customize the look of my forms?', a: 'Yes. Add your logo and adjust branding elements to create forms that match your business identity.' },
      { q: 'How do I share my form with clients?', a: 'Generate a public link, send the form directly via email, or embed it on your website.' },
      { q: 'Will I be notified when someone submits a form?', a: 'Yes. You’ll receive real-time notifications whenever a new response is submitted.' },
      { q: 'Can clients upload files through a form?', a: 'Yes. The file upload field lets clients attach logos, briefs, or documents directly to their submission, no separate email needed.' },
    ],
  },
  {
    slug: 'whatsapp',
    updatedAt: '2026-09-07',
    name: 'WhatsApp',
    category: 'Communication',
    related: ['lead-management', 'team-chat', 'email-management', 'taspi-ai-agent'],
    seoTitle: 'WhatsApp CRM Integration for Agencies | Taskip',
    metaDescription: 'Manage every WhatsApp chat inside Taskip. Team inbox, AI-drafted replies, and one-click chat-to-lead conversion, personal or business WhatsApp.',
    definition: 'Taskip’s WhatsApp integration connects a personal or business WhatsApp account to a shared team inbox. Conversations get assigned, tagged, and summarized by AI, and any chat converts to a CRM lead or contact in one click, with full conversation history attached.',
    authorityLink: { label: 'Learn about WhatsApp on Wikipedia', url: 'https://en.wikipedia.org/wiki/WhatsApp' },
    hero: {
      headline: 'Manage Every WhatsApp Chat Inside Taskip',
      sub: 'Connect your WhatsApp account to manage conversations, contacts, leads, and shared inboxes from one workspace.',
    },
    intro: {
      heading: 'Up and Running in 4 Steps',
      text: 'Connect WhatsApp in minutes, no technical setup, no WhatsApp Business API, no per-message billing. Scan a QR code, your team inbox goes live, AI drafts replies, and any chat becomes a lead in one click.',
    },
    contextualLinks: [
      { term: 'team inbox', slug: 'team-chat' },
      { term: 'AI', slug: 'taspi-ai-agent' },
      { term: 'lead', slug: 'lead-management' },
    ],
    howToSteps: [
      { name: 'Enter your WhatsApp number', text: 'Add the personal or WhatsApp Business number you want connected, then generate a QR code.' },
      { name: 'Scan the QR code', text: 'Open WhatsApp on your phone, go to Settings → Linked Devices, and scan the code shown in Taskip.' },
      { name: 'Your team inbox goes live', text: 'Conversations sync in immediately, no waiting, no manual setup, no IT ticket required.' },
      { name: 'Add your team', text: 'Invite teammates to manage conversations from Taskip, no one else ever needs your phone or the WhatsApp app.' },
    ],
    comparisonRows: [
      { aspect: 'Access', without: 'One shared phone, one person can reply at a time', with: 'Shared team inbox, everyone sees every conversation' },
      { aspect: 'Context', without: 'No record of who said what to a client', with: 'Assigned conversations with private internal notes' },
      { aspect: 'Follow-up', without: 'High-intent chats buried in message history', with: 'One-click convert any chat to a CRM lead' },
    ],
    featureSections: [
      {
        title: 'Connect Personal or Business WhatsApp, One Clean Dashboard',
        desc: 'Every conversation lands in a shared team inbox with Open, Pending, and Closed status, so nothing slips through.',
        bullets: [
          'Connect personal or WhatsApp Business',
          'Shared team inbox with status tracking',
          'No branding, invisible to your contacts',
          'Whole team gets access on your Taskip account',
        ],
      },
      {
        title: 'Assign, Tag, and Leave Notes, Without the Client Seeing',
        desc: 'Route any conversation to the right team member and attach private internal notes only your team can see.',
        bullets: [
          'Assign conversations to team members',
          'Private internal notes',
          'Tags to keep your pipeline organized',
          'Everyone knows exactly where things stand',
        ],
      },
      {
        title: 'AI Writes Replies and Summarizes Every Conversation',
        desc: 'AI-generated summaries give anyone instant context. AI-assisted writing drafts replies in your tone, so you respond faster.',
        bullets: [
          'Instant AI conversation summaries',
          'AI-drafted replies in your tone',
          'You stay in control before sending',
          'Faster responses without sacrificing quality',
        ],
      },
      {
        title: 'Turn Chat Into Leads With One Click',
        desc: 'Convert any WhatsApp conversation into a CRM lead or contact instantly, with notes, tags, and history already attached.',
        bullets: [
          'One-click chat-to-lead conversion',
          'Notes, tags & history carried over automatically',
          'Voice, images, docs & video supported natively',
          'Stop losing warm leads to chat history',
        ],
      },
      {
        title: "The Real Game-Changer, Your Team Never Touches Your Phone",
        desc: 'Give teammates full WhatsApp access without ever handing over your device, your login, or your personal chats.',
        bullets: [
          'Only your phone ever scans the QR code, once',
          'Team members reply from Taskip, never from your personal WhatsApp app',
          'No shared logins, no shared devices, zero access to your private messages',
          "Revoke any team member's access instantly, the connection stays live",
        ],
      },
    ],
    mockupKeys: ['waTeamInbox', 'waAssignTag', 'waAiSummary', 'waConvert', 'waTeamAccess'],
    stats: [
      { value: '$5', label: 'first payment, then $10/mo or $19/quarter' },
      { value: '1-click', label: 'chat-to-lead conversion' },
      { value: '100%', label: 'invisible to contacts, no Taskip branding' },
      { value: '4 steps', label: 'from activation to a live team inbox' },
    ],
    extraFeatures: [
      {
        title: 'Team Inbox',
        bullets: [
          'Open, Pending, Closed status tracking',
          'Assign conversations to the right person',
          'Private internal notes, invisible to clients',
          'Rich media, voice, images, docs, video',
        ],
      },
      {
        title: 'AI & CRM',
        bullets: [
          'AI-generated conversation summaries',
          'AI-assisted reply drafting',
          'Convert any chat to a CRM lead in one click',
          'QR-code setup, live in minutes',
        ],
      },
    ],
    faqs: [
      { q: 'How much does the WhatsApp integration cost?', a: 'It’s a paid add-on you can attach to any Taskip plan: $5 for your first payment, then $10/month for unlimited messages and unlimited conversations, with your whole team sharing one inbox. Prefer to pay less often? Choose quarterly billing instead, still $5 for your first payment, then $19 every 3 months. There’s no separate app to buy and no per-message fees. Add it anytime from Settings after you sign up, or activate it during checkout, either way, it’s live within minutes.' },
      { q: 'Personal or Business WhatsApp, which can I connect?', a: 'Either works. At activation, choose whichever fits how your agency already operates: a personal WhatsApp number or a registered WhatsApp Business account. Taskip connects the same way either way, over a standard QR-code link, so there’s no extra approval process or setup difference for Business accounts. One WhatsApp number connects per subscription, and you can switch which number is linked at any time.' },
      { q: 'How does the QR code setup work?', a: 'After payment, you’re redirected straight to a QR code screen, no waiting, no manual provisioning. Open WhatsApp on your phone, go to Settings → Linked Devices, tap “Link a Device,” and scan the code on screen. Your team inbox goes live immediately, with your existing conversation history already visible. No developer, no IT ticket, no separate app download.' },
      { q: 'Does my phone need to stay connected?', a: 'Your phone needs an internet connection from time to time to keep the link active, the same way WhatsApp Web or any Linked Device works. It doesn’t need to stay unlocked, open, or on-screen; WhatsApp just needs to sync in the background periodically. If your phone stays offline for an extended stretch, simply reopen WhatsApp to resync the connection.' },
      { q: 'Will my contacts know I’m using Taskip?', a: 'No. Every message your team sends still arrives as a normal WhatsApp message, same app, same number, same formatting your contacts already recognize. Taskip adds no watermark, no “sent via” label, and no visible branding anywhere in the conversation. Clients experience it exactly like texting you directly, even though your whole team is managing the inbox behind the scenes.' },
      { q: 'Can my whole team use the same inbox?', a: 'Yes. Every team member on your Taskip account can access the same WhatsApp inbox, no extra per-seat license, no separate login to manage. They can assign conversations to each other, leave private internal notes the client never sees, tag chats, and track Open, Pending, and Closed status together, so nothing falls through the cracks when work changes hands.' },
    ],
  },
  {
    slug: 'email-management',
    updatedAt: '2026-08-12',
    name: 'Emails',
    category: 'Communication',
    related: ['whatsapp', 'lead-management', 'support-tickets', 'taspi-ai-agent'],
    seoTitle: 'Unified Email Inbox for Agencies | Taskip',
    metaDescription: 'Connect Gmail, Outlook, IMAP, or webmail into one unified inbox with AI summaries, smart replies, multiple accounts, aliases & activity timeline.',
    definition: 'Taskip Emails connects your business webmail (DNS-verified) or Gmail, Outlook, and other IMAP accounts into one CRM-style unified inbox. AI summarizes threads and drafts replies, multiple accounts and aliases route into one place, and every message is matched to the right contact, replacing scattered inboxes with one organized view.',
    authorityLink: { label: 'Learn about IMAP on Wikipedia', url: 'https://en.wikipedia.org/wiki/Internet_Message_Access_Protocol' },
    hero: {
      headline: 'Email Management That Puts Every Message in One Unified Inbox',
      sub: 'Connect your business email to manage conversations with AI-powered summaries, reply suggestions, and a centralized inbox.',
    },
    intro: {
      heading: 'Smarter Email Communication, All in One Place',
      text: 'Without proper email management, leads slip away before you even get a chance to respond. AI reads every thread, drafts replies in your tone, and matches each message to the right contact, included on every plan, no premium upgrade required.',
    },
    contextualLinks: [
      { term: 'leads', slug: 'lead-management' },
      { term: 'AI reads', slug: 'taspi-ai-agent' },
    ],
    howToSteps: [
      { name: 'Connect your first account', text: 'Connect Gmail or Outlook via OAuth, or any other provider over IMAP.' },
      { name: 'Verify a custom domain (optional)', text: 'Add a DNS record at your registrar to send and receive as webmail on your own domain.' },
      { name: 'AI starts summarizing automatically', text: 'Every thread gets an instant summary and a drafted reply suggestion, no setup required.' },
      { name: 'Invite your team', text: 'Add teammates to the shared inbox, everyone works from the same unified view.' },
    ],
    comparisonRows: [
      { aspect: 'Inbox', without: 'Separate inbox per team member, no shared visibility', with: 'One unified inbox across every alias' },
      { aspect: 'Replying', without: 'Writing every reply from scratch', with: 'AI-drafted replies and instant thread summaries' },
      { aspect: 'Sending', without: 'Locked to one provider, no mixing accounts', with: 'Webmail (DNS-verified) plus Gmail, Outlook & IMAP, any mix, any number' },
    ],
    featureSections: [
      {
        title: 'Receive Emails With Complete Context',
        desc: 'Every email is automatically matched to the right contact, with full conversation history in one view.',
        bullets: [
          'Centralized email conversations',
          'Automatic contact matching',
          'Conversation history in one view',
          'Easy search and filtering',
        ],
      },
      {
        title: 'AI Email Summary & Smart Reply',
        desc: 'Instant thread summaries and AI-powered reply suggestions mean less time reading and writing every message from scratch.',
        bullets: [
          'Instant thread summaries',
          'AI-powered reply suggestions',
          'Quick reply templates',
          'Priority detection',
        ],
      },
      {
        title: 'Connect Any Inbox, Webmail, Gmail, Outlook & More',
        desc: 'Add your own domain as webmail with a quick DNS verification, or connect Gmail, Outlook, and any other provider over IMAP, mix and match as many accounts as you need.',
        bullets: [
          'Webmail on your own domain (DNS verification required)',
          'Connect Gmail, Outlook, or any IMAP provider',
          'Add multiple accounts of the same provider, e.g. several Gmail inboxes',
          'Every account and alias lands in one shared inbox',
        ],
      },
      {
        title: 'Never Lose an Interaction Again',
        desc: 'Every thread is logged to a visual activity timeline with custom labels and filters for easy retrieval.',
        bullets: [
          'Activity timeline per contact',
          'Custom labels and filters',
          'File management within threads',
          'Team-wide visibility on ownership',
        ],
      },
    ],
    mockupKeys: ['emailContext', 'emailAiSummary', 'emailDomains', 'emailTimeline'],
    stats: [
      { value: '3x', label: 'faster client onboarding' },
      { value: '60%', label: 'less back-and-forth' },
      { value: '85%', label: 'time saved on email' },
      { value: '99.9%', label: 'delivery rate' },
    ],
    extraFeatures: [
      {
        title: 'Inbox & AI',
        bullets: [
          'Unified inbox across all aliases',
          'AI reply suggestions in your tone',
          'Quick reply templates',
          'Priority detection on incoming mail',
        ],
      },
      {
        title: 'Sending & Organization',
        bullets: [
          'Webmail (DNS-verified) or Gmail, Outlook & IMAP',
          'Multiple accounts and aliases in one inbox',
          'Custom labels and filters',
          'Activity timeline and file management',
        ],
      },
      {
        title: 'Signatures & Automation',
        bullets: [
          'Custom email signature per account',
          'Automatic reply / out-of-office responses',
          'Incoming emails can trigger workflow automations',
          'Auto-assign, tag, or kick off a sequence from a new message',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Unified Email?', a: 'A CRM-style email platform that helps you capture, track, and manage client emails in one dashboard, combining AI-powered summaries, smart replies, and team collaboration.' },
      { q: 'Can I connect Gmail, Outlook, or other providers?', a: 'Yes. Connect Gmail or Outlook directly, or add any other provider over IMAP. You can also add your own domain as webmail, it just needs a quick DNS verification to confirm ownership before it can send.' },
      { q: 'Is it safe to connect my Gmail or Outlook account?', a: 'Yes. Gmail and Outlook connect through their official OAuth sign-in; Taskip never sees or stores your password. Only your team can access a connected inbox; see our Privacy Policy for full details on how email data is handled.' },
      { q: 'How does AI email summary work?', a: 'Taskip’s AI reads email threads and extracts key points, action items, and deadlines. Summaries appear instantly when you open an email.' },
      { q: 'Can I connect multiple email addresses?', a: 'Yes. Add multiple business aliases plus multiple accounts of the same provider, several Gmail inboxes, for example, and every one routes into one unified inbox.' },
      { q: 'What does DNS verification involve?', a: 'For webmail on your own domain, you add a DNS record we provide (via your domain registrar) to prove ownership. It\'s a one-time step, once verified, that domain and any alias on it can send and receive through Taskip.' },
      { q: 'Can I set a signature or auto-reply, and trigger automations?', a: 'Yes. Each connected account can have its own signature and an automatic reply for when you\'re out, and incoming emails can trigger your workflow automations, auto-assign, tag, or start a sequence without lifting a finger.' },
    ],
  },
  {
    slug: 'team-chat',
    name: 'Discussion',
    category: 'Communication',
    related: ['project-management', 'whatsapp', 'team-management', 'meeting-scheduler'],
    updatedAt: '2026-10-15',
    extraSections: [
      {
        heading: 'Taskip Team Chat vs Slack for Client Work',
        intro: 'Slack is built for internal company chat. Client work needs a place where clients can join safely and conversations sit next to the projects and invoices they are about.',
        items: [
          { title: 'Clients join without guest seats', text: 'Add a client to a channel the moment you need to, with no IT approval and no guest-account limits.' },
          { title: 'Internal and client talk stay apart', text: 'Team channels and client channels are separate, so clients only ever see the client channel they belong to.' },
          { title: 'Chat lives next to the work', text: 'Channels sit in the same workspace as projects, tickets and invoices, so you stop copying messages between tools.' },
          { title: 'AI-assisted replies', text: 'AI reads the conversation context and suggests a reply you can send as-is, edit or ignore.' },
        ],
      },
    ],
    seoTitle: 'Team Chat & Client Messaging for Agencies | Taskip',
    metaDescription: 'Team chat and client channels in one workspace: AI-assisted replies, file sharing and internal threads, so client talk stops living in Slack and email.',
    definition: 'Taskip Discussion is a channel-based communication hub for agencies, separate team channels for internal work and client channels for external communication, with AI-assisted reply suggestions and full privacy controls on who sees what.',
    authorityLink: { label: 'Learn about collaborative software on Wikipedia', url: 'https://en.wikipedia.org/wiki/Collaborative_software' },
    hero: {
      headline: 'Team Chat That Keeps Your Team & Clients Connected',
      sub: 'Team chat and client messaging in one workspace: Slack-style channels for your team, separate client channels, and Notion-style editing.',
    },
    intro: {
      heading: 'Team Chat and Client Messaging, From Chaos to Clarity',
      text: 'Taskip organizes your team and client communication so everyone stays aligned, no more jumping to WhatsApp or your project tool for every quick question. Add a client to a channel the moment you need to, no IT approval, no guest-account limits, and control exactly which team members can manage it.',
    },
    contextualLinks: [
      { term: 'WhatsApp', slug: 'whatsapp' },
      { term: 'project', slug: 'project-management' },
      { term: 'team members', slug: 'team-management' },
    ],
    howToSteps: [
      { name: 'Create a channel', text: 'Set up a team channel for internal work or a client channel for external communication.' },
      { name: 'Add members', text: 'Add team members and/or clients, they\'re labeled differently so everyone knows who\'s who.' },
      { name: 'Set visibility', text: 'Choose public or private, and control who can manage or delete the channel.' },
      { name: 'Start messaging', text: 'Send messages, share files, and use AI-suggested replies to respond faster.' },
    ],
    comparisonRows: [
      { aspect: 'Structure', without: 'Team and client messages mixed in the same thread', with: 'Separate channels, clearly labeled who\'s who' },
      { aspect: 'Response time', without: 'Messages sit unanswered for hours', with: 'AI-suggested replies speed up responses' },
      { aspect: 'History', without: 'Decisions lost in scattered DMs', with: 'Full searchable history per channel' },
    ],
    featureSections: [
      {
        title: 'Rich Discussions for Teams & Clients',
        desc: 'Create dedicated channels for teams, clients, and projects, then collaborate with a powerful editor built for modern communication.',
        bullets: [
          'Team, client, and project channels',
          'Rich text editor',
          'Voice messages, files, and code blocks',
          'Mentions, links, and media sharing',
        ],
      },
      {
        title: 'Keep Every Conversation Organized',
        desc: 'Stay on top of every discussion with threads, direct messages, pinned updates, and project inboxes.',
        bullets: [
          'Threaded conversations',
          'Direct messages',
          'Pinned messages',
          'Project inboxes',
        ],
      },
      {
        title: 'Collaborate Faster With AI',
        desc: 'Write better messages, generate replies, and summarize conversations with AI built into every discussion.',
        bullets: [
          'AI reply suggestions',
          'Rewrite and improve messages',
          'Conversation summaries',
          'Faster team communication',
        ],
      },
      {
        title: 'Manage Channels With Complete Control',
        desc: 'Manage channels, members, and permissions from one place while keeping discussions secure and organized.',
        bullets: [
          'Edit channel settings',
          'Manage channel members',
          'Role-based permissions',
          'Public & private visibility',
        ],
      },
    ],
    mockupKeys: ['discussion', 'discussionThreads', 'discussionAI', 'channelSettings'],
    stats: [
      { value: '65%', label: 'faster team response time' },
      { value: '80%', label: 'less app switching' },
      { value: '98%', label: 'conversation resolution rate' },
      { value: '3hrs', label: 'saved per week on communication' },
    ],
    extraFeatures: [
      {
        title: 'Channels',
        bullets: [
          'Team channels for internal collaboration',
          'Client channels labeled separately',
          'Public and private visibility options',
          'Add/remove members anytime',
        ],
      },
      {
        title: 'Messaging',
        bullets: [
          'Private direct messages',
          'AI-assisted smart replies',
          'File attachments and link sharing',
          'Message reactions and threaded replies',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Discussion?', a: 'A communication hub for teams and clients, create channels, send messages, share links, and collaborate using AI-powered assistance, all in one organized place.' },
      { q: 'Can I add both team members and clients?', a: 'Yes. When creating or managing a channel, you can add both team members and clients, they’re labeled differently so you always know who’s who.' },
      { q: 'How does AI assistance work?', a: 'AI analyzes the conversation context and suggests relevant replies. You can use the suggestion as-is, edit it, or ignore it.' },
      { q: 'Can I edit or delete a channel?', a: 'Yes. Go to channel settings to edit the name and description, view members, or delete the channel. Only creators and admins can delete channels.' },
      { q: 'Can clients see internal team discussions?', a: 'No. Team channels and client channels are kept separate, clients only ever see the client channel they’re added to.' },
      { q: 'Does Taskip team chat replace Slack?', a: 'For client work, it does for most agencies: team and client channels, file sharing and AI-assisted replies live in the same workspace as your projects and invoices. If your company relies on Slack for company-wide chat and its app ecosystem, keep it for internal talk and use Taskip for client conversations.' },
    ],
  },
  {
    slug: 'meeting-scheduler',
    name: 'Meeting Scheduler',
    category: 'Communication',
    related: ['lead-management', 'team-chat', 'whatsapp', 'workflow-automation'],
    updatedAt: '2026-12-27',
    seoTitle: 'Client Meeting Scheduling Software for Agencies | Taskip',
    metaDescription: 'Let clients book meetings instantly with auto-generated Zoom/Meet links, timezone detection, and automated reminders. Cut no-shows by 85%.',
    definition: 'Taskip’s Meeting Scheduler (called "Booking Calendar" inside the app) creates shareable booking pages so clients can self-schedule meetings against your real-time availability, with auto-generated video links, automatic timezone conversion, custom drag-and-drop intake questions, branded booking pages, and reminders that cut no-shows by 85%.',
    authorityLink: { label: 'Learn about time zones on Wikipedia', url: 'https://en.wikipedia.org/wiki/Time_zone' },
    howToSteps: [
      { name: 'Set your availability', text: 'Define your weekly working hours, buffer times, and daily booking limits for each calendar.' },
      { name: 'Share your booking link', text: 'Send your personalized booking-page URL by email, on your site, or on social profiles.' },
      { name: 'Client picks a time', text: 'The client sees your live availability converted to their own timezone and books instantly.' },
      { name: 'Automatic confirmation & reminders', text: 'Taskip generates the video link and sends confirmation and reminder emails automatically.' },
    ],
    hero: {
      headline: 'A Meeting Scheduler That Lets Clients Book Instantly',
      sub: 'Create booking pages, set your availability, sync calendars, and let clients schedule meetings with Google Meet, Zoom, phone, or in person.',
    },
    intro: {
      heading: 'Scheduling Made Effortless',
      text: 'Set up your meeting scheduler in minutes and start booking appointments immediately, no more 5-email chains to find a time that works. Reminders send automatically, and a booked call can kick off a lead the moment it’s confirmed.',
    },
    contextualLinks: [
      { term: 'automatically', slug: 'workflow-automation' },
      { term: 'a lead', slug: 'lead-management' },
    ],
    comparisonRows: [
      { aspect: 'Booking', without: '5+ emails just to find a time that works', with: 'Clients pick a time from your live availability' },
      { aspect: 'Time zones', without: 'Manual conversions, missed meetings', with: 'Automatic timezone detection for every attendee' },
      { aspect: 'No-shows', without: 'No reminders, clients forget', with: 'Automated reminders cut no-shows by 85%' },
    ],
    featureSections: [
      {
        title: 'Spend Time Connecting, Not Coordinating',
        desc: 'Show your real-time calendar and let clients book instantly, so scheduling stops living in email.',
        bullets: [
          'Real-time availability, no manual updates',
          'Clients book directly, no email chain',
          'One link works everywhere, email, site, socials',
          'Buffer times and daily booking limits',
        ],
      },
      {
        title: 'Never Worry About Time Zones Again',
        desc: 'Taskip automatically detects time zones and shows everyone the right times in their local zone.',
        bullets: [
          'Automatic timezone detection',
          'Correct local time for every attendee',
          'Perfect for global teams and clients',
          'Multiple calendars for different meeting types',
        ],
      },
      {
        title: 'Reduce No-Shows by 85%',
        desc: 'Automated email reminders keep everyone on track, with all the details they need, video links, agendas, and prep materials.',
        bullets: [
          'Auto-generated Google Meet or Zoom links',
          'Custom reminder timing (5 min to 2 hours before) with editable merge-tag email content',
          'Easy rescheduling and cancellation for clients',
          'Custom cancellation/reschedule policies',
        ],
      },
      {
        title: 'Collect Information Before Meetings Start',
        desc: 'A drag-and-drop form builder collects what you need upfront, so you never walk into a meeting blind.',
        bullets: [
          'Drag-and-drop custom fields, phone, email, name, address, and more',
          'Required or optional per question',
          'Full meeting details view, attendee, time, answers',
          'Invitees can add additional attendees',
        ],
      },
      {
        title: 'Make Every Booking Page Feel Like Yours',
        desc: 'Choose a layout, set your accent color, and preview it live, clients book on a page that looks like your brand, not a generic scheduling tool. No Taskip branding or watermark, unlike free-tier schedulers that lock custom branding behind a paid upgrade.',
        bullets: [
          '3 booking-page templates, Classic, Modern, Minimal',
          'Custom accent color to match your brand',
          'Live preview before you publish',
          'Personalized link, book.yourbrand.com/your-slug',
        ],
      },
    ],
    mockupKeys: ['bookingCalendar', 'bookingTimezones', 'bookingReminders', 'bookingIntake', 'bookingBranding'],
    stats: [
      { value: '5+', label: 'hours reclaimed weekly, no more email chains' },
      { value: '85%', label: 'fewer no-shows with automated reminders' },
      { value: '0', label: 'manual timezone conversion errors' },
      { value: '1', label: 'link for every booking type you offer' },
    ],
    extraFeatures: [
      {
        title: 'Booking Pages',
        bullets: [
          'Multiple calendars for different meeting types',
          'Custom booking page URL to share anywhere',
          'Smart availability, buffers & daily limits',
          'Guests can add additional attendees',
        ],
      },
      {
        title: 'Reminders & Locations',
        bullets: [
          'Google Meet or Zoom auto-generated links',
          'Phone and in-person meeting support',
          'Automatic email reminders to reduce no-shows',
          'Timezone-smart scheduling for global clients',
        ],
      },
      {
        title: 'Branding & Guest Insights',
        bullets: [
          '3 booking-page templates plus custom accent color',
          'See guest device, browser, and country on every booking',
          'Personalized booking-page URL per calendar',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Meeting Scheduler?', a: 'Meeting Scheduler (called "Booking Calendar" inside the app) creates shareable booking pages where clients can schedule meetings with you directly. Set your weekly availability, choose a meeting type (Google Meet, Zoom, phone, or in-person), and share one link. Clients pick an open slot from your real-time calendar, and the meeting is confirmed instantly with no email back-and-forth required.' },
      { q: 'What meeting locations are supported?', a: 'Four location types: Google Meet and Zoom, both with an auto-generated video link created the moment a booking is confirmed; phone calls, where the client provides a number; and in-person meetings, where you set a custom physical address. Each calendar can be configured with a different default meeting method to match how you actually work.' },
      { q: 'Can I add custom questions to bookings?', a: 'Yes. A drag-and-drop form builder lets you add custom fields to any booking calendar (phone, email, name, address, dropdowns, checkboxes, and more), each one marked required or optional. Answers are collected before the meeting and appear on the booking\'s detail page, so you walk into every call already knowing what the client needs.' },
      { q: 'Can clients reschedule or cancel?', a: 'Yes. Every confirmed booking includes a confirmation email with direct links to reschedule or cancel, clients don\'t need to contact you to make a change. You control how much flexibility is allowed by setting a custom cancellation and reschedule policy, such as blocking changes within a set number of hours of the meeting.' },
      { q: 'How do I see my booked meetings?', a: 'The Schedules tab lists every meeting under Upcoming, Past, and Canceled filters, grouped by date. Each row shows the meeting title, attendee, time, and location, with a one-click join button for video meetings. Opening any booking shows the full submission, guest contact details, device and browser info, and any custom question answers.' },
      { q: 'Can I customize how my booking page looks?', a: 'Yes. Pick from 3 layout templates (Classic, Modern, and Minimal) and set a custom accent color to match your brand. Changes apply per calendar, so different meeting types can have different looks, and you can preview the public page live before publishing so clients never see a generic, unbranded scheduling page.' },
      { q: 'Can I customize the reminder emails?', a: 'Yes. Choose exactly when reminders go out, anywhere from 5 minutes to 2 hours before the meeting, with multiple reminder times allowed per calendar, and edit the email subject and message using merge tags like the invitee\'s name, the meeting title, and the meeting link, instead of relying on a fixed default template.' },
      { q: 'Is Meeting Scheduler included in my plan?', a: 'Yes. Meeting Scheduler is included on every Taskip plan at no extra cost; there\'s no separate add-on fee or usage limit to unlock booking calendars, custom intake forms, reminders, or branding. It ships alongside the rest of Taskip\'s client-portal and CRM tools from the Freelancer tier up.' },
    ],
  },
  {
    slug: 'support-tickets',
    name: 'Support Tickets',
    category: 'Communication',
    related: ['email-management', 'whatsapp', 'client-portal', 'workflow-automation', 'reporting-analytics'],
    updatedAt: '2026-12-27',
    extraSections: [
      {
        heading: 'Taskip Support Tickets vs a Full Helpdesk (Zendesk, Freshdesk)',
        intro: 'Zendesk and Freshdesk are built for large support teams serving thousands of customers. Agencies support a smaller set of clients they already work with every day.',
        items: [
          { title: 'Tickets next to the client work', text: 'Each ticket sits beside the client’s projects, invoices and messages, so your team has the full context without switching tools.' },
          { title: 'No separate helpdesk seats', text: 'Support Tickets is included on every Taskip plan, so you are not paying per agent for a second tool.' },
          { title: 'Portal and email intake', text: 'Clients open tickets from their branded portal or by emailing your workspace support address.' },
          { title: 'When a full helpdesk fits better', text: 'If you run high-volume support for thousands of end customers with call centers and knowledge bases, a dedicated helpdesk is the stronger choice.' },
        ],
      },
    ],
    seoTitle: 'Client Support Ticket System for Agencies | Taskip',
    metaDescription: 'Let clients raise and track tickets from their portal or by email. Priorities, AI-assisted replies, private notes and a full timeline, no extra helpdesk.',
    definition: 'Taskip Support Tickets lets clients create and track issues directly from their client portal, or by simply emailing your support address, which auto-converts into a ticket. Priority levels, built-in messaging, private internal notes, an AI-assisted reply draft, and a full activity timeline replace scattered support requests across email and chat.',
    authorityLink: { label: 'Learn about issue tracking systems on Wikipedia', url: 'https://en.wikipedia.org/wiki/Issue_tracking_system' },
    hero: {
      headline: 'Support Tickets That Turn Every Issue Into a Resolved Client',
      sub: 'Resolve customer issues with organized support tickets, priority levels, status tracking, internal collaboration, and AI-powered assistance.',
    },
    intro: {
      heading: 'From Issue to Resolution in 4 Simple Steps',
      text: 'Without a proper system, support issues get lost across email, chat, and calls, clients have no portal to check status, and your team has no central place to track them. Support Tickets is included on every plan, no per-ticket fee and no premium tier required.',
    },
    contextualLinks: [
      { term: 'email', slug: 'email-management' },
      { term: 'portal', slug: 'client-portal' },
    ],
    howToSteps: [
      { name: 'Client opens a ticket', text: 'A client raises an issue from their client portal, or simply sends an email to your dedicated support address, either way, a ticket is created instantly.' },
      { name: 'Team triages by priority', text: 'Your team assigns a priority level (Urgent, High, Medium, or Low) and an owner, so it is clear what needs attention first.' },
      { name: 'Reply from the thread', text: 'Messages go back and forth in the ticket itself, with AI-drafted reply suggestions and private internal notes your team can add without the client seeing them.' },
      { name: 'Resolve and log', text: 'Every reply, status change, and assignment is timestamped on the ticket\'s activity timeline, so nothing is lost once the issue is resolved.' },
    ],
    comparisonRows: [
      { aspect: 'Intake', without: 'Issues reported via email, chat, and calls with no record', with: 'Clients submit tickets from their portal, or by just sending an email' },
      { aspect: 'Prioritizing', without: 'Working through requests in random order', with: 'Four priority levels, Urgent to Low' },
      { aspect: 'Context', without: 'Re-explaining the issue every time', with: 'Full activity timeline attached to every ticket' },
    ],
    featureSections: [
      {
        title: 'Every Ticket Captures Full Context at a Glance',
        desc: 'Total, Pending, Solved, and Non-Replied counts sit above a live list, client, priority, and status visible without opening a single ticket.',
        bullets: [
          'Complete ticket & requester information in one row',
          'Subject, client, priority, status, and last activity at a glance',
          'Custom fields for your own workflow',
          'Submitted from the client portal or by email',
        ],
      },
      {
        title: 'Client Replies From Email, the Ticket Updates Itself',
        desc: 'Whether a ticket started in the portal or as an email, clients can just hit reply on the notification, Taskip pulls the message into the same thread automatically, no forwarding and no lost context.',
        bullets: [
          'Client hits reply on the ticket notification email',
          'Reply appends to the existing ticket thread instantly',
          'Tagged "via email" so your team knows how it arrived',
          'No portal login, no forwarding, nothing to miss',
        ],
      },
      {
        title: 'Communicate, and Keep Notes Private, Without Leaving the Ticket',
        desc: 'Built-in messaging keeps every reply attached to the ticket, with AI-drafted responses and internal notes your client never sees.',
        bullets: [
          'Built-in messaging per ticket, no email required',
          'AI-powered reply suggestions drafted from the thread',
          'Private internal notes visible only to your team',
          'File uploads attached directly to the ticket',
        ],
      },
      {
        title: 'Track Every Ticket to Resolution',
        desc: 'A full activity timeline logs every reply, status change, and assignment with a timestamp, nothing is ever "he said, she said."',
        bullets: [
          'Complete activity timeline per ticket',
          'Status changes and assignment history',
          'Resolution time visibility',
          'Nothing falls through the cracks',
        ],
      },
      {
        title: 'Turn Any Support Email Into a Ticket',
        desc: 'Give clients one support address. Every email that lands there becomes a ticket automatically, and every reply from their inbox attaches to the same thread, no portal login required on either side.',
        bullets: [
          'Dedicated support email address per workspace',
          'Incoming emails auto-convert into tickets instantly',
          'Client inbox replies attach to the existing ticket',
          'Automatic email reply confirms receipt the moment a ticket is created',
        ],
      },
    ],
    mockupKeys: ['ticketDashboard', 'ticketEmailReply', 'ticketThreadNotes', 'ticketHistory', 'ticketEmailIntake'],
    stats: [
      { value: '4', label: 'priority levels, Urgent to Low' },
      { value: '100%', label: 'ticket ownership visibility' },
      { value: '1', label: 'thread per ticket, from the portal or by email' },
      { value: '0', label: 'issues lost across scattered channels' },
    ],
    extraFeatures: [
      {
        title: 'Ticket Management',
        bullets: [
          'Drag-and-drop ticket board',
          'Custom fields and tags per workflow',
          'Four priority levels for triage',
          'Complete activity timeline',
        ],
      },
      {
        title: 'Communication & AI',
        bullets: [
          'Built-in messaging attached to each ticket',
          'AI-powered reply suggestions',
          'Private internal notes hidden from clients',
          'File uploads on every ticket',
        ],
      },
      {
        title: 'Email Intake',
        bullets: [
          'Dedicated support email address per workspace',
          'Incoming emails auto-convert into tickets',
          'Client inbox replies attach to the existing ticket',
          'No portal login required on either side',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Support Tickets?', a: 'A built-in system that helps you manage every client issue in one organized place. Clients open tickets from their portal or by email, your team assigns a priority and replies from the same thread, and a complete activity timeline tracks every status change, message, and assignment through to resolution, no more issues scattered across inboxes and chat apps.' },
      { q: 'Can clients create support tickets on their own?', a: 'Yes. Clients can submit support tickets directly from their client portal, filling in a subject, description, and priority, without needing any pre-existing order or service tied to the account. The ticket appears in your team\'s queue instantly with the client\'s full contact details attached.' },
      { q: 'Is there an activity log for each ticket?', a: 'Yes. Every ticket includes a complete, timestamped activity timeline showing every reply, status change, priority update, and assignment. Anyone on your team can open a ticket and see exactly what has happened and who did it, without needing to ask a teammate for context.' },
      { q: 'Does Taskip offer AI assistance for replies?', a: 'Yes. AI-powered suggestions draft a reply based on the ticket\'s full thread, so your team can respond faster without retyping the same explanations. You can send the suggestion as-is or edit it before replying, it never sends automatically without a team member reviewing it first.' },
      { q: 'Can clients open a ticket by just sending an email?', a: 'Yes. Every workspace gets a dedicated support email address, any message sent to it is converted into a ticket instantly, and when your client replies to the notification email, that reply attaches to the same ticket automatically. Neither side needs to log into the portal.' },
      { q: 'Can my team leave notes the client can\'t see?', a: 'Yes. Private internal notes sit alongside the client-facing thread on every ticket, marked clearly as private and never delivered to the client. Use them to flag account context, plan a fix internally, or hand a ticket off to a teammate without any of it reaching the client\'s side of the conversation.' },
      { q: 'Can I customize ticket fields or tags?', a: 'Yes. You can add custom fields and tags based on your own support workflow, so tickets carry exactly the information your team needs, beyond the built-in subject, priority, status, and description fields, and stay organized by issue type as your ticket volume grows.' },
      { q: 'Is Support Tickets included in my plan, or is it an extra add-on?', a: 'Support Tickets is included on every Taskip plan, from the Freelancer tier up, at no extra cost. Unlike WhatsApp, which is a separate paid add-on, there is no per-ticket fee or usage cap to unlock ticket creation, priority levels, private notes, AI reply suggestions, or email-to-ticket conversion.' },
      { q: 'Do I need Zendesk or Freshdesk if I use Taskip?', a: 'Not for client support in most agencies. Taskip tickets cover portal and email intake, priorities, AI-assisted replies, private notes and a full timeline. A dedicated helpdesk makes sense when you support thousands of end customers and need features like call centers and public knowledge bases.' },
    ],
  },
  {
    slug: 'workflow-automation',
    name: 'Workflow Automation',
    category: 'Automation & AI',
    related: ['taspi-ai-agent', 'mcp-server', 'lead-management', 'support-tickets'],
    updatedAt: '2026-10-15',
    extraSections: [
      {
        heading: '10 Agency Automation Recipes',
        intro: 'Ready-made patterns built from Taskip triggers, conditions, delays and actions. Start from one and adjust it to your process.',
        items: [
          { title: 'Form submitted → create lead', text: 'Map each form field into a new lead so enquiries land in your pipeline with no copy-paste.' },
          { title: 'New lead → welcome email', text: 'Send a personal welcome email the moment a lead is created, while interest is high.' },
          { title: 'New lead → follow-up after 3 days', text: 'Add a delay, then send a follow-up email so no lead goes cold waiting for a reply.' },
          { title: 'Quote accepted → convert to invoice', text: 'Turn the accepted quote into an invoice automatically so billing starts the same day.' },
          { title: 'Invoice paid → notify the team', text: 'Alert the account owner and project lead the moment a client pays.' },
          { title: 'Invoice paid → thank-you email', text: 'Send the client a thank-you and next-steps email right after payment.' },
          { title: 'New client → onboarding checklist', text: 'Send every new client the same onboarding checklist and welcome resources.' },
          { title: 'New client → 30-day check-in', text: 'Wait 30 days, then send a check-in email asking how the engagement is going.' },
          { title: 'Ticket created → auto-assign', text: 'Route every new support ticket to the right agent without manual triage.' },
          { title: 'High-priority ticket → alert a manager', text: 'Use a condition on ticket priority to notify a manager only when it matters.' },
        ],
      },
    ],
    seoTitle: 'Workflow Automation Software for Agencies | Taskip',
    metaDescription: 'Automate agency busywork with no-code workflows: triggers, conditions, delays and actions across leads, projects and invoices. See 10 ready recipes.',
    definition: 'Taskip Workflow Automation lets agencies build automated processes without code, triggers, conditions, delays, and actions connected visually on a drag-and-drop canvas. Every execution is logged to a full timeline, failed actions can auto-retry automatically, and webhooks connect workflows to external tools, replacing manual busywork with a reliable, repeatable process your whole team can trust.',
    authorityLink: { label: 'Learn about business process automation on Wikipedia', url: 'https://en.wikipedia.org/wiki/Business_process_automation' },
    howToSteps: [
      { name: 'Start a workflow', text: 'Build one from scratch, or pick a pre-built workflow from the template library and adjust it to fit.' },
      { name: 'Add a trigger', text: 'Choose the event that starts the workflow, a form submission, a new lead, a ticket, or any other change in Taskip.' },
      { name: 'Connect the logic', text: 'Drag in condition, delay, and action nodes and connect them visually to define exactly what happens and when.' },
      { name: 'Save and monitor', text: 'Activate the workflow and track every run in the execution timeline, with automatic retry if any action fails.' },
    ],
    hero: {
      headline: 'Workflow Automation for Every Manual, Repetitive Task',
      sub: 'Automate repetitive work with a drag-and-drop workflow builder featuring triggers, conditions, delays, and custom actions.',
    },
    intro: {
      heading: 'From Manual to Automated in 4 Steps',
      text: 'Manual busywork eats hours every week, chasing a new lead, following up a ticket, sending the same reminder twice. Workflow Automation runs those triggers automatically, retries failed actions on its own, and is included on every plan, no premium tier and no usage cap.',
    },
    contextualLinks: [
      { term: 'lead', slug: 'lead-management' },
      { term: 'ticket', slug: 'support-tickets' },
    ],
    comparisonRows: [
      { aspect: 'Repetitive tasks', without: 'Copy-paste, status updates, reminders, done manually every day', with: 'Triggers and actions run automatically' },
      { aspect: 'Reliability', without: 'One missed step breaks the process', with: 'Retry on failure with configurable attempts' },
      { aspect: 'Debugging', without: 'No idea what happened or why something failed', with: 'Full execution timeline for every run' },
    ],
    featureSections: [
      {
        title: 'Build Workflows With Complete Information',
        desc: 'Configure each action node in full, map form fields straight into lead, contact, or deal fields with no manual re-entry.',
        bullets: [
          'Map form fields directly to lead fields, First Name, Email, and more',
          'Required fields flagged automatically so nothing gets missed',
          'Same field-mapping works across every action type, Create Lead, Contact, Deal',
          'Bulk import from a pre-built template library',
        ],
      },
      {
        title: 'Branch Logic With Conditions and Delays',
        desc: 'Four node types cover every scenario (Trigger, Condition, Delay, and Action), each fully configurable.',
        bullets: [
          'Conditional if/then branching logic',
          'Timed delays for perfectly scheduled actions',
          'Automatic email and alert notifications',
          'Retry on failure with configurable retry count',
        ],
      },
      {
        title: 'Track Every Workflow in a Visual Timeline',
        desc: 'Get a complete history of every workflow execution, triggers fired, conditions checked, emails sent, actions completed.',
        bullets: [
          'Complete execution timeline',
          'Visual status indicators',
          'Error tracking & debugging',
          'Filter by workflow type',
        ],
      },
      {
        title: 'Connect to Any External Service',
        desc: 'Webhooks and API access let workflows reach beyond Taskip, while analytics track runs, success rates, and performance.',
        bullets: [
          'Webhooks & API for external services',
          'See exactly what your webhook receives back',
          'Auto-retry failed actions for reliability',
          'Scales from one workflow to dozens',
        ],
      },
    ],
    mockupKeys: ['workflowBuilder', 'workflowNodeTypes', 'workflowTimeline', 'workflowIntegrations'],
    stats: [
      { value: 'Every', label: 'plan includes workflow automation' },
      { value: '60%', label: 'faster follow-up time' },
      { value: '0', label: 'missed follow-ups with automated triggers' },
      { value: '95%', label: 'process consistency across the team' },
    ],
    extraFeatures: [
      {
        title: 'Workflow Builder',
        bullets: [
          'Visual drag-and-drop workflow creation',
          'Four node types, trigger, condition, delay, action',
          'Pre-built workflow template library',
          'Turn workflows on or off anytime',
        ],
      },
      {
        title: 'Reliability & Insight',
        bullets: [
          'Full execution timeline for every run',
          'Retry on failure with configurable attempts',
          'Workflow analytics, success rates & performance',
          'Webhooks & API for external services',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taskip Workflow Automation?', a: 'It lets you build automated processes without writing any code, workflows made of triggers, conditions, delays, and actions, connected visually on a drag-and-drop canvas. Use it to automate repetitive tasks like sending emails, updating records, assigning leads, or notifying your team, so your team spends less time on manual busywork and more time on real client work.' },
      { q: 'Can I track all workflow executions?', a: 'Yes. Every workflow run is logged automatically to a complete visual timeline, you can see each trigger fired, condition checked, delay completed, and action performed, along with clear status indicators for success or failure. You can also filter the timeline by workflow type, making it easy to debug exactly what happened and why on any specific run.' },
      { q: 'What types of nodes are available?', a: 'Four node types cover every scenario: Trigger (starts the workflow, e.g. a form submission or new lead), Condition (branches the flow with if/then logic), Delay (pauses for a set amount of time before continuing), and Action (performs a task, including sending emails and alerts). Each node type has its own full configuration options, and you can track node status as active, inactive, or in error.' },
      { q: 'What happens if an action fails?', a: 'Enable Retry on Failure on any action node and set how many times it should retry automatically before giving up. Every attempt, successful or failed, is recorded on the workflow\'s execution timeline, so you can see exactly which run failed, how many retries happened, and whether it eventually succeeded, without having to dig through logs manually.' },
      { q: 'Do I need to code to build a workflow?', a: 'No coding is required. Workflows are built visually by dragging trigger, condition, delay, and action nodes onto a canvas and connecting them, the same way you\'d sketch a flowchart. You can start from a blank canvas or bulk-import a workflow from the pre-built template library and customize it from there, without touching a single line of code.' },
      { q: 'Is Workflow Automation included in my plan, or does it cost extra?', a: 'Workflow Automation is included on every Taskip plan, from the Freelancer tier up, at no extra cost. Unlike WhatsApp, which is a separate paid add-on, there\'s no per-workflow fee or usage cap, you can build and run as many automated workflows as you need without upgrading or paying anything beyond your regular plan.' },
      { q: 'How is Taskip Workflow Automation different from Zapier or Activepieces?', a: 'Taskip workflows run inside Taskip on its own events, such as new leads, accepted quotes, paid invoices and new tickets, and are included in your plan within its monthly run limit. Zapier and Activepieces connect thousands of outside apps. Taskip integrates with both, so use native workflows for in-app steps and Zapier or Activepieces when a workflow has to reach other tools.' },
    ],
  },
  {
    slug: 'taspi-ai-agent',
    updatedAt: '2026-08-12',
    name: 'Taspi (AI Agent)',
    category: 'Automation & AI',
    related: ['mcp-server', 'workflow-automation', 'email-management', 'whatsapp'],
    seoTitle: 'Taspi, Taskip’s Built-In AI Agent for Agencies',
    metaDescription: 'Taspi is Taskip’s built-in AI agent, create invoices, add leads, draft replies, and summarize conversations, right inside your workspace.',
    definition: 'Taspi is Taskip’s built-in AI agent. It works inside your workspace to create invoices, add leads, draft client responses, summarize conversations, generate task lists, and answer questions about your workspace, part of what makes Taskip an AI-first client portal.',
    authorityLink: { label: 'Learn about intelligent agents on Wikipedia', url: 'https://en.wikipedia.org/wiki/Intelligent_agent' },
    howToSteps: [
      { name: 'Open the Taspi panel', text: 'Open the Taspi AI agent panel from anywhere in your Taskip workspace.' },
      { name: 'Ask in plain language', text: 'Type a request like "create an invoice for James Carter" or "summarize my chat with Marcus", no forms, no menus.' },
      { name: 'Review what Taspi prepares', text: 'Taspi finds the relevant contact or record and shows a summary card or drafted reply for you to check.' },
      { name: 'Confirm and it acts', text: 'Confirm, and Taspi executes the action directly, creating the invoice, adding the lead, or sending the drafted reply.' },
    ],
    hero: {
      headline: 'Meet Taspi\nThe AI Agent Inside Your Client Portal',
      sub: 'Ask Taspi to create invoices, manage projects, update CRM records, and complete routine work using natural language.',
    },
    intro: {
      heading: 'An AI Agent That Actually Works Inside Your Data',
      text: 'Taskip AI isn’t just a chatbot or AI writer. It works directly with your clients, projects, deals, and invoices to automate work and generate contextual replies, with monthly AI credits included in every paid plan.',
    },
    contextualLinks: [
      { term: 'email', slug: 'email-management' },
      { term: 'WhatsApp', slug: 'whatsapp' },
    ],
    comparisonRows: [
      { aspect: 'Admin work', without: 'Manually creating invoices, leads, and task lists', with: 'Ask Taspi, it acts directly on your workspace' },
      { aspect: 'Catching up', without: 'Scrolling through weeks of messages', with: 'Instant AI summaries of any conversation' },
      { aspect: 'Getting answers', without: 'Digging through menus to find workspace data', with: 'Ask Taspi anything about clients, deals, or projects' },
    ],
    featureSections: [
      {
        title: 'One Agent, Every Module',
        desc: 'Taspi isn’t a bot bolted onto one feature, the same chat acts on invoices, leads, pipeline deals, projects, support tickets, email, and WhatsApp.',
        bullets: [
          'Invoices, leads, and deals in one request',
          'Projects, support tickets, and task lists too',
          'Reaches email and WhatsApp conversations',
          'No switching tools or tabs to get it done',
        ],
      },
      {
        title: 'Moves Deals and Tasks Forward, Not Just Chats',
        desc: 'Ask Taspi to move a deal stage, assign a task, or close a ticket, it updates the real record, not just a chat log.',
        bullets: [
          '"Move the Acme deal to Negotiation", done',
          '"Assign the QA task to Sarah", assigned',
          '"Close ticket #204 as resolved", closed',
          'Every action writes back to your workspace data',
        ],
      },
      {
        title: 'Drafts and Summarizes Across Every Channel',
        desc: 'Taspi reads the full context of a client thread and drafts a reply in your tone, or gives you the summary instantly, email, WhatsApp, or a support ticket.',
        bullets: [
          'AI-drafted client responses in your tone',
          'Instant summaries of long conversations',
          'You review and send, always in control',
          'Works across email, WhatsApp, and support tickets',
        ],
      },
      {
        title: 'Ask Anything, Get Cross-Module Answers',
        desc: 'Get answers that pull from invoices, tickets, and pipeline at once, no dashboards to build first, no menus to dig through.',
        bullets: [
          '"How\'s the business looking this week?", one answer',
          'Pulls from invoices, deals, projects, and tickets together',
          'No separate app or tab to search through',
          'Part of every paid Taskip plan',
        ],
      },
    ],
    mockupKeys: ['taspiModules', 'taspiAction', 'taspiChannels', 'taspiAsk'],
    stats: [
      { value: 'AI', label: 'agent built directly into your workspace' },
      { value: '0', label: 'separate apps or tabs needed to get answers' },
      { value: '24/7', label: 'available inside Taskip' },
      { value: '1', label: 'AI agent inside the workspace, on paid plans' },
    ],
    extraFeatures: [
      {
        title: 'What Taspi Can Do',
        bullets: [
          'Create invoices and add leads on request',
          'Draft client responses in your tone',
          'Summarize conversations and project activity',
          'Generate task lists from deal or project context',
        ],
      },
      {
        title: 'How It Fits Your Workflow',
        bullets: [
          'Works across email, discussion, and WhatsApp',
          'Grounded in your real workspace data, not generic answers',
          'You review and approve before anything sends',
          'Included on paid Taskip plans',
        ],
      },
    ],
    faqs: [
      { q: 'What is Taspi?', a: 'Taspi is Taskip’s built-in AI agent, built directly into your workspace rather than bolted on as a separate app. It can create invoices, add leads, move pipeline deals, assign project tasks, close support tickets, draft client responses, summarize conversations, and answer questions about your data, all from one chat panel inside Taskip.' },
      { q: 'Does Taspi work with real data or generic answers?', a: 'Taspi works with your actual workspace data, deals, clients, projects, invoices, and support tickets, not generic responses. Every answer and action is grounded in what’s already in your Taskip account, so a summary or invoice it prepares reflects your real records, not a guess.' },
      { q: 'Will Taspi send messages without my approval?', a: 'No. Taspi drafts responses, summaries, and action cards, but nothing is sent or created until you review it and confirm. For actions like invoices or leads, it shows a summary card first; for client replies, you always approve the draft before it goes out.' },
      { q: 'Is Taspi included in every plan, and are there usage limits?', a: 'Taspi is included on every paid Taskip plan, with a monthly AI-token allowance that scales by tier, 200 on Freelancer, 1,000 on Startup Team, 4,000 on Growing Agency, and 10,000 on Agency Pro. Each reply, summary, or action Taspi takes uses tokens, which reset monthly.' },
      { q: 'Can Taspi work across WhatsApp and email?', a: 'Yes. Taspi can read and draft across email, WhatsApp, discussion channels, and support tickets, summarizing a busy thread or drafting a reply in your tone, no matter which channel the client messaged you on.' },
      { q: 'Can Taspi work with modules beyond invoices and leads?', a: 'Yes. Taspi reaches across your whole workspace, invoices, leads, pipeline deals, projects and tasks, support tickets, email, and WhatsApp are all the same chat. You’re not switching to a different bot for each part of the platform.' },
      { q: 'What’s the difference between Taspi and the MCP Server?', a: 'Taspi is the AI agent built into your Taskip workspace. You chat with it directly inside the app to create invoices, add leads, or draft replies. The MCP Server is different: it lets an external AI assistant, like Claude, connect to Taskip from outside and act on your data through its own interface. Use Taspi day-to-day inside Taskip; use the MCP Server if you already work from an AI assistant.' },
    ],
  },
  {
    slug: 'mcp-server',
    updatedAt: '2026-09-26',
    name: 'MCP Server',
    category: 'Automation & AI',
    related: ['taspi-ai-agent', 'workflow-automation', 'embed-widgets', 'reporting-analytics'],
    seoTitle: 'Taskip MCP Server for AI Assistants | Taskip',
    metaDescription: 'Taskip’s MCP server lets AI assistants like Claude connect to your workspace, look up clients, create tasks, draft invoices, and manage projects.',
    definition: 'Taskip has a native Model Context Protocol (MCP) server, so AI assistants like Claude Code, Claude Desktop, Cursor, and ChatGPT connect directly to your workspace through a standardized, secure connection. Your AI tools can look up clients, create tasks, draft invoices, and manage projects in Taskip on your behalf.',
    authorityLink: { label: 'Read the Model Context Protocol specification', url: 'https://modelcontextprotocol.io/' },
    hero: {
      headline: 'Taskip’s MCP Server Connects Any AI Assistant to Your Workspace',
      sub: 'Connect Claude Code, Claude Desktop, Cursor, ChatGPT, or any other MCP-compatible AI to your Taskip workspace through a secure MCP server with controlled access to business data.',
    },
    intro: {
      heading: 'A Standardized Way for AI to Work Inside Taskip',
      text: 'Model Context Protocol (MCP) is an open standard for connecting AI assistants to real applications. Taskip runs a native MCP server that works alongside Taspi, giving any MCP-compatible AI tool you already use, not just the one built into Taskip, full read and write access to your workspace with no custom integration code, unlike client-portal tools that have no first-party MCP server at all.',
    },
    contextualLinks: [
      { term: 'Taspi', slug: 'taspi-ai-agent' },
    ],
    comparisonRows: [
      { aspect: 'AI access', without: 'Copy-pasting data between Taskip and your AI assistant', with: 'AI assistants read your workspace directly' },
      { aspect: 'Actions', without: 'Manually creating tasks and invoices after an AI conversation', with: 'AI assistants create and update records for you' },
      { aspect: 'Integration effort', without: 'Custom integration code to build and maintain', with: 'Open MCP standard, no code required' },
    ],
    featureSections: [
      {
        title: 'Let Claude and Other AI Tools Read Your Workspace',
        desc: 'Connect any MCP-compatible AI assistant and it can query your workspace in plain language: contacts, leads, sales pipeline deals, projects and tasks, invoices and quotations, support tickets, inbox and WhatsApp threads, even time tracking and the billable ledger, no copy-pasting data back and forth.',
        bullets: [
          'Look up clients, leads, deals, and projects by name',
          'Check invoice and quotation status, or payment history',
          'Read support tickets, inbox threads, and WhatsApp conversations',
          'Pull dashboard stats and reports on demand',
          'Works the same way across Claude, ChatGPT, Cursor, and more',
        ],
      },
      {
        title: 'Let AI Take Action on Your Behalf',
        desc: "Beyond reading data, MCP-connected assistants can create and update records directly: drafting an invoice, creating a task, moving a deal to the next pipeline stage, or logging billable time. Each action lands in your workspace exactly as if you'd done it yourself.",
        bullets: [
          'Create tasks, leads, and contacts from a conversation',
          'Draft invoices and quotations for review before sending',
          'Move deals through your sales pipeline stages',
          'Log time entries and reply to tickets or emails',
          'Every write goes through the same permissions as your account',
        ],
      },
      {
        title: 'Standardized, Secure Connection',
        desc: 'MCP is an open protocol, not a Taskip-specific hack, so the exact same connection works with any assistant that supports the standard. Each AI client gets its own unique connection token, scoped to your workspace, that you can revoke independently at any time.',
        bullets: [
          'Open Model Context Protocol standard, not proprietary',
          'Per-app connection tokens, never a shared password',
          'Revoke any single connection without affecting the others',
          'Every tool call is logged for audit',
          'Works alongside Taspi, Taskip’s built-in AI agent',
        ],
      },
      {
        title: 'Built for Agencies Already Using AI Tools',
        desc: "If your team already works inside Claude, ChatGPT, Cursor, or another AI assistant, MCP means Taskip becomes part of that workflow instead of a separate app to switch to. Set the connection up once and it's available across your whole team.",
        bullets: [
          'Fits into your existing AI assistant workflow',
          'Reduces app-switching for routine lookups and updates',
          'Connect from Settings → Integrations → AI (MCP) in minutes',
          'One connection per AI client, set up once per person',
          'No proprietary integration code to maintain',
        ],
      },
    ],
    stats: [
      { value: '190+', label: 'tools AI assistants can call across your workspace' },
      { value: '1', label: 'connection, works with any MCP-compatible AI' },
      { value: '0', label: 'manual data exports needed' },
      { value: 'Secure', label: 'permissioned access to your workspace' },
    ],
    extraFeatures: [
      {
        title: 'AI Access',
        bullets: [
          'Look up clients, deals, and projects',
          'Read invoice status and payment history',
          'Create tasks and draft invoices',
          'Update records inside Taskip',
        ],
      },
      {
        title: 'Setup',
        bullets: [
          'Open standard, not a proprietary API to learn',
          'Works with Claude Code, Claude Desktop, Cursor, ChatGPT, and other MCP-compatible tools',
          'No integration code to maintain on your end',
          'Connect from Settings → Integrations → AI (MCP)',
        ],
      },
    ],
    faqs: [
      { q: "Is the MCP server available in Taskip yet?", a: "Yes. Taskip’s MCP server is live today. Generate a connection from Settings → Integrations → AI (MCP) in your workspace and connect any MCP-compatible AI assistant." },
      { q: 'What is the Taskip MCP server?', a: 'Taskip runs an MCP (Model Context Protocol) server, so AI assistants like Claude connect directly to your workspace, looking up clients, creating tasks, drafting invoices, and managing projects on your behalf.' },
      { q: 'What is Model Context Protocol?', a: 'MCP is an open standard for connecting AI assistants to real applications through a secure, standardized connection, instead of a custom integration per tool.' },
      { q: "Which AI assistants work with Taskip’s MCP server?", a: "Claude Code, Claude Desktop, Cursor, and ChatGPT (via a lightweight bridge) all connect today, along with any other MCP-compatible AI assistant. See the setup guide at docs.taskip.net for step-by-step instructions per client." },
      { q: 'Is the MCP connection secure?', a: 'Yes. Each AI client gets its own unique connection token, scoped to your workspace, you can revoke any connection at any time from Settings, and it immediately disconnects that client.' },
      { q: "Do I need to write code to set this up?", a: "No custom integration code is required. Generate a connection in Settings, paste the config into your AI client, and follow the standard MCP setup for that tool." },
    ],
  },
  {
    slug: 'time-tracking',
    updatedAt: '2026-08-31',
    name: 'Time Tracking',
    category: 'Sales & CRM',
    related: ['project-management', 'team-management', 'invoicing-software', 'reporting-analytics', 'project-budget-approval', 'project-profitability'],
    seoTitle: 'Time Tracking & Billing Software for Agencies | Taskip',
    metaDescription: 'Log billable hours per task, submit weekly timesheets for approval, and turn approved time straight into client invoices with Taskip Time Tracking.',
    definition: 'Taskip Time Tracking lets agencies and freelancers log billable hours directly against tasks, submit the week for approval, and turn approved hours into client invoices, one connected flow from timer to paid invoice instead of separate tools stitched together by hand.',
    authorityLink: { label: 'Learn about time tracking software on Wikipedia', url: 'https://en.wikipedia.org/wiki/Time_tracking_software' },
    hero: {
      headline: 'Time Tracking Built to Turn Hours Into Invoices',
      sub: 'Log time on the task, submit the week, get it approved, and bill it, all in one connected flow.',
    },
    intro: {
      heading: 'One Flow From Logged Hours to a Paid Invoice',
      text: 'Without built-in time tracking, billable hours live in a separate timer app and get re-typed into an invoice later. Taskip runs the whole cycle in one place: a team member logs time on a project task and submits the week, a manager approves it (or rejects it with a reason) individually or in bulk, and approved hours land in the Billable Ledger ready to become an invoice, so logged time and client billing never drift apart.',
    },
    contextualLinks: [
      { term: 'project', slug: 'project-management' },
      { term: 'invoice', slug: 'invoicing-software' },
    ],
    comparisonRows: [
      { aspect: 'Logging hours', without: 'Separate timer app disconnected from tasks and projects', with: 'Start a timer or log hours directly on the task' },
      { aspect: 'Reviewing time', without: 'Manual timesheets collected at month-end', with: 'Submitted weeks queue for approval, bulk-approve or reject with a reason' },
      { aspect: 'Billing', without: 'Re-typing hours into an invoice by hand', with: 'Approved hours sit in the Billable Ledger, ready to generate an invoice' },
    ],
    featureSections: [
      {
        title: 'Log & Submit Time on My Week',
        desc: 'Every team member logs time right on the task, sees their week at a glance, and submits it for approval in one action.',
        bullets: [
          'Start/stop timer or manual entry directly on a task',
          'Global Track time button starts a timer from anywhere: pick a project, an optional task, mark it billable',
          'Seven-day grid of hours logged, with billable totals',
          'Flags any past weekday under the expected daily hours',
          'Submit the whole week for approval in one action',
        ],
      },
      {
        title: 'Approve as a Manager',
        desc: 'One queue for every submitted entry across every project, reviewed by member or by project, approved in bulk or rejected with a reason.',
        bullets: [
          'Every submitted entry in one queue, with pending count and hours',
          'Group by team member or by project',
          'Select individually or approve in bulk',
          'Rejecting requires a reason, sent back to the submitter',
        ],
      },
      {
        title: 'Turn Approved Hours Into Invoices',
        desc: 'The Billable Ledger tracks every billable hour across every project, from available to invoiced, and generates the invoice from selected rows.',
        bullets: [
          'Every billable row: available, reserved, invoiced, or written off',
          'Totals split invoiced vs. not-yet-invoiced at a glance',
          'Assign a client to unassigned rows, individually or per project',
          'Generate an invoice straight from the selected rows',
        ],
      },
    ],
    mockupKeys: ['projectTimesheet', 'reportingWorkload', 'dashboard', 'billing'],
    stats: [
      { value: '4', label: 'statuses tracked from logged hour to invoice' },
      { value: '1', label: 'queue for every submitted timesheet' },
      { value: '0', label: 'hours re-typed into an invoice by hand' },
      { value: '1', label: 'reason required on every rejected entry' },
    ],
    extraFeatures: [
      {
        title: 'Tracking & Approval',
        bullets: [
          'Start/stop timers or manual entry on tasks',
          'Weekly grid flags days under expected hours',
          'Bulk-approve, or reject with a required reason',
          'Group approvals by team member or project',
        ],
      },
      {
        title: 'Billing',
        bullets: [
          'Billable Ledger across every project and client',
          'Assign a client to unassigned billable rows',
          'Generate an invoice from selected rows',
          'Export timesheets or the ledger for records',
        ],
      },
    ],
    faqs: [
      { q: 'Is Time Tracking available in Taskip?', a: 'Yes. Team members log time on tasks and submit weekly timesheets from My Week, managers approve or reject submissions from the Approvals queue, and approved hours land in the Billable Ledger ready to invoice.' },
      { q: 'Will time tracking connect to invoicing?', a: 'Yes. Approved hours sit in the Billable Ledger with a status of available, reserved, invoiced, or written off, and you can generate an invoice directly from the rows you select, no re-typing hours by hand.' },
      { q: 'Can a manager reject submitted hours?', a: 'Yes. Rejecting a submitted entry requires a reason, which goes back to the person who submitted it, so there are no silent rejections.' },
      { q: 'Who can see the Approvals queue and Billable Ledger?', a: 'My Week is open to everyone who tracks time. Team Timesheet, Approvals, and the Billable Ledger are restricted to managers and admins, since they carry other people’s hours, rates, and margins. Client-portal users have no access to this area at all.' },
      { q: 'What happens when a project reaches its time budget?', a: 'It depends on the project’s cap mode: a hard limit refuses new time, a limited overrun allows a set percentage more, and warn only never stops time. A refused team member can send a request to the client for more hours. See [Budget Approval](/features/project-budget-approval/). To see what tracked time costs against what a project earns, see [Project Profitability](/features/project-profitability/).' },
      { q: 'Is the approval workflow and Billable Ledger included on every plan?', a: 'Yes. Approvals and the Billable Ledger ship on every Taskip plan at one flat price, no per-user fee and no separate tier to unlock manager approvals, unlike tools that charge extra per seat just to review and approve time entries.' },
    ],
  },
  {
    slug: 'embed-widgets',
    name: 'Embeds',
    category: 'Automation & AI',
    related: ['service-catalog', 'client-portal', 'form-builder', 'mcp-server'],
    updatedAt: '2026-10-15',
    seoTitle: 'Embed Figma, Notion & Google Docs for Clients | Taskip',
    metaDescription: 'Share Figma files, Notion pages and Google Docs with clients inside your branded Taskip portal, without handing out logins or edit access.',
    definition: 'Taskip Embeds let you drop any external link (a Figma file, Google Doc, Notion page, dashboard, or Loom video) into a branded frame inside Taskip, then assign it to specific team members or clients. They open the frame and view the content directly, without ever needing a login or account on the original tool.',
    authorityLink: { label: 'Learn about the HTML iframe element on Wikipedia', url: 'https://en.wikipedia.org/wiki/HTML_iframe_element' },
    hero: {
      headline: 'Embed Figma, Notion & Google Docs Without Giving Away Access',
      sub: 'Embed websites, dashboards, documents, videos, and external tools directly into your Taskip workspace.',
    },
    intro: {
      heading: 'One Frame for Every Link You Need to Share',
      text: 'Sending a raw Figma or Notion link means managing accounts and permissions on someone else’s platform. An embed keeps it inside your client portal, where you already control who sees what, any URL, not a fixed app list, included free on every plan.',
    },
    contextualLinks: [
      { term: 'client portal', slug: 'client-portal' },
    ],
    comparisonRows: [
      { aspect: 'Access', without: 'Creating guest accounts on Figma, Notion, or Google Drive', with: 'Client or teammate opens the frame, no account needed' },
      { aspect: 'Sharing', without: 'Raw links passed around in email or chat, hard to revoke', with: 'One embed record, permissioned inside Taskip' },
      { aspect: 'Organization', without: 'Shared files scattered across Slack threads and emails', with: 'Every shared link listed in one Embeds table' },
    ],
    featureSections: [
      {
        title: 'Embed Figma for Client Review',
        desc: 'Drop a Figma design or prototype link into Taskip and share it with your client for review, they see the frame, not a Figma login screen.',
        bullets: [
          'Paste any Figma file or prototype link',
          'Client views it inside their portal, no account needed',
          'Zoom and pan controls built into the frame',
          'Built for design sign-off and feedback rounds',
        ],
      },
      {
        title: 'Embed a Google Doc for Instant Review',
        desc: 'Share a proposal, brief, or contract as a live Google Doc embed, no exporting to PDF, no separate share link to manage.',
        bullets: [
          'Works with Docs, Sheets, and Slides',
          'Content stays live, edits show up instantly',
          'Assign it to one client or your whole team',
          'No "request access" screen for viewers',
        ],
      },
      {
        title: 'Share Notion Pages With Clients (Plus Loom and More)',
        desc: 'Not limited to a fixed list of apps, if it has a URL, you can wrap it in a frame and share it: Notion docs, Loom walkthroughs, Airtable bases, internal dashboards.',
        bullets: [
          'One Title and URL is all it takes to create an embed',
          'Same access controls as every other embed',
          'Great for onboarding docs and internal SOPs',
          'No Taskip-specific format required on the other end',
        ],
      },
      {
        title: 'Share Without Giving Away Access',
        desc: 'Every embed is assigned to specific team members or clients, never a public link anyone can guess or forward.',
        bullets: [
          'Assign per team member or per client',
          'Revoke access anytime from the Embeds list',
          'No public URL to leak or get indexed',
          'Works for internal team files too, not just client-facing ones',
        ],
      },
    ],
    mockupKeys: ['embedFigma', 'embedGoogleDoc', 'embedNotion', 'embedAccess'],
    howToSteps: [
      { name: 'Click Add Embed', text: 'Open the Embeds tab in Taskip and click Add Embed to start a new one.' },
      { name: 'Paste a title and URL', text: 'Give it a title and paste the link, a Figma file, Google Doc, Notion page, or any other URL.' },
      { name: 'Assign team members or clients', text: 'Pick exactly who should be able to view it, specific teammates, specific clients, or both.' },
      { name: 'Share it, no login required', text: 'Assigned people open the frame directly from Taskip, no account or login on the original tool needed.' },
    ],
    stats: [
      { value: 'Any', label: 'URL, Figma, Notion, Google Docs, Loom, and more' },
      { value: '0', label: 'accounts or logins clients need on the original tool' },
      { value: '2', label: 'ways to assign, per team member or per client' },
      { value: 'No', label: 'public links, access is revocable anytime' },
    ],
    extraFeatures: [
      {
        title: 'What You Can Embed',
        bullets: [
          'Figma files and prototypes',
          'Google Docs, Sheets, and Slides',
          'Notion pages, Loom videos, Airtable bases',
          'Any other tool with a shareable URL',
        ],
      },
      {
        title: 'Access & Control',
        bullets: [
          'Assign to specific team members or clients',
          'No public link, viewers must be on the list',
          'Revoke access anytime, no re-sharing needed',
          'Every embed listed in one searchable table',
        ],
      },
    ],
    faqs: [
      { q: 'What can I embed?', a: 'Anything with a URL, Figma files and prototypes, Google Docs, Sheets, and Slides, Notion pages, Loom videos, Airtable bases, or internal dashboards. You’re not limited to a fixed list of supported apps: give it a title, paste the link, and it wraps in a frame ready to assign to a team member or client.' },
      { q: 'Does the client need an account on Figma, Notion, or Google?', a: 'No. They open the embed inside their Taskip client portal and view the content directly, no login, no account, and no "request access" screen on the original tool. This is the whole point of Embeds: you keep working in your usual tools, and clients never need credentials for any of them.' },
      { q: 'Who can see an embed?', a: 'Only the team members and clients you specifically assign to it, one by one, from the Add Embed form. There’s no public link generated; anyone not on that list gets an access-denied screen even if they somehow get hold of the URL, so nothing sits exposed on the open internet.' },
      { q: 'Can I revoke access later?', a: 'Yes. Open the embed from the Embeds list and remove a team member or client at any time, their access is cut off immediately. There’s no link to rotate or re-share with everyone else still on the list, since access is tracked per person, not per URL.' },
      { q: 'Does the embedded content stay up to date?', a: 'Yes. The frame loads the live source every time it’s opened, if you edit the Google Doc, update the Figma file, or revise the Notion page, viewers see the current version instantly. There’s nothing to re-upload or re-share after you make a change.' },
      { q: 'Is this the same as embedding my service catalog on my own website?', a: 'No, that’s a different capability. Embeds is for sharing external files and links with specific people inside Taskip, using per-person access control. Publishing a public service catalog, booking calendar, or form widget on your own website is handled separately and isn’t gated behind a login.' },
      { q: 'Does Embeds cost extra?', a: 'No. External App Embeds are included on every Taskip plan, from the free Starter tier through Agency Pro, with no add-on fee and no per-embed charge, unlike WhatsApp, which is a separate add-on starting at $5/mo. Create as many embeds as you need at no additional cost.' },
    ],
  },
  {
    slug: 'reporting-analytics',
    updatedAt: '2026-08-12',
    name: 'Reporting',
    category: 'Automation & AI',
    related: ['sales-pipeline', 'invoicing-software', 'project-management', 'support-tickets', 'project-profitability'],
    seoTitle: 'Reporting & Analytics Software for Agencies | Taskip',
    metaDescription: 'See revenue, project health, service performance, and team workload in one reporting dashboard. Real-time analytics across every part of your agency.',
    definition: 'Taskip Reporting is a library of 70+ prebuilt reports covering finance, invoicing, projects, leads, deals, clients, service catalog, support, meetings, and team performance, all pulled live from your Taskip data. Instead of a separate spreadsheet you update by hand, every report reflects the current state of your agency in real time.',
    authorityLink: { label: 'Learn about business intelligence on Wikipedia', url: 'https://en.wikipedia.org/wiki/Business_intelligence' },
    hero: {
      headline: 'See Your Whole Agency in One Reporting & Analytics Dashboard',
      sub: 'Monitor revenue, project performance, team workload, and service delivery with real-time dashboards and reporting.',
    },
    intro: {
      heading: 'Stop Building Reports Manually',
      text: 'Turn your clients, projects, invoices, services, and workflows into 70+ real-time reports. No spreadsheets, no report builder- included in every plan.',
    },
    contextualLinks: [
      { term: 'invoices', slug: 'invoicing-software' },
      { term: 'projects', slug: 'project-management' },
    ],
    comparisonRows: [
      { aspect: 'Reporting', without: 'Manually updating spreadsheets every week', with: 'Live dashboard pulled directly from your data' },
      { aspect: 'Status meetings', without: 'Piecing together updates from 10 different sources', with: 'Revenue, projects, and team status in one view' },
      { aspect: 'Decisions', without: 'Guessing which services or team members perform best', with: 'Service and workload analytics guide decisions' },
    ],
    featureSections: [
      {
        title: 'Track Revenue as It Happens',
        desc: 'See paid, pending, and overdue revenue in real time, pulled directly from your invoices and quotations, no manual reconciliation.',
        bullets: [
          'Real-time revenue, paid, pending, overdue',
          'Filter by client, service, or date range',
          'Quote-to-invoice conversion tracking',
          'Outstanding balance at a glance',
        ],
      },
      {
        title: 'Monitor Project Health Across the Board',
        desc: 'See every project’s status, deadline risk, and progress in one view instead of opening each project individually.',
        bullets: [
          'Project health and deadline-risk indicators',
          'Progress rollup across every active project',
          'Bottleneck detection from task data',
          'Drill into any project for full detail',
        ],
      },
      {
        title: 'See Which Services Actually Sell',
        desc: 'Service analytics show best sellers, average order value, and conversion rate so you know what to double down on.',
        bullets: [
          'Best-selling services and packages',
          'Average order value and conversion rate',
          'Compare tiers, Basic vs Standard vs Premium',
          'Pulled directly from your service catalog',
        ],
      },
      {
        title: 'Track Team Workload and Billable Time',
        desc: 'See who’s over or under capacity and how much billable time each team member logged, without a separate spreadsheet.',
        bullets: [
          'Workload view, over or under capacity',
          'Billable hours by team member',
          'Cost tracking per team or project',
          'Workflow success rates and run history',
        ],
      },
    ],
    mockupKeys: ['reportingRevenue', 'reportingProjectHealth', 'reportingServices', 'reportingWorkload'],
    stats: [
      { value: 'Real-time', label: 'revenue and project data, no manual updates' },
      { value: '70+', label: 'prebuilt reports across finance, projects, services, and team' },
      { value: '0', label: 'spreadsheets to maintain separately' },
      { value: '1', label: 'dashboard for your whole agency' },
    ],
    extraFeatures: [
      {
        title: 'Revenue & Services',
        bullets: [
          'Paid, pending, and overdue invoice totals',
          'Service analytics, best sellers, conversion rate',
          'Quote acceptance and conversion tracking',
          'Filter by client, service, or date range',
        ],
      },
      {
        title: 'Projects & Team',
        bullets: [
          'Project health and deadline-risk indicators',
          'Team workload and billable-hour tracking',
          'Workflow success rates and execution history',
          'Drill into any project, client, or team member',
        ],
      },
    ],
    faqs: [
      { q: 'How many reports does Taskip Reporting include?', a: '70+ prebuilt reports, organized by category in the Reports sidebar, Finance (revenue summary, invoice summary, MRR/ARR, payment gateway performance, tax, outstanding invoices, cash flow), Projects, Leads, Deals, Clients, Service Catalog, Support, Meetings, Emails, WhatsApp, Forms, Documents, Automation, and Team. There’s no custom report builder to configure, pick a report and it’s already populated with your live data.' },
      { q: 'What does Taskip Reporting show?', a: 'Revenue (paid, pending, overdue), project health and deadline risk, service performance (best sellers, average order value, conversion rate), and team workload and billable hours, plus dozens more reports across every module in Taskip, from support-ticket SLA compliance to lead-source breakdowns, all pulled directly from your live data.' },
      { q: 'Do I need to set anything up to get reports?', a: 'No. Every one of the 70+ prebuilt reports pulls directly from your invoices, projects, service catalog, support tickets, and workflows as you use Taskip; there’s no separate configuration step, no report builder, and nothing to design from scratch before you can see results.' },
      { q: 'Can I filter reports by client or date range?', a: 'Yes. Revenue, project, and most other reports can be filtered by client, service, or date range so you can answer specific questions quickly, for example, revenue from one client last quarter, or overdue invoices in the last 30 days, without exporting to a spreadsheet.' },
      { q: 'Does reporting update in real time?', a: 'Yes. Because every report reads directly from live Taskip data, it reflects the current state of your invoices, projects, tickets, and workflows the moment you open it, no manual refresh, no scheduled export, and no stale numbers to double-check before a client call.' },
      { q: 'Can I see performance for a specific team member?', a: 'Yes. The team workload view breaks down billable hours and task load per member so you can see who’s over or under capacity, and the Member Performance and Agent Performance reports show individual completion rates alongside team-wide totals.' },
      { q: 'Where do I see project profit?', a: 'Revenue, labor, expenses, profit and margin for each project are on the project’s Finance tab, and the Profit tracker compares projects over a period. See [Project Profitability](/features/project-profitability/).' },
    ],
    howToSteps: [
      { name: 'Open Reports from the sidebar', text: 'Click Reports in the main navigation to open the library of 70+ prebuilt reports, organized by category, Finance, Projects, Leads, Deals, Clients, Service Catalog, Support, and more.' },
      { name: 'Pick a report', text: 'Search or browse to the report you need, for example Revenue Summary, Outstanding Invoices, Project Overview, or Support Tickets. Each one opens already populated with your live data.' },
      { name: 'Filter by client, service, or date range', text: 'Narrow any report to a specific client, service, or time period using the built-in filters and date picker, no export or spreadsheet formulas required.' },
      { name: 'Save or export', text: 'Save a filtered view for quick access later, or export it to CSV to share outside Taskip.' },
    ],
  },
  {
    slug: 'project-profitability',
    name: 'Project Profitability',
    category: 'Client Delivery',
    updatedAt: '2026-10-28',
    related: ['project-budget-approval', 'time-tracking', 'invoicing-software', 'project-management', 'reporting-analytics'],
    relatedComparisons: ['taskip-vs-hello-bonsai'],
    seoTitle: 'Project Profitability Software for Agencies | Taskip',
    metaDescription: 'Project profitability software for agencies: see revenue, labor, expenses, profit and margin on every project, track expenses by category and compare projects.',
    definition: 'Taskip Project Profitability shows an agency what each project earns, costs and leaves behind. A Finance tab on every project works out revenue, labor, expenses, profit and margin from the time, invoices and expenses already recorded in Taskip, and an Expense tracker and a Profit tracker compare projects across the workspace.',
    hero: {
      headline: 'Project Profitability Software for Agencies',
      sub: 'See revenue, labor, expenses, profit and margin on every project, track expenses by category and compare projects over any period. Revenue follows how you bill, and gaps in the data are shown, not hidden.',
    },
    intro: {
      heading: 'Find Out Whether a Project Pays While It Is Still Running',
      text: 'Many agencies learn that a project lost money only after the last invoice goes out. Taskip puts revenue, labor and expenses side by side on each project, using the time tracking and invoicing you already do, so a thin margin is visible before the next project is quoted.',
    },
    contextualLinks: [
      { term: 'time tracking', slug: 'time-tracking' },
      { term: 'invoicing', slug: 'invoicing-software' },
    ],
    comparisonRows: [
      { aspect: 'Profit per project', without: 'A spreadsheet that mixes invoices, timesheets and receipts and is rebuilt after the project ends', with: 'A Finance tab on each project with revenue, labor, expenses, profit and margin' },
      { aspect: 'Fixed price work', without: 'Hours multiplied by a rate, even when the client agreed a fixed fee', with: 'Revenue is what has been invoiced, with the planned contract value shown beside it' },
      { aspect: 'Expenses', without: 'Receipts in inboxes and subcontractor bills that never reach the project', with: 'Expenses recorded on the project by category, with the receipt attached' },
      { aspect: 'Missing cost rates', without: 'Time with no cost rate quietly counts as free', with: 'Left out of labor and shown as coverage, so you can see what is not costed yet' },
      { aspect: 'What clients see', without: 'Either nothing, or a risk of showing them your margins', with: 'Revenue side only, when the project allows it. Cost, labor and profit are never sent to the client' },
    ],
    featureSections: [
      {
        title: 'See Revenue, Cost, Profit and Margin on Every Project',
        desc: 'Each project has a Finance tab for the people allowed to see it. It shows whether the project makes money and how much of the budget is used.',
        bullets: [
          'Profit card with Revenue, Total cost, Profit and Margin, and a loss shown in red',
          'Cost card with Labor, Expenses and Total cost',
          'Budget card with hours and amount used against the project budget',
          'Labor by member, with each person’s hours and labor cost',
        ],
      },
      {
        title: 'Revenue That Follows the Way You Bill',
        desc: 'Revenue is worked out from the project’s billing type, so a fixed price project is not judged by hours times rate.',
        bullets: [
          'Hourly: approved billable hours that have not been written off',
          'Fixed price and retainer: the amount invoiced on the project',
          'Non-billable and internal projects count no revenue',
          'Planned (contract value), invoiced and collected sit beside revenue and are never added to it',
          'An invoice raised in advance for extra hours is counted once, and those hours are not billed again',
        ],
      },
      {
        title: 'Track Expenses Per Project, Then Across All Projects',
        desc: 'Record an expense on the project it belongs to. The Expense tracker lists them all in one place.',
        bullets: [
          'Categories: Subcontractor, Software, Travel, Hosting and Other, with description, amount, date, vendor and an optional receipt',
          'Saved expenses count toward the project’s cost and profit',
          'Expense tracker filters by category, dates, vendor and who added it',
          'Totals by category and by month for each currency, and an Export CSV of everything that matches your filters',
        ],
      },
      {
        title: 'Compare Projects in the Profit Tracker',
        desc: 'One table for every project you are allowed to see, using the same calculation as each project’s Finance tab.',
        bullets: [
          'Period: All time, This month, Last 30 days, This quarter, This year, or your own dates',
          'Compare with the previous period to see how revenue, cost and profit moved',
          'Filter by billing type and sort by revenue, cost, profit or margin',
          'Budget used and revenue against the planned contract value for each project',
          'Export CSV with the columns you see, plus a total line for each currency',
        ],
      },
      {
        title: 'Honest Figures, With the Gaps Shown',
        desc: 'Profit is only useful if you can see what it leaves out, so Taskip shows the edges instead of hiding them.',
        bullets: [
          'Time with no cost rate is left out of labor, and the Finance tab shows what share of the time was costed',
          'Invoices, expenses and time in another currency are flagged and left out, never converted',
          'Profit is gross profit: overheads are not included',
          'When a project is closed, its final figures are recorded and kept, even if it is reopened later',
        ],
      },
      {
        title: 'What Your Client Sees, and What They Never Do',
        desc: 'Sharing finances with a client is off by default and is set one project at a time under Settings, Access & client portal.',
        bullets: [
          'When you turn it on, the client sees a Project finances card on the project Overview',
          'The card shows Agreed, Invoiced, Paid and Still to pay, plus Paid in advance, not yet used when they have paid ahead',
          'Cost, labor, time spent and profit are never shown, and never sent to the client’s browser',
          'Clients never see the Expense tracker or the Profit tracker',
        ],
      },
    ],
    howToSteps: [
      { name: 'Set up billing on the project', text: 'Under the project’s Billing and budget settings, choose the billing type, currency, billable rate, cost rate and contract value.' },
      { name: 'Track time and record expenses', text: 'Log time on tasks, and add expenses on the project’s Finance tab with a category, amount, date and an optional receipt.' },
      { name: 'Read the Finance tab', text: 'Open the Finance tab to see revenue, labor, expenses, profit, margin and the budget used so far.' },
      { name: 'Compare projects', text: 'Open the Expense tracker and the Profit tracker, pick a period, filter by billing type and export the result to CSV.' },
    ],
    mockupKeys: ['reportingRevenue', 'billing', 'reportingProjectHealth', 'projectOverview', 'projectTimesheet', 'clientPortalInvoicePaid'],
    stats: [
      { value: '5', label: 'expense categories: subcontractor, software, travel, hosting and other' },
      { value: '5', label: 'billing types, each with its own revenue rule' },
      { value: '2', label: 'trackers across projects, Expenses and Profit, both with CSV export' },
      { value: '0', label: 'cost, labor or profit figures sent to a client' },
    ],
    extraFeatures: [
      {
        title: 'Who Can Use This',
        bullets: [
          'Administrators and Managers can open the Finance tab, the Expense tracker and the Profit tracker by default',
          'Members and custom roles need an administrator to grant Project Finance and Project Expenses',
          'Having the Projects permission alone does not open these pages',
          'Clients see only the revenue side of their own project, and only when the project allows it',
        ],
      },
      {
        title: 'Limits to Know About',
        bullets: [
          'Gross profit only: overheads are not included',
          'No currency conversion: each currency gets its own figures',
          'Fixed price and retainer revenue depends on invoices being issued on the project',
          'Margin shows a dash when a project has no revenue yet',
        ],
      },
    ],
    faqs: [
      { q: 'How is project profit calculated?', a: 'Profit is recognised revenue minus total cost, and margin is profit divided by revenue. Total cost is labor (tracked time that is no longer a draft and was not rejected, multiplied by the cost rate on each entry) plus the expenses recorded on the project. It is gross profit, so overheads are not included, and margin shows a dash when revenue is zero.' },
      { q: 'Is a fixed price project counted by hours?', a: 'No. For fixed price and retainer projects, revenue is the amount invoiced on the project, not hours times rate, and draft, void, canceled and failed invoices are ignored. The planned contract value, the invoiced amount and the collected amount are shown beside revenue and never added together. The hours still count as labor cost, so you see what the work cost against what you billed.' },
      { q: 'What happens with other currencies?', a: 'Taskip never converts money. Each project reports in its own currency, and an invoice, expense or time entry in a different currency is left out of that project’s figures, with a note saying how many rows were left out. The Expense tracker and the Profit tracker show a separate block of figures for each currency and never add them together.' },
      { q: 'What if some time has no cost rate?', a: 'It is left out of labor instead of being counted as free, so profit can look higher than it really is until the gap is closed. The Finance tab shows what percentage of the project’s time was costed. To fix it, set a cost rate for the person, the project, its billing profile or the workspace.' },
      { q: 'Can my client see my margins?', a: 'No. A client sees the revenue side only, and only when the project allows it. Show finances to client is off by default and is set per project. When it is on, the client sees Agreed, Invoiced, Paid and Still to pay on the project Overview. Cost, labor, time spent and profit are never shown to the client and never sent to their browser.' },
      { q: 'Who can see project profitability?', a: 'Administrators and Managers can open the Finance tab, the Expense tracker and the Profit tracker by default. Members and custom roles can only if an administrator grants them the Project Finance and Project Expenses permissions, and having the Projects permission alone does not open these pages. Clients never see the trackers. To control what happens when a project reaches its hours or money budget, see [Budget Approval](/features/project-budget-approval/).' },
    ],
  },
  {
    slug: 'project-budget-approval',
    name: 'Budget Approval',
    category: 'Client Delivery',
    updatedAt: '2026-10-28',
    related: ['project-profitability', 'time-tracking', 'invoicing-software', 'client-portal'],
    seoTitle: 'Project Budget Control Software: Caps and Client Approval | Taskip',
    metaDescription: 'Project budget control software for agencies: set a hard cap, limited overrun or warn only, and let the client approve extra hours before the work goes on.',
    definition: 'Taskip Budget Approval controls what happens when a project reaches its hours or money budget. The workspace owner sets the policy, each project picks a cap mode, a refused team member can send a request, and the project’s client approves or declines it. The extra work is then billed later, or invoiced first with work continuing after payment.',
    hero: {
      headline: 'Project Budget Caps and Client Approval for Extra Hours',
      sub: 'Choose what happens when a project reaches its budget. The team asks, the client approves or declines, and the extra hours are billed later or invoiced first.',
    },
    intro: {
      heading: 'Stop Scope Creep From Turning Into Unbilled Work',
      text: 'When a project runs past its budget, the extra hours usually get absorbed or argued about later. Taskip turns that moment into a clear step: time is refused or flagged at the cap, the team can ask the client for more, and the answer is on record. It works with time tracking and invoicing in the same workspace.',
    },
    contextualLinks: [
      { term: 'time tracking', slug: 'time-tracking' },
      { term: 'invoicing', slug: 'invoicing-software' },
    ],
    comparisonRows: [
      { aspect: 'Reaching the budget', without: 'Nobody notices until the hours are already worked', with: 'A cap mode per project, plus alerts to the people the owner chooses' },
      { aspect: 'Asking for more', without: 'An email thread that gets lost, or extra hours absorbed', with: 'A request from the refused team member, answered by the client on the project Overview' },
      { aspect: 'Paying for it', without: 'Extra hours billed after the fact and disputed', with: 'Bill later, or invoice first and let work continue once it is paid' },
      { aspect: 'Stale requests', without: 'A question left unanswered for weeks', with: 'The client is reminded, administrators are told, and the request expires after 7 days' },
    ],
    featureSections: [
      {
        title: 'Choose What Happens at the Budget',
        desc: 'Each project can have a budget in hours, in billable amount, or both. A cap mode decides what the budget means.',
        bullets: [
          'Hard limit: new time can no longer be tracked once the budget is reached. This is the default',
          'Limited overrun: time can go over by a percentage you set, then stops',
          'Warn only: time is never stopped, and people are told as the budget is used up',
          'Time that was already logged is never removed, even if a budget is lowered later',
        ],
      },
      {
        title: 'Alerts Go to the People You Choose',
        desc: 'The owner decides who hears about a budget being used up, and how.',
        bullets: [
          'Alert at chosen percentages of a budget (80, 90 and 100 by default)',
          'Choose who is told, and whether by in-app notification, email or both',
          'Optionally tell them when time is refused',
          'Alerts come from a background check, so they can arrive a little after the time was logged',
        ],
      },
      {
        title: 'Refused Time Becomes a Request',
        desc: 'A team member who is refused sees which limit was reached, with a Request more button.',
        bullets: [
          'Ask for more hours or more money, choose how it should be paid and add a reason',
          'Administrators, managers and project members or leads can send a request',
          'One request at a time for the same budget, so the client is not flooded',
          'A request waits up to 7 days. The client is reminded half way and on the last day, and it expires if nobody answers',
        ],
      },
      {
        title: 'The Client Approves or Declines From the Project',
        desc: 'The client answers in a Budget approval card on the project Overview, with the amount, the reason and what approving will do. An email tells them a request is waiting and links to it.',
        bullets: [
          'Approve or Decline, with an optional note',
          'Only the project’s client can answer, unless the owner lets administrators answer for the client (off by default)',
          'When an administrator answers for the client, the request shows it and the client is told',
          'Administrators are told when a request waits longer than the owner’s limit, 48 hours by default',
        ],
      },
      {
        title: 'Bill Later, or Invoice First and Work After Payment',
        desc: 'The owner decides which ways to settle a request are on. Bill later is the default.',
        bullets: [
          'Bill later: the budget goes up on approval and the extra work is invoiced later as usual',
          'Invoice first: an invoice is sent on approval, and by default work continues once it is paid',
          'The request shows Waiting for payment with a link to the invoice, and the client sees Approved. Waiting for your payment.',
          'Work paid for in advance is never billed a second time',
          'Invoice first needs a billing contact and an hourly rate',
        ],
      },
      {
        title: 'One Policy Screen for the Workspace Owner',
        desc: 'Settings, Time tracking, Budget policy holds the rules for every project. Only the workspace owner sees it.',
        bullets: [
          'Which cap modes projects may use, the default mode for new projects and the default overrun percentage',
          'Whether project leads can change budget caps',
          'Whether the team must ask the client before raising a budget (off by default)',
          'Whether administrators may answer for the client, and whether they may let work go on before payment, with a note (both off by default)',
        ],
      },
    ],
    howToSteps: [
      { name: 'Set the budget policy', text: 'As the workspace owner, open Settings, Time tracking, Budget policy and choose the cap modes, alerts and request rules for your workspace.' },
      { name: 'Set a project budget and cap mode', text: 'Under the project’s Billing and budget settings, enter the maximum hours or billable amount and choose what happens when the budget is reached.' },
      { name: 'Request more when time is refused', text: 'A team member who is refused clicks Request more, chooses hours or money, how it should be paid, and adds a reason.' },
      { name: 'Let the client decide', text: 'The client approves or declines in the Budget approval card on the project Overview. An email tells them a request is waiting.' },
      { name: 'Carry on after approval or payment', text: 'With bill later, work continues at once. With invoice first, work continues once the invoice is paid, unless an administrator is allowed to let it go on earlier.' },
    ],
    mockupKeys: ['projectTimesheet', 'reportingProjectHealth', 'projectOverview', 'clientPortalInvoicePaid', 'billing', 'invoicePayments'],
    stats: [
      { value: '3', label: 'cap modes: hard limit, limited overrun and warn only' },
      { value: '7 days', label: 'before an unanswered request expires' },
      { value: '48 hours', label: 'default wait before administrators are told, set by the owner' },
      { value: '2', label: 'ways to settle a request: bill later or invoice first' },
    ],
    extraFeatures: [
      {
        title: 'Who Can Use This',
        bullets: [
          'The Budget policy screen is for the workspace owner only',
          'Administrators, managers and project members or leads can send a request',
          'The project’s client answers, or an administrator on their behalf if the owner allows it',
          'Only administrators can let work go on before payment, and only if the owner allows it',
        ],
      },
      {
        title: 'Defaults at a Glance',
        bullets: [
          'Hard limit is the default cap mode, and existing projects stay on it',
          'Bill later is the only way offered until the owner opens invoice first',
          'The team does not have to ask the client first unless the owner turns that on',
          'Administrators answering for the client, and letting work go on before payment, are both off',
        ],
      },
    ],
    faqs: [
      { q: 'What happens when a project reaches its budget?', a: 'It depends on the project’s cap mode. With the default Hard limit, new time can no longer be tracked once the budget is reached. With Limited overrun, time can go over by a percentage you set and then stops. With Warn only, time is never stopped and people are told as the budget is used up. Time that was already logged is never removed. A team member who is refused sees which limit was reached and a Request more button.' },
      { q: 'Can the client decline an extra hours request?', a: 'Yes. The client sees the request in a Budget approval card on the project Overview, with the amount, the reason and what approving will do. An email tells them it is waiting and links to it. They can add a note and click Approve or Decline. If nobody answers, the request expires after 7 days.' },
      { q: 'Does the client pay before work continues?', a: 'Only if you choose it. Bill later is the default: when the client approves, the budget goes up and time tracking carries on, and the extra work is invoiced later as usual. With invoice first, an invoice is sent when the client approves and, by default, work continues once it is paid. The workspace owner decides which of these ways are on, and invoice first needs a billing contact and an hourly rate. See [invoicing](/features/invoicing-software/) for how invoices are sent and paid.' },
      { q: 'Who can let work go on before the invoice is paid?', a: 'Only an administrator, and only when the workspace owner has turned on the option for administrators to let work go on before payment, which is off by default. The administrator must write a note, the budget goes up at once, the invoice stays owed and the note is kept on the request.' },
      { q: 'Does this work for fixed price projects?', a: 'The budget caps are set in hours, in billable amount, or both, whatever the billing type. On a fixed price project the contract value is what the client agreed to pay and is not the cap, so set a maximum hours budget to protect the fee. To see whether the fixed fee still leaves a margin, use [Project Profitability](/features/project-profitability/).' },
      { q: 'Can the team change a budget without asking the client?', a: 'By default, yes: people who are allowed to change a project’s budget can still do it, and project leads can change caps unless the owner limits that to administrators and managers. The owner can switch on a rule that the team must ask the client for more budget. It is off by default. When it is on, the team cannot raise a budget from the project’s budget settings, administrators included, so the client keeps control of their own budget.' },
    ],
  },
];
