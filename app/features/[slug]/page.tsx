import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ArrowUpRight, Star, Quote, Layers, TrendingUp, Briefcase, MessageCircle, Sparkles, Image as ImageIcon } from 'lucide-react';
import { FEATURES, FEATURE_CATEGORIES, type FeatureCategory } from '@/data/features';
import { COMPARISONS } from '@/data/comparisons';
import { CLIENT_PORTAL_NICHES } from '@/data/client-portal';
import { FEATURE_ICONS, FEATURE_HOOKS } from '@/app/features/_components/feature-meta';
import type { MockupKey } from '@/data/use-cases';
import { REGISTER_URL, G2_REVIEWS_URL, G2_RATING_TEXT } from '@/lib/site';
import ProofSlot from '@/components/ui/ProofSlot';
import { withInlineLinks, stripInlineLinks } from '@/lib/inlineLinks';
import { ClientPortalPricing, ClientPortalComparison, ClientPortalGuides } from '@/app/features/client-portal/_components/ClientPortalSections';
import LogosStrip from '@/app/(homepage)/_components/LogosStrip';
import { REVIEWS } from '@/app/(homepage)/_components/reviews-data';
import UserAvatar from '@/components/UserAvatar';
import PipelineHeroMockup from '@/app/features/sales-pipeline/_components/PipelineHeroMockup';
import InvoiceHeroMockup from '@/app/features/invoicing-software/_components/InvoiceHeroMockup';
import LeadHeroMockup from '@/app/features/lead-management/_components/LeadHeroMockup';
import QuoteHeroMockup from '@/app/features/quotation-software/_components/QuoteHeroMockup';
import ServiceCatalogHeroMockup from '@/app/features/service-catalog/_components/ServiceCatalogHeroMockup';
import ClientPortalHeroMockup from '@/app/features/client-portal/_components/ClientPortalHeroMockup';
import TeamHeroMockup from '@/app/features/team-management/_components/TeamHeroMockup';
import ProjectManagementHeroMockup from '@/app/features/project-management/_components/ProjectManagementHeroMockup';
import DocumentsHeroMockup from '@/app/features/e-signatures/_components/DocumentsHeroMockup';
import EidasComplianceSection from '@/app/features/e-signatures/_components/EidasComplianceSection';
import FormBuilderHeroMockup from '@/app/features/form-builder/_components/FormBuilderHeroMockup';
import WhatsAppHeroMockup from '@/app/features/whatsapp/_components/WhatsAppHeroMockup';
import EmailHeroMockup from '@/app/features/email-management/_components/EmailHeroMockup';
import TeamChatHeroMockup from '@/app/features/team-chat/_components/TeamChatHeroMockup';
import MeetingSchedulerHeroMockup from '@/app/features/meeting-scheduler/_components/MeetingSchedulerHeroMockup';
import SupportTicketsHeroMockup from '@/app/features/support-tickets/_components/SupportTicketsHeroMockup';
import WorkflowAutomationHeroMockup from '@/app/features/workflow-automation/_components/WorkflowAutomationHeroMockup';
import ReportingHeroMockup from '@/app/features/reporting-analytics/_components/ReportingHeroMockup';
import EmbedWidgetsHeroMockup from '@/app/features/embed-widgets/_components/EmbedWidgetsHeroMockup';
import TimeTrackingHeroMockup from '@/app/features/time-tracking/_components/TimeTrackingHeroMockup';
import ProjectProfitabilityHeroMockup from '@/app/features/project-profitability/_components/ProjectProfitabilityHeroMockup';
import BudgetApprovalHeroMockup from '@/app/features/project-budget-approval/_components/BudgetApprovalHeroMockup';
import McpHeroMockup from '@/app/features/mcp-server/_components/McpHeroMockup';
import McpSectionMockup from '@/app/features/mcp-server/_components/McpSectionMockup';
import TaspiMockup from '@/app/(homepage)/_components/TaspiMockup';
import SectionScreen, { sectionScreen } from '@/app/features/_screens/SectionScreen';

/* Section mockups that were drawn without a window title bar. */
const UNFRAMED_KEYS = new Set<string>(['taspiModules', 'taspiAction', 'taspiChannels', 'taspiAsk', 'clientPortal']);
import FeatureStickyCTA from '@/app/features/_components/FeatureStickyCTA';
import {
  MockupPipeline,
  MockupInbox,
  MockupDiscussion,
  MockupDiscussionThreads,
  MockupDiscussionAI,
  MockupChannelSettings,
  MockupInvoice,
  MockupProjectBoard,
  MockupProjects,
  MockupBilling,
  MockupWorkflow,
  MockupBookingCalendar,
  MockupDashboard,
  MockupClientPortal,
  MockupClientList,
  MockupDealDetail,
  MockupInvoicePublish,
  MockupInvoiceEmail,
  MockupInvoicePayments,
  MockupInvoiceGateways,
  MockupInvoiceTemplates,
  MockupLeadCapture,
  MockupLeadTimeline,
  MockupLeadSchedule,
  MockupLeadConvert,
  MockupQuoteList,
  MockupQuoteEditor,
  MockupQuoteTemplates,
  MockupQuoteConvert,
  MockupServicePackages,
  MockupServiceIntake,
  MockupServiceShowcase,
  MockupServiceCheckout,
  MockupClientPortalInvoicePaid,
  MockupClientPortalBranding,
  MockupTeamCreate,
  MockupTeamInvite,
  MockupTeamActivity,
  MockupTeamDetail,
  MockupTeamBilling,
  MockupProjectDashboard,
  MockupTaskManage,
  MockupProjectInboxThread,
  MockupProjectViews,
  MockupProjectFiles,
  MockupProjectTimesheet,
  MockupProjectActivity,
  MockupProjectOverview,
  MockupDocFields,
  MockupDocCompliance,
  MockupDocTemplates,
  MockupDocSign,
  MockupDocTracking,
  MockupFormBuilderCanvas,
  MockupFormFieldTypes,
  MockupFormsDashboard,
  MockupFormResponses,
  MockupFormShare,
  MockupWaTeamInbox,
  MockupWaAssignTag,
  MockupWaAiSummary,
  MockupWaConvert,
  MockupWaTeamAccess,
  MockupEmailContext,
  MockupEmailAiSummary,
  MockupEmailDomains,
  MockupEmailTimeline,
  MockupBookingTimezones,
  MockupBookingReminders,
  MockupBookingIntake,
  MockupBookingBranding,
  MockupTicketDashboard,
  MockupTicketEmailReply,
  MockupTicketThreadNotes,
  MockupTicketHistory,
  MockupTicketEmailIntake,
  MockupWorkflowBuilder,
  MockupWorkflowNodeTypes,
  MockupWorkflowTimeline,
  MockupWorkflowIntegrations,
  MockupReportingRevenue,
  MockupReportingProjectHealth,
  MockupReportingServices,
  MockupReportingWorkload,
  MockupEmbedFigma,
  MockupEmbedGoogleDoc,
  MockupEmbedNotion,
  MockupEmbedAccess,
  MockupTaspiModules,
  MockupTaspiAction,
  MockupTaspiChannels,
  MockupTaspiAsk,
} from '@/app/use-cases/_components/FeatureMockups';

const BASE_MOCKUP_KEYS = ['pipeline', 'inbox', 'workflow', 'billing', 'projects'] as const;

const COMING_SOON_HIDDEN_SLUGS: string[] = [];

const CATEGORY_STYLE: Record<FeatureCategory, { badge: string; icon: string }> = {
  'Sales & CRM': { badge: 'bg-blue-50 text-blue-700', icon: 'bg-blue-50 text-blue-600' },
  'Client Delivery': { badge: 'bg-emerald-50 text-emerald-700', icon: 'bg-emerald-50 text-emerald-600' },
  Communication: { badge: 'bg-orange-50 text-orange-700', icon: 'bg-orange-50 text-orange-600' },
  'Automation & AI': { badge: 'bg-purple-50 text-purple-700', icon: 'bg-purple-50 text-purple-600' },
};

const CATEGORY_ICON: Record<FeatureCategory, React.ElementType> = {
  'Sales & CRM': TrendingUp,
  'Client Delivery': Briefcase,
  Communication: MessageCircle,
  'Automation & AI': Sparkles,
};

function boldFirstMention(text: string, term: string) {
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <strong>{text.slice(idx, idx + term.length)}</strong>
      {text.slice(idx + term.length)}
    </>
  );
}

function linkTerms(text: string, links: { term: string; href: string }[]) {
  type Piece = string | { term: string; href: string };
  let pieces: Piece[] = [text];
  for (const link of links) {
    pieces = pieces.flatMap((piece) => {
      if (typeof piece !== 'string') return [piece];
      const idx = piece.toLowerCase().indexOf(link.term.toLowerCase());
      if (idx === -1) return [piece];
      return [piece.slice(0, idx), link, piece.slice(idx + link.term.length)];
    });
  }
  return pieces.map((piece, i) =>
    typeof piece === 'string' ? (
      <span key={i}>{piece}</span>
    ) : (
      <Link key={i} href={piece.href} className="underline decoration-gray-300 underline-offset-2 hover:decoration-gray-500">
        {piece.term}
      </Link>
    )
  );
}

export function generateStaticParams() {
  return FEATURES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};
  const hidden = COMING_SOON_HIDDEN_SLUGS.includes(feature.slug);
  const ogImage =
    slug === 'mcp-server'
      ? { url: '/features/mcp-server/og.png', width: 1200, height: 630 }
      : slug === 'client-portal'
      ? { url: '/og/features/client-portal/', width: 1200, height: 630 }
      : { url: '/dashboard-screenshot.jpg', width: 1200, height: 779 };
  return {
    title: feature.seoTitle,
    description: feature.metaDescription,
    alternates: { canonical: `/features/${feature.slug}/` },
    ...(hidden && { robots: { index: false, follow: false } }),
    openGraph: {
      title: feature.seoTitle,
      description: feature.metaDescription,
      url: `https://taskip.net/features/${feature.slug}/`,
      images: [{ ...ogImage, alt: feature.seoTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: feature.seoTitle,
      description: feature.metaDescription,
      images: [ogImage.url],
    },
  };
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  if (COMING_SOON_HIDDEN_SLUGS.includes(feature.slug)) {
    const Icon = FEATURE_ICONS[feature.slug] ?? Layers;
    return (
      <div className="flex min-h-[70vh] flex-col items-center bg-white px-6 py-20 text-center">
        <span className="mb-6 inline-flex items-center rounded-full bg-gray-100 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-gray-600">
          Coming Soon
        </span>
        <Icon size={40} className="mb-5 text-gray-300" strokeWidth={1.5} />
        <h1 className="max-w-[560px] text-[34px] font-medium leading-tight tracking-[-1px] text-gray-950">{feature.name}</h1>
        <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-relaxed text-gray-500">{feature.hero.sub}</p>

        <div className="mx-auto mt-12 grid w-full max-w-[820px] gap-5 text-left sm:grid-cols-2">
          {feature.extraFeatures.map(({ title, bullets }) => (
            <div key={title} className="rounded-2xl border border-gray-200 p-7">
              <h2 className="text-[18px] font-semibold text-gray-900">{title}</h2>
              <ul className="mt-3 space-y-2">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-gray-600">
                    <Check size={14} className="mt-1 shrink-0 text-brand" strokeWidth={2.5} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const featureIndex = FEATURES.findIndex((f) => f.slug === slug);
  const allPageReviews = [0, 1, 2, 3].map((i) => REVIEWS[(featureIndex + i) % REVIEWS.length]);
  const embedReview = allPageReviews[0];
  const gridReviews = allPageReviews.slice(1, 4);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `https://taskip.net/features/${feature.slug}/#webpage`,
      name: feature.seoTitle,
      description: feature.metaDescription,
      url: `https://taskip.net/features/${feature.slug}/`,
      ...(feature.updatedAt && { dateModified: feature.updatedAt }),
      isPartOf: { '@type': 'WebSite', name: 'Taskip', url: 'https://taskip.net/' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Taskip',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://taskip.net/',
      offers: {
        '@type': 'Offer',
        price: '12',
        priceCurrency: 'USD',
      },
    },
    // Google no longer shows HowTo rich results; the client-portal page drops it as noise.
    ...(feature.slug === 'client-portal'
      ? []
      : [
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: `How ${feature.name} Works in Taskip`,
            step: (feature.howToSteps ?? feature.featureSections.slice(0, 5).map((s) => ({ name: s.title, text: s.desc }))).map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.name,
              text: s.text,
            })),
          },
        ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taskip.net/' },
        { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://taskip.net/features/' },
        { '@type': 'ListItem', position: 3, name: feature.name },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: feature.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: stripInlineLinks(f.a) },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      {/* Hero */}
      <section className="bg-white text-center">
        <div className="container px-6 py-20" style={{ animation: 'fadeSlideUp 0.5s ease both' }}>
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold" style={{ backgroundColor: '#E8FBF6', color: '#1DB894' }}>
              {feature.eyebrow ?? feature.category}
            </span>
            {feature.slug === 'whatsapp' && (
              <span className="inline-flex items-center rounded-full bg-amber-50 px-5 py-2.5 text-sm font-semibold text-amber-700">
                Paid Add-on · $5 intro, $10/mo or $19/qtr
              </span>
            )}
          </div>
          <h1 className="w-heading mx-auto text-[44px] font-medium leading-[1.08] tracking-[-1.5px] text-gray-950 whitespace-pre-line">
            {feature.hero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-[640px] text-[16.5px] leading-relaxed text-gray-500">{feature.hero.sub}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={REGISTER_URL}
              className="inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1DB894' }}
            >
              Start with {feature.name} <ArrowUpRight size={16} />
            </a>
            <Link
              href="/book-a-demo/"
              className="inline-flex items-center rounded-full border border-gray-300 px-7 py-3.5 text-[15px] font-semibold text-gray-900 transition-colors hover:border-gray-400"
            >
              Book a Demo
            </Link>
          </div>
          <p className="mt-4 text-[12.5px] text-gray-400">
            {feature.slug === 'whatsapp'
              ? '+$5 first payment, then $10/mo or $19 every 3 months · Added anytime from Settings · No per-message fees · Cancel anytime'
              : 'No credit card required · Cancel anytime · Free migration help'}
          </p>
          <a
            href={G2_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-700"
          >
            <span className="font-medium text-gray-700">{G2_RATING_TEXT}</span>
          </a>
        </div>

        {/* Hero product showcase — animated mockup for sales-pipeline, placeholder for the rest */}
        <div className="container pb-20">
          {feature.slug === 'sales-pipeline' ? (
            <>
              <div className="mx-auto mb-8 max-w-[720px] text-center">
                <h2 className="text-[26px] font-bold leading-tight text-gray-900 sm:text-[30px]">
                  Visualize Your Pipeline, Your Way: <span style={{ color: '#1DB894' }}>Kanban or List</span>
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-gray-500">
                  Track prospects from first touch to closed-won on a visual board. Drag deals across stages, then open any card for the full deal record.
                </p>
              </div>
              <PipelineHeroMockup />
            </>
          ) : feature.slug === 'invoicing-software' ? (
            <InvoiceHeroMockup />
          ) : feature.slug === 'lead-management' ? (
            <LeadHeroMockup />
          ) : feature.slug === 'quotation-software' ? (
            <QuoteHeroMockup />
          ) : feature.slug === 'service-catalog' ? (
            <ServiceCatalogHeroMockup />
          ) : feature.slug === 'client-portal' ? (
            <ClientPortalHeroMockup />
          ) : feature.slug === 'team-management' ? (
            <TeamHeroMockup />
          ) : feature.slug === 'project-management' ? (
            <ProjectManagementHeroMockup />
          ) : feature.slug === 'e-signatures' ? (
            <DocumentsHeroMockup />
          ) : feature.slug === 'form-builder' ? (
            <FormBuilderHeroMockup />
          ) : feature.slug === 'whatsapp' ? (
            <WhatsAppHeroMockup />
          ) : feature.slug === 'email-management' ? (
            <EmailHeroMockup />
          ) : feature.slug === 'team-chat' ? (
            <TeamChatHeroMockup />
          ) : feature.slug === 'meeting-scheduler' ? (
            <MeetingSchedulerHeroMockup />
          ) : feature.slug === 'support-tickets' ? (
            <SupportTicketsHeroMockup />
          ) : feature.slug === 'workflow-automation' ? (
            <WorkflowAutomationHeroMockup />
          ) : feature.slug === 'reporting-analytics' ? (
            <ReportingHeroMockup />
          ) : feature.slug === 'embed-widgets' ? (
            <EmbedWidgetsHeroMockup />
          ) : feature.slug === 'time-tracking' ? (
            <TimeTrackingHeroMockup />
          ) : feature.slug === 'project-profitability' ? (
            <ProjectProfitabilityHeroMockup />
          ) : feature.slug === 'project-budget-approval' ? (
            <BudgetApprovalHeroMockup />
          ) : feature.slug === 'mcp-server' ? (
            <McpHeroMockup />
          ) : feature.slug === 'taspi-ai-agent' ? (
            <div className="mx-auto max-w-[1100px] overflow-hidden rounded-2xl border border-gray-200">
              <TaspiMockup />
            </div>
          ) : (
            <div
              className="mx-auto flex max-w-[980px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-center"
              style={{ aspectRatio: '16 / 9' }}
            >
              <ImageIcon size={32} className="text-gray-300" strokeWidth={1.5} />
              <p className="text-[13px] font-medium text-gray-400">{feature.name} screenshot coming soon</p>
            </div>
          )}
        </div>
      </section>

      <LogosStrip />

      {feature.slug === 'e-signatures' && <EidasComplianceSection />}

      {/* Real product screenshots (opt-in per feature) */}
      {feature.screenshots && feature.screenshots.length > 0 && (
        <section className="bg-white pb-16">
          <div className="container">
            <div className="mx-auto max-w-[1080px]">
              <h2 className="mb-2 text-center text-[26px] font-semibold tracking-[-0.5px] text-gray-900">See the {feature.name} in action</h2>
              <p className="mx-auto mb-8 max-w-[640px] text-center text-[14.5px] leading-relaxed text-gray-500">
                Real screens from the Taskip app, shown here with sample data from a demo workspace.
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                {feature.screenshots.map(({ src, alt, width, height, caption }, i) => (
                  <figure key={src} className={i === 0 ? 'md:col-span-2' : ''}>
                    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${alt}`}>
                      <Image
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        priority={i === 0}
                        sizes={i === 0 ? '(min-width: 1080px) 1080px, 100vw' : '(min-width: 1080px) 528px, 100vw'}
                        className="h-auto w-full rounded-xl border border-gray-200 shadow-sm"
                      />
                    </a>
                    <figcaption className="mt-3 text-[13.5px] leading-snug text-gray-500">
                      {caption} <span className="md:hidden">Tap the image to enlarge.</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Intro + Definition + Comparison — unified problem/solution section */}
      <section className="py-20" style={{ backgroundColor: '#F4F4F4' }}>
        <div className="container text-center">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            style={{ backgroundColor: '#E8FBF6' }}
          >
            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#1DB894' }}>
              {feature.name}
            </span>
          </div>
          <h2 className="mx-auto max-w-[640px] text-[32px] font-semibold leading-tight tracking-[-0.5px] text-gray-900">
            {feature.intro.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-relaxed text-gray-600">
            {feature.contextualLinks
              ? linkTerms(
                  feature.intro.text,
                  feature.contextualLinks.map((l) => ({ term: l.term, href: `/features/${l.slug}/` }))
                )
              : feature.intro.text}
          </p>

          {feature.definition && (
            <div
              className="mx-auto mt-10 max-w-[680px] rounded-2xl bg-white p-7 text-left shadow-sm"
              style={{ border: '1px solid rgba(29,184,148,0.15)' }}
            >
              <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#1DB894' }}>
                What is Taskip {feature.name}?
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-700">{boldFirstMention(feature.definition, feature.name)}</p>
              {feature.authorityLink && (
                <a
                  href={feature.authorityLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-gray-400 underline-offset-2 hover:text-brand hover:underline"
                >
                  {feature.authorityLink.label}
                  <ArrowUpRight size={11} />
                </a>
              )}
            </div>
          )}

          {/* Comparison table — same section, framed as continuation of the problem/solution story */}
          <div className="mx-auto mt-16 h-px max-w-[240px]" style={{ backgroundColor: 'rgba(29,184,148,0.2)' }} />
          <h3 className="mx-auto mt-16 max-w-[560px] text-[22px] font-semibold tracking-[-0.3px] text-gray-900">
            {feature.name}: The Old Way vs. Taskip
          </h3>
          <div className="mx-auto mt-8 max-w-[820px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200" style={{ backgroundColor: '#F4F4F4' }}>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-gray-400">&nbsp;</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-gray-400">Without Taskip</th>
                  <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-brand">With Taskip {feature.name}</th>
                </tr>
              </thead>
              <tbody>
                {feature.comparisonRows.map(({ aspect, without, with: withTaskip }, i) => (
                  <tr key={aspect} className={i !== feature.comparisonRows.length - 1 ? 'border-b border-gray-100' : ''}>
                    <td className="px-5 py-4 text-[13.5px] font-semibold text-gray-900">{aspect}</td>
                    <td className="px-5 py-4 text-[13.5px] leading-relaxed text-gray-500">{without}</td>
                    <td className="px-5 py-4 text-[13.5px] leading-relaxed text-gray-800">
                      <span className="inline-flex items-start gap-1.5">
                        <Check size={14} className="mt-0.5 shrink-0 text-brand" strokeWidth={2.5} />
                        {withTaskip}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
          {feature.slug === 'client-portal' && (
            <p className="mx-auto mt-4 max-w-[820px] text-[13.5px] text-gray-500">
              Wondering how a portal differs from shared folders? See <Link href="/client-portal-vs-google-drive/" className="font-medium text-brand hover:underline">client portal vs Google Drive</Link>.
            </p>
          )}
        </div>
      </section>

      {/* Feature sections */}
      <section className="bg-white py-20">
        <div className="container">
          <h2 className="mb-16 text-center text-[28px] font-semibold tracking-[-0.5px] text-gray-900">
            How {feature.name} Works in Taskip
          </h2>
          <div className="mx-auto max-w-[980px] space-y-20">
            {feature.featureSections.map(({ title, desc, bullets }, i) => {
              const md = feature.mockupData;
              const baseKey = BASE_MOCKUP_KEYS[i % BASE_MOCKUP_KEYS.length];
              const key: MockupKey =
                feature.mockupKeys?.[i] ??
                (baseKey === 'inbox'     && md?.discussion        ? 'discussion'    :
                 baseKey === 'billing'   && md?.invoiceMockup     ? 'invoice'       :
                 baseKey === 'projects'  && md?.projectBoardMockup ? 'projectBoard' :
                 baseKey);
              const sectionMockup = (() => {
                switch (key) {
                  case 'pipeline':        return <MockupPipeline data={md?.pipeline} />;
                  case 'inbox':           return <MockupInbox data={md?.inbox} />;
                  case 'discussion':      return <MockupDiscussion data={md?.discussion} />;
                  case 'discussionThreads': return <MockupDiscussionThreads />;
                  case 'discussionAI':    return <MockupDiscussionAI />;
                  case 'channelSettings': return <MockupChannelSettings />;
                  case 'workflow':        return <MockupWorkflow data={md?.workflow} />;
                  case 'invoice':         return <MockupInvoice />;
                  case 'billing':         return <MockupBilling data={md?.billing} />;
                  case 'projects':        return <MockupProjects data={md?.projects} />;
                  case 'projectBoard':    return <MockupProjectBoard />;
                  case 'bookingCalendar': return <MockupBookingCalendar data={md?.bookingCalendar} />;
                  case 'bookingTimezones': return <MockupBookingTimezones />;
                  case 'bookingReminders': return <MockupBookingReminders />;
                  case 'bookingIntake':   return <MockupBookingIntake />;
                  case 'bookingBranding': return <MockupBookingBranding />;
                  case 'ticketDashboard':     return <MockupTicketDashboard />;
                  case 'ticketEmailReply':    return <MockupTicketEmailReply />;
                  case 'ticketThreadNotes':   return <MockupTicketThreadNotes />;
                  case 'ticketHistory':       return <MockupTicketHistory />;
                  case 'ticketEmailIntake':   return <MockupTicketEmailIntake />;
                  case 'workflowBuilder':     return <MockupWorkflowBuilder />;
                  case 'workflowNodeTypes':   return <MockupWorkflowNodeTypes />;
                  case 'workflowTimeline':    return <MockupWorkflowTimeline />;
                  case 'workflowIntegrations': return <MockupWorkflowIntegrations />;
                  case 'reportingRevenue':       return <MockupReportingRevenue />;
                  case 'reportingProjectHealth': return <MockupReportingProjectHealth />;
                  case 'reportingServices':      return <MockupReportingServices />;
                  case 'reportingWorkload':      return <MockupReportingWorkload />;
                  case 'embedFigma':      return <MockupEmbedFigma />;
                  case 'embedGoogleDoc':  return <MockupEmbedGoogleDoc />;
                  case 'embedNotion':     return <MockupEmbedNotion />;
                  case 'embedAccess':     return <MockupEmbedAccess />;
                  case 'taspiModules':    return <MockupTaspiModules />;
                  case 'taspiAction':     return <MockupTaspiAction />;
                  case 'taspiChannels':   return <MockupTaspiChannels />;
                  case 'taspiAsk':        return <MockupTaspiAsk />;
                  case 'dashboard':       return <MockupDashboard />;
                  case 'clientPortal':    return <MockupClientPortal />;
                  case 'clientList':      return <MockupClientList />;
                  case 'dealDetail':      return <MockupDealDetail tab="overview" />;
                  case 'dealActivity':    return <MockupDealDetail tab="activity" />;
                  case 'dealFiles':       return <MockupDealDetail tab="files" />;
                  case 'invoicePublish':  return <MockupInvoicePublish />;
                  case 'invoiceEmail':    return <MockupInvoiceEmail />;
                  case 'invoicePayments': return <MockupInvoicePayments />;
                  case 'invoiceGateways': return <MockupInvoiceGateways />;
                  case 'invoiceTemplates':return <MockupInvoiceTemplates />;
                  case 'leadCapture':     return <MockupLeadCapture />;
                  case 'leadTimeline':    return <MockupLeadTimeline />;
                  case 'leadSchedule':    return <MockupLeadSchedule />;
                  case 'leadConvert':     return <MockupLeadConvert />;
                  case 'quoteList':       return <MockupQuoteList />;
                  case 'quoteEditor':     return <MockupQuoteEditor />;
                  case 'quoteTemplates':  return <MockupQuoteTemplates />;
                  case 'quoteConvert':    return <MockupQuoteConvert />;
                  case 'servicePackages': return <MockupServicePackages />;
                  case 'serviceIntake':   return <MockupServiceIntake />;
                  case 'serviceShowcase': return <MockupServiceShowcase />;
                  case 'serviceCheckout': return <MockupServiceCheckout />;
                  case 'clientPortalInvoicePaid': return <MockupClientPortalInvoicePaid />;
                  case 'clientPortalBranding': return <MockupClientPortalBranding />;
                  case 'teamCreate':   return <MockupTeamCreate />;
                  case 'teamInvite':   return <MockupTeamInvite />;
                  case 'teamActivity': return <MockupTeamActivity />;
                  case 'teamDetail':   return <MockupTeamDetail />;
                  case 'teamBilling':  return <MockupTeamBilling />;
                  case 'projectDashboard':   return <MockupProjectDashboard />;
                  case 'taskManage':         return <MockupTaskManage />;
                  case 'projectInboxThread': return <MockupProjectInboxThread />;
                  case 'projectViews':       return <MockupProjectViews />;
                  case 'projectFiles':       return <MockupProjectFiles />;
                  case 'projectTimesheet':   return <MockupProjectTimesheet />;
                  case 'projectActivity':    return <MockupProjectActivity />;
                  case 'projectOverview':    return <MockupProjectOverview />;
                  case 'docFields':          return <MockupDocFields />;
                  case 'docCompliance':      return <MockupDocCompliance />;
                  case 'docTemplates':       return <MockupDocTemplates />;
                  case 'docSign':            return <MockupDocSign />;
                  case 'docTracking':        return <MockupDocTracking />;
                  case 'formBuilderCanvas':  return <MockupFormBuilderCanvas />;
                  case 'formFieldTypes':     return <MockupFormFieldTypes />;
                  case 'formDashboard':      return <MockupFormsDashboard />;
                  case 'formResponses':      return <MockupFormResponses />;
                  case 'formShare':          return <MockupFormShare />;
                  case 'waTeamInbox':        return <MockupWaTeamInbox />;
                  case 'waAssignTag':        return <MockupWaAssignTag />;
                  case 'waAiSummary':        return <MockupWaAiSummary />;
                  case 'waConvert':          return <MockupWaConvert />;
                  case 'waTeamAccess':       return <MockupWaTeamAccess />;
                  case 'emailContext':       return <MockupEmailContext />;
                  case 'emailAiSummary':     return <MockupEmailAiSummary />;
                  case 'emailDomains':       return <MockupEmailDomains />;
                  case 'emailTimeline':      return <MockupEmailTimeline />;
                }
              })();
              // The mini mockups above show the old app; every section now shows the new app's
              // screen instead (MCP keeps its AI-client chats, which are not app screens).
              void sectionMockup;
              const finalSectionMockup = feature.slug === 'mcp-server' ? <McpSectionMockup index={i} /> : <SectionScreen id={sectionScreen(feature.slug, i)} framed={!UNFRAMED_KEYS.has(key)} />;
              return (
                <div key={title} className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                  {/* Text content */}
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[13px] font-bold text-brand"
                      style={{ backgroundColor: '#E8FBF6' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-[24px] font-semibold leading-snug tracking-[-0.5px] text-gray-900">{title}</h3>
                    {desc && <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{desc}</p>}
                    <ul className="mt-5 space-y-3">
                      {bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-gray-700">
                          <Check size={15} className="mt-1 shrink-0 text-brand" strokeWidth={2.5} />
                          {b}
                        </li>
                      ))}
                    </ul>
                    {i === 0 && embedReview && (
                      <div className="mt-7 flex items-start justify-between gap-3 rounded-2xl border border-gray-200 p-5">
                        <div className="flex items-start gap-3">
                          <UserAvatar photo={embedReview.photo} name={embedReview.name} initials={embedReview.initials} color={embedReview.color} size="sm" />
                          <div>
                            <p className="text-[13.5px] italic leading-relaxed text-gray-700">
                              &ldquo;{embedReview.quote}&rdquo;
                            </p>
                            <p className="mt-2 text-[12.5px] font-semibold text-gray-900">
                              {embedReview.name}
                              <span className="ml-1.5 font-normal text-gray-400">, {embedReview.role}</span>
                            </p>
                          </div>
                        </div>
                        {'site' in embedReview && embedReview.site ? (
                          <span title="Review received by email" className="flex h-5 w-5 shrink-0 items-center justify-center">
                            <img src="/icons/gmail.svg" alt="Email review" width={16} height={12} className="h-3 w-auto" />
                          </span>
                        ) : (
                          <img src="/icons/g2.svg" alt="G2" width={20} height={20} className="h-5 w-5 shrink-0" />
                        )}
                      </div>
                    )}
                  </div>
                  {/* Mini app screen */}
                  <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                    {finalSectionMockup}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Repeating CTA band */}
          <div className="mx-auto mt-20 flex max-w-[980px] flex-col items-center gap-4 rounded-3xl px-8 py-12 text-center sm:flex-row sm:justify-between sm:text-left" style={{ backgroundColor: '#0A0A0A' }}>
            <div>
              <p className="text-[20px] font-semibold text-white">Ready to bring {feature.name} into your workflow?</p>
              <p className="mt-1.5 text-[13.5px] text-gray-400">No credit card required · Free migration help</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
              <a
                href={REGISTER_URL}
                className="inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#1DB894' }}
              >
                Start with {feature.name} <ArrowUpRight size={15} />
              </a>
              <Link
                href="/book-a-demo/"
                className="inline-flex items-center rounded-full border border-gray-700 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:border-gray-500"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      {feature.stats.length > 0 && (
      <section className="py-16" style={{ backgroundColor: '#F4F4F4' }}>
        <div className="container">
          <div className="mx-auto grid max-w-[980px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {feature.stats.map(({ value, label }) => (
              <div key={label} className="rounded-2xl bg-white p-7">
                <p className="text-[40px] font-bold leading-none text-gray-900">{value}</p>
                <p className="mt-3 text-[13.5px] leading-snug text-gray-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Extra features */}
      <section className="bg-white pt-20 pb-20">
        <div className="container">
          <h2 className="mb-10 text-center text-[28px] font-semibold tracking-[-0.5px] text-gray-900">
            Everything You Need Around {feature.name}
          </h2>
          <div className="mx-auto grid max-w-[980px] gap-5 sm:grid-cols-2">
            {feature.extraFeatures.map(({ title, bullets }) => (
              <div key={title} className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-[18px] font-semibold text-gray-900">{title}</h3>
                <ul className="mt-3 space-y-2">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-gray-600">
                      <Check size={14} className="mt-1 shrink-0 text-brand" strokeWidth={2.5} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing objection strip + integrations link */}
      <section className="bg-white pb-20">
        <div className="container space-y-4">
          <Link
            href="/price-plan/"
            className="group mx-auto flex max-w-[980px] flex-col items-start gap-3 rounded-2xl border border-gray-200 p-7 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-[17px] font-semibold text-gray-900">Replace 8+ tools with one platform</p>
              <p className="mt-1 text-[13.5px] text-gray-500">
                Taskip starts at <strong className="text-gray-900">$12/month</strong>; the equivalent tool stack costs $200+/month
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-[13.5px] font-semibold text-brand">
              See pricing
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
          <Link
            href="/integrations/"
            className="group mx-auto flex max-w-[980px] flex-col items-start gap-3 rounded-2xl border border-gray-200 p-7 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-[17px] font-semibold text-gray-900">Works with 20+ tools you already use</p>
              <p className="mt-1 text-[13.5px] text-gray-500">
                Stripe, PayPal, Slack, Zapier, and more, no workflow disruption
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-[13.5px] font-semibold text-brand">
              See all integrations
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="pt-20 pb-12" style={{ backgroundColor: '#F4F4F4' }}>
        <div className="container">
          <h2 className="text-center text-[30px] font-semibold tracking-[-0.5px] text-gray-900">
            What Agencies Say About Taskip
          </h2>
          <p className="mt-3 text-center text-[13px] text-gray-500">
            <a
              href={G2_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-gray-600 underline-offset-2 hover:text-brand hover:underline"
            >
              Read verified Taskip reviews on G2
              <ArrowUpRight size={12} />
            </a>
          </p>
          <div className="mx-auto mt-10 grid max-w-[980px] gap-5 md:grid-cols-3">
            {gridReviews.map(({ name, role, quote, photo, rating, initials, color, ...rest }) => {
              const fromSite = 'site' in rest && rest.site;
              return (
              <div
                key={name}
                className="group relative flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-[0_8px_24px_rgba(16,24,40,0.08)]"
              >
                <Quote size={28} className="absolute right-5 top-5 text-gray-100" fill="currentColor" strokeWidth={0} />
                <div className="flex gap-0.5">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} size={13} fill="#F97316" className="text-transparent" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-[14px] leading-relaxed text-gray-700">&ldquo;{quote}&rdquo;</p>
                <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2.5">
                    <UserAvatar photo={photo} name={name} initials={initials} color={color} size="md" />
                    <div>
                      <p className="text-[14px] font-semibold text-gray-900">{name}</p>
                      <p className="text-[12.5px] text-gray-400">{role}</p>
                    </div>
                  </div>
                  {fromSite ? (
                    <span title="Review received by email" className="flex h-6 w-6 shrink-0 items-center justify-center">
                      <img src="/icons/gmail.svg" alt="Email review" width={18} height={14} className="h-3.5 w-auto" />
                    </span>
                  ) : (
                    <img src="/icons/g2.svg" alt="G2" width={24} height={24} className="h-6 w-6 shrink-0" />
                  )}
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extra long-tail sections (comparisons, recipes, templates) */}
      {feature.extraSections?.map(({ heading, intro, items }) => (
        <section key={heading} className="bg-white py-16">
          <div className="container">
            <div className="mx-auto max-w-[980px]">
              <h2 className="text-[26px] font-semibold tracking-[-0.5px] text-gray-900">{heading}</h2>
              {intro && <p className="mt-2 max-w-[720px] text-[15px] leading-relaxed text-gray-500">{withInlineLinks(intro)}</p>}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {items.map(({ title, text }) => (
                  <div key={title} className="rounded-2xl border border-gray-200 p-5">
                    <h3 className="text-[16px] font-semibold text-gray-900">{title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-gray-600">{withInlineLinks(text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Client portal by industry (pillar -> cluster links) */}
      {feature.slug === 'client-portal' && (
        <section className="bg-white py-16">
          <div className="container">
            <div className="mx-auto max-w-[980px]">
              <h2 className="mb-2 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">Client Portal Software for Agencies, Freelancers and Firms</h2>
              <p className="mb-6 max-w-[720px] text-[14.5px] leading-relaxed text-gray-500">
                Agencies, creative studios, professional services firms and independent freelancers all run the same white-label client portal, set up for how each kind of client work actually runs.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { href: '/client-portal/agencies/', label: 'Client portal for agencies' },
                  { href: '/client-portal/independent-professionals/freelancers/', label: 'Client portal for freelancers' },
                  { href: '/client-portal/creative/design-agencies/', label: 'Client portal for design agencies' },
                  ...CLIENT_PORTAL_NICHES.filter((n) => !['freelancers', 'design-agencies'].includes(n.slug)).map((n) => ({
                    href: `/client-portal/${n.group}/${n.slug}/`,
                    label: `Client portal for ${n.industry}`,
                  })),
                ].map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className="group flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-[14px] font-medium text-gray-800 transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    {n.label}
                    <ArrowUpRight size={13} className="shrink-0 opacity-50 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {feature.slug === 'client-portal' && <ClientPortalPricing />}
      {feature.slug === 'client-portal' && <ClientPortalComparison />}

      {/* Compare Taskip */}
      {feature.slug !== 'client-portal' && feature.relatedComparisons && feature.relatedComparisons.length > 0 && (
        <section className="bg-white pb-16">
          <div className="container">
            <div className="mx-auto max-w-[980px]">
              <h2 className="mb-6 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">How Taskip Compares</h2>
              <div className="flex flex-wrap gap-3">
                {feature.relatedComparisons
                  .map((slug) => COMPARISONS.find((c) => c.slug === slug))
                  .filter((c): c is (typeof COMPARISONS)[number] => Boolean(c))
                  .map((c) => (
                    <Link
                      key={c.slug}
                      href={`/comparison/${c.slug}/`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium text-gray-700 transition-colors hover:border-brand/40 hover:text-brand"
                    >
                      Taskip vs {c.competitorName} <ArrowUpRight size={13} />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {feature.slug === 'client-portal' && <ClientPortalGuides />}

      {/* Curated related features */}
      {feature.related && feature.related.length > 0 && (
        <section className="pt-12 pb-12" style={{ backgroundColor: '#F4F4F4' }}>
          <div className="container">
            <div className="mx-auto max-w-[980px]">
              <h2 className="mb-6 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">
                Pairs Well With {feature.name}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {feature.related
                  .map((slug) => FEATURES.find((f) => f.slug === slug))
                  .filter((f): f is (typeof FEATURES)[number] => Boolean(f))
                  .map((f) => {
                    const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                    const style = CATEGORY_STYLE[f.category] ?? CATEGORY_STYLE['Sales & CRM'];
                    return (
                      <Link
                        key={f.slug}
                        href={`/features/${f.slug}/`}
                        className="group flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_8px_20px_rgba(16,24,40,0.08)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${style.icon}`}>
                            <Icon size={17} />
                          </span>
                          <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${style.badge}`}>
                            {f.category}
                          </span>
                        </div>
                        <div>
                          <p className="flex items-center gap-1 text-[15px] font-semibold text-gray-900 group-hover:text-brand">
                            {f.name}
                            <ArrowUpRight size={13} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                          </p>
                          <p className="mt-1 text-[12.5px] leading-snug text-gray-500">
                            {FEATURE_HOOKS[f.slug]}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All features */}
      <section className="bg-white pb-4 pt-20">
        <div className="container">
          <div className="mx-auto max-w-[980px]">
            <h2 className="mb-6 text-center text-[15px] font-bold uppercase tracking-wide text-gray-400">
              Explore More Features
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURE_CATEGORIES.map((category) => {
                const items = FEATURES.filter((f) => f.category === category && f.slug !== feature.slug);
                if (items.length === 0) return null;
                const style = CATEGORY_STYLE[category];
                const CategoryIcon = CATEGORY_ICON[category];
                return (
                  <div key={category} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.icon}`}>
                        <CategoryIcon size={15} />
                      </span>
                      <h3 className="text-[13.5px] font-semibold text-gray-900">{category}</h3>
                    </div>
                    <div className="mt-3 flex flex-col divide-y divide-gray-100">
                      {items.map((f) => {
                        const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                        return (
                          <Link
                            key={f.slug}
                            href={`/features/${f.slug}/`}
                            className="group flex items-center gap-2 py-2.5 text-[13.5px] font-medium text-gray-600 transition-colors hover:text-brand"
                          >
                            <Icon size={13} className="shrink-0 text-gray-400 transition-colors group-hover:text-brand" />
                            <span className="flex-1">{f.name}</span>
                            <ArrowUpRight
                              size={12}
                              className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ProofSlot audience={feature.slug} />

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="mx-auto max-w-[760px]">
            <h2 className="text-center text-[30px] font-semibold tracking-[-0.5px] text-gray-900">
              FAQs: Taskip {feature.name}
            </h2>
            <div className="mt-10 space-y-7">
              {feature.faqs.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-[17px] font-semibold text-gray-900">{q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
                    {feature.slug === 'embed-widgets' && q === 'Is this the same as embedding my service catalog on my own website?'
                      ? linkTerms(a, [
                          { term: 'service catalog', href: '/features/service-catalog/' },
                          { term: 'booking calendar', href: '/features/meeting-scheduler/' },
                          { term: 'form widget', href: '/features/form-builder/' },
                        ])
                      : feature.slug === 'taspi-ai-agent' && q === 'What is Taspi?'
                      ? linkTerms(a, [
                          { term: 'create invoices', href: '/features/invoicing-software/' },
                          { term: 'add leads', href: '/features/lead-management/' },
                          { term: 'move pipeline deals', href: '/features/sales-pipeline/' },
                          { term: 'assign project tasks', href: '/features/project-management/' },
                          { term: 'close support tickets', href: '/features/support-tickets/' },
                        ])
                      : feature.slug === 'taspi-ai-agent' && q === 'Can Taspi work across WhatsApp and email?'
                      ? linkTerms(a, [
                          { term: 'WhatsApp', href: '/features/whatsapp/' },
                          { term: 'email', href: '/features/email-management/' },
                          { term: 'support tickets', href: '/features/support-tickets/' },
                        ])
                      : feature.slug === 'taspi-ai-agent' && q === 'What’s the difference between Taspi and the MCP Server?'
                      ? linkTerms(a, [{ term: 'MCP Server', href: '/features/mcp-server/' }])
                      : withInlineLinks(a)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeatureStickyCTA name={feature.name} />
    </>
  );
}
