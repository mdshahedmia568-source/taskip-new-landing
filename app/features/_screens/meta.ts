import type { ListKey } from './lists';
import type { InboxVariant } from './InboxScreen';
import type { REPORTS } from './ReportsScreen';

/* Screen ids and sizes, shared by server and client code (no React here). */

export type ReportKey = keyof typeof REPORTS;

export type ScreenId =
  | 'tour'
  | 'pipeline'
  | 'deals'
  | 'dealAdd'
  | 'dealDetail'
  | 'dealRecord'
  | 'chatHero'
  | 'emailHero'
  | 'whatsappHero'
  | 'workflowHero'
  | 'embedHero'
  | 'taspiHero'
  | 'taspiModules'
  | 'taspiMoves'
  | 'taspiDrafts'
  | 'taspiAsk'
  | 'mcpHero'
  | 'mcpRead'
  | 'mcpAct'
  | 'mcpSecure'
  | 'mcpTeam'
  | 'embedFigma'
  | 'embedDoc'
  | 'embedNotion'
  | 'embedAccess'
  | 'reportsHero'
  | 'reportRevenue'
  | 'reportProjects'
  | 'reportServices'
  | 'reportWorkload'
  | 'workflowBuild'
  | 'workflowBranch'
  | 'workflowTimeline'
  | 'workflowConnect'
  | 'whatsappConnect'
  | 'whatsappAssign'
  | 'whatsappAi'
  | 'whatsappLead'
  | 'whatsappAccess'
  | 'emailContext'
  | 'emailSmart'
  | 'emailConnect'
  | 'emailTimeline'
  | 'chatRich'
  | 'chatTidy'
  | 'chatTaspi'
  | 'chatControl'
  | 'ticketHero'
  | 'ticketList'
  | 'ticketEmail'
  | 'ticketTalk'
  | 'ticketTrack'
  | 'ticketIntake'
  | 'bookingHero'
  | 'bookingShare'
  | 'bookingZones'
  | 'bookingRemind'
  | 'bookingForm'
  | 'bookingBrand'
  | 'docHero'
  | 'budgetHero'
  | 'budgetCaps'
  | 'budgetAlerts'
  | 'budgetRequest'
  | 'budgetClient'
  | 'budgetPay'
  | 'budgetPolicy'
  | 'profitHero'
  | 'profitFinance'
  | 'profitBilling'
  | 'profitExpense'
  | 'profitCompare'
  | 'profitGaps'
  | 'profitClient'
  | 'formHero'
  | 'formBuild'
  | 'formFields'
  | 'formList'
  | 'formSubmissions'
  | 'formShare'
  | 'docSign'
  | 'docLegal'
  | 'docTemplate'
  | 'docClient'
  | 'docTrack'
  | 'teamHero'
  | 'teamCreate'
  | 'teamMembers'
  | 'teamActivity'
  | 'teamDetail'
  | 'teamBilling'
  | 'projectHero'
  | 'projectNav'
  | 'projectTasks'
  | 'projectBacklog'
  | 'projectMilestones'
  | 'projectInbox'
  | 'projectViews'
  | 'projectFiles'
  | 'projectTime'
  | 'projectActivity'
  | 'projectReports'
  | 'portalHero'
  | 'portalDashboard'
  | 'portalBoard'
  | 'portalInvoice'
  | 'portalDomain'
  | 'portalMenu'
  | 'portalProgress'
  | 'portalChat'
  | 'portalPay'
  | 'portalBrand'
  | 'leadCreate'
  | 'leadTimeline'
  | 'leadContacts'
  | 'leadCapture'
  | 'leadActivity'
  | 'leadSchedule'
  | 'leadConvert'
  | 'agreement'
  | 'invoiceEdit'
  | 'invoicePaid'
  | 'quoteApp'
  | 'quoteAppManage'
  | 'quoteAppBuild'
  | 'quoteAppBrand'
  | 'quoteAppConvert'
  | 'timeAppHero'
  | 'timeAppTask'
  | 'timeAppApprove'
  | 'timeAppLedger'
  | 'quoteManage'
  | 'quoteBuild'
  | 'quoteBrand'
  | 'quoteConvert'
  | 'invoicePublish'
  | 'invoiceEmail'
  | 'invoicePayments'
  | 'invoiceGateways'
  | 'invoiceTemplates'
  | 'service'
  | 'serviceAppHero'
  | 'servicePackages'
  | 'serviceIntake'
  | 'serviceShowcase'
  | 'serviceCheckout'
  | 'serviceOnboarding'
  | 'projectShared'
  | 'projectClose'
  | 'workflow'
  | 'taspi'
  | 'integrations'
  | 'time'
  | 'booking'
  | `list:${ListKey}`
  | `inbox:${InboxVariant}`
  | `report:${ReportKey}`;

/** The Taspi scene is a floating composition drawn straight on the backdrop, not an app window. */
export const isBare = (id: ScreenId) => id === 'taspi';

/** Design size of each screen (width / height), so frames can reserve space before load. */
export function screenRatio(id: ScreenId): number {
  const [kind] = id.split(':');
  const R: Record<string, number> = {
    tour: 1440 / 860,
    pipeline: 740 / 550,
    deals: 1440 / 860,
    dealAdd: 1440 / 860,
    dealDetail: 1440 / 860,
    dealRecord: 1440 / 860,
    chatHero: 1600 / 956,
    emailHero: 1600 / 956,
    whatsappHero: 1600 / 956,
    workflowHero: 1600 / 956,
    embedHero: 1600 / 956,
    taspiHero: 1600 / 956,
    taspiModules: 1600 / 956,
    taspiMoves: 1600 / 956,
    taspiDrafts: 1600 / 956,
    taspiAsk: 1600 / 956,
    mcpHero: 1600 / 956,
    mcpRead: 1600 / 956,
    mcpAct: 1600 / 956,
    mcpSecure: 1600 / 956,
    mcpTeam: 1600 / 956,
    embedFigma: 1600 / 956,
    embedDoc: 1600 / 956,
    embedNotion: 1600 / 956,
    embedAccess: 1600 / 956,
    reportsHero: 1600 / 956,
    reportRevenue: 1600 / 956,
    reportProjects: 1600 / 956,
    reportServices: 1600 / 956,
    reportWorkload: 1600 / 956,
    workflowBuild: 1600 / 956,
    workflowBranch: 1600 / 956,
    workflowTimeline: 1600 / 956,
    workflowConnect: 1600 / 956,
    whatsappConnect: 1600 / 956,
    whatsappAssign: 1600 / 956,
    whatsappAi: 1600 / 956,
    whatsappLead: 1600 / 956,
    whatsappAccess: 1600 / 956,
    emailContext: 1600 / 956,
    emailSmart: 1600 / 956,
    emailConnect: 1600 / 956,
    emailTimeline: 1600 / 956,
    chatRich: 1600 / 956,
    chatTidy: 1600 / 956,
    chatTaspi: 1600 / 956,
    chatControl: 1600 / 956,
    ticketHero: 1600 / 956,
    ticketList: 1600 / 956,
    ticketEmail: 1600 / 956,
    ticketTalk: 1600 / 956,
    ticketTrack: 1600 / 956,
    ticketIntake: 1600 / 956,
    bookingHero: 1600 / 956,
    bookingShare: 1600 / 956,
    bookingZones: 1600 / 956,
    bookingRemind: 1600 / 956,
    bookingForm: 1600 / 956,
    bookingBrand: 1600 / 956,
    docHero: 1600 / 956,
    budgetHero: 1600 / 956,
    budgetCaps: 1600 / 956,
    budgetAlerts: 1600 / 956,
    budgetRequest: 1600 / 956,
    budgetClient: 1600 / 956,
    budgetPay: 1600 / 956,
    budgetPolicy: 1600 / 956,
    profitHero: 1600 / 956,
    profitFinance: 1600 / 956,
    profitBilling: 1600 / 956,
    profitExpense: 1600 / 956,
    profitCompare: 1600 / 956,
    profitGaps: 1600 / 956,
    profitClient: 1600 / 956,
    formHero: 1600 / 956,
    formBuild: 1600 / 956,
    formFields: 1600 / 956,
    formList: 1600 / 956,
    formSubmissions: 1600 / 956,
    formShare: 1600 / 956,
    docSign: 1600 / 956,
    docLegal: 1600 / 956,
    docTemplate: 1600 / 956,
    docClient: 1600 / 956,
    docTrack: 1600 / 956,
    teamHero: 1600 / 956,
    teamCreate: 1600 / 956,
    teamMembers: 1600 / 956,
    teamActivity: 1600 / 956,
    teamDetail: 1600 / 956,
    teamBilling: 1600 / 956,
    projectHero: 1600 / 956,
    projectNav: 1600 / 956,
    projectTasks: 1600 / 956,
    projectBacklog: 1600 / 956,
    projectMilestones: 1600 / 956,
    projectInbox: 1600 / 956,
    projectViews: 1600 / 956,
    projectFiles: 1600 / 956,
    projectTime: 1600 / 956,
    projectActivity: 1600 / 956,
    projectReports: 1600 / 956,
    portalHero: 1600 / 956,
    portalDashboard: 1600 / 956,
    portalBoard: 1600 / 956,
    portalInvoice: 1600 / 956,
    portalDomain: 1600 / 956,
    portalMenu: 1600 / 956,
    portalProgress: 1600 / 956,
    portalChat: 1600 / 956,
    portalPay: 1600 / 956,
    portalBrand: 1600 / 956,
    leadCreate: 960 / 566,
    leadTimeline: 1440 / 667,
    leadContacts: 1600 / 956,
    leadCapture: 1600 / 956,
    leadActivity: 1600 / 956,
    leadSchedule: 1600 / 956,
    leadConvert: 1600 / 956,
    agreement: 1440 / 804,
    invoiceEdit: 1440 / 804,
    invoicePaid: 1440 / 804,
    quoteApp: 1600 / 956,
    quoteAppManage: 1600 / 956,
    quoteAppBuild: 1600 / 956,
    quoteAppBrand: 1600 / 956,
    quoteAppConvert: 1600 / 956,
    timeAppHero: 1600 / 956,
    timeAppTask: 1600 / 956,
    timeAppApprove: 1600 / 956,
    timeAppLedger: 1600 / 956,
    quoteManage: 1440 / 804,
    quoteBuild: 1440 / 804,
    quoteBrand: 1440 / 804,
    quoteConvert: 1440 / 804,
    invoicePublish: 1440 / 804,
    invoiceEmail: 1440 / 804,
    invoicePayments: 1440 / 804,
    invoiceGateways: 1440 / 804,
    invoiceTemplates: 1440 / 804,
    service: 960 / 742,
    serviceAppHero: 1600 / 956,
    servicePackages: 1600 / 956,
    serviceIntake: 1600 / 956,
    serviceShowcase: 1600 / 956,
    serviceCheckout: 1600 / 956,
    serviceOnboarding: 1600 / 956,
    projectShared: 960 / 742,
    projectClose: 960 / 742,
    workflow: 1440 / 860,
    taspi: 1320 / 800,
    integrations: 1440 / 642,
  };
  if (kind === 'time') return 1200 / 800;
  if (kind === 'report') return 1200 / 770;
  return R[kind] ?? 1200 / 720;
}
