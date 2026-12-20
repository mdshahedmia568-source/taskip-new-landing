import FitScreen from '@/app/features/_screens/FitScreen';

/* Taspi hero visual: the new app's Taspi scene, animated, in the original 580px-tall box. */
export default function TaspiMockup() {
  return (
    <div className="relative overflow-hidden bg-white" style={{ height: 580 }}>
      <FitScreen id="taspi" />
    </div>
  );
}
