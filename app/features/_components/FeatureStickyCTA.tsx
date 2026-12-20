'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { REGISTER_URL } from '@/lib/site';

export default function FeatureStickyCTA({ name }: { name: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-sm"
      style={{ transform: show ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.3s ease' }}
    >
      <div className="container flex items-center justify-between gap-4 py-3">
        <p className="min-w-0 truncate text-[13px] text-gray-600">
          <span className="font-semibold text-gray-900">Taskip {name}</span>, no credit card required
        </p>
        <a
          href={REGISTER_URL}
          className="flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#1DB894' }}
        >
          Start with {name} <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
