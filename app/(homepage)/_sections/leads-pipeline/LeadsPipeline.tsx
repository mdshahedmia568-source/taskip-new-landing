import Image from 'next/image';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { LEADS, LINKS } from '../../_content/home';
import Screen from '../../../features/_screens/Screen';
import { screenRatio } from '../../../features/_screens/meta';
import LeadTimelineScreen from './screens/LeadTimelineScreen';

const A = ASSETS.leads;

function CardText({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-[317px] flex-col gap-2">
      <h3 className="text-[20px] leading-[1.3] font-medium text-black">{title}</h3>
      <div className="text-[16px] leading-[1.7] text-home-600">{children}</div>
    </div>
  );
}

/** "Bring your Leads into Taskip…" with Capture / Pipeline / Close cards, each an animated product screen. */
export default function LeadsPipeline() {
  return (
    <section className="pt-16 xl:pt-[140px]">
      <Container>
        <Reveal className="flex max-w-[865px] flex-col items-start gap-6">
          <SectionHeading title={LEADS.title} titleClassName="max-w-[771px]" />
          <PillButton href={LINKS.register} arrow external>
            {LEADS.cta}
          </PillButton>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6 xl:mt-[72px] xl:gap-8">
          <div className="flex flex-col gap-6 xl:flex-row">
            {/* Capture Your Leads */}
            <Reveal className="flex flex-col gap-3 rounded-xl bg-[linear-gradient(179.28deg,rgba(241,241,241,0.58)_0.84%,rgba(0,178,137,0.58)_112.04%)] p-5 sm:p-8 xl:h-[562px] xl:basis-[57.6%] xl:pb-[35px] wide:pr-[104px]">
              <CardText title={LEADS.capture.title}>
                <p>{LEADS.capture.text}</p>
              </CardText>
              {/* The live app's Contacts page, the same screen as on the Lead Management page */}
              <div className="w-full max-w-[624px] overflow-hidden rounded-2xl bg-[#F9F8F6] [filter:drop-shadow(0_4px_11px_rgba(0,0,0,0.1))]" style={{ aspectRatio: String(screenRatio('leadCapture')) }}>
                <Screen id="leadCapture" />
              </div>
            </Reveal>

            {/* Manage Your Pipeline */}
            <Reveal delay={100} className="relative flex min-h-[420px] flex-col overflow-hidden rounded-xl bg-linear-to-b from-[rgba(241,241,241,0.58)] to-[rgba(240,201,168,0.58)] p-5 sm:p-8 xl:h-[562px] xl:basis-[40.6%]">
              <Image src={A.pipelineRays} alt="" aria-hidden width={560} height={370} className="pointer-events-none absolute top-[203px] left-1/2 h-[370px] w-[560px] max-w-none -translate-x-1/2" />
              <div className="relative">
                <CardText title={LEADS.pipeline.title}>
                  {LEADS.pipeline.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </CardText>
              </div>
              {/* The live app's Deals board, the same screen as on the Sales Pipeline page. On desktop it is sized
                  by height to fill the card down to its bottom padding and runs off the right edge. */}
              <div
                className="relative mt-6 w-full max-w-[472px] overflow-hidden rounded-2xl bg-[#F9F8F6] shadow-[0_4px_22px_rgba(0,0,0,0.1)] xl:absolute xl:top-[154px] xl:left-8 xl:mt-0 xl:h-[376px] xl:w-auto xl:max-w-none"
                style={{ aspectRatio: String(screenRatio('deals')) }}
              >
                <Screen id="deals" />
              </div>
            </Reveal>
          </div>

          {/* Close More Clients */}
          <Reveal className="rounded-xl bg-home-shade p-5 sm:p-8 xl:h-[742px]">
            <CardText title={LEADS.close.title}>
              <p>{LEADS.close.text}</p>
            </CardText>
            <div className="relative mt-6 max-w-[1215px]">
              <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
                {/* Orange glow on the left, teal on the right, both reaching out equally far; sized relative to the screen so it scales with the card */}
                <Image src={A.glowLeft} alt="" width={686} height={547} className="absolute max-w-none" style={{ left: '-2.8%', top: '-7.1%', width: '56.5%', height: '97.2%' }} />
                <Image src={A.glowRight} alt="" width={686} height={547} className="absolute max-w-none -scale-y-100 rotate-180" style={{ left: '46.3%', top: '-7.1%', width: '56.5%', height: '97.2%' }} />
              </div>
              <div className="relative overflow-hidden rounded-xl shadow-[0_4px_22px_rgba(0,0,0,0.1)]">
                <LeadTimelineScreen />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
