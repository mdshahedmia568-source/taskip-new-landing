import { PageFrame } from '@/app/(homepage)/_ui/layout';
import HomeNavbar from '@/app/(homepage)/_sections/navbar/HomeNavbar';
import HomeFooter from '@/app/(homepage)/_sections/footer/HomeFooter';

/* Client portal niche pages share the homepage's frame, navbar and footer, like the feature pages. */
export default function ClientPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageFrame>
      <HomeNavbar />
      {children}
      <HomeFooter />
    </PageFrame>
  );
}
