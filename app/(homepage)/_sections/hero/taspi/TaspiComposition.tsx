'use client';

import Image from 'next/image';
import { useRef, useState, type CSSProperties } from 'react';
import { Abs, Stage, u } from '../../../_ui/layout';
import { ASSETS } from '../../../_content/assets';
import { HERO } from '../../../_content/home';
import { ScaleFrame, useScript } from '../../../_mockups/kit';
import { AppShell } from '../../../_mockups/app/ui';
import DashboardContent from '../../../_mockups/app/Dashboard';
import TaspiPanel, { ASK, REPLY, TASPI_DONE, TASPI_START, type TaspiState } from '../../../_mockups/app/Taspi';

const P = ASSETS.hero.preview;

function FloatCard({
  x,
  y,
  w,
  h,
  icon,
  iconBg,
  iconBox,
  iconSize,
  title,
  sub,
  scale = 1,
  className,
  style,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  icon: string;
  iconBg: string;
  iconBox: number;
  iconSize: number;
  title: string;
  sub?: string;
  scale?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Abs
      x={x}
      y={y}
      w={w}
      h={h}
      className={`flex flex-col justify-center bg-white [filter:drop-shadow(0_3px_11.5px_rgba(0,0,0,0.25))] ${className ?? ''}`}
      style={{ padding: `${u(sub ? 7.84 * scale : 4.611)} ${u(7.84 * scale)}`, borderRadius: u(6.3 * scale), ...style }}
    >
      <div className="flex items-center" style={{ gap: u(3.1 * scale) }}>
        <span className="flex shrink-0 items-center justify-center" style={{ width: u(iconBox), height: u(iconBox), borderRadius: u(16 * scale), background: iconBg }}>
          <Image src={icon} alt="" width={20} height={20} style={{ width: u(iconSize), height: u(iconSize) }} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="font-semibold whitespace-nowrap text-black" style={{ fontSize: u(12.5 * scale), lineHeight: u(18.8 * scale) }}>
            {title}
          </span>
          {sub && (
            <span className="whitespace-nowrap text-home-muted" style={{ fontSize: u(11 * scale), lineHeight: u(15.7 * scale) }}>
              {sub}
            </span>
          )}
        </span>
      </div>
    </Abs>
  );
}

/**
 * Hero "Taspi (Ai Assistant)" tab, laid out as in Figma with the redesigned app inside: the
 * dashboard (charts draw in) and the Taspi panel. The request is typed and sent, Taspi works
 * through its steps, replies and builds the draft invoice line by line, then the "Invoice paid"
 * card pops in. Floating cards drift gently. Reduced motion shows the finished scene.
 */
export default function TaspiComposition() {
  const c = HERO.cards;
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(true);
  const [t, setT] = useState<TaspiState>(TASPI_DONE);
  const [paid, setPaid] = useState(true);
  const set = (patch: Partial<TaspiState>) => setT((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (k) => {
      setDrawn(true);
      await k.wait(1500);
      await k.type((v) => set({ typed: v }), ASK, 24);
      await k.wait(350);
      set({ typed: '', asked: true, steps: 0 });
      for (let i = 1; i <= 3; i++) {
        await k.wait(850);
        set({ steps: i });
      }
      await k.type((v) => set({ reply: v }), REPLY, 13);
      await k.wait(300);
      set({ card: true });
      for (let i = 1; i <= 3; i++) {
        await k.wait(380);
        set({ lines: i });
      }
      await k.wait(400);
      set({ total: true });
      await k.wait(700);
      set({ pulse: true });
      await k.wait(800);
      set({ pulse: false });
      await k.wait(500);
      setPaid(true);
      await k.wait(3600);
    },
    {
      reset: () => (setDrawn(false), setT(TASPI_START), setPaid(false)),
      finish: () => (setDrawn(true), setT(TASPI_DONE), setPaid(true)),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <style>{`
        @keyframes taspi-float { 0%, 100% { translate: 0 0 } 50% { translate: 0 calc(var(--u) * -6) } }
        @media (prefers-reduced-motion: no-preference) { .taspi-float { animation: taspi-float 6s ease-in-out infinite; } }
      `}</style>
      <Stage w={1320} h={800}>
        {/* Client dashboard */}
        <Abs
          x={147.83}
          y={179.87}
          w={1002.82}
          h={547.13}
          className="overflow-hidden border-solid border-white/35"
          style={{
            borderWidth: u(15.927),
            borderRadius: u(14.707),
            boxShadow: `${u(12.794)} ${u(6.397)} ${u(39.102)} rgba(0,80,47,0.24)`,
          }}
        >
          <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: u(14.707) }}>
            <ScaleFrame w={1440} h={764}>
              <AppShell w={1440} h={764} nav="menu" menuActive="Dashboard" crumbs={[]} taspiOn>
                <DashboardContent drawn={drawn} />
              </AppShell>
            </ScaleFrame>
          </div>
          <FloatCard
            x={12.79}
            y={418.21}
            icon={P.iconInvoicePaid}
            iconBg="#C8FAEE"
            iconBox={31.985}
            iconSize={19.191}
            title={c.invoicePaid.title}
            sub={c.invoicePaid.sub}
            scale={1.02}
            style={{ opacity: paid ? 1 : 0, transform: paid ? 'none' : 'scale(.85) translateY(10%)', transition: 'opacity .45s ease, transform .55s cubic-bezier(.3,1.5,.5,1)' }}
          />
        </Abs>

        <FloatCard x={61} y={439.6} w={124.488} h={33.812} icon={P.iconQuotations} iconBg="#DFF1FF" iconBox={24.59} iconSize={16.206} title={c.quotations.title} scale={1.02} className="taspi-float" style={{ animationDelay: '-1.5s' }} />

        {/* Taspi panel */}
        <Abs
          x={793.92}
          y={50}
          w={409.763}
          h={677}
          className="overflow-hidden"
          style={{ borderRadius: u(18.555), background: '#F9F8F6', boxShadow: `${u(-7.731)} ${u(18.555)} ${u(46.388)} rgba(16,60,46,0.21)` }}
        >
          <ScaleFrame w={460} h={760}>
            <TaspiPanel s={t} />
          </ScaleFrame>
        </Abs>

        <FloatCard x={253.18} y={151.43} w={215.933} h={49.18} icon={P.iconPortal} iconBg="#FFE9E4" iconBox={30.738} iconSize={18.443} title={c.portal.title} sub={c.portal.sub} className="taspi-float" />
        <FloatCard x={621.26} y={245.95} w={228.228} h={49.18} icon={P.iconMcp} iconBg="#DBF0FF" iconBox={30.738} iconSize={18.443} title={c.mcp.title} sub={c.mcp.sub} className="taspi-float" style={{ animationDelay: '-3s' }} />
      </Stage>
    </div>
  );
}
