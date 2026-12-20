import FitScreen from '@/app/features/_screens/FitScreen';

/* Hero visual: the new Taskip app (app.taskip.net), animated, inside the page's original
   16:9 hero frame. Screen: projectShared. */
export default function ClientPortalHeroMockup() {
  return (
    <div className="mx-auto flex max-w-[980px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left" style={{ aspectRatio: '16 / 9' }}>
      <FitScreen id="projectShared" />
    </div>
  );
}
