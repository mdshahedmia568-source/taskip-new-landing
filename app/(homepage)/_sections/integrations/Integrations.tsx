import Image from 'next/image';
import Link from 'next/link';
import { Abs, Container, Stage, u } from '../../_ui/layout';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { INTEGRATIONS } from '../../_content/home';

const I = ASSETS.integrations;

/* Floating app tiles around the settings screen, in design pixels (frame 1320x847). */
const TILES: { src: string; x: number; y: number; s: number; r?: number; crop?: boolean }[] = [
  { src: I.paypal, x: 1038, y: 225, s: 60.255 },
  { src: I.whatsapp, x: 96, y: 270, s: 48 },
  { src: I.app3, x: 96, y: 764, s: 43.183 },
  { src: I.app4, x: 65, y: 382, s: 42.179, crop: true },
  { src: I.app5, x: 86, y: 669, s: 39, r: 8 },
  { src: I.app6, x: 1198, y: 396, s: 56 },
  { src: I.app7, x: 1179, y: 739, s: 47 },
  { src: I.zapier, x: 1182, y: 265, s: 39 },
  { src: I.app4, x: 181, y: 783, s: 36, crop: true },
  { src: I.app9, x: 28, y: 494, s: 37 },
];

/** "Connects with 20+ Tools You Already Use": grey panel that joins the case study below it. */
export default function Integrations() {
  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <div className="relative overflow-hidden rounded-t-xl bg-home-shade px-4 pt-12 sm:px-8 lg:px-0 lg:pt-0">
          <Reveal className="mx-auto flex max-w-[654px] flex-col items-center gap-4 text-center lg:absolute lg:top-20 lg:left-1/2 lg:z-10 lg:-translate-x-1/2">
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-home-800 sm:text-[40px] lg:text-[48px]">{INTEGRATIONS.title}</h2>
            <p className="text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">{INTEGRATIONS.sub}</p>
          </Reveal>
          <Stage w={1320} h={847} className="mx-auto max-lg:-mt-[12%]">
            <Abs
              x={148}
              y={314}
              w={1023}
              h={456}
              className="overflow-hidden border border-home-100 shadow-[0_4px_32px_rgba(0,0,0,0.12)]"
              style={{ borderRadius: u(12) }}
            >
              <Link href={INTEGRATIONS.href} aria-label="See all integrations" className="absolute inset-0">
                <Image
                  src={I.screen}
                  alt="Integrations settings in Taskip"
                  width={2046}
                  height={1536}
                  sizes="(min-width: 1400px) 1023px, 78vw"
                  className="absolute top-0 left-0 w-full max-w-none"
                  style={{ height: '168.26%', top: '-11.43%' }}
                />
              </Link>
            </Abs>
            {TILES.map((t, i) => (
              <Abs key={i} x={t.x} y={t.y} w={t.s} h={t.s} className="overflow-hidden" style={{ borderRadius: u(t.r ?? 12) }}>
                {t.crop ? (
                  <Image src={t.src} alt="" width={120} height={120} className="absolute max-w-none" style={{ left: '-28.11%', top: '-27.89%', width: '156.21%', height: '156.21%' }} />
                ) : (
                  <Image src={t.src} alt="" width={120} height={120} className="size-full object-cover" />
                )}
              </Abs>
            ))}
          </Stage>
        </div>
      </Container>
    </section>
  );
}
