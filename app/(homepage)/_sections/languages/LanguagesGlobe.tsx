'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ASSETS } from '../../_content/assets';
import DotGlobeCanvas from './dot-globe/DotGlobeCanvas';

/**
 * The animated dot earth behind "We support 13+ languages". It uses the same geometry as the
 * Figma earth (a 1320x700 dome, cropped to 528px tall), so the still Figma image shows in the
 * exact same place until the live globe is ready, then fades out under it.
 */
export default function LanguagesGlobe() {
  const [ready, setReady] = useState(false);

  return (
    <div className="relative aspect-[1320/528] w-full overflow-hidden">
      <Image
        src={ASSETS.languages.earth}
        alt=""
        width={2640}
        height={1056}
        sizes="(min-width: 1400px) 1320px, 100vw"
        className="absolute inset-x-0 top-0 h-auto w-full transition-opacity duration-700"
        style={{ opacity: ready ? 0 : 1 }}
      />
      <DotGlobeCanvas
        className="absolute inset-x-0 top-0"
        mode="dome"
        ariaLabel="Animated globe with flight routes between cities where Taskip teams work"
        onReady={() => setReady(true)}
      />
    </div>
  );
}
