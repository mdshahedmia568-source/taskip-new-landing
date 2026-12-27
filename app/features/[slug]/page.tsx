import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, ArrowUpRight, Star, Quote, Layers, TrendingUp, Briefcase, MessageCircle, Sparkles } from 'lucide-react';
import { FEATURES, FEATURE_CATEGORIES, type FeatureCategory } from '@/data/features';
import { COMPARISONS } from '@/data/comparisons';
import { CLIENT_PORTAL_NICHES } from '@/data/client-portal';
import { FEATURE_ICONS, FEATURE_HOOKS } from '@/app/features/_components/feature-meta';
import { REGISTER_URL, G2_REVIEWS_URL, G2_RATING_TEXT } from '@/lib/site';
import ProofSlot from '@/components/ui/ProofSlot';
import { withInlineLinks, stripInlineLinks } from '@/lib/inlineLinks';
import { ClientPortalPricing, ClientPortalComparison, ClientPortalGuides } from '@/app/features/client-portal/_components/ClientPortalSections';
import LogosStrip from '@/app/(homepage)/_components/LogosStrip';
import { REVIEWS } from '@/app/(homepage)/_components/reviews-data';
import UserAvatar from '@/components/UserAvatar';
import EidasComplianceSection from '@/app/features/e-signatures/_components/EidasComplianceSection';
import McpSectionMockup from '@/app/features/mcp-server/_components/McpSectionMockup';
import FeatureStickyCTA from '@/app/features/_components/FeatureStickyCTA';
import { Container, HRule } from '@/app/(homepage)/_ui/layout';
import Reveal from '@/app/(homepage)/_ui/Reveal';
import G2Rating from '@/app/(homepage)/_ui/G2Rating';
import PillButton from '@/app/(homepage)/_ui/PillButton';
import { DEFAULT_VISUALS, VISUALS } from '@/app/features/_content/visuals';
import { HeroVisual, SectionVisual } from '@/app/features/_sections/ScreenCard';
import FeatureFaq from '@/app/features/_sections/FeatureFaq';
import ScreenShowcase from '@/app/features/_sections/ScreenShowcase';
import Screen from '@/app/features/_screens/Screen';
import { screenRatio, type ScreenId } from '@/app/features/_screens/meta';

/* Homepage-style building blocks for the feature pages. */
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-home-line bg-white px-3 py-1 text-[13px] leading-[1.4] font-medium text-home-600">
      <span className="size-1.5 rounded-full bg-home-primary" />
      {children}
    </span>
  );
}

/** One of two feature sections side by side, as in the homepage's leads section: text, then the screen, on a tinted card. */
function PairCard({ title, desc, bullets, n, id, peach, delay }: { title: string; desc?: string; bullets: string[]; n: number; id: ScreenId; peach: boolean; delay: number }) {
  return (
    // The rows are shared by both cards, so their screens and lists line up.
    <Reveal delay={delay} className={`row-span-3 grid grid-rows-subgrid rounded-xl p-5 sm:p-8 ${peach ? PEACH : TEAL}`}>
      <div>
        <span className="font-home-mono text-[13px] font-bold text-home-primary">{String(n).padStart(2, '0')}</span>
        <h3 className="mt-3 text-[22px] leading-[1.25] font-medium tracking-[-0.01em] text-home-900 sm:text-[24px]">{title}</h3>
        {desc && <p className="mt-3 text-[16px] leading-[1.7] text-home-600">{desc}</p>}
      </div>
      <div className="self-start overflow-hidden rounded-xl bg-[#F9F8F6] shadow-[0_4px_22px_rgba(0,0,0,0.1)]" style={{ aspectRatio: String(screenRatio(id)) }}>
        <Screen id={id} />
      </div>
      <ul className="flex flex-col gap-2.5">
        {bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[15px] leading-[1.6] text-home-600">
            <span className="mt-[2px] flex size-5 shrink-0 items-center justify-center rounded-full bg-white/70 text-home-primary">
              <Check className="size-3" strokeWidth={2.5} />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
const TEAL = 'bg-[linear-gradient(179.28deg,rgba(241,241,241,0.58)_0.84%,rgba(0,178,137,0.58)_112.04%)]';
const PEACH = 'bg-linear-to-b from-[rgba(241,241,241,0.58)] to-[rgba(240,201,168,0.58)]';

const H2_CLASS = 'text-[30px] leading-[1.15] font-medium tracking-[-0.01em] text-home-800 sm:text-[38px] lg:text-[44px]';
const H2_SMALL = 'text-[24px] leading-[1.2] font-medium tracking-[-0.01em] text-home-800 sm:text-[30px]';
const STAT_BG = ['#D0FBE8', '#F1F1F1', '#E0F2FE', '#F4E1D0'];

/* The new-app screen shown for each screenshot of the "in action" section, by its old image. */
const SCREENSHOT_SCREENS: Record<string, ScreenId> = {
  '/images/client-portal/client-portal-dashboard.webp': 'portalDashboard',
  '/images/client-portal/client-portal-project-board.webp': 'portalBoard',
  '/images/client-portal/client-portal-invoice-payment.webp': 'portalInvoice',
  '/images/client-portal/client-portal-custom-domain.webp': 'portalDomain',
  '/images/client-portal/client-portal-menu-visibility.webp': 'portalMenu',
};

/* Captions that sat under these heroes on taskip.net. */
const HERO_CAPTIONS: Record<string, string> = {
  'project-profitability': 'Illustrative mockup with sample figures. Your own projects, rates and currencies will differ.',
  'project-budget-approval': 'Illustrative mockup with sample data. Which options appear depends on the policy your workspace owner sets.',
};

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
  // The sales pipeline page walks through a deal, so its section is named for the deal.
  const howHeading = feature.slug === 'sales-pipeline' ? 'How Deal Works in Taskip' : `How ${feature.name} Works in Taskip`;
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
            name: howHeading,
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

  const vis = VISUALS[feature.slug] ?? DEFAULT_VISUALS;

  const faqItems = feature.faqs.map(({ q, a }) => ({
    q,
    a:
      feature.slug === 'embed-widgets' && q === 'Is this the same as embedding my service catalog on my own website?'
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
        : withInlineLinks(a),
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      {/* ── Hero ── */}
      <section className="relative">
        <Container className="relative pt-10 pb-12 lg:pt-[64px] lg:pb-[72px]">
          <Reveal className="mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Eyebrow>{feature.eyebrow ?? feature.category}</Eyebrow>
              {feature.slug === 'whatsapp' && (
                <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[13px] leading-[1.4] font-medium text-amber-700">
                  Paid Add-on · $5 intro, $10/mo or $19/qtr
                </span>
              )}
            </div>
            <h1 className="text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] whitespace-pre-line text-home-900 sm:text-[48px] lg:text-[58px]">
              {feature.hero.headline}
            </h1>
            <p className="max-w-[680px] text-[15px] leading-[1.7] text-home-600 sm:text-[17px]">{feature.hero.sub}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <PillButton href={REGISTER_URL} arrow>
                Start with {feature.name}
              </PillButton>
              <PillButton href="/book-a-demo/" variant="outline">
                Book a Demo
              </PillButton>
            </div>
            <p className="text-[13px] leading-[1.5] text-home-muted">
              {feature.slug === 'whatsapp'
                ? '+$5 first payment, then $10/mo or $19 every 3 months · Added anytime from Settings · No per-message fees · Cancel anytime'
                : 'No credit card required · Cancel anytime · Free migration help'}
            </p>
            <G2Rating label={G2_RATING_TEXT} />
          </Reveal>
        </Container>
        <HRule />
        {feature.slug === 'sales-pipeline' && (
          <Container>
            <Reveal className="mx-auto max-w-[760px] py-10 text-center lg:py-14">
              <h2 className={H2_SMALL}>
                Visualize Your Deal, Your Way: <span className="text-home-primary">Kanban or List</span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">
                Track prospects from first touch to closed-won on a visual board. Drag deals across stages, then open any card for the full deal record.
              </p>
            </Reveal>
          </Container>
        )}
        <Container>
          <Reveal delay={120}>
            <HeroVisual id={vis.hero} />
          </Reveal>
        </Container>
        <HRule />
        {HERO_CAPTIONS[feature.slug] && (
          <Container>
            <p className="py-4 text-center text-[13px] text-home-muted">{HERO_CAPTIONS[feature.slug]}</p>
          </Container>
        )}
      </section>

      <LogosStrip />

      {feature.slug === 'e-signatures' && <EidasComplianceSection />}

      {/* ── Real product screenshots (opt-in per feature) ── */}
      {feature.screenshots && feature.screenshots.length > 0 && (
        <section className="pt-16 lg:pt-[100px]">
          <Container>
            <Reveal className="mx-auto max-w-[760px] text-center">
              <h2 className={H2_CLASS}>See the {feature.name} in action</h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">
                Real screens from the Taskip app, shown here with sample data from a demo workspace.
              </p>
            </Reveal>
            <Reveal delay={100} className="mt-10 lg:mt-14">
              <ScreenShowcase
                items={feature.screenshots.map(({ src, alt, caption }) => ({ id: SCREENSHOT_SCREENS[src] ?? vis.hero, alt, caption }))}
              />
            </Reveal>
          </Container>
        </section>
      )}

      {/* ── Intro + definition ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <Eyebrow>{feature.name}</Eyebrow>
              <h2 className={H2_CLASS}>{feature.intro.heading}</h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-[16px] leading-[1.75] text-home-600 sm:text-[17px]">
                {feature.contextualLinks
                  ? linkTerms(
                      feature.intro.text,
                      feature.contextualLinks.map((l) => ({ term: l.term, href: `/features/${l.slug}/` }))
                    )
                  : feature.intro.text}
              </p>
              {feature.definition && (
                <div className="rounded-xl border border-home-line bg-white p-5 sm:p-6">
                  <p className="text-[12px] font-semibold tracking-[0.06em] text-home-primary uppercase">What is Taskip {feature.name}?</p>
                  <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{boldFirstMention(feature.definition, feature.name)}</p>
                  {feature.authorityLink && (
                    <a
                      href={feature.authorityLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-[14px] font-medium text-home-900 hover:text-home-primary"
                    >
                      {feature.authorityLink.label}
                      <ArrowUpRight className="size-4" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── The old way vs. Taskip ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal>
            <h3 className={`${H2_CLASS} max-w-[760px]`}>{feature.name}: The Old Way vs. Taskip</h3>
          </Reveal>
          <Reveal delay={100} className="mt-10 overflow-hidden rounded-2xl border border-home-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-home-line bg-home-shade/60">
                    <th className="px-6 py-4 text-[13px] font-semibold tracking-[0.04em] text-home-muted uppercase">&nbsp;</th>
                    <th className="px-6 py-4 text-[13px] font-semibold tracking-[0.04em] text-home-muted uppercase">Without Taskip</th>
                    <th className="px-6 py-4 text-[13px] font-semibold tracking-[0.04em] text-home-primary uppercase">With Taskip {feature.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {feature.comparisonRows.map(({ aspect, without, with: withTaskip }) => (
                    <tr key={aspect} className="border-b border-home-line last:border-b-0">
                      <td className="px-6 py-5 align-top text-[15px] font-medium text-home-900">{aspect}</td>
                      <td className="px-6 py-5 align-top text-[15px] leading-[1.6] text-home-600">{without}</td>
                      <td className="bg-home-primary/[0.04] px-6 py-5 align-top text-[15px] leading-[1.6] text-home-900">
                        <span className="inline-flex items-start gap-2.5">
                          <Check className="mt-1 size-4 shrink-0 text-home-primary" strokeWidth={2.5} />
                          {withTaskip}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          {feature.slug === 'client-portal' && (
            <p className="mt-4 text-[14px] text-home-600">
              Wondering how a portal differs from shared folders? See <Link href="/client-portal-vs-google-drive/" className="font-medium text-home-primary hover:underline">client portal vs Google Drive</Link>.
            </p>
          )}
        </Container>
      </section>

      {/* ── Feature sections, each with a screen of the new app ── */}
      <section className="pt-16 lg:pt-[140px]">
        <Container>
          <Reveal>
            <h2 className={`${H2_CLASS} text-center`}>{howHeading}</h2>
          </Reveal>
          <div className="mt-14 flex flex-col gap-16 lg:mt-20 lg:gap-[110px]">
            {feature.featureSections.map(({ title, desc, bullets }, i) => {
              if (vis.pairs?.includes(i - 1)) return null;
              if (vis.pairs?.includes(i)) {
                return (
                  <div key={title} className="grid gap-6 lg:grid-cols-2">
                    {feature.featureSections.slice(i, i + 2).map((s, j) => (
                      <PairCard key={s.title} {...s} n={i + j + 1} id={vis.sections[i + j]} peach={(vis.pairs!.indexOf(i) + j) % 2 === 1} delay={j * 100} />
                    ))}
                  </div>
                );
              }
              // Full rows keep alternating sides, whatever pairs come between them.
              const flip = (i - 2 * (vis.pairs ?? []).filter((p) => p < i).length) % 2 === 1;
              const visual =
                feature.slug === 'mcp-server' ? (
                  <div className="overflow-hidden rounded-xl bg-home-shade p-4 sm:p-6 lg:p-8">
                    <McpSectionMockup index={i} />
                  </div>
                ) : (
                  <SectionVisual id={vis.sections[i % vis.sections.length]} index={i} />
                );
              return (
                <div
                  key={title}
                  className={`grid items-center gap-8 xl:gap-14 ${flip ? 'xl:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]' : 'xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]'}`}
                >
                  <Reveal className={flip ? 'xl:order-2' : undefined}>
                    <span className="font-home-mono text-[13px] font-bold text-home-primary">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-[26px] leading-[1.2] font-medium tracking-[-0.01em] text-home-900 sm:text-[30px]">{title}</h3>
                    {desc && <p className="mt-4 text-[16px] leading-[1.7] text-home-600">{desc}</p>}
                    <ul className="mt-6 flex flex-col gap-3">
                      {bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-[1.6] text-home-600">
                          <span className="mt-[3px] flex size-5 shrink-0 items-center justify-center rounded-full bg-home-primary/12 text-home-primary">
                            <Check className="size-3" strokeWidth={2.5} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    {i === 0 && embedReview && (
                      <div className="mt-8 flex items-start justify-between gap-3 rounded-2xl border border-home-line bg-white p-5">
                        <div className="flex items-start gap-3">
                          <UserAvatar photo={embedReview.photo} name={embedReview.name} initials={embedReview.initials} color={embedReview.color} size="sm" />
                          <div>
                            <p className="text-[14px] leading-[1.6] text-home-600 italic">&ldquo;{embedReview.quote}&rdquo;</p>
                            <p className="mt-2 text-[13px] font-semibold text-home-900">
                              {embedReview.name}
                              <span className="ml-1.5 font-normal text-home-muted">, {embedReview.role}</span>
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
                  </Reveal>
                  <Reveal delay={120} className={flip ? 'xl:order-1' : undefined}>
                    {visual}
                  </Reveal>
                </div>
              );
            })}
          </div>

          {/* Repeating CTA band */}
          <Reveal className="mt-16 flex flex-col items-center gap-6 rounded-3xl bg-black px-8 py-12 text-center lg:mt-[110px] lg:flex-row lg:justify-between lg:px-12 lg:text-left">
            <div>
              <p className="text-[22px] leading-[1.3] font-medium text-white sm:text-[26px]">Ready to bring {feature.name} into your workflow?</p>
              <p className="mt-2 text-[14px] text-white/60">No credit card required · Free migration help</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
              <PillButton href={REGISTER_URL} arrow>
                Start with {feature.name}
              </PillButton>
              <PillButton href="/book-a-demo/" variant="light">
                Book a Demo
              </PillButton>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Stats ── */}
      {feature.stats.length > 0 && (
        <section className="pt-16 lg:pt-[120px]">
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {feature.stats.map(({ value, label }, i) => (
                <Reveal key={label} delay={i * 80} className="flex min-h-[190px] flex-col justify-between rounded-3xl p-7" style={{ background: STAT_BG[i % STAT_BG.length] }}>
                  <p className="text-[44px] leading-[1.1] font-medium tracking-[-0.02em] text-black lg:text-[52px]">{value}</p>
                  <p className="text-[15px] leading-[1.6] text-black">{label}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ── Extra features ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal>
            <h2 className={H2_CLASS}>Everything You Need Around {feature.name}</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {feature.extraFeatures.map(({ title, bullets }, i) => (
              <Reveal key={title} delay={(i % 2) * 80} className="rounded-2xl bg-home-shade p-6 sm:p-7">
                <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[15px] leading-[1.6] text-home-600">
                      <Check className="mt-1 size-4 shrink-0 text-home-primary" strokeWidth={2.5} />
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Pricing objection strip + integrations link ── */}
      <section className="pt-10 lg:pt-14">
        <Container className="grid gap-4 md:grid-cols-2">
          <Link
            href="/price-plan/"
            className="group flex flex-col items-start gap-4 rounded-2xl border border-home-line bg-white p-6 transition-colors hover:border-home-primary/40 sm:p-7"
          >
            <div>
              <p className="text-[18px] font-medium text-home-900">Replace 8+ tools with one platform</p>
              <p className="mt-1 text-[14px] leading-[1.6] text-home-600">
                Taskip starts at <strong className="text-home-900">$12/month</strong>; the equivalent tool stack costs $200+/month
              </p>
            </div>
            <span className="flex items-center gap-1 text-[14px] font-medium text-home-primary">
              See pricing
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
          <Link
            href="/integrations/"
            className="group flex flex-col items-start gap-4 rounded-2xl border border-home-line bg-white p-6 transition-colors hover:border-home-primary/40 sm:p-7"
          >
            <div>
              <p className="text-[18px] font-medium text-home-900">Works with 20+ tools you already use</p>
              <p className="mt-1 text-[14px] leading-[1.6] text-home-600">
                Stripe, PayPal, Slack, Zapier, and more, no workflow disruption
              </p>
            </div>
            <span className="flex items-center gap-1 text-[14px] font-medium text-home-primary">
              See all integrations
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </Container>
      </section>

      {/* ── Testimonials ── */}
      <section className="pt-16 lg:pt-[140px]">
        <Container>
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <h2 className={H2_CLASS}>What Agencies Say About Taskip</h2>
            <p className="text-[14px]">
              <a
                href={G2_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-home-600 underline-offset-2 hover:text-home-primary hover:underline"
              >
                Read verified Taskip reviews on G2
                <ArrowUpRight size={12} />
              </a>
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {gridReviews.map(({ name, role, quote, photo, rating, initials, color, ...rest }, idx) => {
              const fromSite = 'site' in rest && rest.site;
              return (
                <Reveal
                  key={name}
                  delay={idx * 80}
                  className="relative flex h-full flex-col rounded-2xl bg-home-shade p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Quote size={28} className="absolute top-5 right-5 text-black/[0.06]" fill="currentColor" strokeWidth={0} />
                  <div className="flex gap-0.5">
                    {[...Array(rating)].map((_, i) => (
                      <Star key={i} size={13} className="fill-home-g2 text-home-g2" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-[15px] leading-[1.7] text-home-800">&ldquo;{quote}&rdquo;</p>
                  <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-black/10 pt-4">
                    <div className="flex items-center gap-2.5">
                      <UserAvatar photo={photo} name={name} initials={initials} color={color} size="md" />
                      <div>
                        <p className="text-[14px] font-semibold text-home-900">{name}</p>
                        <p className="text-[13px] text-home-muted">{role}</p>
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
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Extra long-tail sections (comparisons, recipes, templates) ── */}
      {feature.extraSections?.map(({ heading, intro, items }) => (
        <section key={heading} className="pt-16 lg:pt-[120px]">
          <Container>
            <Reveal className="max-w-[760px]">
              <h2 className={H2_CLASS}>{heading}</h2>
              {intro && <p className="mt-4 text-[16px] leading-[1.7] text-home-600">{withInlineLinks(intro)}</p>}
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {items.map(({ title, text }, i) => (
                <Reveal key={title} delay={(i % 2) * 80} className="rounded-2xl border border-home-line bg-white p-6">
                  <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{withInlineLinks(text)}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      {/* ── Client portal by industry (pillar -> cluster links) ── */}
      {feature.slug === 'client-portal' && (
        <section className="pt-16 lg:pt-[120px]">
          <Container>
            <Reveal className="max-w-[760px]">
              <h2 className={H2_SMALL}>Client Portal Software for Agencies, Freelancers and Firms</h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-home-600">
                Agencies, creative studios, professional services firms and independent freelancers all run the same white-label client portal, set up for how each kind of client work actually runs.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                  className="group flex items-center justify-between rounded-xl border border-home-line bg-white px-4 py-3 text-[14px] font-medium text-home-800 transition-colors hover:border-home-primary/40 hover:text-home-primary"
                >
                  {n.label}
                  <ArrowUpRight size={13} className="shrink-0 opacity-50 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {feature.slug === 'client-portal' && <ClientPortalPricing />}
      {feature.slug === 'client-portal' && <ClientPortalComparison />}

      {/* ── Compare Taskip ── */}
      {feature.slug !== 'client-portal' && feature.relatedComparisons && feature.relatedComparisons.length > 0 && (
        <section className="pt-16 lg:pt-[120px]">
          <Container>
            <Reveal>
              <h2 className={H2_SMALL}>How Taskip Compares</h2>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-3">
              {feature.relatedComparisons
                .map((slug) => COMPARISONS.find((c) => c.slug === slug))
                .filter((c): c is (typeof COMPARISONS)[number] => Boolean(c))
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/comparison/${c.slug}/`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-home-line bg-white px-4 py-2 text-[14px] font-medium text-home-800 transition-colors hover:border-home-primary/40 hover:text-home-primary"
                  >
                    Taskip vs {c.competitorName} <ArrowUpRight size={13} />
                  </Link>
                ))}
            </div>
          </Container>
        </section>
      )}

      {feature.slug === 'client-portal' && <ClientPortalGuides />}

      {/* ── Curated related features ── */}
      {feature.related && feature.related.length > 0 && (
        <section className="pt-16 lg:pt-[120px]">
          <Container>
            <Reveal>
              <h2 className={H2_CLASS}>Pairs Well With {feature.name}</h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {feature.related
                .map((slug) => FEATURES.find((f) => f.slug === slug))
                .filter((f): f is (typeof FEATURES)[number] => Boolean(f))
                .map((f, i) => {
                  const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                  const style = CATEGORY_STYLE[f.category] ?? CATEGORY_STYLE['Sales & CRM'];
                  return (
                    <Reveal key={f.slug} delay={i * 60}>
                      <Link
                        href={`/features/${f.slug}/`}
                        className="group flex h-full flex-col gap-6 rounded-2xl border border-home-line bg-white p-6 transition-colors hover:border-home-primary/40"
                      >
                        <div className="flex items-center justify-between">
                          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${style.icon}`}>
                            <Icon size={17} />
                          </span>
                          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}>{f.category}</span>
                        </div>
                        <div>
                          <p className="flex items-center gap-1 text-[18px] leading-[1.3] font-medium text-home-900 group-hover:text-home-primary">
                            {f.name}
                            <ArrowUpRight size={15} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                          </p>
                          <p className="mt-1.5 text-[14px] leading-[1.5] text-home-600">{FEATURE_HOOKS[f.slug]}</p>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
            </div>
          </Container>
        </section>
      )}

      {/* ── All features ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal>
            <h2 className="text-center text-[13px] font-semibold tracking-[0.08em] text-home-muted uppercase">Explore More Features</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CATEGORIES.map((category) => {
              const items = FEATURES.filter((f) => f.category === category && f.slug !== feature.slug);
              if (items.length === 0) return null;
              const style = CATEGORY_STYLE[category];
              const CategoryIcon = CATEGORY_ICON[category];
              return (
                <div key={category} className="rounded-2xl bg-home-shade p-5">
                  <div className="flex items-center gap-2.5">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.icon}`}>
                      <CategoryIcon size={15} />
                    </span>
                    <h3 className="text-[15px] font-medium text-home-900">{category}</h3>
                  </div>
                  <div className="mt-3 flex flex-col divide-y divide-black/[0.06]">
                    {items.map((f) => {
                      const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                      return (
                        <Link
                          key={f.slug}
                          href={`/features/${f.slug}/`}
                          className="group flex items-center gap-2 py-2.5 text-[14px] text-home-600 transition-colors hover:text-home-primary"
                        >
                          <Icon size={13} className="shrink-0 text-home-muted transition-colors group-hover:text-home-primary" />
                          <span className="flex-1">{f.name}</span>
                          <ArrowUpRight size={12} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <ProofSlot audience={feature.slug} />

      {/* ── FAQ ── */}
      {/* FAQ to footer CTA is 140px: the footer opens with 64px (162px from xl), the rest is here. */}
      <section className="pt-16 pb-[76px] lg:pt-[140px] xl:-mb-[22px] xl:pb-0">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 className={H2_CLASS}>FAQs: Taskip {feature.name}</h2>
          </Reveal>
          <Reveal delay={100}>
            <FeatureFaq faqs={faqItems} />
          </Reveal>
        </Container>
      </section>

      <FeatureStickyCTA name={feature.name} />
    </>
  );
}
