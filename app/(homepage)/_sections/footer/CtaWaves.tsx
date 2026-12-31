/**
 * Background for the footer CTA band: a deep green-black field with a ribbon of fine teal strands that
 * rises from the bottom left, twists behind the dashboard and runs out along the top right.
 * Drawn as one SVG (viewBox matches the 1320x458 desktop band) so it stays sharp and light; the
 * ribbon drifts slowly unless the visitor prefers reduced motion.
 */

const W = 1320;
const H = 458;
const STRANDS = 46;

function strand(i: number) {
  const t = i / (STRANDS - 1) - 0.5; // -0.5 .. 0.5 across the ribbon
  const p = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  // Wide at the bottom left, pinched near the middle, opened out again (and flipped, for the twist) top right.
  const start = p(-40, 600 + t * 320);
  const c1 = p(150, 470 + t * 220);
  const c2 = p(300, 150 + t * 60);
  const mid = p(520, 40 + t * 16);
  const c3 = p(860, -30 - t * 60);
  const end = p(W + 60, 30 - t * 150);
  return `M${start} C${c1} ${c2} ${mid} S${c3} ${end}`;
}

const PATHS = Array.from({ length: STRANDS }, (_, i) => strand(i));

export default function CtaWaves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes cta-drift { 0%, 100% { transform: translate3d(0, 0, 0) } 50% { transform: translate3d(-14px, 10px, 0) } }
        .cta-ribbon { animation: cta-drift 14s ease-in-out infinite; transform-box: fill-box; }
        .cta-ribbon-b { animation-duration: 18s; animation-direction: reverse; }
        @media (prefers-reduced-motion: reduce) { .cta-ribbon { animation: none } }
      `}</style>
      {/* Soft brand glows so the ribbon reads as lit */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(45% 60% at 40% 0%, rgba(0,178,137,0.28), rgba(0,178,137,0) 70%)',
            'radial-gradient(40% 60% at 100% 0%, rgba(91,140,255,0.18), rgba(91,140,255,0) 70%)',
            'radial-gradient(45% 70% at 0% 100%, rgba(0,178,137,0.14), rgba(0,178,137,0) 70%)',
          ].join(', '),
        }}
      />
      {/* Faint dot grid, strongest behind the visual and fading out towards the edges */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(60% 75% at 68% 50%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(60% 75% at 68% 50%, #000, transparent)',
        }}
      />
      {/* The ribbon fades down behind the copy (left on desktop, top when stacked) so the text reads clearly */}
      <svg className="absolute inset-0 size-full [mask-image:linear-gradient(180deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_45%,#000_65%)] xl:[mask-image:linear-gradient(90deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.18)_30%,#000_50%)]" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="cta-strand" x1="0" y1={H} x2={W} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00B289" stopOpacity="0.15" />
            <stop offset="0.3" stopColor="#00B289" stopOpacity="0.8" />
            <stop offset="0.55" stopColor="#5EEAD4" stopOpacity="1" />
            <stop offset="0.8" stopColor="#7AA2FF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#A78BFA" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <g className="cta-ribbon" stroke="url(#cta-strand)" strokeWidth="1">
          {PATHS.map((d, i) => (
            <path key={i} d={d} opacity={0.35 + 0.65 * Math.sin((i / (STRANDS - 1)) * Math.PI)} />
          ))}
        </g>
        {/* A fainter second ribbon, offset, for depth */}
        <g transform="translate(-70 90)">
          <g className="cta-ribbon cta-ribbon-b" stroke="url(#cta-strand)" strokeWidth="0.6" opacity="0.35">
            {PATHS.filter((_, i) => i % 2 === 0).map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
