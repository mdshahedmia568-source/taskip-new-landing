import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import FeaturesGrid from './_components/FeaturesGrid';
import ProofSlot from '@/components/ui/ProofSlot';
import { FEATURES } from '@/data/features';
import { G2_RATING_TEXT, G2_REVIEWS_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: `Taskip Features: ${FEATURES.length} Tools to Run Your Agency`,
  description:
    'Everything Taskip does for agencies and freelancers: sales pipeline, invoicing, client portal, project management, WhatsApp, workflow automation, AI agents (Taspi), MCP server, and more.',
  alternates: { canonical: '/features/' },
  openGraph: {
    title: `Taskip Features: ${FEATURES.length} Tools to Run Your Agency`,
    description:
      'Sales pipeline, invoicing, client portal, project management, WhatsApp, workflow automation, AI agents, and more. All in one platform.',
    url: 'https://taskip.net/features/',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Taskip Features: ${FEATURES.length} Tools to Run Your Agency`,
    description: 'Sales pipeline, invoicing, client portal, project management, WhatsApp, workflow automation, and more.',
  },
};

const HUB_FAQS = [
  {
    q: 'What features does Taskip include?',
    a: `Taskip includes ${FEATURES.length} core features across four areas: Sales & CRM, Client Delivery, Communication, and Automation & AI. From CRM and project management to client portals, time tracking, workflow automation, AI, and reporting, everything works together in one platform.`,
  },
  {
    q: 'Is every feature included on the free plan?',
    a: 'The free plan includes essential features like CRM, project management, invoicing, client portals, and team collaboration. Advanced features, including workflow automation, AI capabilities, premium integrations, and higher usage limits, are available on paid plans.',
  },
  {
    q: 'What is Taspi?',
    a: 'Taspi is Taskip’s built-in AI agent that helps automate everyday work. Use natural language to create invoices, manage projects, update CRM records, summarize activity, and complete routine tasks directly within your workspace.',
  },
  {
    q: 'Does Taskip support MCP?',
    a: 'Yes, Taskip includes a secure Model Context Protocol (MCP) server that allows compatible AI assistants, including Claude, to securely access and interact with your Taskip workspace.',
  },
  {
    q: 'Can I try Taskip before upgrading?',
    a: 'Yes, you can start with the free plan and explore Taskip’s core features without a credit card. Upgrade anytime to unlock advanced automation, AI capabilities, premium integrations, and higher usage limits.',
  },
];

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Taskip Features',
    description: `Browse all ${FEATURES.length} Taskip features across sales, client delivery, communication, and automation.`,
    url: 'https://taskip.net/features/',
    isPartOf: { '@type': 'WebSite', name: 'Taskip', url: 'https://taskip.net/' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taskip.net/' },
      { '@type': 'ListItem', position: 2, name: 'Features' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Taskip Features',
    url: 'https://taskip.net/features/',
    numberOfItems: FEATURES.length,
    itemListElement: FEATURES.map((f, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: f.name,
      url: `https://taskip.net/features/${f.slug}/`,
      description: f.hero.sub,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HUB_FAQS.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
];

export default function FeaturesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMAS) }} />

      <PageHero
        title="Taskip Features"
        intro={`Everything you need to run an agency, in one platform: ${FEATURES.length} features across sales, client delivery, communication, and AI automation.`}
        crumbs={[{ label: 'Features' }]}
      />
      <p className="bg-white pb-2 text-center text-[14px] text-gray-500">
        <a href={G2_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-gray-700 underline decoration-gray-300 underline-offset-2 hover:text-brand">
          {G2_RATING_TEXT}
        </a>
      </p>
      <ProofSlot audience="features" />

      <FeaturesGrid />

      {/* FAQ */}
      <section style={{ backgroundColor: '#F4F4F4' }} className="py-20">
        <div className="container">
          <div className="mx-auto max-w-[760px]">
            <h2 className="mb-8 text-[28px] font-semibold tracking-[-0.5px] text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-0 divide-y divide-gray-200">
              {HUB_FAQS.map(({ q, a }) => (
                <div key={q} className="py-6 first:pt-0">
                  <h3 className="text-[16px] font-semibold text-gray-900">{q}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-gray-600">{a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[13.5px] text-gray-400">
              More questions?{' '}
              <a
                href="https://discord.gg/T5d4PVTm9R"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-600 underline-offset-2 hover:underline"
              >
                Ask in our Discord community
              </a>{' '}
              or{' '}
              <a
                href="https://taskip.net/contact/"
                className="font-semibold text-gray-600 underline-offset-2 hover:underline"
              >
                contact support
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
