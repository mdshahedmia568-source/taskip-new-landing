import Image from 'next/image';
import type { ReactNode } from 'react';
import { Abs, Container, Stage, u } from '../../_ui/layout';
import Reveal from '../../_ui/Reveal';
import { DashboardStill, MobileStill } from '../../_mockups/app/Stills';
import { ASSETS } from '../../_content/assets';
import { DOWNLOAD } from '../../_content/home';
import { APP_STORE_URL, MAC_DOWNLOAD_URL, PLAY_STORE_URL, WINDOWS_DOWNLOAD_URL } from '@/lib/site';

const D = ASSETS.download;

function StoreButton({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-5 text-[15px] leading-[1.7] text-black transition-colors hover:bg-white/85 sm:h-[50px] sm:px-6 sm:text-[16px]"
    >
      {icon}
      {label}
    </a>
  );
}

/** Shared dark card: background art (design pixels) with copy and store buttons on top. */
function AppCard({ title, text, art, buttons }: { title: string; text: string; art: ReactNode; buttons: ReactNode }) {
  return (
    <div className="relative flex w-full flex-col-reverse overflow-hidden rounded-xl bg-black sm:block">
      <Stage w={648} h={653} className="max-sm:-mt-20">
        <Abs x={-195} y={-23} w={1107} h={699}>
          <Image src={D.background} alt="" fill sizes="(min-width: 1280px) 1107px, 170vw" className="object-cover" />
        </Abs>
        <Abs x={-58} y={0} w={754} h={789}>
          <Image src={D.topo} alt="" fill className="object-fill" />
        </Abs>
        {art}
      </Stage>
      <div className="relative z-10 flex flex-col gap-4 p-6 sm:absolute sm:top-10 sm:right-10 sm:left-10 sm:max-w-[452px] sm:p-0">
        <div className="flex flex-col gap-3">
          <h3 className="text-[24px] leading-[1.25] font-medium tracking-[-0.01em] text-white sm:text-[32px] sm:leading-10">{title}</h3>
          <p className="text-[14px] leading-6 text-home-100 sm:text-[16px]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 sm:gap-4">{buttons}</div>
      </div>
    </div>
  );
}

/** "Download for Desktop" and "Download for Mobile" cards. */
export default function DownloadApps() {
  const apple = <Image src={D.apple} alt="" width={18} height={18} className="size-[18px]" />;
  return (
    <section className="pt-16 xl:pt-[140px]">
      <Container className="flex flex-col gap-6 xl:flex-row">
        <Reveal className="w-full xl:w-1/2">
          <AppCard
            title={DOWNLOAD.desktop.title}
            text={DOWNLOAD.desktop.text}
            art={
              <Abs x={10} y={195} w={864} h={551} className="overflow-hidden">
                <Image
                  src={D.desktop}
                  alt="Taskip desktop app on a laptop"
                  width={1728}
                  height={1764}
                  sizes="(min-width: 1280px) 880px, 135vw"
                  className="absolute max-w-none"
                  style={{ left: '-2.08%', top: '-31.59%', width: '102.08%', height: '160.04%' }}
                />
                {/* Screen: the redesigned app, laid over the laptop's display */}
                <Abs x={94.11} y={53.32} w={657.3} h={427.2} className="overflow-hidden bg-[#F9F8F6]">
                  <DashboardStill h={936} nav="rail" />
                  <Abs x={287.3} y={0} w={82.7} h={14.5} className="bg-black" style={{ borderRadius: `0 0 ${u(5)} ${u(5)}` }} />
                </Abs>
              </Abs>
            }
            buttons={
              <>
                <StoreButton href={MAC_DOWNLOAD_URL} icon={apple} label="MacOS" />
                {WINDOWS_DOWNLOAD_URL && (
                  <StoreButton href={WINDOWS_DOWNLOAD_URL} icon={<Image src={D.windows} alt="" width={36} height={36} className="size-[18px] object-cover" />} label="Windows" />
                )}
              </>
            }
          />
        </Reveal>
        <Reveal delay={120} className="w-full xl:w-1/2">
          <AppCard
            title={DOWNLOAD.mobile.title}
            text={DOWNLOAD.mobile.text}
            art={
              <>
                <Abs x={24} y={258} w={600} h={600}>
                  <Image src={D.ringOuter} alt="" fill className="object-contain object-top" />
                </Abs>
                <Abs x={100} y={327} w={448} h={448}>
                  <Image src={D.ringInner} alt="" fill className="object-contain object-top" />
                </Abs>
                <Abs x={-67} y={474} w={276} h={179} className="bg-black" style={{ filter: `blur(${u(37.2)})` }} />
                <Abs x={411} y={441} w={276} h={309} className="bg-[#145548]" style={{ filter: `blur(${u(54.25)})` }} />
                <Abs x={185} y={238} w={284} h={568} className="overflow-hidden">
                  <Image
                    src={D.mobile}
                    alt="Taskip mobile app"
                    width={1400}
                    height={1402}
                    sizes="(min-width: 1280px) 700px, 110vw"
                    className="absolute max-w-none"
                    style={{ left: '-73.43%', top: '-11.25%', width: '246.47%', height: '123.38%' }}
                  />
                  {/* Screen: the redesigned app on a phone */}
                  <Abs x={20.41} y={23.96} w={242.06} h={524.2} className="overflow-hidden" style={{ borderRadius: u(34) }}>
                    <MobileStill />
                  </Abs>
                </Abs>
              </>
            }
            buttons={
              <>
                <StoreButton href={APP_STORE_URL} icon={apple} label="App Store" />
                <StoreButton href={PLAY_STORE_URL} icon={<Image src={D.playstore} alt="" width={14} height={16} className="h-4 w-3.5" />} label="Google Play" />
              </>
            }
          />
        </Reveal>
      </Container>
    </section>
  );
}

