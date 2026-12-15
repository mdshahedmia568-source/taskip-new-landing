'use client';

import { ArrowLeft, Check, Clock, Eye, FileSignature, Keyboard, Maximize, Minus, MoreHorizontal, Pencil, Plus, Search, Send, UserRound, Users, X } from 'lucide-react';
import { Spinner } from '../kit';
import { Avatar, Btn, T, rise } from './ui';

/* Document editor of the redesigned app with the Share dialog and a signer status card. */

export type AgreementState = {
  sharePressed: boolean;
  dialog: boolean;
  picked: boolean;
  sign: boolean; // "Request signature" toggle
  sendPressed: boolean;
  sent: boolean;
  viewed: boolean;
  signing: boolean; // signature being drawn
  signed: boolean;
};
export const AGR_START: AgreementState = { sharePressed: false, dialog: false, picked: false, sign: false, sendPressed: false, sent: false, viewed: false, signing: false, signed: false };
export const AGR_DONE: AgreementState = { ...AGR_START, sent: true, viewed: true, signing: true, signed: true };

/* Hand-drawn signatures (viewBox 200 x 60). */
const SIG_ALEX = 'M8 42 C 18 14, 26 12, 24 38 S 36 20, 44 34 S 58 40, 62 22 C 64 40, 74 40, 80 28 S 96 18, 100 36 C 110 30, 120 24, 134 30 S 160 34, 184 22';
const SIG_OLIVIA = 'M10 36 C 8 18, 30 10, 34 28 S 18 50, 14 36 C 30 30, 40 18, 44 36 S 54 30, 58 22 C 60 40, 66 40, 72 26 S 82 36, 88 30 S 100 14, 102 36 C 112 26, 124 32, 132 26 S 150 22, 172 30 C 178 32, 186 28, 192 24';

function Signature({ d, on, ms = 1400 }: { d: string; on: boolean; ms?: number }) {
  return (
    <svg viewBox="0 0 200 60" className="h-[46px] w-[170px]" fill="none">
      <path d={d} stroke="#1E3A8A" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset ${ms}ms ease-in-out` }} />
    </svg>
  );
}

/** `docLeft` pins the page to the left and `docShift` scrolls it up (used by still pictures). */
export default function DocumentPage({ s, docLeft, docShift = 0 }: { s: AgreementState; docLeft?: number; docShift?: number }) {
  const olivia = s.signed ? { t: 'Signed', bg: T.greenSoft, fg: '#15803D' } : s.viewed ? { t: 'Viewed', bg: '#E3ECFD', fg: T.blue } : s.sent ? { t: 'Waiting', bg: T.amberSoft, fg: '#B45309' } : { t: 'Not sent', bg: T.soft, fg: T.muted };
  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Toolbar */}
      <div className="flex h-[48px] shrink-0 items-center gap-[10px] border-b px-[20px]" style={{ borderColor: T.line }}>
        <ArrowLeft className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
        <span className="text-[14px] font-medium" style={{ color: T.text }}>
          SOW: E-commerce Build · Meadowlane
        </span>
        <span className="ml-auto flex items-center gap-[10px] text-[12.5px]" style={{ color: T.muted }}>
          <Minus className="size-[13px]" strokeWidth={1.8} />
          <span className="rounded-[5px] border px-[6px] py-[2px]" style={{ borderColor: T.line }}>
            100%
          </span>
          <Plus className="size-[13px]" strokeWidth={1.8} />
          <span>2p</span>
          <Maximize className="size-[13px]" strokeWidth={1.8} />
          <Keyboard className="size-[14px]" strokeWidth={1.8} />
        </span>
        <Btn t="share" h={32} pressed={s.sharePressed} style={{ fontSize: 12.5, paddingInline: 10 }}>
          <UserRound className="size-[13px]" strokeWidth={1.8} /> Share
        </Btn>
        <Btn kind="primary" h={32} style={{ fontSize: 12.5, paddingInline: 10 }}>
          <Pencil className="size-[12px]" strokeWidth={1.8} /> Save
        </Btn>
        <Btn h={32} style={{ paddingInline: 8 }}>
          <MoreHorizontal className="size-[14px]" strokeWidth={1.8} />
        </Btn>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: '#EFEEEA' }}>
        {/* Page */}
        <div
          className={docLeft === undefined ? 'absolute top-[22px] left-1/2 w-[660px] -translate-x-[58%] px-[56px] pt-[44px] pb-[40px]' : 'absolute top-[22px] w-[660px] px-[56px] pt-[44px] pb-[40px]'}
          style={{ background: '#FBFAF8', boxShadow: '0 1px 4px rgba(0,0,0,.08)', ...(docLeft === undefined ? {} : { left: docLeft, transform: `translateY(${-docShift}px)` }) }}
        >
          <p className="text-[23px] leading-[1.25] font-bold">E-commerce Build: Statement of Work</p>
          <p className="mt-[4px] text-[12.5px]" style={{ color: T.muted }}>
            Brightline Studio × Meadowlane Wellness · 15 Dec 2026
          </p>
          <p className="mt-[16px] text-[16px] font-bold">Project Summary</p>
          <p className="mt-[6px] text-[13px] leading-[1.65]" style={{ color: T.text }}>
            Brightline Studio will design and build a Shopify store for Meadowlane Wellness, migrate 140 products and connect Stripe and PayPal checkout.
          </p>
          <p className="mt-[14px] text-[16px] font-bold">Scope & Deliverables</p>
          <ul className="mt-[6px] flex flex-col gap-[4px] pl-[18px] text-[13px] leading-[1.55]" style={{ color: T.text, listStyle: 'disc' }}>
            <li>Custom theme with 12 page templates</li>
            <li>Product migration and collection setup</li>
            <li>Payment gateway integration and order emails</li>
            <li>Two revision rounds and launch support</li>
          </ul>
          <p className="mt-[14px] text-[16px] font-bold">Timeline & Fees</p>
          <div className="mt-[8px] grid grid-cols-3 overflow-hidden rounded-[4px] border text-[12.5px]" style={{ borderColor: T.line }}>
            {['Milestone', 'Due', 'Fee', 'Design approval', '05 Jan 2027', '$4,200', 'Store launch', '02 Feb 2027', '$5,550'].map((c, i) => (
              <span key={i} className="border-b px-[10px] py-[6px]" style={{ borderColor: T.line, background: i < 3 ? T.soft : undefined, fontWeight: i < 3 ? 600 : 400 }}>
                {c}
              </span>
            ))}
          </div>
          <div className="mt-[22px] grid grid-cols-2 gap-[28px]">
            <div>
              <div className="h-[50px] border-b" style={{ borderColor: '#BDB8B0' }}>
                <Signature d={SIG_ALEX} on ms={0} />
              </div>
              <p className="mt-[6px] text-[12.5px] font-semibold">Alex Rivera</p>
              <p className="text-[11.5px]" style={{ color: T.muted }}>
                Brightline Studio · Signed 15 Dec
              </p>
            </div>
            <div className="relative">
              <div className="relative h-[50px] border-b" style={{ borderColor: s.signed || s.signing ? '#BDB8B0' : T.blueHi }}>
                {!s.signing && !s.signed && (
                  <span className="absolute bottom-[6px] left-0 flex items-center gap-[5px] rounded-[4px] px-[6px] py-[2px] text-[11.5px] font-medium" style={{ background: s.sent ? T.amberSoft : T.blueSoft, color: s.sent ? '#B45309' : T.blue }}>
                    <FileSignature className="size-[12px]" strokeWidth={1.8} /> {s.sent ? 'Waiting for signature' : 'Sign here'}
                  </span>
                )}
                {(s.signing || s.signed) && <Signature d={SIG_OLIVIA} on={s.signing || s.signed} />}
              </div>
              <p className="mt-[6px] text-[12.5px] font-semibold">Olivia Brooks</p>
              <p className="text-[11.5px]" style={{ color: T.muted }}>
                Meadowlane Wellness{s.signed ? ' · Signed just now' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Signers card */}
        <div className="absolute top-[22px] right-[22px] w-[270px] rounded-[8px] border bg-white p-[14px]" style={{ borderColor: T.line, boxShadow: '0 1px 2px rgba(0,0,0,.05)' }}>
          <p className="flex items-center text-[13.5px] font-semibold">
            Signatures
            <span className="ml-auto rounded-[5px] px-[6px] py-[1px] text-[11px] font-medium transition-colors duration-500" style={s.signed ? { background: T.greenSoft, color: '#15803D' } : { background: T.soft, color: T.muted }}>
              {s.signed ? 'Completed' : s.sent ? '1 of 2 signed' : 'Draft'}
            </span>
          </p>
          <div className="mt-[10px] flex flex-col gap-[10px]">
            {[
              { n: 'Alex Rivera', r: 'Brightline Studio', l: 'A', bg: '#DBF7E8', fg: '#15803D', st: { t: 'Signed', bg: T.greenSoft, fg: '#15803D' } },
              { n: 'Olivia Brooks', r: 'Client', l: 'O', bg: '#FFE9E4', fg: '#C2410C', st: olivia },
            ].map((p) => (
              <div key={p.n} className="flex items-center gap-[9px]">
                <Avatar l={p.l} size={28} bg={p.bg} fg={p.fg} />
                <div className="min-w-0 leading-tight">
                  <p className="text-[12.5px] font-medium">{p.n}</p>
                  <p className="text-[11px]" style={{ color: T.muted }}>
                    {p.r}
                  </p>
                </div>
                <span className="ml-auto flex items-center gap-[4px] rounded-[5px] px-[6px] py-[2px] text-[11px] font-medium transition-colors duration-500" style={{ background: p.st.bg, color: p.st.fg }}>
                  {p.st.t === 'Signed' && <Check className="size-[10px]" strokeWidth={3} />}
                  {p.st.t === 'Viewed' && <Eye className="size-[10px]" strokeWidth={2.2} />}
                  {p.st.t === 'Waiting' && <Clock className="size-[10px]" strokeWidth={2.2} />}
                  {p.st.t}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-[12px] border-t pt-[10px] text-[11.5px]" style={{ borderColor: T.line, color: T.muted }}>
            {[
              { on: s.sent, t: 'Sent to olivia@meadowlane.co' },
              { on: s.viewed, t: 'Opened by Olivia · Toronto' },
              { on: s.signed, t: 'Signed · audit trail saved' },
            ].map((e) => (
              <p key={e.t} className="flex items-center gap-[7px] py-[3px]" style={rise(e.on, 6, 350)}>
                <span className="size-[6px] rounded-full" style={{ background: T.green }} />
                {e.t}
              </p>
            ))}
          </div>
        </div>

        {/* Share dialog */}
        <div className="absolute inset-0 transition-opacity duration-300" style={{ background: 'rgba(30,27,22,.28)', opacity: s.dialog ? 1 : 0 }} />
        <div
          className="absolute top-[70px] left-1/2 w-[470px] rounded-[12px] bg-white p-[20px]"
          style={{ boxShadow: '0 24px 60px rgba(30,27,22,.25)', opacity: s.dialog ? 1 : 0, transform: `translateX(-50%) ${s.dialog ? 'scale(1)' : 'scale(.95)'}`, transition: 'opacity .3s ease, transform .3s ease' }}
        >
          <p className="flex items-center text-[17px] font-semibold">
            Share Document
            <X className="ml-auto size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </p>
          <p className="mt-[3px] text-[12.5px]" style={{ color: T.muted }}>
            Invite people to view, comment or sign.
          </p>
          <div className="mt-[14px] flex rounded-[7px] p-[3px] text-[12.5px] font-medium" style={{ background: T.soft }}>
            {['Team Member', 'Contacts', 'Team'].map((t) => (
              <span key={t} className="flex-1 rounded-[5px] py-[6px] text-center" style={t === 'Contacts' ? { background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.06)' } : { color: T.muted }}>
                {t}
              </span>
            ))}
          </div>
          <div className="mt-[12px] flex h-[36px] items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
            <Search className="size-[13px]" strokeWidth={1.8} /> Search contacts
          </div>
          <div className="mt-[8px] flex flex-col gap-[4px]">
            {[
              { n: 'Olivia Brooks', e: 'olivia@meadowlane.co', l: 'O', bg: '#FFE9E4', fg: '#C2410C', pick: true },
              { n: 'Nathan Hall', e: 'nathan.hall@goodwell.com', l: 'N', bg: '#F1ECFE', fg: '#6D28D9' },
            ].map((p) => {
              const on = p.pick && s.picked;
              return (
                <div key={p.n} data-t={p.pick ? 'pick' : undefined} className="flex items-center gap-[10px] rounded-[7px] px-[8px] py-[7px] transition-colors duration-300" style={{ background: on ? T.blueSoft : undefined }}>
                  <Avatar l={p.l} size={28} bg={p.bg} fg={p.fg} />
                  <div className="leading-tight">
                    <p className="text-[13px] font-medium">{p.n}</p>
                    <p className="text-[11.5px]" style={{ color: T.muted }}>
                      {p.e}
                    </p>
                  </div>
                  <span className="ml-auto flex size-[16px] items-center justify-center rounded-[4px] border transition-colors" style={on ? { background: T.blueHi, borderColor: T.blueHi, color: '#fff' } : { borderColor: '#CFCBC4' }}>
                    {on && <Check className="size-[11px]" strokeWidth={3} />}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-[10px] flex items-center gap-[10px] rounded-[8px] border px-[12px] py-[10px]" style={{ borderColor: T.line }}>
            <FileSignature className="size-[16px]" style={{ color: T.blue }} strokeWidth={1.8} />
            <div className="leading-tight">
              <p className="text-[13px] font-medium">Request signature</p>
              <p className="text-[11.5px]" style={{ color: T.muted }}>
                Olivia signs online, no account needed
              </p>
            </div>
            <span data-t="toggle" className="ml-auto h-[20px] w-[36px] rounded-full p-[2px] transition-colors duration-300" style={{ background: s.sign ? T.blueHi : '#D9D6CF' }}>
              <span className="block size-[16px] rounded-full bg-white transition-transform duration-300" style={{ transform: s.sign ? 'translateX(16px)' : 'none' }} />
            </span>
          </div>
          <div className="mt-[16px] flex justify-end gap-[8px]">
            <Btn>Cancel</Btn>
            <Btn t="send-sign" kind="primary" pressed={s.sendPressed}>
              {s.sendPressed ? <Spinner size={13} /> : <Send className="size-[13px]" strokeWidth={2} />} Send for signature
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Users };
