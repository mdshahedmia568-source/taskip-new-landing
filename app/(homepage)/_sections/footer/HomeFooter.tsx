import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Container, HRule } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import CtaTaspi from './CtaTaspi';
import CtaWaves from './CtaWaves';
import { ASSETS } from '../../_content/assets';
import { FOOTER, LINKS } from '../../_content/home';

const F = ASSETS.footer;

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = 'block w-fit text-[14px] leading-[1.4] text-home-600 transition-colors hover:text-home-primary';
  return href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Closing call to action band: the pitch on the left and Taspi, the AI agent, at work on the right,
    on a dark field with a ribbon of teal strands. */
function CtaBand() {
  const c = FOOTER.cta;
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#03140F] xl:h-[458px]">
      <CtaWaves />
      <div className="relative flex flex-col gap-12 px-6 py-12 sm:px-10 sm:py-14 xl:h-full xl:flex-row xl:items-center xl:gap-10 xl:py-0 xl:pr-10 xl:pl-12 wide:gap-16 wide:pl-16">
        <div className="flex max-w-[440px] flex-col gap-6 xl:w-[400px] xl:shrink-0 wide:w-[440px]">
          <span className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1 pr-3 pl-1.5 text-[13px] text-white/80">
            <span className="flex size-6 items-center justify-center rounded-full bg-home-primary/20 text-[#5EEAD4]">
              <Sparkles aria-hidden className="size-3.5" strokeWidth={1.8} />
            </span>
            {c.eyebrow}
          </span>
          <div className="flex flex-col gap-3 text-white">
            <h2 className="text-[26px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-[30px]">
              {c.titleLines[0]}
              <br />
              <span className="bg-linear-to-r from-[#5EEAD4] to-[#7AA2FF] bg-clip-text text-transparent">{c.titleLines[1]}</span>
            </h2>
            <p className="text-[15px] leading-[1.6] text-white/70">{c.text}</p>
          </div>
          <PillButton href={LINKS.register} arrow external className="self-start">
            {c.button}
          </PillButton>
        </div>
        <div className="relative min-w-0 flex-1 xl:h-[362px]">
          <CtaTaspi />
        </div>
      </div>
    </div>
  );
}

/** Homepage footer: CTA band, brand column, link columns and the legal row. */
export default function HomeFooter() {
  return (
    <footer className="pt-16 xl:pt-[162px]">
      <HRule />
      <Container>
        <CtaBand />
      </Container>
      <HRule />

      <Container className="pt-14 xl:pt-[100px]">
        <div className="flex flex-col gap-12 xl:flex-row xl:gap-12 wide:gap-[138px]">
          <div className="flex flex-col gap-10 xl:w-[310px] xl:shrink-0 xl:gap-12">
            <div className="flex flex-col gap-5">
              <Image src="/logo.svg" alt="Taskip" width={131} height={40} className="h-10 w-auto self-start" />
              <p className="text-[14px] leading-[1.4] text-home-600">{FOOTER.about}</p>
            </div>
            <div className="flex flex-col items-start gap-3">
              {FOOTER.community.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[39px] items-center gap-1 rounded-[30px] border border-black/20 bg-black/[0.08] px-6 text-[14px] leading-[1.4] text-home-800 hover:bg-black/[0.12]"
                >
                  {c.label}
                  <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <div className="flex gap-3">
              <Image src={F.gdpr} alt="GDPR compliant" width={113} height={184} className="h-[92px] w-[56.6px]" />
              <Image src={F.euHosting} alt="EU data hosting" width={113} height={184} className="h-[92px] w-[56.6px]" />
            </div>
          </div>

          <nav aria-label="Footer" className="grid flex-1 grid-cols-1 gap-10 min-[480px]:grid-cols-2 md:grid-cols-3 xl:flex xl:justify-between xl:gap-0">
            {FOOTER.columns.map((col, i) => (
              <div key={i} className={i === 2 ? 'flex flex-col gap-10 xl:w-[257px]' : 'flex flex-col gap-10 xl:w-[165px]'}>
                {col.map((g) => (
                  <div key={g.heading} className="flex flex-col gap-2">
                    <p className="text-[18px] leading-[1.7] font-medium text-home-800 uppercase">{g.heading}</p>
                    <ul className="flex flex-col gap-2">
                      {g.links.map((l) => (
                        <li key={l.label}>
                          <FooterLink href={l.href}>{l.label}</FooterLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </Container>

      <Container className="mt-14 xl:mt-[100px]">
        <div className="h-px bg-home-line" />
        <div className="flex flex-col-reverse items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-[14px] leading-[1.4] text-home-800">
            <span>
              © {new Date().getFullYear()}{' '}
              <Link href="/" className="underline">
                Taskip
              </Link>
            </span>
            {FOOTER.legal.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-home-primary">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {FOOTER.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="opacity-80 hover:opacity-100">
                <Image src={F.social[s.icon as keyof typeof F.social]} alt="" width={20} height={20} className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
