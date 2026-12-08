'use client';

import { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  ChevronDown,
  CircleCheck,
  Image as ImageIcon,
  Images,
  Italic,
  Link,
  List,
  ListOrdered,
  Maximize,
  Sparkles,
  Strikethrough,
  Unlink,
  WrapText,
} from 'lucide-react';
import { B, C, Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickAt, useScript, type CursorState } from '../../../_mockups/kit';

/*
 * "Publish Services": the Figma Create Services form, animated. The section window shows the
 * part of the 1440x1080 screen from (336, 80), 953 x 737 design px, so everything below is laid
 * out in page coordinates and shifted by that offset.
 */

const VIEW = { x: 335.6, y: 79.6, w: 953, h: 737 };
const NAME = 'Website Redesign Package';
const DESC = 'A complete website redesign with responsive pages, on-page SEO and an interactive prototype for review.';

type State = {
  focus: '' | 'name' | 'desc' | 'price';
  name: string;
  desc: string;
  price: string;
  upload: number; // -1 none, 0..100 uploading, 101 done
  scroll: number;
  save: 'idle' | 'busy';
  step: 1 | 2;
  toast: boolean;
};

const START: State = { focus: '', name: '', desc: '', price: '', upload: -1, scroll: 0, save: 'idle', step: 1, toast: false };

const TOOLS = [
  [Bold, Strikethrough, Italic],
  [List, ListOrdered],
  [AlignLeft, AlignCenter, AlignRight, AlignJustify],
  [Link, Unlink, ImageIcon],
  [WrapText],
  [Maximize, Sparkles],
];

function Input({ x, y, w, focus, value, placeholder, chevron }: { x: number; y: number; w: number; focus?: boolean; value: string; placeholder: string; chevron?: boolean }) {
  return (
    <B
      x={x}
      y={y}
      w={w}
      h={40}
      className="flex items-center justify-between rounded-[6px] border bg-white px-[12px] text-[15px] transition-shadow duration-200"
      style={{ borderColor: focus ? C.green : C.line, boxShadow: focus ? `0 0 0 3px ${C.green}26` : undefined }}
    >
      <span style={{ color: value ? C.ink : C.faint }}>
        {value || placeholder}
        <Caret on={!!focus} />
      </span>
      {chevron && <ChevronDown className="size-[17px]" style={{ color: C.text }} strokeWidth={1.6} />}
    </B>
  );
}

export default function CreateServiceScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(START);
  const [cursor, setCursor] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));
  // Cursor positions are given in page px; the frame shows the page from VIEW.x / VIEW.y.
  const at = (c: CursorState) => setCursor({ ...c, x: c.x - VIEW.x, y: c.y - VIEW.y });

  useScript(
    ref,
    async (sc) => {
      at({ x: 900, y: 300, down: false, shown: true });
      await sc.wait(400);
      await clickAt(sc, at, 640, 350);
      set({ focus: 'name' });
      await sc.type((v) => set({ name: v }), NAME, 45);
      await clickAt(sc, at, 640, 480, { travel: 550 });
      set({ focus: 'desc' });
      await sc.type((v) => set({ desc: v }), DESC, 22);
      await clickAt(sc, at, 960, 674, { travel: 650 });
      set({ focus: 'price' });
      await sc.type((v) => set({ price: v }), '1,500', 90);
      set({ focus: '' });
      // Cover image
      await clickAt(sc, at, 888, 840, { travel: 650 });
      setCursor((c) => ({ ...c, shown: false }));
      for (let p = 0; p <= 100; p += 10) {
        set({ upload: p });
        await sc.wait(90);
      }
      set({ upload: 101 });
      await sc.wait(600);
      // Save & Continue
      set({ scroll: 240 });
      await sc.wait(900);
      await clickAt(sc, at, 1099, 1000 - 240);
      set({ save: 'busy' });
      await sc.wait(900);
      setCursor((c) => ({ ...c, shown: false }));
      set({ save: 'idle', scroll: 0, step: 2, toast: true });
      await sc.wait(3000);
      set({ toast: false });
    },
    { reset: () => (setS(START), setCursor(CURSOR_HIDDEN)), finish: () => (setS(START), setCursor(CURSOR_HIDDEN)) },
  );

  const done1 = s.step === 2;

  return (
    <div ref={ref}>
      <ScaleFrame w={VIEW.w} h={VIEW.h} className="bg-white">
        <div className="absolute inset-0 overflow-hidden bg-white text-left" style={{ color: C.ink }}>
          <div
            className="absolute top-0 left-0"
            style={{
              width: 1440,
              height: 1080,
              transform: `translate(${-VIEW.x}px, ${-VIEW.y - s.scroll}px)`,
              transition: 'transform .8s cubic-bezier(.45,.05,.25,1)',
            }}
          >
            <B x={256} y={92} w={1110} className="text-center text-[22px] leading-[30px] font-semibold">
              Create Services
            </B>

            {/* Stepper */}
            <B x={525} y={157.5} w={274} h={1} style={{ background: C.line }} />
            <B x={525} y={157.5} w={274} h={1.5} className="origin-left transition-transform duration-700" style={{ background: C.green, transform: `scaleX(${done1 ? 1 : 0})` }} />
            <B x={823} y={157.5} w={274} h={1} style={{ background: C.line }} />
            <B x={501} y={146} w={24} h={24} className="flex items-center justify-center rounded-full" style={{ background: C.green }}>
              {done1 && <Check className="size-[14px] text-white" strokeWidth={3} />}
            </B>
            <B
              x={799}
              y={146}
              w={24}
              h={24}
              className="rounded-full border-2 bg-white transition-colors duration-500"
              style={{ borderColor: C.green, background: done1 ? C.green : '#fff', boxShadow: done1 ? `0 0 0 5px ${C.green}22` : undefined }}
            />
            <B x={1097} y={146} w={24} h={24} className="rounded-full" style={{ background: '#F1F1F2' }} />

            {/* Form card */}
            <B x={436} y={194} w={750} h={762} className="rounded-[16px] border bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]" style={{ borderColor: C.line }} />
            <B x={476} y={234} className="text-[17px] leading-[24px] font-semibold">
              Add Service
            </B>
            <B x={476} y={264} className="text-[15px] leading-[20px]" style={{ color: C.muted }}>
              Turn your ideas into ready-to-use services
            </B>
            <B x={476} y={304} className="text-[15px] leading-[20px] font-medium">
              Service Name
            </B>
            <Input x={476} y={330} w={670} focus={s.focus === 'name'} value={s.name} placeholder="Enter service name" />

            <B x={476} y={383} className="text-[15px] leading-[20px] font-medium">
              Service Description
            </B>
            <B x={476} y={407} w={670} h={123} className="rounded-[6px] border transition-shadow duration-200" style={{ borderColor: s.focus === 'desc' ? C.green : C.line, boxShadow: s.focus === 'desc' ? `0 0 0 3px ${C.green}26` : undefined }}>
              <div className="flex h-[43px] items-center gap-[12px] rounded-t-[6px] border-b px-[13px]" style={{ background: C.soft, borderColor: C.line }}>
                {TOOLS.map((group, gi) => (
                  <span key={gi} className="flex items-center gap-[12px]">
                    {gi > 0 && <span className="mr-[3px] h-[18px] w-px" style={{ background: '#D4D4D8' }} />}
                    {group.map((Icon, i) => (
                      <Icon key={i} className="size-[16px]" style={{ color: Icon === Sparkles ? C.green : C.text }} strokeWidth={1.6} />
                    ))}
                  </span>
                ))}
              </div>
              <p className="px-[12px] pt-[14px] text-[15px] leading-[22px]" style={{ color: s.desc ? C.ink : C.faint }}>
                {s.desc || 'Write description'}
                <Caret on={s.focus === 'desc'} />
              </p>
            </B>

            <B x={476} y={546} className="text-[15px] leading-[20px] font-medium">
              Service Type
            </B>
            <Input x={476} y={572} w={670} value="One-Time" placeholder="" chevron />
            <B x={476} y={628} className="text-[15px] leading-[20px] font-medium">
              Currency
            </B>
            <Input x={476} y={654} w={327} value="$USD" placeholder="" chevron />
            <B x={819} y={628} className="text-[15px] leading-[20px] font-medium">
              Service Price
            </B>
            <Input x={819} y={654} w={327} focus={s.focus === 'price'} value={s.price} placeholder="Enter price" />

            <B x={476} y={710} className="text-[15px] leading-[20px] font-medium">
              Cover Image
            </B>
            <B x={476} y={736} w={670} h={180} className="rounded-[8px] border border-dashed" style={{ borderColor: '#D4D4D8' }}>
              {/* Empty drop zone */}
              <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300" style={{ opacity: s.upload < 0 ? 1 : 0 }}>
                <Images className="size-[60px]" style={{ color: C.green }} strokeWidth={1.2} />
                <p className="mt-[10px] text-[16px] font-medium">
                  Drop your files here or <span style={{ color: C.green }}>browse</span>
                </p>
                <p className="mt-[2px] text-center text-[13px] leading-[16px]" style={{ color: C.muted }}>
                  Click to upload files &amp; should be under 20 MB
                  <br />
                  Allowed File Types: jpg, jpeg, png, gif, pdf, txt, xls, doc, docx
                </p>
              </div>
              {/* Uploaded file */}
              <div className="absolute inset-0 flex items-center gap-[20px] px-[24px] transition-opacity duration-300" style={{ opacity: s.upload >= 0 ? 1 : 0 }}>
                <span className="relative h-[120px] w-[190px] shrink-0 overflow-hidden rounded-[8px] border" style={{ borderColor: C.line, background: 'linear-gradient(135deg,#E6FBF4,#F4F4F5)' }}>
                  <span className="absolute top-[12px] left-[12px] h-[10px] w-[60px] rounded-full" style={{ background: C.green }} />
                  <span className="absolute top-[34px] left-[12px] h-[8px] w-[140px] rounded-full bg-white" />
                  <span className="absolute top-[48px] left-[12px] h-[8px] w-[110px] rounded-full bg-white" />
                  <span className="absolute right-[12px] bottom-[12px] left-[12px] h-[42px] rounded-[6px] bg-white/80" />
                </span>
                <span className="flex flex-1 flex-col gap-[8px]">
                  <span className="flex items-center justify-between text-[15px] font-medium">
                    cover-image.png
                    {s.upload > 100 ? <CircleCheck className="size-[20px]" style={{ color: C.green }} strokeWidth={1.8} /> : <span className="text-[13px]" style={{ color: C.muted }}>{Math.max(0, s.upload)}%</span>}
                  </span>
                  <span className="h-[6px] overflow-hidden rounded-full" style={{ background: C.soft }}>
                    <span className="block h-full rounded-full transition-[width] duration-100" style={{ width: `${Math.min(100, Math.max(0, s.upload))}%`, background: C.green }} />
                  </span>
                  <span className="text-[13px]" style={{ color: C.muted }}>
                    1.2 MB · {s.upload > 100 ? 'Uploaded' : 'Uploading…'}
                  </span>
                </span>
              </div>
            </B>

            <B x={436} y={980} w={79} h={40} className="flex items-center justify-center rounded-[6px] border bg-white text-[16px] font-medium" style={{ borderColor: C.line }}>
              Cancel
            </B>
            <B
              x={1012}
              y={980}
              w={174}
              h={40}
              className="flex items-center justify-center gap-[8px] rounded-[6px] text-[16px] font-medium text-white"
              style={{ background: C.green, filter: s.save === 'busy' ? 'brightness(.92)' : undefined }}
            >
              {s.save === 'busy' ? (
                <>
                  <Spinner size={16} /> Saving
                </>
              ) : (
                'Save & Continue'
              )}
            </B>
          </div>

          {/* Saved */}
          <div
            className="absolute flex items-center gap-[12px] rounded-[10px] border bg-white py-[12px] pr-[22px] pl-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-500"
            style={{ right: 24, top: 24, borderColor: C.line, opacity: s.toast ? 1 : 0, transform: s.toast ? 'none' : 'translateY(-10px)' }}
          >
            <CircleCheck className="size-[26px]" style={{ color: C.green }} strokeWidth={1.8} />
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Service saved</span>
              <span className="text-[13px]" style={{ color: C.muted }}>
                Next: add pricing packages
              </span>
            </span>
          </div>

          <Cursor state={cursor} size={30} />
        </div>
      </ScaleFrame>
    </div>
  );
}
