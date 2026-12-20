import FitScreen from '@/app/features/_screens/FitScreen';

/* Hero visual: the new Taskip app (app.taskip.net), animated, inside the page's original
   16:9 hero frame. Screen: list:profit. */
export default function ProjectProfitabilityHeroMockup() {
  return (
    <div className="mx-auto max-w-[980px]">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white text-left" style={{ aspectRatio: '16 / 9' }}>
        <FitScreen id="list:profit" />
      </div>
      <p className="mt-3 text-center text-[12.5px] text-gray-400">Illustrative mockup with sample figures. Your own projects, rates and currencies will differ.</p>
    </div>
  );
}
