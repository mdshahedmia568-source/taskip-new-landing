'use client';

import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { useState, type ReactNode } from 'react';
import { Container, HRule } from '../../_ui/layout';
import SegmentedTabs from '../../_ui/SegmentedTabs';
import FlutedBackground from '../../_ui/FlutedBackground';
import { HERO } from '../../_content/home';
import TaspiComposition from './taspi/TaspiComposition';

/* The Taspi tab is the Figma composition, animated; the other two tabs reuse the live site's animated mockups. */
const DashboardMockup = dynamic(() => import('../../_components/DashboardMockup'), { ssr: false });
const WorkflowMockup = dynamic(() => import('../../_components/WorkflowMockup'), { ssr: false });

function MockupFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative px-4 py-8 sm:px-10 sm:py-12 lg:px-[150px] lg:py-[60px]">
      <div className="overflow-hidden rounded-[15px] border-[10px] border-white/35 bg-white shadow-[12.8px_6.4px_39px_rgba(0,80,47,0.24)] sm:border-[16px]">
        {children}
      </div>
    </div>
  );
}

/** Tab strip + product preview under the hero copy. */
export default function HeroPreview() {
  const [tab, setTab] = useState(HERO.tabs[0].id);

  return (
    <>
      <HRule />
      <Container>
        <div className="bg-white">
          <SegmentedTabs
            tabs={HERO.tabs}
            value={tab}
            onChange={setTab}
            label="Product views"
            idPrefix="hero"
            className="pt-4 pb-[18px]"
          />
        </div>
      </Container>
      <HRule />
      <Container>
        <div
          id="hero-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${tab}`}
          className={clsx('relative overflow-hidden bg-white')}
        >
          <FlutedBackground />
          <div className="relative">
            {tab === 'taspi' && <TaspiComposition />}
            {tab === 'platform' && (
              <MockupFrame>
                <DashboardMockup />
              </MockupFrame>
            )}
            {tab === 'workflow' && (
              <MockupFrame>
                <WorkflowMockup />
              </MockupFrame>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
