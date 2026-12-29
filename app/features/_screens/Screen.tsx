'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { LISTS, type ListKey } from './lists';
import type { InboxVariant } from './InboxScreen';
import type { ReportKey } from './meta';

/*
 * Every product visual on the feature pages, by id. Homepage screens are reused as they are
 * (themed green through .crm-theme); the rest are new screens of the live app. Each one is
 * code-split so a page only loads the screens it shows.
 */

const PipelineScreen = dynamic(() => import('../../(homepage)/_sections/leads-pipeline/screens/PipelineScreen'));
const CreateLeadScreen = dynamic(() => import('../../(homepage)/_sections/leads-pipeline/screens/CreateLeadScreen'));
const LeadTimelineScreen = dynamic(() => import('../../(homepage)/_sections/leads-pipeline/screens/LeadTimelineScreen'));
const AgreementScreen = dynamic(() => import('../../(homepage)/_sections/doc-sign-payment/screens/AgreementScreen'));
const InvoiceScreen = dynamic(() => import('../../(homepage)/_sections/doc-sign-payment/screens/InvoiceScreen'));
const PaymentScreen = dynamic(() => import('../../(homepage)/_sections/doc-sign-payment/screens/PaymentScreen'));
const CreateServiceScreen = dynamic(() => import('../../(homepage)/_sections/manage-business/screens/CreateServiceScreen'));
const ProjectScreen = dynamic(() => import('../../(homepage)/_sections/manage-business/screens/ProjectScreen'));
// The homepage also renders these two client-only.
const PlatformTour = dynamic(() => import('../../(homepage)/_sections/hero/PlatformTour'), { ssr: false });
const WorkflowScreen = dynamic(() => import('../../(homepage)/_sections/hero/WorkflowScreen'), { ssr: false });
const TaspiComposition = dynamic(() => import('../../(homepage)/_sections/hero/taspi/TaspiComposition'));
const IntegrationsStill = dynamic(() => import('../../(homepage)/_mockups/app/Stills').then((m) => m.IntegrationsStill));
const DealsScreen = dynamic(() => import('./DealsScreen'), { ssr: false });
const DealAddScreen = dynamic(() => import('./DealFlowScreens').then((m) => m.DealAddScreen), { ssr: false });
const DealDetailScreen = dynamic(() => import('./DealFlowScreens').then((m) => m.DealDetailScreen), { ssr: false });
const DealRecordScreen = dynamic(() => import('./DealFlowScreens').then((m) => m.DealRecordScreen), { ssr: false });
const InvoicePublishScreen = dynamic(() => import('./InvoiceFlowScreens').then((m) => m.InvoicePublishScreen), { ssr: false });
const InvoiceEmailScreen = dynamic(() => import('./InvoiceFlowScreens').then((m) => m.InvoiceEmailScreen), { ssr: false });
const InvoicePaymentsScreen = dynamic(() => import('./InvoiceFlowScreens').then((m) => m.InvoicePaymentsScreen), { ssr: false });
const InvoiceGatewaysScreen = dynamic(() => import('./InvoiceFlowScreens').then((m) => m.InvoiceGatewaysScreen), { ssr: false });
const InvoiceTemplatesScreen = dynamic(() => import('./InvoiceFlowScreens').then((m) => m.InvoiceTemplatesScreen), { ssr: false });
const LeadContactsScreen = dynamic(() => import('./LeadAppScreens').then((m) => m.LeadContactsScreen), { ssr: false });
const LeadCaptureScreen = dynamic(() => import('./LeadAppScreens').then((m) => m.LeadCaptureScreen), { ssr: false });
const LeadActivityScreen = dynamic(() => import('./LeadAppScreens').then((m) => m.LeadActivityScreen), { ssr: false });
const LeadScheduleScreen = dynamic(() => import('./LeadAppScreens').then((m) => m.LeadScheduleScreen), { ssr: false });
const LeadConvertScreen = dynamic(() => import('./LeadAppScreens').then((m) => m.LeadConvertScreen), { ssr: false });
const QuoteAppScreen = dynamic(() => import('./QuoteAppScreens').then((m) => m.QuoteAppScreen), { ssr: false });
const QuoteAppManageScreen = dynamic(() => import('./QuoteAppScreens').then((m) => m.QuoteAppManageScreen), { ssr: false });
const QuoteAppBuildScreen = dynamic(() => import('./QuoteAppScreens').then((m) => m.QuoteAppBuildScreen), { ssr: false });
const QuoteAppBrandScreen = dynamic(() => import('./QuoteAppScreens').then((m) => m.QuoteAppBrandScreen), { ssr: false });
const QuoteAppConvertScreen = dynamic(() => import('./QuoteAppScreens').then((m) => m.QuoteAppConvertScreen), { ssr: false });
const TimeAppHeroScreen = dynamic(() => import('./TimeAppScreens').then((m) => m.TimeAppHeroScreen), { ssr: false });
const TimeAppTaskScreen = dynamic(() => import('./TimeAppScreens').then((m) => m.TimeAppTaskScreen), { ssr: false });
const TimeAppApproveScreen = dynamic(() => import('./TimeAppScreens').then((m) => m.TimeAppApproveScreen), { ssr: false });
const TimeAppLedgerScreen = dynamic(() => import('./TimeAppScreens').then((m) => m.TimeAppLedgerScreen), { ssr: false });
const ServiceAppHeroScreen = dynamic(() => import('./ServiceAppScreens').then((m) => m.ServiceAppHeroScreen), { ssr: false });
const ServicePackagesScreen = dynamic(() => import('./ServiceStepScreens').then((m) => m.ServicePackagesScreen), { ssr: false });
const ServiceIntakeScreen = dynamic(() => import('./ServiceStepScreens').then((m) => m.ServiceIntakeScreen), { ssr: false });
const ServiceShowcaseScreen = dynamic(() => import('./ServiceStepScreens').then((m) => m.ServiceShowcaseScreen), { ssr: false });
const ServiceCheckoutScreen = dynamic(() => import('./ServiceStepScreens').then((m) => m.ServiceCheckoutScreen), { ssr: false });
const ServiceOnboardingScreen = dynamic(() => import('./ServiceStepScreens').then((m) => m.ServiceOnboardingScreen), { ssr: false });
const QuoteManageScreen = dynamic(() => import('./QuoteFlowScreens').then((m) => m.QuoteManageScreen), { ssr: false });
const QuoteBuildScreen = dynamic(() => import('./QuoteFlowScreens').then((m) => m.QuoteBuildScreen), { ssr: false });
const QuoteBrandScreen = dynamic(() => import('./QuoteFlowScreens').then((m) => m.QuoteBrandScreen), { ssr: false });
const QuoteConvertScreen = dynamic(() => import('./QuoteFlowScreens').then((m) => m.QuoteConvertScreen), { ssr: false });
const TeamHeroScreen = dynamic(() => import('./TeamAppScreens').then((m) => m.TeamHeroScreen), { ssr: false });
const DocHeroScreen = dynamic(() => import('./DocAppScreens').then((m) => m.DocHeroScreen), { ssr: false });
const BudgetHeroScreen = dynamic(() => import('./BudgetAppScreens').then((m) => m.BudgetHeroScreen), { ssr: false });
const BudgetCapsScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetCapsScreen), { ssr: false });
const BudgetAlertsScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetAlertsScreen), { ssr: false });
const BudgetRequestScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetRequestScreen), { ssr: false });
const BudgetClientScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetClientScreen), { ssr: false });
const BudgetPayScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetPayScreen), { ssr: false });
const BudgetPolicyScreen = dynamic(() => import('./BudgetStepScreens').then((m) => m.BudgetPolicyScreen), { ssr: false });
const ProfitHeroScreen = dynamic(() => import('./ProfitAppScreens').then((m) => m.ProfitHeroScreen), { ssr: false });
const ProfitFinanceScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitFinanceScreen), { ssr: false });
const ProfitBillingScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitBillingScreen), { ssr: false });
const ProfitExpenseScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitExpenseScreen), { ssr: false });
const ProfitCompareScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitCompareScreen), { ssr: false });
const ProfitGapsScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitGapsScreen), { ssr: false });
const ProfitClientScreen = dynamic(() => import('./ProfitStepScreens').then((m) => m.ProfitClientScreen), { ssr: false });
const FormHeroScreen = dynamic(() => import('./FormAppScreens').then((m) => m.FormHeroScreen), { ssr: false });
const FormBuildScreen = dynamic(() => import('./FormStepScreens').then((m) => m.FormBuildScreen), { ssr: false });
const FormFieldsScreen = dynamic(() => import('./FormStepScreens').then((m) => m.FormFieldsScreen), { ssr: false });
const FormListScreen = dynamic(() => import('./FormStepScreens').then((m) => m.FormListScreen), { ssr: false });
const FormSubmissionsScreen = dynamic(() => import('./FormStepScreens').then((m) => m.FormSubmissionsScreen), { ssr: false });
const FormShareScreen = dynamic(() => import('./FormStepScreens').then((m) => m.FormShareScreen), { ssr: false });
const DocSignScreen = dynamic(() => import('./DocStepScreens').then((m) => m.DocSignScreen), { ssr: false });
const DocLegalScreen = dynamic(() => import('./DocStepScreens').then((m) => m.DocLegalScreen), { ssr: false });
const DocTemplateScreen = dynamic(() => import('./DocStepScreens').then((m) => m.DocTemplateScreen), { ssr: false });
const DocClientScreen = dynamic(() => import('./DocStepScreens').then((m) => m.DocClientScreen), { ssr: false });
const DocTrackScreen = dynamic(() => import('./DocStepScreens').then((m) => m.DocTrackScreen), { ssr: false });
const TeamCreateScreen = dynamic(() => import('./TeamStepScreens').then((m) => m.TeamCreateScreen), { ssr: false });
const TeamMembersScreen = dynamic(() => import('./TeamStepScreens').then((m) => m.TeamMembersScreen), { ssr: false });
const TeamActivityScreen = dynamic(() => import('./TeamStepScreens').then((m) => m.TeamActivityScreen), { ssr: false });
const TeamDetailScreen = dynamic(() => import('./TeamStepScreens').then((m) => m.TeamDetailScreen), { ssr: false });
const TeamBillingScreen = dynamic(() => import('./TeamStepScreens').then((m) => m.TeamBillingScreen), { ssr: false });
const ProjectHeroScreen = dynamic(() => import('./ProjectAppScreens').then((m) => m.ProjectHeroScreen), { ssr: false });
const ProjectNavScreen = dynamic(() => import('./ProjectStepScreens').then((m) => m.ProjectNavScreen), { ssr: false });
const ProjectTasksScreen = dynamic(() => import('./ProjectStepScreens').then((m) => m.ProjectTasksScreen), { ssr: false });
const ProjectInboxScreen = dynamic(() => import('./ProjectStepScreens').then((m) => m.ProjectInboxScreen), { ssr: false });
const ProjectViewsScreen = dynamic(() => import('./ProjectStepScreens').then((m) => m.ProjectViewsScreen), { ssr: false });
const ProjectFilesScreen = dynamic(() => import('./ProjectStepScreens').then((m) => m.ProjectFilesScreen), { ssr: false });
const ProjectTimeScreen = dynamic(() => import('./ProjectReportScreens').then((m) => m.ProjectTimeScreen), { ssr: false });
const ProjectActivityScreen = dynamic(() => import('./ProjectReportScreens').then((m) => m.ProjectActivityScreen), { ssr: false });
const ProjectReportsScreen = dynamic(() => import('./ProjectReportScreens').then((m) => m.ProjectReportsScreen), { ssr: false });
const ProjectBacklogScreen = dynamic(() => import('./ProjectPlanScreens').then((m) => m.ProjectBacklogScreen), { ssr: false });
const ProjectMilestonesScreen = dynamic(() => import('./ProjectPlanScreens').then((m) => m.ProjectMilestonesScreen), { ssr: false });
const PortalHeroScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalHeroScreen), { ssr: false });
const PortalDashboardScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalDashboardScreen), { ssr: false });
const PortalBoardScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalBoardScreen), { ssr: false });
const PortalInvoiceScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalInvoiceScreen), { ssr: false });
const PortalDomainScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalDomainScreen), { ssr: false });
const PortalMenuScreen = dynamic(() => import('./PortalAppScreens').then((m) => m.PortalMenuScreen), { ssr: false });
const PortalProgressScreen = dynamic(() => import('./PortalStepScreens').then((m) => m.PortalProgressScreen), { ssr: false });
const PortalChatScreen = dynamic(() => import('./PortalStepScreens').then((m) => m.PortalChatScreen), { ssr: false });
const PortalPayScreen = dynamic(() => import('./PortalStepScreens').then((m) => m.PortalPayScreen), { ssr: false });
const PortalBrandScreen = dynamic(() => import('./PortalStepScreens').then((m) => m.PortalBrandScreen), { ssr: false });
const ListScreen = dynamic(() => import('./ListScreen'));
const InboxScreen = dynamic(() => import('./InboxScreen'));
const TimeScreen = dynamic(() => import('./TimeScreen'));
const ReportsScreen = dynamic(() => import('./ReportsScreen'));
const ChatHeroScreen = dynamic(() => import('./ChatAppScreens').then((m) => m.ChatHeroScreen), { ssr: false });
const EmailHeroScreen = dynamic(() => import('./EmailAppScreens').then((m) => m.EmailHeroScreen), { ssr: false });
const WhatsAppHeroScreen = dynamic(() => import('./WhatsAppScreens').then((m) => m.WhatsAppHeroScreen), { ssr: false });
const WorkflowHeroScreen = dynamic(() => import('./WorkflowAppScreens').then((m) => m.WorkflowHeroScreen), { ssr: false });
const EmbedHeroScreen = dynamic(() => import('./EmbedAppScreens').then((m) => m.EmbedHeroScreen), { ssr: false });
const TaspiHeroScreen = dynamic(() => import('./TaspiAppScreens').then((m) => m.TaspiHeroScreen), { ssr: false });
const TaspiModulesScreen = dynamic(() => import('./TaspiStepScreens').then((m) => m.TaspiModulesScreen), { ssr: false });
const TaspiMovesScreen = dynamic(() => import('./TaspiStepScreens').then((m) => m.TaspiMovesScreen), { ssr: false });
const TaspiDraftsScreen = dynamic(() => import('./TaspiStepScreens').then((m) => m.TaspiDraftsScreen), { ssr: false });
const TaspiAskScreen = dynamic(() => import('./TaspiStepScreens').then((m) => m.TaspiAskScreen), { ssr: false });
const McpHeroScreen = dynamic(() => import('./McpAppScreens').then((m) => m.McpHeroScreen), { ssr: false });
const McpReadScreen = dynamic(() => import('./McpStepScreens').then((m) => m.McpReadScreen), { ssr: false });
const McpActScreen = dynamic(() => import('./McpStepScreens').then((m) => m.McpActScreen), { ssr: false });
const McpSecureScreen = dynamic(() => import('./McpStepScreens').then((m) => m.McpSecureScreen), { ssr: false });
const McpTeamScreen = dynamic(() => import('./McpStepScreens').then((m) => m.McpTeamScreen), { ssr: false });
const EmbedFigmaScreen = dynamic(() => import('./EmbedStepScreens').then((m) => m.EmbedFigmaScreen), { ssr: false });
const EmbedDocScreen = dynamic(() => import('./EmbedStepScreens').then((m) => m.EmbedDocScreen), { ssr: false });
const EmbedNotionScreen = dynamic(() => import('./EmbedStepScreens').then((m) => m.EmbedNotionScreen), { ssr: false });
const EmbedAccessScreen = dynamic(() => import('./EmbedStepScreens').then((m) => m.EmbedAccessScreen), { ssr: false });
const ReportsHeroScreen = dynamic(() => import('./ReportAppScreens').then((m) => m.ReportsHeroScreen), { ssr: false });
const ReportRevenueScreen = dynamic(() => import('./ReportStepScreens').then((m) => m.ReportRevenueScreen), { ssr: false });
const ReportProjectsScreen = dynamic(() => import('./ReportStepScreens').then((m) => m.ReportProjectsScreen), { ssr: false });
const ReportServicesScreen = dynamic(() => import('./ReportStepScreens').then((m) => m.ReportServicesScreen), { ssr: false });
const ReportWorkloadScreen = dynamic(() => import('./ReportStepScreens').then((m) => m.ReportWorkloadScreen), { ssr: false });
const WorkflowBuildScreen = dynamic(() => import('./WorkflowStepScreens').then((m) => m.WorkflowBuildScreen), { ssr: false });
const WorkflowBranchScreen = dynamic(() => import('./WorkflowStepScreens').then((m) => m.WorkflowBranchScreen), { ssr: false });
const WorkflowTimelineScreen = dynamic(() => import('./WorkflowStepScreens').then((m) => m.WorkflowTimelineScreen), { ssr: false });
const WorkflowConnectScreen = dynamic(() => import('./WorkflowStepScreens').then((m) => m.WorkflowConnectScreen), { ssr: false });
const WhatsAppConnectScreen = dynamic(() => import('./WhatsAppStepScreens').then((m) => m.WhatsAppConnectScreen), { ssr: false });
const WhatsAppAssignScreen = dynamic(() => import('./WhatsAppStepScreens').then((m) => m.WhatsAppAssignScreen), { ssr: false });
const WhatsAppAiScreen = dynamic(() => import('./WhatsAppStepScreens').then((m) => m.WhatsAppAiScreen), { ssr: false });
const WhatsAppLeadScreen = dynamic(() => import('./WhatsAppStepScreens').then((m) => m.WhatsAppLeadScreen), { ssr: false });
const WhatsAppAccessScreen = dynamic(() => import('./WhatsAppStepScreens').then((m) => m.WhatsAppAccessScreen), { ssr: false });
const EmailContextScreen = dynamic(() => import('./EmailStepScreens').then((m) => m.EmailContextScreen), { ssr: false });
const EmailSmartScreen = dynamic(() => import('./EmailStepScreens').then((m) => m.EmailSmartScreen), { ssr: false });
const EmailConnectScreen = dynamic(() => import('./EmailStepScreens').then((m) => m.EmailConnectScreen), { ssr: false });
const EmailTimelineScreen = dynamic(() => import('./EmailStepScreens').then((m) => m.EmailTimelineScreen), { ssr: false });
const ChatRichScreen = dynamic(() => import('./ChatStepScreens').then((m) => m.ChatRichScreen), { ssr: false });
const ChatTidyScreen = dynamic(() => import('./ChatStepScreens').then((m) => m.ChatTidyScreen), { ssr: false });
const ChatTaspiScreen = dynamic(() => import('./ChatStepScreens').then((m) => m.ChatTaspiScreen), { ssr: false });
const ChatControlScreen = dynamic(() => import('./ChatStepScreens').then((m) => m.ChatControlScreen), { ssr: false });
const TicketHeroScreen = dynamic(() => import('./TicketAppScreens').then((m) => m.TicketHeroScreen), { ssr: false });
const TicketListScreen = dynamic(() => import('./TicketStepScreens').then((m) => m.TicketListScreen), { ssr: false });
const TicketEmailScreen = dynamic(() => import('./TicketStepScreens').then((m) => m.TicketEmailScreen), { ssr: false });
const TicketTalkScreen = dynamic(() => import('./TicketStepScreens').then((m) => m.TicketTalkScreen), { ssr: false });
const TicketTrackScreen = dynamic(() => import('./TicketStepScreens').then((m) => m.TicketTrackScreen), { ssr: false });
const TicketIntakeScreen = dynamic(() => import('./TicketStepScreens').then((m) => m.TicketIntakeScreen), { ssr: false });
const BookingHeroScreen = dynamic(() => import('./BookingAppScreens').then((m) => m.BookingHeroScreen), { ssr: false });
const BookingShareScreen = dynamic(() => import('./BookingStepScreens').then((m) => m.BookingShareScreen), { ssr: false });
const BookingZonesScreen = dynamic(() => import('./BookingStepScreens').then((m) => m.BookingZonesScreen), { ssr: false });
const BookingRemindScreen = dynamic(() => import('./BookingStepScreens').then((m) => m.BookingRemindScreen), { ssr: false });
const BookingFormScreen = dynamic(() => import('./BookingStepScreens').then((m) => m.BookingFormScreen), { ssr: false });
const BookingBrandScreen = dynamic(() => import('./BookingStepScreens').then((m) => m.BookingBrandScreen), { ssr: false });
const BookingScreen = dynamic(() => import('./BookingScreen'));

import type { ScreenId } from './meta';
export type { ScreenId } from './meta';

const FIXED: Record<string, ComponentType> = {
  tour: PlatformTour,
  pipeline: PipelineScreen,
  deals: DealsScreen,
  dealAdd: DealAddScreen,
  dealDetail: DealDetailScreen,
  dealRecord: DealRecordScreen,
  teamHero: TeamHeroScreen,
  chatHero: ChatHeroScreen,
  emailHero: EmailHeroScreen,
  whatsappHero: WhatsAppHeroScreen,
  workflowHero: WorkflowHeroScreen,
  embedHero: EmbedHeroScreen,
  taspiHero: TaspiHeroScreen,
  taspiModules: TaspiModulesScreen,
  taspiMoves: TaspiMovesScreen,
  taspiDrafts: TaspiDraftsScreen,
  taspiAsk: TaspiAskScreen,
  mcpHero: McpHeroScreen,
  mcpRead: McpReadScreen,
  mcpAct: McpActScreen,
  mcpSecure: McpSecureScreen,
  mcpTeam: McpTeamScreen,
  embedFigma: EmbedFigmaScreen,
  embedDoc: EmbedDocScreen,
  embedNotion: EmbedNotionScreen,
  embedAccess: EmbedAccessScreen,
  reportsHero: ReportsHeroScreen,
  reportRevenue: ReportRevenueScreen,
  reportProjects: ReportProjectsScreen,
  reportServices: ReportServicesScreen,
  reportWorkload: ReportWorkloadScreen,
  workflowBuild: WorkflowBuildScreen,
  workflowBranch: WorkflowBranchScreen,
  workflowTimeline: WorkflowTimelineScreen,
  workflowConnect: WorkflowConnectScreen,
  whatsappConnect: WhatsAppConnectScreen,
  whatsappAssign: WhatsAppAssignScreen,
  whatsappAi: WhatsAppAiScreen,
  whatsappLead: WhatsAppLeadScreen,
  whatsappAccess: WhatsAppAccessScreen,
  emailContext: EmailContextScreen,
  emailSmart: EmailSmartScreen,
  emailConnect: EmailConnectScreen,
  emailTimeline: EmailTimelineScreen,
  chatRich: ChatRichScreen,
  chatTidy: ChatTidyScreen,
  chatTaspi: ChatTaspiScreen,
  chatControl: ChatControlScreen,
  ticketHero: TicketHeroScreen,
  ticketList: TicketListScreen,
  ticketEmail: TicketEmailScreen,
  ticketTalk: TicketTalkScreen,
  ticketTrack: TicketTrackScreen,
  ticketIntake: TicketIntakeScreen,
  bookingHero: BookingHeroScreen,
  bookingShare: BookingShareScreen,
  bookingZones: BookingZonesScreen,
  bookingRemind: BookingRemindScreen,
  bookingForm: BookingFormScreen,
  bookingBrand: BookingBrandScreen,
  docHero: DocHeroScreen,
  budgetHero: BudgetHeroScreen,
  budgetCaps: BudgetCapsScreen,
  budgetAlerts: BudgetAlertsScreen,
  budgetRequest: BudgetRequestScreen,
  budgetClient: BudgetClientScreen,
  budgetPay: BudgetPayScreen,
  budgetPolicy: BudgetPolicyScreen,
  profitHero: ProfitHeroScreen,
  profitFinance: ProfitFinanceScreen,
  profitBilling: ProfitBillingScreen,
  profitExpense: ProfitExpenseScreen,
  profitCompare: ProfitCompareScreen,
  profitGaps: ProfitGapsScreen,
  profitClient: ProfitClientScreen,
  formHero: FormHeroScreen,
  formBuild: FormBuildScreen,
  formFields: FormFieldsScreen,
  formList: FormListScreen,
  formSubmissions: FormSubmissionsScreen,
  formShare: FormShareScreen,
  docSign: DocSignScreen,
  docLegal: DocLegalScreen,
  docTemplate: DocTemplateScreen,
  docClient: DocClientScreen,
  docTrack: DocTrackScreen,
  teamCreate: TeamCreateScreen,
  teamMembers: TeamMembersScreen,
  teamActivity: TeamActivityScreen,
  teamDetail: TeamDetailScreen,
  teamBilling: TeamBillingScreen,
  projectHero: ProjectHeroScreen,
  projectNav: ProjectNavScreen,
  projectTasks: ProjectTasksScreen,
  projectBacklog: ProjectBacklogScreen,
  projectMilestones: ProjectMilestonesScreen,
  projectInbox: ProjectInboxScreen,
  projectViews: ProjectViewsScreen,
  projectFiles: ProjectFilesScreen,
  projectTime: ProjectTimeScreen,
  projectActivity: ProjectActivityScreen,
  projectReports: ProjectReportsScreen,
  portalHero: PortalHeroScreen,
  portalDashboard: PortalDashboardScreen,
  portalBoard: PortalBoardScreen,
  portalInvoice: PortalInvoiceScreen,
  portalDomain: PortalDomainScreen,
  portalMenu: PortalMenuScreen,
  portalProgress: PortalProgressScreen,
  portalChat: PortalChatScreen,
  portalPay: PortalPayScreen,
  portalBrand: PortalBrandScreen,
  leadCreate: CreateLeadScreen,
  leadTimeline: LeadTimelineScreen,
  leadContacts: LeadContactsScreen,
  leadCapture: LeadCaptureScreen,
  leadActivity: LeadActivityScreen,
  leadSchedule: LeadScheduleScreen,
  leadConvert: LeadConvertScreen,
  agreement: AgreementScreen,
  invoiceEdit: InvoiceScreen,
  invoicePaid: PaymentScreen,
  quoteApp: QuoteAppScreen,
  quoteAppManage: QuoteAppManageScreen,
  quoteAppBuild: QuoteAppBuildScreen,
  quoteAppBrand: QuoteAppBrandScreen,
  quoteAppConvert: QuoteAppConvertScreen,
  timeAppHero: TimeAppHeroScreen,
  timeAppTask: TimeAppTaskScreen,
  timeAppApprove: TimeAppApproveScreen,
  timeAppLedger: TimeAppLedgerScreen,
  quoteManage: QuoteManageScreen,
  quoteBuild: QuoteBuildScreen,
  quoteBrand: QuoteBrandScreen,
  quoteConvert: QuoteConvertScreen,
  invoicePublish: InvoicePublishScreen,
  invoiceEmail: InvoiceEmailScreen,
  invoicePayments: InvoicePaymentsScreen,
  invoiceGateways: InvoiceGatewaysScreen,
  invoiceTemplates: InvoiceTemplatesScreen,
  service: CreateServiceScreen,
  serviceAppHero: ServiceAppHeroScreen,
  servicePackages: ServicePackagesScreen,
  serviceIntake: ServiceIntakeScreen,
  serviceShowcase: ServiceShowcaseScreen,
  serviceCheckout: ServiceCheckoutScreen,
  serviceOnboarding: ServiceOnboardingScreen,
  projectShared: () => <ProjectScreen mode="shared" />,
  projectClose: () => <ProjectScreen mode="close" />,
  workflow: WorkflowScreen,
  taspi: TaspiComposition,
  integrations: IntegrationsStill,
  time: () => <TimeScreen />,
  booking: () => <BookingScreen />,
};

/** Renders one product screen. The wrapper sets the live app's green on the shared app kit. */
export default function Screen({ id }: { id: ScreenId }) {
  const [kind, arg] = id.split(':') as [string, string | undefined];
  let body;
  if (kind === 'list') body = <ListScreen cfg={LISTS[arg as ListKey]} />;
  else if (kind === 'inbox') body = <InboxScreen variant={arg as InboxVariant} />;
  else if (kind === 'report') body = <ReportsScreen report={arg as ReportKey} />;
  else {
    const C = FIXED[kind];
    body = <C />;
  }
  return <div className="crm-theme">{body}</div>;
}
