import Screen from './Screen';
import { screenRatio, type ScreenId } from './meta';

/*
 * Shows one screen of the new app inside a frame whose size the page already fixes (the
 * feature heroes' 16:9 box). The screen keeps its own proportions and is scaled to fit,
 * centred, on the app's canvas colour. Pure CSS (container units), so it fits from the
 * first paint with no layout shift.
 */
export default function FitScreen({ id, bg = '#F4F3F0' }: { id: ScreenId; bg?: string }) {
  const r = screenRatio(id);
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden [container-type:size]" style={{ backgroundColor: bg }}>
      <div style={{ width: `min(100cqw, calc(100cqh * ${r}))` }}>
        <Screen id={id} />
      </div>
    </div>
  );
}
