'use client';

import { useEffect, useRef } from 'react';
import type { DotGlobe, DotGlobeOptions } from './dot-globe';

/**
 * Mounts the DotGlobe canvas into a div. The library is loaded only in the browser and only
 * when this component mounts; it pauses itself when off screen or in a background tab and
 * stays still for visitors who prefer reduced motion. Options are read once, on mount.
 */
export default function DotGlobeCanvas({ className, ...options }: DotGlobeOptions & { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef(options);

  useEffect(() => {
    let globe: DotGlobe | null = null;
    let cancelled = false;
    import('./dot-globe').then(({ DotGlobe }) => {
      if (cancelled || !hostRef.current) return;
      globe = new DotGlobe(hostRef.current, optionsRef.current);
    });
    return () => {
      cancelled = true;
      globe?.destroy();
    };
  }, []);

  return <div ref={hostRef} className={className} />;
}
