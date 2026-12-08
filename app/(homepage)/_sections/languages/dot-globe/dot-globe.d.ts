/* Types for dot-globe.js (the DotGlobe canvas component). */

export type GlobeCity = { id: string; name: string; lat: number; lon: number; info?: string };

export type GlobePalette = { bright: string; mid: string; deep: string; mint: string; pale: string };

export type DotGlobeOptions = Partial<{
  /** dome: the top of the earth rising from the bottom edge (Figma "earth"). full: the whole globe. */
  mode: 'dome' | 'full';
  palette: Partial<GlobePalette>;
  /** The city most routes fly from (Dhaka by default). null for none. */
  hub: GlobeCity | null;
  cities: GlobeCity[];
  view: { lat: number; lon: number };
  /** Degrees per second; 0 stops the spin. */
  autoRotate: number;
  dotSpacing: number;
  minDotSpacing: number;
  draggable: boolean;
  hoverEffect: 'lift' | 'lens' | 'both' | 'none';
  liftHeight: number;
  clickRipple: boolean;
  holdToLift: boolean;
  twinkle: boolean;
  routes: boolean;
  meshRoutes: boolean;
  routeInterval: number;
  graticule: boolean;
  glow: boolean;
  sphereFill: boolean;
  tooltip: boolean;
  entrance: boolean;
  scrollSpin: number;
  maxPixelRatio: number;
  /** 'auto' follows the visitor's reduced-motion setting. */
  reducedMotion: 'auto' | boolean;
  ariaLabel: string;
  onReady: () => void;
  onCityClick: (city: GlobeCity) => void;
}>;

export declare class DotGlobe {
  constructor(container: HTMLElement, options?: DotGlobeOptions);
  setOptions(options: DotGlobeOptions): void;
  focus(city: string | GlobeCity): void;
  getView(): { lat: number; lon: number };
  destroy(): void;
}

export declare const TEAL_PALETTE: GlobePalette;
export declare const DEFAULT_CITIES: GlobeCity[];
export declare const DEFAULT_HUB: GlobeCity;
