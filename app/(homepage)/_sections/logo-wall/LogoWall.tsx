import Image from 'next/image';
import type { CSSProperties } from 'react';
import { Container } from '../../_ui/layout';
import G2Rating from '../../_ui/G2Rating';
import { ASSETS } from '../../_content/assets';
import { LOGO_WALL } from '../../_content/home';

const L = ASSETS.brand;

/* Logo boxes in design pixels; `img` positions a cropped source inside its box like Figma does. */
type Logo = { src: string; alt: string; w: number; h: number; img?: CSSProperties };
const BRANDS: Logo[] = [
  { src: L.tinyflow, alt: 'Tinyflow', w: 132, h: 32, img: { left: 0, top: '-16%', width: '100.22%', height: '128%' } },
  { src: L.ustwo, alt: 'ustwo', w: 98, h: 28, img: { left: '-10.48%', top: '-14.79%', width: '120.97%', height: '129.58%' } },
  { src: L.pinterest, alt: 'Pinterest', w: 127, h: 32 },
  { src: L.huge, alt: 'HUGE', w: 67, h: 26, img: { left: 0, top: '-21.84%', width: '100%', height: '143.68%' } },
  { src: L.notion, alt: 'Notion', w: 93, h: 32 },
  { src: L.netguru, alt: 'netguru', w: 168, h: 32 },
  { src: L.fantasy, alt: 'Fantasy', w: 137, h: 32, img: { left: '-19.93%', top: '-80.6%', width: '139.86%', height: '261.19%' } },
  { src: L.morance, alt: 'Morance', w: 195.275, h: 16 },
  { src: L.supabase, alt: 'supabase', w: 165.628, h: 31.945 },
];

/* 12 cells (4 x 3 on desktop, 2 x 6 on phones): the 9 brands, then three repeats placed away
   from their first appearance so no cell is left empty. */
const LOGOS: Logo[] = [...BRANDS, BRANDS[2], BRANDS[0], BRANDS[1]];

function LogoCell({ logo, repeat }: { logo: Logo; repeat?: boolean }) {
  return (
    <li className="flex h-[88px] items-center justify-center bg-white px-4 lg:h-auto" aria-hidden={repeat || undefined}>
      {/* The box keeps the logo's proportions and shrinks to fit narrow cells. */}
      <span className="relative block overflow-hidden" style={{ width: `min(${logo.w}px, 100%)`, aspectRatio: `${logo.w} / ${logo.h}` }}>
          {logo.img ? (
            <Image src={logo.src} alt={logo.alt} width={Math.round(logo.w * 2)} height={Math.round(logo.h * 2)} className="absolute max-w-none" style={logo.img} />
          ) : (
            <Image src={logo.src} alt={logo.alt} width={Math.round(logo.w * 2)} height={Math.round(logo.h * 2)} className="size-full object-cover" />
          )}
      </span>
    </li>
  );
}

/** "Industry leaders using Taskip globally" logo grid (Figma frame "Brand"). */
export default function LogoWall() {
  return (
    <section aria-label="Customers">
      <Container>
        {/* Runs edge to edge between the guide lines (the column's inner padding is undone). */}
        <div className="grid border-y border-home-line bg-white lg:h-[342px] lg:grid-cols-[305px_1fr]">
          <div className="flex flex-col gap-4 border-b border-home-line px-6 py-8 lg:border-r lg:border-b-0 lg:pt-[59px] lg:pl-[47px]">
            <p className="max-w-[226px] text-[18px] leading-[1.7] text-home-600 lg:text-[20px]">{LOGO_WALL.title}</p>
            <G2Rating score={LOGO_WALL.g2.score} label={LOGO_WALL.g2.label} />
          </div>
          <ul className="grid grid-cols-2 gap-px bg-home-line sm:grid-cols-4 lg:grid-cols-[233fr_270fr_228fr_284fr] lg:grid-rows-[115fr_114fr_113fr]">
            {LOGOS.map((logo, i) => (
              <LogoCell key={`${logo.alt}-${i}`} logo={logo} repeat={i >= BRANDS.length} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
