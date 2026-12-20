import { PageFrame } from '@/app/(homepage)/_ui/layout';
import HomeNavbar from '@/app/(homepage)/_sections/navbar/HomeNavbar';
import HomeFooter from '@/app/(homepage)/_sections/footer/HomeFooter';

/* Feature pages share the homepage's frame, navbar and footer. The footer's CTA card
   carries the same "Transform your workflow" copy that closed these pages on taskip.net. */
export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageFrame>
      <HomeNavbar />
      {children}
      <HomeFooter />
    </PageFrame>
  );
}
