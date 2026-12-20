'use client';

import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { G2_RATING_TEXT, G2_REVIEWS_URL } from '@/lib/site';

function useVisible(threshold = 0.2) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(ref.current!);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* Real customer logos — same set as taskip.net trusted-brand strip */
const LOGOS = [
  { src: '/logos/trusted-brand6.jpg', w: 147, h: 28 },
  { src: '/logos/trusted-brand8.png', w: 136, h: 34 },
  { src: '/logos/trusted-brand2.png', w: 147, h: 26 },
  { src: '/logos/trusted-brand5.png', w: 163, h: 32 },
  { src: '/logos/trusted-brand1.png', w: 122, h: 34 },
  { src: '/logos/trusted-brand4.png', w: 192, h: 28 },
  { src: '/logos/trusted-brand3.png', w: 113, h: 32 },
];

export default function LogosStrip() {
  const { ref, visible } = useVisible(0.2);

  return (
    <section ref={ref} className="bg-white py-16">
      <div className="container">
        <p
          className="mb-12 text-center text-[14px] font-medium text-gray-800"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.5s ease, transform 0.5s ease',
          }}
        >
          Industry leaders using Taskip globally 🙌
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 px-4 md:px-10">
          {LOGOS.map(({ src, w, h }, i) => (
            <img
              key={src}
              src={src}
              alt="Taskip customer logo"
              width={w}
              height={h}
              loading="lazy"
              className="h-7 w-auto shrink-0"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
              }}
            />
          ))}
        </div>

        <a
          href={G2_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 flex items-center justify-center gap-1.5"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease 700ms',
          }}
        >
          <span className="text-[13px] font-medium text-gray-700">{G2_RATING_TEXT}</span>
          <ArrowUpRight size={13} className="text-gray-700" />
        </a>
      </div>
    </section>
  );
}
