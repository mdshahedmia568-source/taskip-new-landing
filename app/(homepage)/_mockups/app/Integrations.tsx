'use client';

import Image from 'next/image';
import { ChevronRight, ExternalLink, HardDrive, Mail, Search, Video, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { ASSETS } from '../../_content/assets';
import { Btn, T } from './ui';

/* Settings → Integrations page of the redesigned app (static, used in the "Connects with 20+ tools" section). */

const SETTINGS = [
  { h: 'ACCOUNT', items: ['My Account'] },
  { h: 'WORKSPACE', items: ['Workspace', 'Client Portal', 'Modules', 'Terminology', 'Team and Permissions', 'CRM settings', 'Project Settings', 'Inbox Settings', 'Invoice Settings'] },
  { h: 'INTEGRATIONS & DEVELOPERS', items: ['Integrations', 'API & Webhooks', 'MCP'] },
];

function Tile({ children, bg }: { children: ReactNode; bg: string }) {
  return (
    <span className="flex size-[36px] items-center justify-center overflow-hidden rounded-[8px]" style={{ background: bg }}>
      {children}
    </span>
  );
}

const APPS: { n: string; d: string; logo: ReactNode; on?: string }[] = [
  { n: 'WhatsApp', d: 'Chat with clients from your shared inbox', logo: <Image src={ASSETS.integrations.whatsapp} alt="" width={72} height={72} className="size-[36px] rounded-[8px]" />, on: 'Connected' },
  { n: 'Gmail', d: 'Send and receive email inside Taskip', logo: <Tile bg="#FDECEA"><Mail className="size-[18px]" style={{ color: '#D93025' }} strokeWidth={2} /></Tile>, on: '1 account connected' },
  { n: 'QuickBooks', d: 'Sync invoices, payments and clients', logo: <Image src={ASSETS.hero.tools.quickbooks} alt="" width={72} height={72} className="size-[36px] rounded-[8px]" />, on: 'Connected' },
  { n: 'Zapier Automation Tool', d: 'Connect Taskip to 6,000+ apps', logo: <Image src={ASSETS.integrations.zapier} alt="" width={72} height={72} className="size-[36px] rounded-[8px]" /> },
  { n: 'Google Meet Integration', d: 'Create Meet links for every booking', logo: <Tile bg="#E6F4EA"><Video className="size-[18px]" style={{ color: '#188038' }} strokeWidth={2} /></Tile>, on: 'Connected' },
  { n: 'Xero', d: 'Push invoices and payments to Xero', logo: <Tile bg="#E1F5FB"><span className="text-[15px] font-bold" style={{ color: '#13B5EA' }}>x</span></Tile> },
  { n: 'Zoom Integration', d: 'Meeting links for calls and demos', logo: <Tile bg="#E8F0FE"><Video className="size-[18px]" style={{ color: '#2D8CFF' }} strokeWidth={2} /></Tile> },
  { n: 'Twilio SMS', d: 'Text reminders and two-way SMS', logo: <Tile bg="#FDE8EA"><Phone className="size-[17px]" style={{ color: '#F22F46' }} strokeWidth={2} /></Tile> },
  { n: 'Google Drive', d: 'Attach and share Drive files in projects', logo: <Tile bg="#FEF7E0"><HardDrive className="size-[17px]" style={{ color: '#E37400' }} strokeWidth={2} /></Tile> },
];

export default function IntegrationsPage() {
  return (
    <div className="absolute inset-0 flex">
      <div className="w-[214px] shrink-0 border-r px-[12px] pt-[14px]" style={{ borderColor: T.line }}>
        <p className="px-[4px] text-[16px] font-semibold">Settings</p>
        <div className="mt-[12px] flex h-[34px] items-center gap-[7px] rounded-[6px] border bg-white px-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.muted }}>
          <Search className="size-[13px]" strokeWidth={1.8} /> Search settings
        </div>
        {SETTINGS.map((g) => (
          <div key={g.h} className="mt-[14px]">
            <p className="px-[4px] text-[11px] font-semibold tracking-[.05em]" style={{ color: T.text }}>
              {g.h}
            </p>
            {g.items.map((it) => (
              <p
                key={it}
                className="mt-[2px] flex h-[30px] items-center rounded-[6px] px-[8px] text-[13px]"
                style={it === 'Integrations' ? { background: T.active, color: T.blue, fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,.06)' } : { color: T.text }}
              >
                {it}
                {it !== 'Integrations' && <ChevronRight className="ml-auto size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex h-[46px] items-center gap-[8px] border-b px-[18px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
          Settings <ChevronRight className="size-[13px]" strokeWidth={1.8} /> Integrations & Developers <ChevronRight className="size-[13px]" strokeWidth={1.8} />
          <span style={{ color: T.ink }}>Integrations</span>
        </div>
        <div className="px-[18px] pt-[16px]">
          <p className="text-[22px] font-semibold">Integrations</p>
          <p className="mt-[3px] text-[13px]" style={{ color: T.muted }}>
            Connecting people, technology and the workplace.
          </p>
          <div className="mt-[14px] grid grid-cols-3 gap-[12px] rounded-[8px] border bg-white p-[14px]" style={{ borderColor: T.line }}>
            {APPS.map((a) => (
              <div key={a.n} className="flex flex-col rounded-[8px] border" style={{ borderColor: T.line, background: T.soft }}>
                <div className="px-[14px] pt-[14px] pb-[12px]">
                  {a.logo}
                  <p className="mt-[10px] flex items-center gap-[6px] text-[14.5px] font-semibold">
                    {a.n}
                    <ExternalLink className="size-[12px]" style={{ color: T.blue }} strokeWidth={1.8} />
                  </p>
                  <p className="mt-[3px] text-[12.5px]" style={{ color: T.text }}>
                    {a.d}
                  </p>
                </div>
                <div className="mt-auto flex items-center border-t px-[14px] py-[10px]" style={{ borderColor: T.line }}>
                  <span
                    className="flex items-center gap-[5px] rounded-full border px-[8px] py-[2px] text-[11px] font-medium"
                    style={a.on ? { background: T.greenSoft, borderColor: '#BBE5C8', color: '#15803D' } : { background: '#fff', borderColor: T.line, color: T.muted }}
                  >
                    <span className="size-[6px] rounded-full border" style={a.on ? { background: T.green, borderColor: T.green } : { borderColor: T.muted }} />
                    {a.on ?? 'Not connected'}
                  </span>
                  {a.on ? (
                    <Btn h={30} className="ml-auto" style={{ fontSize: 12.5, paddingInline: 12 }}>
                      Manage
                    </Btn>
                  ) : (
                    <Btn kind="primary" h={30} className="ml-auto" style={{ fontSize: 12.5, paddingInline: 12 }}>
                      Connect
                    </Btn>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
