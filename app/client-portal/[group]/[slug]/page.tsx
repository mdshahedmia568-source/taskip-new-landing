import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Check, Layers, X } from 'lucide-react';
import { CLIENT_PORTAL_NICHES } from '@/data/client-portal';
import { FEATURES, FEATURE_CATEGORIES } from '@/data/features';
import { FEATURE_ICONS, FEATURE_HOOKS } from '@/app/features/_components/feature-meta';
import { REGISTER_URL, G2_RATING_TEXT } from '@/lib/site';
import { withInlineLinks, stripInlineLinks } from '@/lib/inlineLinks';
import UserAvatar from '@/components/UserAvatar';
import { Container, HRule } from '@/app/(homepage)/_ui/layout';
import Reveal from '@/app/(homepage)/_ui/Reveal';
import G2Rating from '@/app/(homepage)/_ui/G2Rating';
import PillButton from '@/app/(homepage)/_ui/PillButton';
import { SectionVisual } from '@/app/features/_sections/ScreenCard';
import FeatureFaq from '@/app/features/_sections/FeatureFaq';
import type { ScreenId } from '@/app/features/_screens/meta';

/*
 * Client portal pages by industry, in the homepage layout with all the copy of taskip.net.
 * The product visuals are screens of the live Taskip app, the same ones the feature pages use.
 */

/* Niches built so far. Others keep their data in data/client-portal.ts until their page is made. */
const BUILT = ['web-development-agencies'];

/* Live app screens for each "How Taskip works" section, by niche. */
const SECTION_SCREENS: Record<string, ScreenId[]> = {
  // Project board · Discussions with threads · Invoices · Workflow automation
  'web-development-agencies': ['projectTasks', 'chatHero', 'list:invoices', 'workflowHero'],
};

const LINK = 'font-medium text-home-primary hover:underline';
const H2_CLASS = 'text-[30px] leading-[1.15] font-medium tracking-[-0.01em] text-home-800 sm:text-[38px] lg:text-[44px]';
const H2_SMALL = 'text-[24px] leading-[1.2] font-medium tracking-[-0.01em] text-home-800 sm:text-[30px]';
const STAT_BG = ['#D0FBE8', '#F1F1F1', '#E0F2FE', '#F4E1D0'];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-home-line bg-white px-3 py-1 text-[13px] leading-[1.4] font-medium text-home-600">
      <span className="size-1.5 rounded-full bg-home-primary" />
      {children}
    </span>
  );
}

function Source({ source }: { source?: { label: string; url: string } }) {
  if (!source) return null;
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[13px] text-home-muted hover:text-home-primary">
      Source: {source.label}
      <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
    </a>
  );
}

function SectionHead({ title, text, center }: { title: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-[760px] text-center' : 'max-w-[760px]'}>
      <h2 className={H2_CLASS}>{title}</h2>
      {text && <p className="mt-4 text-[16px] leading-[1.7] text-home-600 sm:text-[17px]">{withInlineLinks(text, LINK)}</p>}
    </Reveal>
  );
}

function findNiche(group: string, slug: string) {
  return CLIENT_PORTAL_NICHES.find((n) => n.slug === slug && n.group === group && BUILT.includes(n.slug));
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CLIENT_PORTAL_NICHES.filter((n) => BUILT.includes(n.slug)).map((n) => ({ group: n.group, slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ group: string; slug: string }> }): Promise<Metadata> {
  const { group, slug } = await params;
  const niche = findNiche(group, slug);
  if (!niche) return {};
  const url = `/client-portal/${niche.group}/${niche.slug}/`;
  return {
    title: niche.seoTitle,
    description: niche.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: niche.seoTitle, description: niche.metaDescription, url: `https://taskip.net${url}` },
    twitter: { card: 'summary_large_image', title: niche.seoTitle, description: niche.metaDescription },
  };
}

export default async function ClientPortalNichePage({ params }: { params: Promise<{ group: string; slug: string }> }) {
  const { group, slug } = await params;
  const niche = findNiche(group, slug);
  if (!niche) notFound();

  const url = `https://taskip.net/client-portal/${niche.group}/${niche.slug}/`;
  const screens = SECTION_SCREENS[niche.slug] ?? ['portalBoard', 'portalChat', 'portalInvoice', 'workflowHero'];
  const related = niche.relatedFeatures.map((s) => FEATURES.find((f) => f.slug === s)).filter((f): f is (typeof FEATURES)[number] => Boolean(f));
  const caseStudy = niche.relatedCaseStudy;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: niche.seoTitle,
      description: niche.metaDescription,
      url,
      ...(niche.updatedAt && { dateModified: niche.updatedAt }),
      ...(niche.publishedAt && { datePublished: niche.publishedAt }),
      ...(niche.author && { author: { '@type': 'Person', name: niche.author.name, jobTitle: niche.author.role } }),
      isPartOf: { '@type': 'WebSite', name: 'Taskip', url: 'https://taskip.net/' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taskip.net/' },
        { '@type': 'ListItem', position: 2, name: 'Client Portal', item: 'https://taskip.net/features/client-portal/' },
        { '@type': 'ListItem', position: 3, name: niche.groupLabel, item: `https://taskip.net/client-portal/${niche.group}/` },
        { '@type': 'ListItem', position: 4, name: niche.industry },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: niche.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripInlineLinks(f.a) } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      {/* ── Hero ── */}
      <section className="relative">
        <Container className="relative pt-10 pb-12 lg:pt-[64px] lg:pb-[72px]">
          <Reveal className="mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center">
            <Eyebrow>For {niche.industry}</Eyebrow>
            <h1 className="text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-home-900 sm:text-[48px] lg:text-[58px]">{niche.hero.headline}</h1>
            <p className="max-w-[680px] text-[15px] leading-[1.7] text-home-600 sm:text-[17px]">{niche.hero.sub}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <PillButton href={REGISTER_URL} arrow>
                Start free
              </PillButton>
              <PillButton href="/price-plan/" variant="outline">
                See pricing
              </PillButton>
            </div>
            <p className="text-[13px] leading-[1.5] text-home-muted">Free plan available · 7 day trial of paid features · No credit card · 30 day money back on paid plans</p>
            <G2Rating label={G2_RATING_TEXT} />
            {niche.author && (
              <p className="text-[13px] text-home-muted">
                By <span className="font-medium text-home-800">{niche.author.name}</span>, {niche.author.role}
                {niche.updatedAt && <> · Last updated {formatDate(niche.updatedAt)}</>}
              </p>
            )}
          </Reveal>
        </Container>
        <HRule />
      </section>

      {/* ── Intro + definition ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="flex flex-col items-start gap-5">
              <Eyebrow>{niche.groupLabel}</Eyebrow>
              <h2 className={H2_CLASS}>{niche.intro.heading}</h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-[16px] leading-[1.75] text-home-600 sm:text-[17px]">{withInlineLinks(niche.intro.text, LINK)}</p>
              <p className="text-[15px] text-home-600">
                This page is part of our guide to the{' '}
                <Link href={`/client-portal/${niche.group}/`} className={LINK}>
                  client portal for {niche.groupLabel.toLowerCase()}
                </Link>
                .
              </p>
              <div className="rounded-xl border border-home-line bg-white p-5 sm:p-6">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-home-primary uppercase">What is a client portal for {niche.industry.toLowerCase()}?</p>
                <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{niche.definition}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Delivery pipeline ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <SectionHead title={niche.pipeline.heading} text={niche.pipeline.text} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {niche.pipeline.stages.map((s, i) => (
              <Reveal key={s.name} delay={i * 60} className="relative flex flex-col rounded-2xl bg-home-shade p-6">
                <span className="font-home-mono text-[13px] font-bold text-home-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-[18px] leading-[1.3] font-medium text-home-900">{s.name}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-home-600">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Buyer checklist ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <SectionHead title={niche.buyerChecklist.heading} text={niche.buyerChecklist.text} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {niche.buyerChecklist.items.map((it, i) => (
              <Reveal key={it.title} delay={(i % 2) * 80} className="flex gap-4 rounded-2xl border border-home-line bg-white p-6">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-home-primary/12 font-home-mono text-[13px] font-bold text-home-primary">{i + 1}</span>
                <div>
                  <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{it.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{it.desc}</p>
                  <Source source={it.source} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Build vs buy ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <SectionHead title={niche.buildVsBuy.heading} text={niche.buildVsBuy.text} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {niche.buildVsBuy.options.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 80} className="flex flex-col rounded-2xl bg-home-shade p-6">
                <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{o.title}</h3>
                {(
                  [
                    ['Best for', o.bestFor],
                    ['Cost', o.cost],
                    ['Tradeoff', o.tradeoff],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="mt-4">
                    <p className="text-[12px] font-semibold tracking-[0.06em] text-home-muted uppercase">{label}</p>
                    <p className="mt-1 text-[14px] leading-[1.65] text-home-600">{text}</p>
                  </div>
                ))}
                <Source source={o.source} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 rounded-2xl border border-home-primary/30 bg-home-primary/[0.04] p-6 sm:p-7">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-home-primary uppercase">The short answer</p>
            <p className="mt-2 text-[15px] leading-[1.7] text-home-800">{niche.buildVsBuy.verdict}</p>
          </Reveal>
        </Container>
      </section>

      {/* ── Market comparison ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <SectionHead title={niche.comparison.heading} text={niche.comparison.text} />
          <Reveal delay={100} className="mt-10 overflow-hidden rounded-2xl border border-home-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-home-line bg-home-shade/60">
                    <th className="px-5 py-4 text-[12px] font-semibold tracking-[0.04em] text-home-muted uppercase">Option</th>
                    {niche.comparison.columns.map((c) => (
                      <th key={c} className="px-5 py-4 text-[12px] font-semibold tracking-[0.04em] text-home-muted uppercase">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {niche.comparison.rows.map((r) => (
                    <tr key={r.tool} className={`border-b border-home-line last:border-b-0 ${r.highlight ? 'bg-home-primary/[0.05]' : ''}`}>
                      <td className={`px-5 py-4 align-top text-[14px] font-medium ${r.highlight ? 'text-home-primary' : 'text-home-900'}`}>{r.tool}</td>
                      {r.cells.map((c, j) => (
                        <td key={j} className="px-5 py-4 align-top text-[14px] leading-[1.6] text-home-600">
                          {c === 'Yes' ? <Check className="size-4 text-home-primary" strokeWidth={2.5} aria-label="Yes" /> : c === 'No' ? <X className="size-4 text-home-muted" strokeWidth={2} aria-label="No" /> : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-4 text-[13px] leading-[1.6] text-home-muted">{niche.comparison.note}</p>
        </Container>
      </section>

      {/* ── Pitfalls ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <SectionHead title={niche.pitfalls.heading} text={niche.pitfalls.text} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {niche.pitfalls.items.map((p, i) => (
              <Reveal key={p.problem} delay={(i % 2) * 80} className="rounded-2xl border border-home-line bg-white p-6">
                <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{p.problem}</h3>
                <div className="mt-4 flex gap-3 rounded-xl bg-home-primary/[0.06] p-4">
                  <span className="mt-[2px] rounded-full bg-home-primary px-2 py-0.5 text-[11px] leading-[1.4] font-semibold text-white">Fix</span>
                  <p className="text-[15px] leading-[1.65] text-home-800">{p.fix}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── How Taskip works, each with a screen of the live app ── */}
      <section className="pt-16 lg:pt-[140px]">
        <Container>
          <Reveal>
            <h2 className={`${H2_CLASS} text-center`}>How Taskip Works for {niche.industry}</h2>
          </Reveal>
          <div className="mt-14 flex flex-col gap-16 lg:mt-20 lg:gap-[110px]">
            {niche.featureSections.map(({ title, desc, bullets }, i) => {
              const flip = i % 2 === 1;
              return (
                <div key={title} className={`grid items-center gap-8 xl:gap-14 ${flip ? 'xl:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]' : 'xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]'}`}>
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
                  </Reveal>
                  <Reveal delay={120} className={flip ? 'xl:order-1' : undefined}>
                    <SectionVisual id={screens[i % screens.length]} index={i} />
                  </Reveal>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Approval workflow ── */}
      <section className="pt-16 lg:pt-[140px]">
        <Container>
          <SectionHead title={niche.approval.heading} text={niche.approval.text} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {niche.approval.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 60} className="rounded-2xl border border-home-line bg-white p-6">
                <span className="text-[12px] font-semibold tracking-[0.06em] text-home-primary uppercase">Step {i + 1}</span>
                <h3 className="mt-2 text-[18px] leading-[1.3] font-medium text-home-900">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-home-600">{s.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 rounded-2xl bg-home-shade p-6 text-[15px] leading-[1.7] text-home-600 sm:p-7">{niche.approval.boundary}</Reveal>
        </Container>
      </section>

      {/* ── Stats + case study ── */}
      {niche.stats.length > 0 && (
        <section className="pt-16 lg:pt-[100px]">
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {niche.stats.map(({ value, label }, i) => (
                <Reveal key={label} delay={i * 80} className="flex min-h-[190px] flex-col justify-between rounded-3xl p-7" style={{ background: STAT_BG[i % STAT_BG.length] }}>
                  <p className="text-[44px] leading-[1.1] font-medium tracking-[-0.02em] text-black lg:text-[52px]">{value}</p>
                  <p className="text-[15px] leading-[1.6] text-black">{label}</p>
                </Reveal>
              ))}
            </div>
            {caseStudy === 'codermoon' && (
              <Reveal className="mt-5">
                <Link
                  href="/case-studies/codermoon/"
                  className="group flex flex-col gap-4 rounded-3xl bg-black px-8 py-8 text-white sm:flex-row sm:items-center sm:justify-between lg:px-12"
                >
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.08em] text-home-primary uppercase">Real results</p>
                    <p className="mt-2 text-[22px] leading-[1.3] font-medium sm:text-[26px]">CoderMoon: 2× client capacity + 5h saved weekly</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-white/80 group-hover:text-white">
                    Read case study
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            )}
          </Container>
        </section>
      )}

      {/* ── Extra long tail sections ── */}
      {niche.extraSections?.map(({ heading, intro, items }) => (
        <section key={heading} className="pt-16 lg:pt-[120px]">
          <Container>
            <SectionHead title={heading} text={intro} />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {items.map(({ title, text }, i) => (
                <Reveal key={title} delay={(i % 2) * 80} className="rounded-2xl border border-home-line bg-white p-6">
                  <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{withInlineLinks(text, LINK)}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      {/* ── Templates & tools + pricing and integrations ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          {niche.resources && niche.resources.length > 0 && (
            <>
              <Reveal>
                <h2 className={H2_SMALL}>Templates &amp; Tools for {niche.industry}</h2>
              </Reveal>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {niche.resources.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-home-line bg-white px-4 py-3 text-[14px] font-medium text-home-800 transition-colors hover:border-home-primary/40 hover:text-home-primary"
                  >
                    {r.label}
                    <ArrowUpRight size={13} className="shrink-0 opacity-50 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </>
          )}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { href: '/price-plan/', title: 'Replace 8+ tools with one platform', text: 'Taskip starts at $12/month, and it is not priced per client portal', cta: 'See pricing' },
              { href: '/integrations/', title: 'Works with 20+ tools you already use', text: 'Stripe, PayPal, Slack, Zapier, and more, no workflow disruption', cta: 'See all integrations' },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group flex flex-col items-start gap-4 rounded-2xl border border-home-line bg-white p-6 transition-colors hover:border-home-primary/40 sm:p-7">
                <div>
                  <p className="text-[18px] font-medium text-home-900">{c.title}</p>
                  <p className="mt-1 text-[14px] leading-[1.6] text-home-600">{c.text}</p>
                </div>
                <span className="flex items-center gap-1 text-[14px] font-medium text-home-primary">
                  {c.cta}
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Testimonials ── */}
      {niche.testimonials.length > 0 && (
        <section className="pt-16 lg:pt-[140px]">
          <Container>
            <Reveal className="text-center">
              <h2 className={H2_CLASS}>{niche.industry} Love Taskip</h2>
            </Reveal>
            <div className={`mx-auto mt-10 grid gap-5 ${niche.testimonials.length > 1 ? 'md:grid-cols-3' : 'max-w-[760px]'}`}>
              {niche.testimonials.map((t) => (
                <Reveal key={t.name} className="rounded-2xl bg-home-shade p-7 sm:p-9">
                  <p className="text-[18px] leading-[1.65] text-home-800 sm:text-[20px]">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5">
                    <UserAvatar photo={t.photo} name={t.name} initials={t.name.slice(0, 1)} color="#00B289" size="md" />
                    <div>
                      <p className="text-[15px] font-semibold text-home-900">{t.name}</p>
                      <p className="text-[13px] text-home-muted">{t.role}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ── Taskip features for this niche ── */}
      <section className="pt-16 lg:pt-[120px]">
        <Container>
          <Reveal>
            <h2 className="text-[13px] font-semibold tracking-[0.08em] text-home-muted uppercase">Taskip Features for {niche.industry}</h2>
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CATEGORIES.map((category) => {
              const items = related.filter((f) => f.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category} className="rounded-2xl bg-home-shade p-5">
                  <h3 className="text-[15px] font-medium text-home-900">{category}</h3>
                  <div className="mt-3 flex flex-col divide-y divide-black/[0.06]">
                    {items.map((f) => {
                      const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                      return (
                        <Link key={f.slug} href={`/features/${f.slug}/`} className="group flex items-start gap-2.5 py-3">
                          <Icon size={15} className="mt-0.5 shrink-0 text-home-muted transition-colors group-hover:text-home-primary" />
                          <span>
                            <span className="block text-[14px] font-medium text-home-800 group-hover:text-home-primary">{f.name}</span>
                            {FEATURE_HOOKS[f.slug] && <span className="mt-0.5 block text-[13px] leading-[1.5] text-home-600">{FEATURE_HOOKS[f.slug]}</span>}
                          </span>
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

      {/* ── More client portals ── */}
      <section className="pt-16 lg:pt-[100px]">
        <Container>
          <Reveal>
            <h2 className="text-[13px] font-semibold tracking-[0.08em] text-home-muted uppercase">Explore more client portals</h2>
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { href: '/client-portal/agencies/', label: 'Client portal for agencies' },
              { href: '/client-portal/independent-professionals/freelancers/', label: 'Client portal for freelancers' },
              { href: '/client-portal/creative/design-agencies/', label: 'Client portal for design agencies' },
              { href: '/white-label-client-portal/', label: 'White label client portal software' },
              { href: '/client-portal/', label: 'All client portal use cases' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-home-line bg-white px-4 py-2 text-[14px] font-medium text-home-800 transition-colors hover:border-home-primary/40 hover:text-home-primary"
              >
                {l.label} <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FAQ ── */}
      {/* FAQ to footer CTA is 140px: the footer opens with 64px (162px from xl), the rest is here. */}
      <section className="pt-16 pb-[76px] lg:pt-[140px] xl:-mb-[22px] xl:pb-0">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 className={H2_CLASS}>FAQs: Taskip for {niche.industry}</h2>
          </Reveal>
          <Reveal delay={100}>
            <FeatureFaq faqs={niche.faqs.map(({ q, a }) => ({ q, a: withInlineLinks(a, LINK) }))} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
