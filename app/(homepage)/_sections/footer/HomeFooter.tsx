import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container, HRule } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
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

/** Closing call to action band with the dashboard shot. */
function CtaBand() {
  const c = FOOTER.cta;
  return (
    <div className="relative overflow-hidden bg-white lg:h-[458px]">
      <div className="absolute inset-0 overflow-hidden">
        <span className="absolute inset-x-0" style={{ height: '158.95%', top: '-13.32%' }}>
          <Image src={F.ctaBackground} alt="" fill sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover object-top" />
        </span>
      </div>
      <div className="relative flex flex-col gap-10 p-6 sm:p-10 lg:absolute lg:inset-0 lg:block lg:p-0">
        <div className="flex max-w-[309px] flex-col gap-6 lg:absolute lg:max-xl:max-w-[260px] lg:top-[calc(50%+50.5px)] lg:left-12 lg:-translate-y-1/2">
          <div className="flex flex-col gap-3 text-home-800">
            <h2 className="text-[20px] leading-[1.15] font-medium">
              {c.titleLines[0]}
              <br />
              {c.titleLines[1]}
            </h2>
            <p className="text-[14px] leading-[1.4]">{c.text}</p>
          </div>
          <PillButton href={LINKS.register} arrow external className="self-start">
            {c.button}
          </PillButton>
        </div>
        <div className="relative aspect-[944/439] w-full overflow-hidden rounded-xl lg:absolute lg:top-[60px] lg:left-[340px] lg:w-[944px] wide:left-[409px]">
          <span className="absolute inset-x-0" style={{ height: '161.28%', top: '0.08%' }}>
            <Image src={F.ctaDashboard} alt="Taskip dashboard overview" fill sizes="(min-width: 1024px) 944px, 92vw" className="object-cover object-top" />
          </span>
        </div>
      </div>
    </div>
  );
}

/** Homepage footer: CTA band, brand column, link columns and the legal row. */
export default function HomeFooter() {
  return (
    <footer className="pt-16 lg:pt-[162px]">
      <HRule />
      <Container>
        <CtaBand />
      </Container>
      <HRule />

      <Container className="pt-14 lg:pt-[100px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-12 wide:gap-[138px]">
          <div className="flex flex-col gap-10 lg:w-[310px] lg:shrink-0 lg:gap-12">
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

          <nav aria-label="Footer" className="grid flex-1 grid-cols-1 gap-10 min-[480px]:grid-cols-2 md:grid-cols-3 lg:flex lg:justify-between lg:gap-0">
            {FOOTER.columns.map((col, i) => (
              <div key={i} className={i === 2 ? 'flex flex-col gap-10 lg:w-[257px]' : 'flex flex-col gap-10 lg:w-[165px]'}>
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

      <Container className="mt-14 lg:mt-[100px]">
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
