import FitScreen from '@/app/features/_screens/FitScreen';

/* Hero visual: the new Taskip app (app.taskip.net), animated, inside the page's original
   16:9 hero frame. Screen: inbox:discussion. */
export default function TeamChatHeroMockup() {
  return (
    <div className="mx-auto max-w-[980px] overflow-hidden rounded-2xl border border-gray-200 bg-white text-left" style={{ aspectRatio: '16 / 9' }}>
      <FitScreen id="inbox:discussion" />
    </div>
  );
}
