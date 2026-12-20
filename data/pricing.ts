/* Pricing page content — based on live taskip.net/price-plan/, refund period aligned to
   the site-wide 30-day money-back guarantee (see data/legal.ts, FAQSection.tsx) */

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  yearlyWas: number;
  yearlySave: number;
  popular?: boolean;
  /** Monthly cap on Workflow Automation runs. 'unlimited' = no cap. Omit to default to 500. */
  workflowAutomationCap?: number | 'unlimited';
  /** Max size for a single file upload (client portal, project files, chat attachments). */
  fileUploadCap: string;
  /** Daily cap on bulk/campaign outbound emails. Transactional emails (invoices, notifications) are exempt. */
  emailQuota: number;
  limits: string[];
  features: string[];
  /** Real Stripe Price IDs (price_...) — one pair per Stripe mode. STRIPE_MODE env var
   * (test|live, default test) picks which pair checkout uses. Checkout returns an error
   * for any billing option left unset for the active mode. */
  stripePriceIdMonthly?: { test?: string; live?: string };
  stripePriceIdYearly?: { test?: string; live?: string };
  /** taskip-api's price_plans.slug for this plan, per billing cycle — the value sent as
   * `plan` when registering a new account so the correct paid plan (not the free
   * default) gets assigned. Must match a real, existing price_plans row exactly. */
  pricePlanSlug: { monthly: string; yearly: string };
};

/** Formats a plan's Workflow Automation cap. Missing cap defaults to 500 runs/mo. */
function formatWorkflowCap(cap: number | 'unlimited' | undefined, opts?: { bare?: boolean }): string {
  if (cap === 'unlimited') return opts?.bare ? 'Unlimited' : 'Unlimited runs/mo';
  const n = cap ?? 500;
  return `${n.toLocaleString()} runs/mo`;
}

const RAW_PLANS: PricingPlan[] = [
  {
    id: 'freelancer',
    name: 'Freelancer',
    description: 'For freelancers and solo users ready to grow their business smartly.',
    monthly: 12,
    yearly: 95,
    yearlyWas: 149,
    yearlySave: 54,
    stripePriceIdMonthly: { live: 'price_1SF92FP6ayhuhmeVQrmttVQy', test: 'price_1PxPJyP6ayhuhmeVG5Erz6DQ' },
    stripePriceIdYearly: { live: 'price_1SuGJTP6ayhuhmeVo9TZrh9D',test: 'price_1TwneTP6ayhuhmeVm2eQL9Gx' },
    pricePlanSlug: { monthly: 'professional_monthly', yearly: 'professional_yearly' },
    fileUploadCap: '100 MB',
    emailQuota: 100,
    limits: ['1 Workspace', '1 User', '100 GB Storage', '200/monthly AI Credit', '100 MB File Upload'],
    features: [
      'Unlimited Core Features',
      'Smart Client Portal',
      'Workflow Automation (500 runs/mo)',
      'Payment Integrations (Stripe, PayPal, Bank)',
      'Unlimited Integrations',
      'All future updates included',
    ],
  },
  {
    id: 'startup-team',
    name: 'Startup Team',
    description: 'For small teams looking to collaborate efficiently and expand their work.',
    monthly: 29,
    yearly: 229,
    yearlyWas: 349,
    yearlySave: 120,
    stripePriceIdMonthly: { live: 'price_1SKdThP6ayhuhmeVDZFT0J2D' },
    stripePriceIdYearly: { live: 'price_1SuGOiP6ayhuhmeVgrE46Sib' },
    pricePlanSlug: { monthly: 'team_monthly', yearly: 'team_yearly' },
    workflowAutomationCap: 2000,
    fileUploadCap: '250 MB',
    emailQuota: 500,
    limits: ['1 Workspace', '10 Users', '250 GB Storage', '1000/monthly AI Credit', '250 MB File Upload'],
    features: [
      'Unlimited Core Features',
      'Smart Client Portal',
      'Workflow Automation (2,000 runs/mo)',
      'Payment Integrations (Stripe, PayPal, Bank)',
      'Unlimited Integrations',
      'All future updates included',
      'Priority Support',
    ],
  },
  {
    id: 'growing-agency',
    name: 'Growing Agency',
    description: 'For growing teams managing multiple projects and scaling their operations.',
    monthly: 59,
    yearly: 459,
    yearlyWas: 699,
    yearlySave: 240,
    popular: true,
    stripePriceIdMonthly: { live: 'price_1SKdSdP6ayhuhmeVkpQVCb6G' },
    stripePriceIdYearly: { live: 'price_1Surc9P6ayhuhmeVXIComykU' },
    pricePlanSlug: { monthly: 'agency_monthly', yearly: 'agency_yearly' },
    workflowAutomationCap: 10000,
    fileUploadCap: '500 MB',
    emailQuota: 2000,
    limits: ['3 Workspaces', '25 Users', '500 GB Storage', '4000/monthly AI Credit', '500 MB File Upload'],
    features: [
      'Unlimited Core Features',
      'Smart Client Portal',
      'Workflow Automation (10,000 runs/mo)',
      'Payment Integrations (Stripe, PayPal, Bank)',
      'Unlimited Integrations',
      'All future updates included',
      'Priority Support',
      'Custom Branding',
      'White Label',
      'Webhooks',
      'Public APIs',
    ],
  },
  {
    id: 'agency-pro',
    name: 'Agency Pro',
    description: 'For large teams aiming to run complex workflows smoothly and effectively.',
    monthly: 89,
    yearly: 695,
    yearlyWas: 1069,
    yearlySave: 374,
    stripePriceIdMonthly: { live: 'price_1SuGUZP6ayhuhmeVAXJaB7wq' },
    stripePriceIdYearly: { live: 'price_1SuGYTP6ayhuhmeVpwOrHohi' },
    pricePlanSlug: { monthly: 'agency_pro_monthly', yearly: 'agency_pro_yearly' },
    workflowAutomationCap: 'unlimited',
    fileUploadCap: '1 GB',
    emailQuota: 5000,
    limits: ['5 Workspaces', 'Unlimited Users', '1 TB Storage', '10,000/monthly AI Credit', '1 GB File Upload'],
    features: [
      'Unlimited Core Features',
      'Smart Client Portal',
      'Workflow Automation (Unlimited runs/mo)',
      'Payment Integrations (Stripe, PayPal, Bank)',
      'Unlimited Integrations',
      'All future updates included',
      'Priority Support',
      'Custom Branding',
      'White Label',
      'Webhooks',
      'Public APIs',
      'IP Whitelisting / SSO',
      'Early Feature Access',
    ],
  },
];

/** RAW_PLANS' feature bullets carry a placeholder run-count; rewrite it here so
 * workflowAutomationCap stays the single source of truth. */
export const PLANS: PricingPlan[] = RAW_PLANS.map((plan) => ({
  ...plan,
  features: plan.features.map((f) =>
    f.startsWith('Workflow Automation')
      ? `Workflow Automation (${formatWorkflowCap(plan.workflowAutomationCap)})`
      : f
  ),
}));

/** Percent saved by paying yearly instead of 12 months of monthly, rounded.
 *  One shared badge, so it follows the popular plan. Campaign pages do not use this:
 *  they show the active phase percent from lib/bfcm.ts. */
export function yearlyBillingSavePct(plan: PricingPlan = PLANS.find((p) => p.popular) ?? PLANS[0]): number {
  const months = plan.monthly * 12;
  return Math.round((1 - plan.yearly / months) * 100);
}

export const FREE_PLAN = {
  name: 'Starter Free',
  description: 'Get started with the essentials, free forever, no credit card required.',
  features: [
    'Replace spreadsheets & manual tracking',
    'Professional client management',
    'Send invoices that get paid faster',
    'Stop losing project details in emails',
  ],
};

/* true/false = included for all 4 plans identically; strings = per-plan literal values;
   booleans array = per-plan gating (matches each plan's card feature list above) */
export type ComparisonValue = boolean | string;
export type ComparisonRow = {
  label: string;
  values: [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue];
  tip?: string;
};
export type ComparisonCategory = { category: string; tip?: string; rows: ComparisonRow[] };

const ALL = [true, true, true, true] as [boolean, boolean, boolean, boolean];

export const COMPARISON_TABLE: ComparisonCategory[] = [
  {
    category: 'Users & Limits',
    tip: 'Account-level caps: how many teammates, workspaces, and how much storage each plan includes.',
    rows: [
      { label: 'Workspaces', values: ['1', '1', '3', '5'], tip: 'A workspace is a separate company/brand instance, useful if you run multiple agencies or white-label sub-brands.' },
      { label: 'User(s)', values: ['1', '10', '25', 'Unlimited'] },
      { label: 'Secure Cloud Storage', values: ['100 GB', '250 GB', '500 GB', '1 TB'] },
      { label: 'Max File Upload Size', values: PLANS.map((p) => p.fileUploadCap) as [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue], tip: 'Largest single file you can attach or share with clients, project files, chat, documents.' },
      { label: 'Monthly AI Tokens', values: ['200', '1000', '4000', '10,000'], tip: 'Usage credits consumed by Taspi (AI agent) actions: replies, summaries, task recommendations. Resets monthly.' },
    ],
  },
  {
    category: 'Automation & AI',
    tip: 'Automate repetitive tasks and processes to save time and ensure consistency.',
    rows: [
      { label: 'Taspi (AI Agent)', values: ALL, tip: "Taskip's built-in AI agent that drafts replies, summarizes threads, and recommends next actions across your workspace." },
      {
        label: 'Workflow Automation',
        values: PLANS.map((p) => formatWorkflowCap(p.workflowAutomationCap, { bare: true })) as [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue],
        tip: 'Monthly cap on automated workflow executions (triggers → actions). Resets each billing cycle.',
      },
      { label: 'Custom Workflows', values: ALL },
      { label: 'AI Integrations', values: ALL },
      { label: 'AI Task Recommendations', values: ALL },
      { label: 'AI Email Assistant', values: ALL },
      { label: 'AI Document Summarization', values: ALL },
    ],
  },
  {
    category: 'Service Catalog & Selling',
    tip: 'List and sell your services directly through Taskip. Clients browse, pick, and check out without a separate storefront.',
    rows: [
      { label: 'Service Catalog', values: ALL },
      { label: 'Service Type (One-Time & Subscription)', values: ALL },
      { label: 'Service Listing & Packages', values: ALL },
      { label: 'Checkout', values: ALL },
      { label: 'Add-Ons & Quantity', values: ALL },
    ],
  },
  {
    category: 'Client Portal',
    tip: 'The white-label workspace your clients log into, free for them, no client seat charges on any plan.',
    rows: [
      { label: 'Unlimited Client Accounts', values: ALL },
      { label: 'Branded Portal Domain (app.example.com)', values: ALL, tip: 'Point your own subdomain at the client portal so it looks fully in-house, no "taskip.net" in the URL.' },
      { label: 'Client Conversation', values: ALL },
      { label: 'Global Client Support', values: ALL },
      { label: 'Onboarding Screens', values: ALL },
      { label: 'Client-side Teams', values: ALL },
      { label: 'File Sharing', values: ALL },
    ],
  },
  {
    category: 'Billing & Payments',
    tip: 'Get paid faster: quotes, invoices, and reminders, connected to real payment processors, on every plan.',
    rows: [
      { label: 'Payment Integrations (Stripe, PayPal, Bank)', values: ALL },
      { label: 'No Transaction Fees', values: ALL, tip: "Taskip doesn't add its own cut on top. You only pay your payment gateway's standard processing fee." },
      { label: 'Proposals', values: ALL },
      { label: 'Quotations', values: ALL },
      { label: 'Invoices (One-time & Recurring)', values: ALL },
      { label: 'Automated Invoicing & Reminders', values: ALL },
      { label: 'VAT & Tax Management', values: ALL, tip: 'Apply tax rates per region and show them itemized on invoices and quotes.' },
      { label: 'Multiple Currencies', values: ALL },
    ],
  },
  {
    category: 'CRM (Client Relationship Management)',
    rows: [
      { label: 'Unlimited Leads', values: ['Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'] },
      { label: 'Sales Pipelines', values: ALL },
      { label: 'Create Leads Manually', values: ['Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'] },
      { label: 'Leads Import/Export', values: ALL },
      { label: 'Convert Lead to Client', values: ['Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'] },
    ],
  },
  {
    category: 'Project & Task Management',
    rows: [
      { label: 'Unlimited Projects', values: ALL },
      { label: 'Unlimited Tasks', values: ALL },
      { label: 'Subtasks', values: ALL },
      { label: 'Time Tracking', values: ALL },
      { label: 'Project Inbox', values: ALL },
      { label: 'Views (Kanban, List, Gantt & Calendar)', values: ALL },
      { label: 'Team Performance Analytics', values: ALL },
      { label: 'Custom Statuses', values: ALL },
      { label: 'Custom Fields', values: ALL },
      { label: 'Project Files', values: ALL },
      { label: 'Google Drive Integration', values: ALL },
    ],
  },
  {
    category: 'Collaboration & Communication',
    rows: [
      { label: 'Internal Team Chat', values: ALL },
      { label: 'Support Ticketing System', values: ALL },
      { label: 'Meeting Scheduler', values: ALL },
      { label: 'WhatsApp Team Inbox', values: ['+$5 intro', '+$5 intro', '+$5 intro', '+$5 intro'], tip: 'Connect a personal or WhatsApp Business number to a shared team inbox: unlimited messages, no per-message fees. $5 for your first payment, then $10/month, or $19 every 3 months, your choice.' },
    ],
  },
  {
    category: 'Documents & Forms',
    rows: [
      { label: 'Document Creation', values: ALL },
      { label: 'E-Signature', values: ALL },
      { label: 'Templates (Invoices & Quotations)', values: ALL },
      { label: 'Forms (Order, Public)', values: ALL },
      { label: 'Embedded Forms', values: ALL, tip: 'Drop a Taskip form onto your own website via an embed code, submissions still land inside Taskip.' },
      { label: 'Conditional Logic', values: ALL, tip: 'Show or hide form fields based on a previous answer, so clients only see questions relevant to them.' },
    ],
  },
  {
    category: 'Integrations & APIs',
    tip: 'Connect Taskip to your existing stack, or build on top of it directly.',
    rows: [
      { label: 'Taskip MCP', values: ALL, tip: 'Model Context Protocol server that connects Claude, ChatGPT, or any MCP-compatible AI assistant directly to your Taskip workspace. Included on every paid plan.' },
      { label: 'Public API Access', values: [false, false, true, true], tip: 'Read/write your Taskip data programmatically to build custom integrations or internal tools on top of your account.' },
      { label: 'Webhooks', values: [false, false, true, true], tip: 'Get an instant HTTP notification the moment something happens in Taskip (invoice paid, task completed), no polling needed.' },
      { label: 'External App Embeds', values: ALL },
      { label: 'Email Integration', values: ALL },
      { label: 'Zapier Integration', values: ALL, tip: 'Connect Taskip to 6,000+ apps (Slack, Google Sheets, etc.) without writing any code.' },
    ],
  },
  {
    category: 'Security',
    rows: [
      { label: 'Two-Factor Authentication (2FA)', values: ALL },
      { label: 'IP Whitelisting / SSO', values: [false, false, false, true], tip: 'Restrict workspace access to approved IP ranges, or let your team sign in via your company\'s SSO provider.' },
    ],
  },
  {
    category: 'Branding & White-Label',
    tip: 'Make the client-facing portal look fully like your own product, not a third-party tool.',
    rows: [
      { label: 'White-Label Branding', values: ['Paid add-on', 'Paid add-on', true, true], tip: 'Replace Taskip logos and branding sitewide with your own, clients never see the Taskip name. Included on Growing Agency and Agency Pro. Freelancer and Startup Team can add it as a paid add-on.' },
      { label: 'Custom Domain', values: ALL },
      { label: 'SMTP Server', values: ALL, tip: 'Send portal emails (invoices, notifications) from your own mail server/domain instead of Taskip\'s.' },
      { label: 'Custom Email', values: ALL },
      { label: 'Client Portal Customization', values: ['Paid add-on', 'Paid add-on', true, true], tip: 'Customize colors, layout, and copy on the client-facing portal beyond just your logo. Included on Growing Agency and Agency Pro. Freelancer and Startup Team can add it as a paid add-on.' },
      { label: 'Portal SEO & Custom Sign-in', values: ALL },
    ],
  },
  {
    category: 'Localization',
    rows: [
      { label: 'Languages', values: ['15+ Languages', '15+ Languages', '15+ Languages', '15+ Languages'] },
      { label: 'Currencies', values: ['100+ Currencies', '100+ Currencies', '100+ Currencies', '100+ Currencies'] },
    ],
  },
  {
    category: 'Support',
    rows: [
      { label: 'Internal Chat', values: ALL },
      { label: 'Support Ticket', values: ALL },
      { label: 'Priority Support via Discord', values: [false, true, true, true], tip: 'Skip the queue and get faster response times in a dedicated Discord support channel.' },
      { label: 'Early Feature Access', values: [false, false, false, true], tip: 'Try new features in beta before they roll out to everyone else.' },
    ],
  },
  {
    category: 'Other',
    rows: [
      { label: 'Desktop Apps (Mac, Windows & Linux)', values: ALL },
      { label: 'Android App', values: ALL },
      { label: 'iOS App', values: ALL },
    ],
  },
];

export const PRICING_FAQS = [
  {
    q: 'How does the trial work?',
    a: "You can start on the free plan, which is free forever, or start a 7-day trial with full access to Taskip's premium features. When a trial ends, choose a paid plan or stay on the free plan. You can upgrade anytime from your billing page to pick up right where you left off.",
  },
  {
    q: 'Do I need a credit card to sign up?',
    a: "No credit card needed. You can start using Taskip free, then choose a paid plan when you're ready, using any major credit or debit card.",
  },
  {
    q: 'Can I cancel at any time?',
    a: "Yes, you can cancel anytime. There's no long-term commitment: your subscription will stop renewing once the current billing period ends.",
  },
  {
    q: 'Can I ask for a refund?',
    a: "Yes. You can request a refund within 30 days of starting your subscription, no questions asked.",
  },
  {
    q: 'Can I change plans later?',
    a: 'Yes! You can upgrade or downgrade between plans anytime. Your credits or billing will automatically adjust within the same cycle.',
  },
  {
    q: 'Do you charge transaction fees?',
    a: "No, Taskip does not charge any transaction fees. You'll only pay the payment gateway processing fees.",
  },
  {
    q: 'Is my data secure?',
    a: 'Yes, your data is completely secure with Taskip. We use advanced encryption, multiple firewalls, and strict security protocols to ensure your information is always protected.',
  },
  {
    q: 'Can I migrate to Taskip?',
    a: 'Absolutely. Our team can help you migrate your data and workflows from your current tools to Taskip, smoothly and securely.',
  },
  {
    q: 'Do the apps cost extra?',
    a: 'No. Every plan includes the iOS and Android apps and the desktop apps for Mac, Windows and Linux. Download them from taskip.net/download and sign in with the same account you use on the web.',
  },
  {
    q: 'How can I schedule a demo?',
    a: 'You can book a demo here. Our experts will walk you through the platform and show how Taskip can fit your agency or business needs.',
  },
];

export const PLAN_CHOOSER_STEPS = [
  {
    step: 'Count your team',
    detail: 'Solo? Freelancer. Under 10 people? Startup Team. 25 and growing? Growing Agency. Bigger, go Agency Pro.',
  },
  {
    step: 'Check what you need beyond core features',
    detail: 'Need white-label branding, webhooks, or public APIs? Those are included on Growing Agency and up, and white-label branding is also available as a paid add-on on the lower plans.',
  },
  {
    step: 'Buy now, switch anytime',
    detail: 'Every paid plan is covered by a 30-day money-back guarantee. Upgrade or downgrade whenever your team changes, billing adjusts automatically.',
  },
];
