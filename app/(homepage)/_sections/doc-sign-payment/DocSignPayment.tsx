'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Abs, Container, HRule, Stage, u } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import SegmentedTabs from '../../_ui/SegmentedTabs';
import FlutedBackground from '../../_ui/FlutedBackground';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import InvoiceScreen from './screens/InvoiceScreen';
import AgreementScreen from './screens/AgreementScreen';
import PaymentScreen from './screens/PaymentScreen';
import { DOCSIGN, LINKS } from '../../_content/home';

/**
 * "Doc & Sign for agreement, send Invoice…". Each tab plays its own animated product screen:
 * the Figma invoice editor, plus agreement signing and client payment in the same style.
 */
export default function DocSignPayment() {
  const [tab, setTab] = useState(DOCSIGN.defaultTab);

  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <Reveal className="flex max-w-[865px] flex-col items-start gap-6">
          <SectionHeading title={DOCSIGN.title} titleClassName="max-w-[771px]" />
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <PillButton href={LINKS.register} arrow external>
              {DOCSIGN.primaryCta}
            </PillButton>
            <PillButton href={LINKS.demo} variant="outline" className="border-black/10 bg-black/[0.03]">
              {DOCSIGN.secondaryCta}
            </PillButton>
          </div>
        </Reveal>
      </Container>

      <div className="mt-12 lg:mt-[72px]">
        <HRule />
        <Container>
          <div className="bg-white">
            <SegmentedTabs tabs={DOCSIGN.tabs} value={tab} onChange={setTab} label="Billing views" idPrefix="docsign" className="pt-4 pb-[18px]" />
          </div>
        </Container>
        <HRule />
        <Container>
          <div id="docsign-panel" role="tabpanel" aria-labelledby={`docsign-tab-${tab}`} className="relative overflow-hidden rounded-xl bg-white">
            <FlutedBackground />
            <div className="relative">
              <Stage w={1320} h={800}>
                <Abs x={90 - 617.88 * 0.055} y={76 - 569.73 * 0.0597} w={617.88 * 1.11} h={569.73 * 1.1194}>
                  <Image src={ASSETS.docsign.glow} alt="" width={686} height={638} className="size-full" />
                </Abs>
                <Abs
                  x={90}
                  y={76}
                  w={1140}
                  h={647}
                  className="border-solid border-white/13 shadow-[0_0_50px_rgba(177,177,177,0.3)]"
                  style={{ borderWidth: u(12), borderRadius: u(12) }}
                >
                  <div className="absolute inset-0 overflow-hidden bg-white" style={{ borderRadius: u(12) }}>
                    {tab === 'agreements' && <AgreementScreen />}
                    {tab === 'invoice' && <InvoiceScreen />}
                    {tab === 'paid' && <PaymentScreen />}
                  </div>
                </Abs>
              </Stage>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
