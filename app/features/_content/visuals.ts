import type { ScreenId } from '../_screens/meta';

/*
 * Which screens of the new app each feature page shows: `hero` under the headline, then one
 * per feature section, in order, picked to match each section's title. Every screen is a page
 * of the live app (app.taskip.net); none is the old UI. `pairs` lists the sections, by index, that
 * start a pair of cards side by side, which keeps a long page shorter.
 */
export const VISUALS: Record<string, { hero: ScreenId; sections: ScreenId[]; pairs?: number[] }> = {
  // Add a deal · Deal panel with temperature · Full deal record (priority, custom fields, AI description) · Timeline & activities
  'sales-pipeline': { hero: 'deals', sections: ['dealAdd', 'dealDetail', 'dealRecord', 'leadTimeline'] },
  // Publish & send · Branded email · Partial & recurring · Any gateway · Templates
  'invoicing-software': { hero: 'invoicePaid', sections: ['invoicePublish', 'invoiceEmail', 'invoicePayments', 'invoiceGateways', 'invoiceTemplates'] },
  // Contacts → Leads view · Import + New contact · Activities timeline · New event · Lead → Client (live app UI)
  'lead-management': { hero: 'leadContacts', sections: ['leadCapture', 'leadActivity', 'leadSchedule', 'leadConvert'] },
  // Hero: Quotations list → Create sheet → quotation page (live app UI) · Manage · Build · Brand · Convert (all live app UI)
  'quotation-software': { hero: 'quoteApp', sections: ['quoteAppManage', 'quoteAppBuild', 'quoteAppBrand', 'quoteAppConvert'] },
  // Hero: Catalog → Create Service → service page → public page (live app UI) · Tiered packages · Intake · Showcase · Paid on order · Automated onboarding
  'service-catalog': { hero: 'serviceAppHero', sections: ['servicePackages', 'serviceIntake', 'serviceShowcase', 'serviceCheckout', 'serviceOnboarding'] },
  // Progress · Communication · Invoices · Branding
  'client-portal': { hero: 'portalHero', sections: ['portalProgress', 'portalChat', 'portalPay', 'portalBrand'] },
  // Create & edit teams · Members & permissions · Activity log · Team & member details · Invoice member time (live app UI)
  'team-management': { hero: 'teamHero', sections: ['teamCreate', 'teamMembers', 'teamActivity', 'teamDetail', 'teamBilling'] },
  // Dashboard · Tasks · Backlog + Milestones · Project inbox · Views · Files + Activity log · Time · Team performance (live app UI)
  'project-management': {
    hero: 'projectHero',
    sections: ['projectNav', 'projectTasks', 'projectBacklog', 'projectMilestones', 'projectInbox', 'projectViews', 'projectFiles', 'projectActivity', 'projectTime', 'projectReports'],
    pairs: [2, 6],
  },
  // Hero: Documents → Create Document → editor → Share → Save (live app UI) · Signed in minutes · Legally binding · Templates · Sign in 2 minutes · Never chase
  'e-signatures': { hero: 'docHero', sections: ['docSign', 'docLegal', 'docTemplate', 'docClient', 'docTrack'] },
  // Hero: Forms → Create Form → add & drag fields → field settings → Save → public form (live app UI) · Builder · Field types · Dashboard · Submissions · Share & brand
  'form-builder': { hero: 'formHero', sections: ['formBuild', 'formFields', 'formList', 'formSubmissions', 'formShare'] },
  // Hero: Chats → open a chat → AI Write → Send → tag → Convert to Lead · Number & QR code, then Open/Pending/Closed · Assignee, tags, internal note · AI Summary & AI Write in a tone · Convert to Lead & the lead's page · Teammates reply, access removed (live app UI)
  whatsapp: { hero: 'whatsappHero', sections: ['whatsappConnect', 'whatsappAssign', 'whatsappAi', 'whatsappLead', 'whatsappAccess'] },
  // Hero: Emails → open an email → Summary → Reply → Rewrite → Send → Link to task · Filter by client & full thread · Summary, Taspi draft & quick reply · Gmail & IMAP mailboxes · Tags & contact timeline (live app UI)
  'email-management': { hero: 'emailHero', sections: ['emailContext', 'emailSmart', 'emailConnect', 'emailTimeline'] },
  // Hero: Discussions → Create A New Channel → mention → thread · Formatting, code & files · Thread, pin & DM · Taspi · Channel info & members (live app UI)
  'team-chat': { hero: 'chatHero', sections: ['chatRich', 'chatTidy', 'chatTaspi', 'chatControl'] },
  // Hero: Bookings → Meeting types → New meeting type → Copy Link · Booking page → booked · Time zones · Reminders & reschedule · Booking form → answers · Layout & accent (live app UI)
  'meeting-scheduler': { hero: 'bookingHero', sections: ['bookingShare', 'bookingZones', 'bookingRemind', 'bookingForm', 'bookingBrand'] },
  // Hero: Tickets → Create New Ticket → ticket page → priority & status → private note → Send and Close · Counts, filters, fields · Email replies · AI reply, private notes, files · Activity to closed · Support address → ticket (all live app UI)
  'support-tickets': { hero: 'ticketHero', sections: ['ticketList', 'ticketEmail', 'ticketTalk', 'ticketTrack', 'ticketIntake'] },
  // Live app UI. Hero: a workflow built, published and run · Build from a template · Conditions & delays · Timeline · External services
  'workflow-automation': { hero: 'workflowHero', sections: ['workflowBuild', 'workflowBranch', 'workflowTimeline', 'workflowConnect'] },
  // Hero: Dashboard → Taspi → create an invoice → confirm → send it & add a task → Invoices page · Lead, ticket and WhatsApp in one request · Deal, task and ticket moved · Email summary → reply → Send · Business overview, unpaid invoices and deals (all live app UI)
  'taspi-ai-agent': { hero: 'taspiHero', sections: ['taspiModules', 'taspiMoves', 'taspiDrafts', 'taspiAsk'] },
  // Hero: Settings → Set Up MCP → connect Claude → create and send an invoice from a chat → Invoices page · Pipeline and unpaid invoices from Claude, tickets from ChatGPT · Draft invoice, task and deal move · A secret per app, regenerate, disconnect · Claude Code in the terminal → Tasks (all live app UI)
  'mcp-server': { hero: 'mcpHero', sections: ['mcpRead', 'mcpAct', 'mcpSecure', 'mcpTeam'] },
  // My week · Approve · Approved hours to invoices
  'time-tracking': { hero: 'timeAppHero', sections: ['timeAppTask', 'timeAppApprove', 'timeAppLedger'] },
  // Hero: Embeds list → Add Embed → preview → people → an embed in its frame · Figma, client portal, zoom · Google Doc, Sheet, live edits · Notion, Loom · Remove a client on the edit page (all live app UI)
  'embed-widgets': { hero: 'embedHero', sections: ['embedFigma', 'embedDoc', 'embedNotion', 'embedAccess'] },
  // Hero: Revenue Summary → date range → Project Health → Service Revenue Breakdown → Team Workload · Revenue, custom dates → quotation funnel → outstanding · Project Health → tasks → one client · Orders → revenue by service · Utilization → hours → members → workflow runs (all live app UI)
  'reporting-analytics': { hero: 'reportsHero', sections: ['reportRevenue', 'reportProjects', 'reportServices', 'reportWorkload'] },
  // Hero: Profit → period → compare → chart → sort → billing type → a project's Finance tab · Finance tab, profit and loss · Billing type → revenue · Add expense → Expenses page · Profit page · Time with no cost rate · Show finances to client (all live app UI)
  'project-profitability': { hero: 'profitHero', sections: ['profitFinance', 'profitBilling', 'profitExpense', 'profitCompare', 'profitGaps', 'profitClient'] },
  // Hero: Billing & budget → maximum hours → budget limit → Timesheet → refused timer → Request more → Finance tab, waiting for the client · At the budget · Alerts · Refused time · Client approves · Bill later or invoice first · Policy (all live app UI)
  'project-budget-approval': { hero: 'budgetHero', sections: ['budgetCaps', 'budgetAlerts', 'budgetRequest', 'budgetClient', 'budgetPay', 'budgetPolicy'] },
};

export const DEFAULT_VISUALS = { hero: 'tour' as ScreenId, sections: ['projectClose', 'pipeline', 'invoicePaid', 'inbox:discussion'] as ScreenId[] };
