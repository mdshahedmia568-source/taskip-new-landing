import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import type { ReactNode } from 'react';
import { FEATURES, type Feature } from '@/data/features';
import { Container, HRule, PageFrame } from '../../(homepage)/_ui/layout';
import PillButton from '../../(homepage)/_ui/PillButton';
import Reveal from '../../(homepage)/_ui/Reveal';
import G2Rating from '../../(homepage)/_ui/G2Rating';
import HomeNavbar from '../../(homepage)/_sections/navbar/HomeNavbar';
import HomeFooter from '../../(homepage)/_sections/footer/HomeFooter';
import { HERO, LINKS } from '../../(homepage)/_content/home';
import { DEFAULT_VISUALS, VISUALS } from '../_content/visuals';
import { HeroVisual, SectionVisual } from '../_sections/ScreenCard';
import FeatureFaq from '../_sections/FeatureFaq';

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

const find = (slug: string) => FEATURES.find((f) => f.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = find((await params).slug);
  if (!f) return {};
  const url = `/features/${f.slug}/`;
  return {
    title: f.seoTitle,
    description: f.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: f.seoTitle, description: f.metaDescription, url, type: 'website' },
    twitter: { card: 'summary_large_image', title: f.seoTitle, description: f.metaDescription },
  };
}

/* Wraps the terms named in `contextualLinks` inside the intro text with links to their pages. */
function linkTerms(text: string, links: Feature['contextualLinks']): ReactNode[] {
  if (!links?.length) return [text];
  const out: ReactNode[] = [];
  let rest = text;
  for (const { term, slug } of links) {
    const i = rest.toLowerCase().indexOf(term.toLowerCase());
    if (i < 0) continue;
    out.push(rest.slice(0, i));
    out.push(
      <Link key={slug + i} href={`/features/${slug}/`} className="text-home-primary underline decoration-home-primary/30 underline-offset-4 hover:decoration-home-primary">
        {rest.slice(i, i + term.length)}
      </Link>,
    );
    rest = rest.slice(i + term.length);
  }
  out.push(rest);
  return out;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-home-line bg-white px-3 py-1 text-[13px] leading-[1.4] font-medium text-home-600"><span className="size-1.5 rounded-full bg-home-primary" />{children}</span>;
}

function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[30px] leading-[1.15] font-medium tracking-[-0.01em] text-home-800 sm:text-[38px] lg:text-[44px] ${className ?? ''}`}>{children}</h2>;
}

const STAT_BG = ['#D0FBE8', '#F1F1F1', '#E0F2FE', '#F4E1D0'];

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = find((await params).slug);
  if (!f) notFound();
  const vis = VISUALS[f.slug] ?? DEFAULT_VISUALS;
  const related = (f.related ?? []).map((s) => FEATURES.find((x) => x.slug === s)).filter((x): x is Feature => Boolean(x));

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://taskip.net/' },
        { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://taskip.net/features/' },
        { '@type': 'ListItem', position: 3, name: f.name, item: `https://taskip.net/features/${f.slug}/` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: f.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageFrame>
        <HomeNavbar />

        {/* ── Hero ── */}
        <section className="relative">
          <Container className="relative pt-10 pb-12 lg:pt-[64px] lg:pb-[72px]">
            <Reveal className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center">
              <nav aria-label="Breadcrumb" className="text-[13px] text-home-muted">
                <Link href="/" className="hover:text-home-primary">Home</Link>
                <span className="mx-2">/</span>
                <span>Features</span>
                <span className="mx-2">/</span>
                <span className="text-home-900">{f.name}</span>
              </nav>
              <Eyebrow>{f.eyebrow ?? f.category}</Eyebrow>
              <h1 className="text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-home-900 sm:text-[48px] lg:text-[58px]">{f.hero.headline}</h1>
              <p className="max-w-[680px] text-[15px] leading-[1.7] text-home-600 sm:text-[17px]">{f.hero.sub}</p>
              <div className="flex flex-wrap justify-center gap-2">
                <PillButton href={LINKS.register} arrow external>
                  Sign up free
                </PillButton>
                <PillButton href={LINKS.demo} variant="glass">
                  Book a demo
                </PillButton>
              </div>
              <G2Rating score={HERO.g2.score} label={HERO.g2.label} />
            </Reveal>
          </Container>
          <HRule />
          <Container>
            <Reveal delay={120}>
              <HeroVisual id={vis.hero} />
            </Reveal>
          </Container>
          <HRule />
        </section>

        {/* ── Real screenshots of the new app, where the page has them ── */}
        {f.screenshots && f.screenshots.length > 0 && (
          <section className="pt-16 lg:pt-[100px]">
            <Container>
              <div className="grid gap-6 lg:grid-cols-2">
                {f.screenshots.map((s, i) => (
                  <Reveal key={s.src} delay={(i % 2) * 100} className={i === 0 ? 'lg:col-span-2' : undefined}>
                    <figure className="overflow-hidden rounded-xl border border-home-line bg-white shadow-[0_4px_22px_rgba(0,0,0,0.06)]">
                      <Image src={s.src} alt={s.alt} width={s.width} height={s.height} priority={i === 0} sizes={i === 0 ? '(min-width: 1320px) 1320px, 100vw' : '(min-width: 1024px) 650px, 100vw'} className="h-auto w-full" />
                      <figcaption className="border-t border-home-line px-5 py-3 text-[14px] text-home-600">{s.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* ── Intro ── */}
        <section className="pt-16 lg:pt-[120px]">
          <Container>
            <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <H2>{f.intro.heading}</H2>
              <div className="flex flex-col gap-6">
                <p className="text-[16px] leading-[1.75] text-home-600 sm:text-[17px]">{linkTerms(f.intro.text, f.contextualLinks)}</p>
                {f.definition && (
                  <div className="rounded-xl border border-home-line bg-white p-5 sm:p-6">
                    <p className="text-[12px] font-semibold tracking-[0.06em] text-home-primary uppercase">What is {f.name}?</p>
                    <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{f.definition}</p>
                    {f.authorityLink && (
                      <a href={f.authorityLink.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[14px] font-medium text-home-900 hover:text-home-primary">
                        {f.authorityLink.label} <ArrowUpRight className="size-4" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </Container>
        </section>

        {/* ── Feature sections, each with a screen of the new app ── */}
        <section className="pt-16 lg:pt-[120px]">
          <Container className="flex flex-col gap-16 lg:gap-[110px]">
            {f.featureSections.map((s, i) => {
              const id = vis.sections[i % vis.sections.length];
              const flip = i % 2 === 1;
              return (
                <div key={s.title} className={`grid items-center gap-8 xl:gap-14 ${flip ? 'xl:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]' : 'xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]'}`}>
                  <Reveal className={flip ? 'xl:order-2' : undefined}>
                    <span className="font-home-mono text-[13px] font-bold text-home-primary">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-[26px] leading-[1.2] font-medium tracking-[-0.01em] text-home-900 sm:text-[30px]">{s.title}</h3>
                    {s.desc && <p className="mt-4 text-[16px] leading-[1.7] text-home-600">{s.desc}</p>}
                    <ul className="mt-6 flex flex-col gap-3">
                      {s.bullets.map((b) => (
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
                    <SectionVisual id={id} index={i} />
                  </Reveal>
                </div>
              );
            })}
          </Container>
        </section>

        {/* ── Before / after ── */}
        {f.comparisonRows.length > 0 && (
          <section className="pt-16 lg:pt-[140px]">
            <Container>
              <Reveal>
                <H2 className="max-w-[760px]">Work without {f.name} vs. with Taskip</H2>
              </Reveal>
              <Reveal delay={100} className="mt-10 overflow-hidden rounded-2xl border border-home-line bg-white">
                <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] border-b border-home-line bg-home-shade/60 text-[13px] font-semibold tracking-[0.04em] text-home-muted uppercase md:grid">
                  <span className="px-6 py-4">Aspect</span>
                  <span className="px-6 py-4">Without Taskip</span>
                  <span className="px-6 py-4 text-home-primary">With Taskip</span>
                </div>
                {f.comparisonRows.map((r) => (
                  <div key={r.aspect} className="grid gap-2 border-b border-home-line px-5 py-5 last:border-b-0 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:p-0">
                    <span className="text-[15px] font-medium text-home-900 md:px-6 md:py-5">{r.aspect}</span>
                    <span className="flex gap-2.5 text-[15px] leading-[1.6] text-home-600 md:px-6 md:py-5">
                      <Minus className="mt-1 size-4 shrink-0 text-home-muted" strokeWidth={2} />
                      {r.without}
                    </span>
                    <span className="flex gap-2.5 text-[15px] leading-[1.6] text-home-900 md:bg-home-primary/[0.04] md:px-6 md:py-5">
                      <Check className="mt-1 size-4 shrink-0 text-home-primary" strokeWidth={2.5} />
                      {r.with}
                    </span>
                  </div>
                ))}
              </Reveal>
            </Container>
          </section>
        )}

        {/* ── Results ── */}
        {f.stats.length > 0 && (
          <section className="pt-16 lg:pt-[140px]">
            <Container>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {f.stats.map((s, i) => (
                  <Reveal key={s.label} delay={i * 80} className="flex min-h-[190px] flex-col justify-between rounded-3xl p-7" style={{ background: STAT_BG[i % STAT_BG.length] }}>
                    <p className="text-[44px] leading-[1.1] font-medium tracking-[-0.02em] text-black lg:text-[52px]">{s.value}</p>
                    <p className="text-[15px] leading-[1.6] text-black">{s.label}</p>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* ── Extra sections and features ── */}
        {(f.extraSections ?? []).map((x) => (
          <section key={x.heading} className="pt-16 lg:pt-[120px]">
            <Container>
              <Reveal className="max-w-[760px]">
                <H2>{x.heading}</H2>
                {x.intro && <p className="mt-4 text-[16px] leading-[1.7] text-home-600">{x.intro}</p>}
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {x.items.map((it, i) => (
                  <Reveal key={it.title} delay={(i % 3) * 80} className="rounded-2xl border border-home-line bg-white p-6">
                    <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.7] text-home-600">{it.text}</p>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        ))}

        {f.extraFeatures.length > 0 && (
          <section className="pt-16 lg:pt-[120px]">
            <Container>
              <Reveal>
                <H2>More in {f.name}</H2>
              </Reveal>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {f.extraFeatures.map((x, i) => (
                  <Reveal key={x.title} delay={(i % 3) * 80} className="rounded-2xl bg-home-shade p-6">
                    <h3 className="text-[18px] leading-[1.35] font-medium text-home-900">{x.title}</h3>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {x.bullets.map((b) => (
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
        )}

        {/* ── FAQ ── */}
        {f.faqs.length > 0 && (
          <section className="pt-16 lg:pt-[140px]">
            <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <Reveal>
                <H2>Frequently asked questions</H2>
                <p className="mt-4 text-[16px] leading-[1.7] text-home-600">
                  Still curious?{' '}
                  <Link href={LINKS.support} className="font-medium text-home-primary hover:underline">
                    Talk to our team
                  </Link>
                  .
                </p>
              </Reveal>
              <Reveal delay={100}>
                <FeatureFaq faqs={f.faqs} />
              </Reveal>
            </Container>
          </section>
        )}

        {/* ── Related features ── */}
        {related.length > 0 && (
          <section className="pt-16 pb-16 lg:pt-[120px] lg:pb-[120px]">
            <Container>
              <Reveal>
                <H2>Works hand in hand with</H2>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((r, i) => (
                  <Reveal key={r.slug} delay={i * 60}>
                    <Link href={`/features/${r.slug}/`} className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-home-line bg-white p-6 transition-colors hover:border-home-primary/40">
                      <span className="text-[12px] font-semibold tracking-[0.06em] text-home-muted uppercase">{r.category}</span>
                      <span className="flex items-end justify-between gap-3">
                        <span className="text-[20px] leading-[1.3] font-medium text-home-900 group-hover:text-home-primary">{r.name}</span>
                        <ArrowUpRight className="size-5 shrink-0 text-home-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-home-primary" strokeWidth={1.75} />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        <HomeFooter />
      </PageFrame>
    </>
  );
}
