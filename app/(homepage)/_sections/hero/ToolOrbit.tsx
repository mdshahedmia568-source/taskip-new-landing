'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Abs, Stage, u } from '../../_ui/layout';
import { ASSETS } from '../../_content/assets';

const T = ASSETS.hero.tools;

type Tool = {
  src: string;
  alt: string;
  /** Figma position of the logo (top-left, design px), used for the still layout. */
  x: number;
  y: number;
  /** Figma crop of the image inside its 42px circle (Frame 191:685). */
  crop?: { left: string; top: string; width: string; height: string };
  /** CSS filter for the white "disabled" look, when the default one does not suit the logo. */
  off?: string;
};

/* The 8 logos in Figma order (Frame 191:685), all in colour. */
const TOOLS: Tool[] = [
  { src: T.clickup, alt: 'ClickUp', x: 63.84, y: 176 },
  { src: T.pipedrive, alt: 'Pipedrive', x: 135.61, y: 168 },
  {
    src: T.slack,
    alt: 'Slack',
    x: 210.5,
    y: 161.86,
    crop: { left: '-2.99%', top: '-3.59%', width: '105.97%', height: '105.97%' },
    // Coloured mark on a dark disc: keep more contrast so the mark stays visible.
    off: 'grayscale(1) invert(1) contrast(.35) brightness(1.55)',
  },
  { src: T.pandadoc, alt: 'PandaDoc', x: 285, y: 155 },
  { src: T.calendly, alt: 'Calendly', x: 434, y: 156, crop: { left: '-21.43%', top: '-26.91%', width: '142.86%', height: '146.36%' } },
  { src: T.quickbooks, alt: 'QuickBooks', x: 506, y: 161, crop: { left: '-2.38%', top: '-1.09%', width: '104.76%', height: '110.02%' } },
  { src: T.docs, alt: 'Google Docs', x: 580, y: 170 },
  { src: T.zendesk, alt: 'Zendesk', x: 657, y: 178 },
];

/* Geometry, in design px of the 787px-wide stage. */
const SIZE = 52; // logo diameter
const STRIP_TOP = 120; // top of the clipped arc strip
const MID = 394; // centre of the Taskip tile / beam
const GAP = 84.74; // spacing between logos (the Figma logos' average spacing)
const START = 47.47; // centre x where a logo (re)appears on the left
const LOOP = GAP * TOOLS.length; // one full cycle of the set
const FADE = 42; // fade in/out distance at both ends of the arc

/** Top of a logo whose centre is at `cx`: a parabola fitted to the Figma arc (within 2px). */
const arcTop = (cx: number) => 2.56813e-4 * cx * cx - 0.19494 * cx + 192.143;

const NORMAL_SPEED = 38; // design px per second: one full cycle in about 18s
const BURST_SPEED = 300; // speed right after a click on the Taskip tile
const BURST_HOLD = 0.6; // seconds at full burst speed
const BURST_EASE = 2.4; // seconds to ease back to normal

/** Where logo `i` sits at cycle offset `offset` (design px travelled). */
function place(i: number, offset: number) {
  const along = (((i + 0.5) * GAP + offset) % LOOP + LOOP) % LOOP;
  const cx = START + along;
  const fadeIn = Math.min(1, along / FADE);
  const fadeOut = Math.min(1, (LOOP - along) / FADE);
  return { x: cx - SIZE / 2, y: arcTop(cx) - STRIP_TOP, opacity: Math.min(fadeIn, fadeOut), passed: cx > MID };
}

function setVars(el: HTMLElement, p: ReturnType<typeof place>) {
  el.style.setProperty('--lx', p.x.toFixed(2));
  el.style.setProperty('--ly', p.y.toFixed(2));
  el.style.opacity = p.opacity.toFixed(3);
  if (p.passed) el.setAttribute('data-passed', '');
  else el.removeAttribute('data-passed');
}

/**
 * "Tools flowing into Taskip" above the hero headline. The logos glide along the glass arc
 * from left to right, pass behind the Taskip tile and come out white, then the set starts
 * again from the left. Clicking the tile sends them through faster for a few seconds.
 * Visitors who prefer reduced motion see the still Figma layout.
 */
export default function ToolOrbit() {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tileRef = useRef<HTMLButtonElement>(null);
  const burstRequested = useRef(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const stage = stageRef.current;
    if (!stage) return;

    let raf = 0;
    let last = 0;
    let time = 0;
    let offset = 0;
    let onScreen = true;
    let burstAt = -Infinity;
    let lastSide = TOOLS.map((_, i) => place(i, 0).passed);

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      time += dt;

      if (burstRequested.current) {
        burstRequested.current = false;
        burstAt = time;
      }
      const sinceBurst = time - burstAt;
      let k = 0;
      if (sinceBurst >= 0 && sinceBurst < BURST_HOLD) k = 1;
      else if (sinceBurst >= BURST_HOLD && sinceBurst < BURST_HOLD + BURST_EASE) {
        const t = (sinceBurst - BURST_HOLD) / BURST_EASE;
        k = 1 - t * t * (3 - 2 * t);
      }
      offset += (NORMAL_SPEED + (BURST_SPEED - NORMAL_SPEED) * k) * dt;

      let crossed = false;
      TOOLS.forEach((_, i) => {
        const el = logoRefs.current[i];
        if (!el) return;
        const p = place(i, offset);
        if (p.passed && !lastSide[i]) crossed = true;
        lastSide[i] = p.passed;
        setVars(el, p);
      });
      // A soft pulse on the tile each time a logo goes through it.
      if (crossed && tileRef.current) {
        tileRef.current.classList.remove('orbit-absorb');
        void tileRef.current.offsetWidth;
        tileRef.current.classList.add('orbit-absorb');
      }
      schedule();
    };
    const schedule = () => {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
      if (onScreen) schedule();
      else stop();
    });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? stop() : schedule());
    document.addEventListener('visibilitychange', onVisibility);
    lastSide = TOOLS.map((_, i) => place(i, offset).passed);
    schedule();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced]);

  function burst() {
    if (reduced) return;
    burstRequested.current = true;
    const tile = tileRef.current;
    if (tile) {
      tile.classList.remove('orbit-press');
      void tile.offsetWidth;
      tile.classList.add('orbit-press');
    }
  }

  return (
    <Stage w={787} h={276} className="mx-auto">
      <style>{`
        .orbit-logo { transform: translate(calc(var(--u) * var(--lx)), calc(var(--u) * var(--ly))); will-change: transform, opacity; }
        .orbit-logo img { transition: filter .25s ease; }
        /* Disabled look once a logo has passed Taskip: white disc, faint grey mark. */
        .orbit-logo[data-passed] img { filter: var(--off, grayscale(1) invert(1) contrast(.12) brightness(2.05)); }
        @keyframes orbit-press { 0% { transform: scale(1) } 35% { transform: scale(.9) } 100% { transform: scale(1) } }
        @keyframes orbit-ring { 0% { opacity: .55; transform: scale(1) } 100% { opacity: 0; transform: scale(1.55) } }
        @keyframes orbit-absorb { 0% { box-shadow: 0 0 0 0 rgba(0,178,137,.35) } 100% { box-shadow: 0 0 0 calc(var(--u) * 14) rgba(0,178,137,0) } }
        .orbit-press { animation: orbit-press .35s ease-out; }
        .orbit-press .orbit-ring { animation: orbit-ring .7s ease-out; }
        .orbit-absorb { animation: orbit-absorb .6s ease-out; }
        @media (prefers-reduced-motion: reduce) { .orbit-logo img { transition: none } }
      `}</style>

      <div ref={stageRef} className="absolute inset-0">
        {/* Arc strip, clipped like the Figma frame */}
        <Abs x={0} y={STRIP_TOP} w={787} h={145} className="overflow-hidden">
          <div
            className="absolute bg-white/40 backdrop-blur-[28px]"
            style={{
              left: u(4),
              top: u(20),
              width: u(779),
              height: u(119),
              maskImage: `url(${ASSETS.hero.orbitBand})`,
              WebkitMaskImage: `url(${ASSETS.hero.orbitBand})`,
              maskSize: '100% 100%',
              WebkitMaskSize: '100% 100%',
            }}
          />
          <div aria-hidden>
            {TOOLS.map((t, i) => {
              const p = reduced ? { x: t.x, y: t.y - STRIP_TOP, opacity: 1, passed: t.x + SIZE / 2 > MID } : place(i, 0);
              return (
                <div
                  key={t.alt}
                  ref={(el) => {
                    logoRefs.current[i] = el;
                  }}
                  className="orbit-logo absolute top-0 left-0 overflow-hidden rounded-full"
                  data-passed={p.passed ? '' : undefined}
                  style={
                    {
                      width: u(SIZE),
                      height: u(SIZE),
                      opacity: p.opacity,
                      '--lx': p.x.toFixed(2),
                      '--ly': p.y.toFixed(2),
                      ...(t.off ? { '--off': t.off } : {}),
                    } as React.CSSProperties
                  }
                >
                  {t.crop ? (
                    <Image src={t.src} alt="" width={104} height={104} className="absolute max-w-none" style={t.crop} />
                  ) : (
                    <Image src={t.src} alt="" width={104} height={104} className="size-full object-cover" />
                  )}
                </div>
              );
            })}
          </div>
          {/* Soft fades on both ends of the arc */}
          <Abs x={707.8} y={125.8 - STRIP_TOP} w={158.4} h={163.4}>
            <Image src={ASSETS.hero.orbitFadeRight} alt="" width={158} height={163} className="size-full" />
          </Abs>
          <Abs x={-82.2} y={118.8 - STRIP_TOP} w={158.4} h={163.4}>
            <Image src={ASSETS.hero.orbitFadeLeft} alt="" width={158} height={163} className="size-full" />
          </Abs>
        </Abs>

        <p className="sr-only">Taskip replaces {TOOLS.map((t) => t.alt).join(', ')}.</p>

        {/* Vertical green beam */}
        <Abs
          x={386}
          y={4}
          w={16}
          h={268}
          className="bg-linear-to-b from-[#E6F0F0] from-[2%] to-home-primary"
          style={{ borderRadius: u(35) }}
        />

        {/* Taskip tile: click to send the tools through faster */}
        <Abs x={348} y={137} w={92} h={92}>
          <button
            ref={tileRef}
            type="button"
            onClick={burst}
            aria-label="Speed up the tools flowing into Taskip"
            title="Click to speed up"
            className="relative flex size-full cursor-pointer items-center justify-center bg-home-primary [filter:drop-shadow(0_4px_3.85px_rgba(0,0,0,0.12))] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-home-primary"
            style={{ borderRadius: u(12) }}
          >
            <span aria-hidden className="orbit-ring pointer-events-none absolute inset-0 border-2 border-home-primary opacity-0" style={{ borderRadius: u(12) }} />
            <Image src={ASSETS.hero.taskipMark} alt="" width={70} height={62} style={{ width: u(70), height: u(62) }} />
          </button>
        </Abs>
      </div>
    </Stage>
  );
}
