'use client';

import clsx from 'clsx';
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

/*
 * Shared pieces for the animated product screens. Each screen is laid out at its Figma size
 * (in design px) and scaled to its frame, so the code mirrors the design one to one.
 */

/* ── Palette sampled from the Figma app screens ── */
export const C = {
  green: '#00A97F',
  ink: '#18181B',
  text: '#27272A',
  muted: '#71717A',
  faint: '#A1A1AA',
  line: '#E4E4E7',
  soft: '#F4F4F5',
};

/** Absolutely positioned box in design px. */
export function B({
  x,
  y,
  w,
  h,
  className,
  style,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={clsx('absolute', className)} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

/** Draws a fixed-size design (w x h design px) scaled to the width of its container. */
export function ScaleFrame({
  w,
  h,
  className,
  style,
  children,
}: {
  w: number;
  h: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sync = () => el.style.setProperty('--s', String(el.clientWidth / w));
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  return (
    <div ref={ref} data-screen className={clsx("relative w-full overflow-hidden [container-type:inline-size]", className)} style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        // Before hydration the scale comes from the container width (100cqw / w px) in CSS.
        style={{ width: w, height: h, scale: `var(--s, tan(atan2(100cqw, ${w}px)))` }}
      >
        {children}
      </div>
    </div>
  );
}

class Stopped extends Error {}

export type Script = {
  /** Waits `ms`; throws (and so ends the run) once the animation is stopped. */
  wait: (ms: number) => Promise<void>;
  /** Types `text` one character at a time through `set`. */
  type: (set: (value: string) => void, text: string, msPerChar?: number) => Promise<void>;
};

/**
 * Plays an animation script in a loop while `ref` is on screen. It restarts from `reset` each
 * time it comes back into view, pauses in background tabs, and for visitors who prefer reduced
 * motion it skips straight to the finished screen (`finish`).
 */
export function useScript(
  ref: RefObject<HTMLElement | null>,
  run: (s: Script) => Promise<void>,
  { reset, finish, loopDelay = 2200 }: { reset: () => void; finish: () => void; loopDelay?: number },
) {
  const fns = useRef({ run, reset, finish });
  useEffect(() => {
    fns.current = { run, reset, finish };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fns.current.finish();
      return;
    }

    let token = 0;
    const timers = new Set<number>();
    const stop = () => {
      token++;
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
    const start = async () => {
      stop();
      const mine = token;
      const alive = () => mine === token;
      const wait = (ms: number) =>
        new Promise<void>((resolve, reject) => {
          if (!alive()) return reject(new Stopped());
          const id = window.setTimeout(() => {
            timers.delete(id);
            if (alive()) resolve();
            else reject(new Stopped());
          }, ms);
          timers.add(id);
        });
      const type = async (set: (v: string) => void, text: string, msPerChar = 42) => {
        for (let i = 1; i <= text.length; i++) {
          set(text.slice(0, i));
          await wait(msPerChar);
        }
      };
      try {
        while (alive()) {
          fns.current.reset();
          await wait(500);
          await fns.current.run({ wait, type });
          await wait(loopDelay);
        }
      } catch (e) {
        if (!(e instanceof Stopped)) throw e;
      }
    };

    let inView = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          inView = true;
          if (!document.hidden) start();
        } else if (!entry.isIntersecting && inView) {
          inView = false;
          stop();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref, loopDelay]);
}

export type CursorState = { x: number; y: number; down: boolean; shown: boolean };
export const CURSOR_HIDDEN: CursorState = { x: 0, y: 0, down: false, shown: false };

/** Mouse pointer that glides between points (design px) and shows a click pulse. */
export function Cursor({ state, size = 26, ms = 650 }: { state: CursorState; size?: number; ms?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-50"
      style={{
        transform: `translate(${state.x}px, ${state.y}px)`,
        opacity: state.shown ? 1 : 0,
        transition: `transform ${ms}ms cubic-bezier(.45,.05,.25,1), opacity .3s`,
      }}
    >
      {state.down && (
        <span
          className="absolute rounded-full bg-[#00A97F]/35 motion-safe:animate-ping"
          style={{ width: size * 1.4, height: size * 1.4, left: -size * 0.7, top: -size * 0.7 }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{
          transform: state.down ? 'scale(.86)' : 'scale(1)',
          transformOrigin: '4px 3px',
          transition: 'transform .12s',
          filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.28))',
        }}
      >
        <path d="M4 3l7.2 18 2.5-7.3L21 11.2z" fill="#18181B" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Blinking text caret for fields being typed into. */
export function Caret({ on = true, className }: { on?: boolean; className?: string }) {
  if (!on) return null;
  return <span aria-hidden className={clsx('ml-px inline-block w-[1.5px] translate-y-[2px] bg-current align-baseline motion-safe:animate-[caret_1s_steps(1)_infinite]', className)} style={{ height: '1.05em' }} />;
}

/** Spinner for buttons that are "working". */
export function Spinner({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={clsx('inline-block rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin', className)}
      style={{ width: size, height: size }}
    />
  );
}

/** Helper for scripts: move the cursor, then click. */
export async function clickAt(
  s: Script,
  set: (c: CursorState) => void,
  x: number,
  y: number,
  { travel = 700, hold = 160 }: { travel?: number; hold?: number } = {},
) {
  set({ x, y, down: false, shown: true });
  await s.wait(travel);
  set({ x, y, down: true, shown: true });
  await s.wait(hold);
  set({ x, y, down: false, shown: true });
}

/**
 * Centre of the element marked `data-t="<id>"` inside a ScaleFrame, in design px of that frame.
 * Scripts use it to aim the cursor at real elements instead of hard-coded coordinates.
 */
export function at(root: HTMLElement | null, id: string, dx = 0, dy = 0): { x: number; y: number } {
  const frame = root?.matches('[data-screen]') ? root : root?.querySelector<HTMLElement>('[data-screen]');
  const inner = frame?.firstElementChild as HTMLElement | null;
  const el = frame?.querySelector<HTMLElement>(`[data-t="${id}"]`);
  if (!frame || !inner || !el) return { x: 0, y: 0 };
  const f = inner.getBoundingClientRect();
  const w = inner.offsetWidth || 1;
  const s = f.width / w;
  const r = el.getBoundingClientRect();
  return { x: (r.left + r.width / 2 - f.left) / s + dx, y: (r.top + r.height / 2 - f.top) / s + dy };
}

/** Move the cursor to the element `id` (see `at`) and click it. */
export async function clickOn(s: Script, root: HTMLElement | null, set: (c: CursorState) => void, id: string, opts?: { travel?: number; hold?: number; dx?: number; dy?: number }) {
  const p = at(root, id, opts?.dx, opts?.dy);
  await clickAt(s, set, p.x, p.y, opts);
}

