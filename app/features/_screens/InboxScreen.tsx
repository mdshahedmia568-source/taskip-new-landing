'use client';

import { useRef, useState } from 'react';
import {
  ArrowDownUp,
  AtSign,
  Bell,
  Clock,
  Filter,
  Hash,
  Inbox,
  Info,
  MessagesSquare,
  Mic,
  Paperclip,
  Pin,
  Plus,
  RefreshCw,
  Search,
  Send,
  Smile,
  Sparkles,
  SquarePen,
  Star,
  Tag,
  Trash2,
  Type,
  Users,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, Chip, T, WhatsApp, rise, type NavKey } from '../../(homepage)/_mockups/app/ui';

/*
 * Conversation screens of the new app. "email": Emails (Compose + folders, list with
 * All / Read / Unread, reading pane). "whatsapp": the shared WhatsApp inbox. "discussion":
 * Discussions (channel list, #channel with Messages / Files / Pins, composer).
 * The script plays the thread in, writes a reply and sends it.
 */

export type InboxVariant = 'email' | 'whatsapp' | 'discussion';

type Msg = { who: string; l: string; bg: string; fg: string; me?: boolean; t: string; text: string };

const PEOPLE = {
  maya: { who: 'Maya Collins', l: 'M', bg: '#FFE9E4', fg: '#C2410C' },
  noah: { who: 'Noah Patel', l: 'N', bg: '#DBF7E8', fg: '#15803D' },
  lina: { who: 'Lina Haddad', l: 'L', bg: '#F3E8FF', fg: '#7E22CE' },
  dan: { who: 'Daniel Kim', l: 'D', bg: '#FEF3C7', fg: '#B45309' },
};

const LISTS: Record<InboxVariant, { name: string; l: string; bg: string; fg: string; sub: string; t: string; unread?: boolean; tag?: string }[]> = {
  email: [
    { ...PEOPLE.maya, name: 'Maya Collins', sub: 'Re: Homepage copy and launch date', t: '10:42', unread: true, tag: 'Acme Corp' },
    { ...PEOPLE.dan, name: 'Daniel Kim', sub: 'Invoice #INV-0042 received, thanks', t: '09:15' },
    { ...PEOPLE.lina, name: 'Lina Haddad', sub: 'Support plan renewal for 2027', t: 'Yesterday', unread: true },
    { ...PEOPLE.noah, name: 'Noah Patel', sub: 'Sprint 4 demo recording', t: 'Yesterday' },
    { name: 'Stripe', l: 'S', bg: '#EDE9FE', fg: '#6D28D9', sub: 'Payout of $2,600.00 is on the way', t: 'Mon' },
  ],
  whatsapp: [
    { ...PEOPLE.maya, name: 'Maya Collins', sub: 'Can we move the review to Friday?', t: '10:42', unread: true, tag: 'Lead' },
    { ...PEOPLE.lina, name: 'Lina Haddad', sub: 'Thanks, payment sent ✅', t: '09:58' },
    { ...PEOPLE.dan, name: 'Daniel Kim', sub: 'Photo.jpg', t: 'Yesterday', unread: true },
    { name: '+1 416 555 0182', l: '+', bg: T.soft, fg: T.muted, sub: 'Hi, do you build Shopify stores?', t: 'Yesterday', tag: 'New' },
    { ...PEOPLE.noah, name: 'Noah Patel', sub: 'On it 👍', t: 'Mon' },
  ],
  discussion: [],
};

const THREADS: Record<InboxVariant, Msg[]> = {
  email: [
    { ...PEOPLE.maya, t: '10:42 AM', text: 'Hi team, the homepage copy looks great. Can we lock the launch for January 12 and add the pricing table before then?' },
  ],
  whatsapp: [
    { ...PEOPLE.maya, t: '10:38', text: 'Hi! Quick one about the website project 👋' },
    { ...PEOPLE.maya, t: '10:42', text: 'Can we move the design review to Friday?' },
  ],
  discussion: [
    { ...PEOPLE.noah, t: '9:12 AM', text: 'Homepage wireframes are up in the Files tab. @Maya can you review before Thursday?' },
    { ...PEOPLE.maya, t: '9:30 AM', text: 'Looks great. Can we swap the hero image for the product shot?' },
    { ...PEOPLE.dan, t: '9:41 AM', text: 'On it. I will push the new version after lunch.' },
  ],
};

const REPLY: Record<InboxVariant, string> = {
  email: 'Hi Maya, January 12 works. The pricing table will be in by Friday.',
  whatsapp: 'Friday works! I have booked 3 PM and sent you the invite.',
  discussion: 'Nice. I will move the review to Friday on the board.',
};

const SUMMARY = 'Maya approves the homepage copy and wants a January 12 launch with a pricing table added first.';

export default function InboxScreen({ variant, w = 1200, h = 720, active }: { variant: InboxVariant; w?: number; h?: number; active?: NavKey }) {
  const ref = useRef<HTMLDivElement>(null);
  const thread = THREADS[variant];
  const [msgs, setMsgs] = useState(thread.length);
  const [summary, setSummary] = useState(SUMMARY);
  const [summing, setSumming] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState(true);
  const [pressed, setPressed] = useState(false);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (k) => {
      for (let i = 1; i <= thread.length; i++) {
        await k.wait(i === 1 ? 300 : 900);
        setMsgs(i);
      }
      if (variant === 'email') {
        await k.wait(500);
        await clickOn(k, ref.current, setCur, 'summarize', { travel: 800 });
        setSumming(true);
        await k.wait(900);
        setSumming(false);
        await k.type(setSummary, SUMMARY, 16);
      }
      await k.wait(600);
      await clickOn(k, ref.current, setCur, 'composer', { travel: 800 });
      setCur((c) => ({ ...c, shown: false }));
      await k.type(setDraft, REPLY[variant], 30);
      await k.wait(300);
      await clickOn(k, ref.current, setCur, 'send', { travel: 500 });
      setPressed(true);
      await k.wait(150);
      setPressed(false);
      setDraft('');
      setSent(true);
      setCur((c) => ({ ...c, shown: false }));
      if (variant !== 'email') {
        await k.wait(900);
        setTyping(true);
        await k.wait(1500);
        setTyping(false);
      }
      await k.wait(2400);
    },
    {
      reset: () => {
        setMsgs(0);
        setSummary('');
        setSumming(false);
        setTyping(false);
        setDraft('');
        setSent(false);
        setPressed(false);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => {
        setMsgs(thread.length);
        setSummary(SUMMARY);
        setSent(true);
      },
    },
  );

  const nav: NavKey = active ?? (variant === 'email' ? 'emails' : variant === 'whatsapp' ? 'whatsapp' : 'main');
  const crumb = variant === 'email' ? 'Emails' : variant === 'whatsapp' ? 'WhatsApp' : 'Discussions';

  const composer = (placeholder: string) => (
    <div data-t="composer" className="rounded-[10px] border bg-white px-[14px] pt-[12px] pb-[10px]" style={{ borderColor: draft ? T.blueHi : 'var(--app-pri-soft, #EAF1FE)', boxShadow: draft ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined }}>
      <p className="min-h-[20px] text-[13.5px]" style={{ color: draft ? T.ink : T.muted }}>
        {draft || placeholder}
        {draft && <Caret className="h-[14px]" />}
      </p>
      <div className="mt-[10px] flex items-center gap-[12px]" style={{ color: T.muted }}>
        <Plus className="size-[15px]" strokeWidth={1.8} />
        <Type className="size-[15px]" strokeWidth={1.8} />
        <Smile className="size-[15px]" strokeWidth={1.8} />
        <AtSign className="size-[15px]" strokeWidth={1.8} />
        <Mic className="size-[15px]" strokeWidth={1.8} />
        <span className="ml-auto text-[11px]">Enter to send · Shift+Enter for new line</span>
        <span data-t="send" className="flex size-[28px] items-center justify-center rounded-full text-white transition-transform" style={{ background: T.blue, transform: pressed ? 'scale(.9)' : undefined }}>
          <Send className="size-[13px]" strokeWidth={2} />
        </span>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="crm-theme">
      <ScaleFrame w={w} h={h}>
        <AppShell w={w} h={h} active={nav} crumbs={[crumb]}>
          {variant === 'discussion' ? (
            <div className="absolute inset-0 flex">
              <aside className="w-[220px] shrink-0 border-r px-[12px] pt-[16px]" style={{ borderColor: T.line, background: '#F6F5F2' }}>
                <div className="flex items-center justify-between px-[4px]">
                  <span className="text-[15px] font-semibold">Discussion</span>
                  <span className="flex gap-[10px]" style={{ color: T.muted }}>
                    <Search className="size-[14px]" strokeWidth={1.8} />
                    <SquarePen className="size-[14px]" strokeWidth={1.8} />
                    <Plus className="size-[14px]" strokeWidth={1.8} />
                  </span>
                </div>
                <div className="mt-[14px] flex gap-[4px] text-[11.5px] font-medium">
                  {['All', 'Unread', 'Channels', 'DMs'].map((t, i) => (
                    <span key={t} className="rounded-[5px] px-[7px] py-[3px]" style={i === 0 ? { background: T.blue, color: '#fff' } : { color: T.muted }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-[14px] space-y-[2px] text-[13px]" style={{ color: T.text }}>
                  <p className="flex items-center gap-[8px] px-[6px] py-[5px]"><MessagesSquare className="size-[13px]" strokeWidth={1.8} />Threads</p>
                  <p className="flex items-center gap-[8px] px-[6px] py-[5px]"><Clock className="size-[13px]" strokeWidth={1.8} />Later</p>
                </div>
                <p className="mt-[14px] px-[6px] text-[12px] font-medium" style={{ color: T.muted }}>Channels</p>
                {['General', 'website-redesign', 'design-team', 'client-acme'].map((c, i) => (
                  <p key={c} className="mt-[2px] flex items-center gap-[8px] rounded-[6px] px-[8px] py-[6px] text-[13px]" style={i === 1 ? { background: '#fff', color: T.ink, fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,.05)' } : { color: T.text }}>
                    <Hash className="size-[13px]" strokeWidth={1.8} /> {c}
                    {i === 3 && <span className="ml-auto rounded-full px-[6px] text-[10.5px] font-semibold text-white" style={{ background: T.blue }}>2</span>}
                  </p>
                ))}
                <p className="mt-[14px] px-[6px] text-[12px] font-medium" style={{ color: T.muted }}>Direct Messages</p>
                {[PEOPLE.noah, PEOPLE.maya, PEOPLE.dan].map((p) => (
                  <p key={p.who} className="mt-[2px] flex items-center gap-[8px] px-[8px] py-[5px] text-[13px]" style={{ color: T.text }}>
                    <Avatar l={p.l} size={18} bg={p.bg} fg={p.fg} /> {p.who}
                  </p>
                ))}
              </aside>
              <div className="relative flex flex-1 flex-col bg-white">
                <div className="border-b px-[22px] pt-[14px]" style={{ borderColor: T.line }}>
                  <div className="flex items-center gap-[8px]">
                    <Hash className="size-[16px]" strokeWidth={2} />
                    <span className="text-[15px] font-semibold">website-redesign</span>
                    <span className="ml-auto flex items-center gap-[10px] text-[12px]" style={{ color: T.muted }}>
                      <span className="flex -space-x-[6px]">
                        {[PEOPLE.noah, PEOPLE.maya, PEOPLE.dan].map((p) => (
                          <Avatar key={p.l} l={p.l} size={20} bg={p.bg} fg={p.fg} className="ring-2 ring-white" />
                        ))}
                      </span>
                      6 members · 3 online
                      <Search className="size-[15px]" strokeWidth={1.8} />
                      <Bell className="size-[15px]" strokeWidth={1.8} />
                      <Info className="size-[15px]" strokeWidth={1.8} />
                    </span>
                  </div>
                  <p className="mt-[2px] text-[12px]" style={{ color: T.muted }}>Acme Corp website project</p>
                  <div className="mt-[10px] flex gap-[20px] text-[13px] font-medium">
                    {[
                      ['Messages', Inbox],
                      ['Files', Paperclip],
                      ['Pins', Pin],
                    ].map(([l, I], i) => {
                      const Icon = I as typeof Inbox;
                      return (
                        <span key={l as string} className="relative flex items-center gap-[6px] pb-[9px]" style={{ color: i === 0 ? T.blue : T.muted }}>
                          <Icon className="size-[13px]" strokeWidth={1.8} /> {l as string}
                          {i === 0 && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="flex-1 space-y-[18px] overflow-hidden px-[22px] pt-[18px]">
                  <p className="mx-auto w-fit rounded-full border px-[10px] py-[2px] text-[11px] font-medium" style={{ borderColor: T.line, color: T.muted }}>TODAY</p>
                  {thread.map((m, i) => (
                    <div key={i} className="flex gap-[10px]" style={rise(i < msgs)}>
                      <Avatar l={m.l} size={32} bg={m.bg} fg={m.fg} />
                      <div className="leading-snug">
                        <p className="text-[13px]">
                          <span className="font-semibold">{m.who}</span> <span className="text-[11.5px]" style={{ color: T.muted }}>{m.t}</span>
                        </p>
                        <p className="mt-[2px] max-w-[560px] text-[13.5px]" style={{ color: T.text }}>{m.text}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-[10px]" style={rise(sent)}>
                    <Avatar l="Y" size={32} bg="#E3F6F0" fg="#00785C" />
                    <div className="leading-snug">
                      <p className="text-[13px]">
                        <span className="font-semibold">You</span> <span className="text-[11.5px]" style={{ color: T.muted }}>9:46 AM</span>
                      </p>
                      <p className="mt-[2px] text-[13.5px]" style={{ color: T.text }}>{REPLY.discussion}</p>
                    </div>
                  </div>
                  <p className="flex items-center gap-[6px] text-[12px]" style={{ ...rise(typing, 4, 250), color: T.muted }}>
                    <Avatar l="N" size={16} bg={PEOPLE.noah.bg} fg={PEOPLE.noah.fg} /> Noah is typing…
                  </p>
                </div>
                <div className="px-[16px] pb-[14px]">{composer('Message #website-redesign')}</div>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex">
              {variant === 'email' && (
                <aside className="w-[190px] shrink-0 px-[12px] pt-[14px]">
                  <Btn kind="primary" h={36} className="w-full">
                    <Plus className="size-[14px]" strokeWidth={2} /> Compose
                  </Btn>
                  <div className="mt-[14px] space-y-[2px] text-[13px]">
                    {[
                      ['Inbox', Inbox, '12'],
                      ['Starred', Star, ''],
                      ['Sent', Send, ''],
                      ['Scheduled', Clock, '1'],
                      ['Trash', Trash2, ''],
                    ].map(([l, I, n], i) => {
                      const Icon = I as typeof Inbox;
                      return (
                        <p key={l as string} className="flex items-center gap-[9px] rounded-[6px] px-[9px] py-[7px]" style={i === 0 ? { background: '#fff', fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,.05)' } : { color: T.text }}>
                          <Icon className="size-[14px]" strokeWidth={1.8} /> {l as string}
                          {n && <span className="ml-auto text-[11px]" style={{ color: T.muted }}>{n as string}</span>}
                        </p>
                      );
                    })}
                  </div>
                  <p className="mt-[16px] px-[9px] text-[11px] font-medium tracking-[.05em]" style={{ color: T.muted }}>MAILBOXES</p>
                  {['hello@brightline.studio', 'billing@brightline.studio'].map((m) => (
                    <p key={m} className="truncate px-[9px] py-[6px] text-[12.5px]" style={{ color: T.text }}>{m}</p>
                  ))}
                </aside>
              )}
              <div className="flex w-[330px] shrink-0 flex-col border-r" style={{ borderColor: T.line, background: '#F6F5F2' }}>
                <div className="flex items-center gap-[6px] px-[12px] pt-[14px]">
                  <div className="flex h-[34px] flex-1 items-center gap-[8px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                    <Search className="size-[14px]" strokeWidth={1.8} /> {variant === 'email' ? 'Search emails...' : 'Search chats...'}
                  </div>
                  {[Filter, RefreshCw, ArrowDownUp].map((I, i) => (
                    <span key={i} className="flex size-[34px] items-center justify-center rounded-[6px] border bg-white" style={{ borderColor: T.line, color: T.muted }}>
                      <I className="size-[14px]" strokeWidth={1.8} />
                    </span>
                  ))}
                </div>
                <div className="mt-[12px] flex gap-[16px] border-b px-[14px] text-[12.5px] font-medium" style={{ borderColor: T.line }}>
                  {(variant === 'email' ? ['All', 'Read', 'Unread'] : ['All', 'Mine', 'Unassigned']).map((t, i) => (
                    <span key={t} className="relative flex items-center gap-[5px] pb-[8px]" style={{ color: i === 0 ? T.blue : T.muted }}>
                      {t}
                      <span className="rounded-full px-[5px] text-[10px] font-semibold text-white" style={{ background: T.blue }}>{[12, 9, 3][i]}</span>
                      {i === 0 && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
                    </span>
                  ))}
                </div>
                {LISTS[variant].map((c, i) => (
                  <div key={c.name} className="flex gap-[10px] border-b px-[14px] py-[12px]" style={{ borderColor: T.line, background: i === 0 ? '#fff' : undefined, boxShadow: i === 0 ? `inset 3px 0 0 ${T.blue}` : undefined }}>
                    <Avatar l={c.l} size={32} bg={c.bg} fg={c.fg} />
                    <div className="min-w-0 flex-1 leading-tight">
                      <p className="flex items-center gap-[6px] text-[13px]">
                        <span className={c.unread ? 'font-semibold' : 'font-medium'}>{c.name}</span>
                        {c.tag && <Chip className="!px-[5px] !py-[1px] !text-[10px]" bg="var(--app-pri-soft, #EAF1FE)" color={T.blueText}>{c.tag}</Chip>}
                        <span className="ml-auto text-[11px]" style={{ color: T.muted }}>{c.t}</span>
                      </p>
                      <p className="mt-[4px] truncate text-[12.5px]" style={{ color: c.unread ? T.ink : T.muted }}>{c.sub}</p>
                    </div>
                    {c.unread && <span className="mt-[4px] size-[7px] shrink-0 rounded-full" style={{ background: T.blue }} />}
                  </div>
                ))}
              </div>

              <div className="relative flex flex-1 flex-col bg-white">
                <div className="flex items-center gap-[10px] border-b px-[20px] py-[12px]" style={{ borderColor: T.line }}>
                  <Avatar l="M" size={34} bg={PEOPLE.maya.bg} fg={PEOPLE.maya.fg} />
                  <div className="leading-tight">
                    <p className="text-[14px] font-semibold">{variant === 'email' ? 'Re: Homepage copy and launch date' : 'Maya Collins'}</p>
                    <p className="mt-[3px] text-[12px]" style={{ color: T.muted }}>
                      {variant === 'email' ? 'Maya Collins <maya@acmecorp.com>' : '+1 202 555 0147 · Acme Corp'}
                    </p>
                  </div>
                  <span className="ml-auto flex items-center gap-[8px]">
                    <Chip bg={T.soft} color={T.text}>
                      <Users className="size-[11px]" strokeWidth={2} /> Assigned to Noah
                    </Chip>
                    <Chip bg={T.soft} color={T.text}>
                      <Tag className="size-[11px]" strokeWidth={2} /> Website
                    </Chip>
                  </span>
                </div>

                {variant === 'email' ? (
                  <div className="flex-1 overflow-hidden px-[24px] pt-[18px]">
                    <div className="rounded-[8px] border p-[12px]" style={{ borderColor: 'var(--app-pri-soft, #EAF1FE)', background: 'var(--app-pri-wash, #E9EEFB)' }}>
                      <div className="flex items-center gap-[7px] text-[12.5px] font-medium">
                        <Sparkles className="size-[14px]" style={{ color: T.blue }} strokeWidth={1.8} /> AI summary
                        <span data-t="summarize" className="ml-auto flex items-center gap-[6px] rounded-[5px] bg-white px-[8px] py-[3px] text-[11.5px]" style={{ color: T.blueText }}>
                          {summing ? <Spinner size={10} /> : <Sparkles className="size-[11px]" strokeWidth={2} />} Summarize
                        </span>
                      </div>
                      <p className="mt-[7px] min-h-[36px] text-[13px] leading-[1.45]" style={{ color: T.text }}>
                        {summary}
                        {summary && summary.length < SUMMARY.length && <Caret className="h-[13px]" />}
                      </p>
                    </div>
                    {thread.map((m, i) => (
                      <div key={i} className="mt-[18px]" style={rise(i < msgs)}>
                        <p className="text-[12px]" style={{ color: T.muted }}>{m.t} · to hello@brightline.studio</p>
                        <p className="mt-[8px] max-w-[560px] text-[13.5px] leading-[1.6]" style={{ color: T.text }}>{m.text}</p>
                        <p className="mt-[8px] text-[13.5px]" style={{ color: T.text }}>Thanks,<br />Maya</p>
                      </div>
                    ))}
                    <div className="mt-[18px] rounded-[8px] border-l-[3px] py-[4px] pl-[12px]" style={{ ...rise(sent), borderColor: T.blue }}>
                      <p className="text-[12px]" style={{ color: T.muted }}>You · just now</p>
                      <p className="mt-[4px] text-[13.5px]" style={{ color: T.text }}>{REPLY.email}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 space-y-[10px] overflow-hidden px-[24px] pt-[18px]" style={{ background: '#FBFAF8' }}>
                    <p className="mx-auto w-fit rounded-full bg-white px-[10px] py-[2px] text-[11px]" style={{ color: T.muted }}>Today</p>
                    {thread.map((m, i) => (
                      <div key={i} className="max-w-[360px] rounded-[12px] rounded-tl-[4px] bg-white px-[12px] py-[8px] text-[13.5px] shadow-[0_1px_2px_rgba(0,0,0,.06)]" style={rise(i < msgs)}>
                        {m.text}
                        <span className="ml-[8px] text-[10.5px]" style={{ color: T.muted }}>{m.t}</span>
                      </div>
                    ))}
                    <div className="ml-auto max-w-[360px] rounded-[12px] rounded-tr-[4px] px-[12px] py-[8px] text-[13.5px]" style={{ ...rise(sent), background: 'var(--app-pri-soft, #EAF1FE)' }}>
                      {REPLY.whatsapp}
                      <span className="ml-[8px] text-[10.5px]" style={{ color: T.muted }}>10:44 ✓✓</span>
                    </div>
                    <div className="flex w-fit items-center gap-[4px] rounded-[12px] bg-white px-[12px] py-[10px]" style={rise(typing, 4, 250)}>
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="size-[6px] rounded-full motion-safe:animate-bounce" style={{ background: T.faint, animationDelay: `${d * 120}ms` }} />
                      ))}
                    </div>
                  </div>
                )}
                <div className="px-[16px] pb-[14px]">
                  {variant === 'whatsapp' && (
                    <p className="mb-[8px] flex items-center gap-[6px] text-[11.5px]" style={{ color: T.muted }}>
                      <WhatsApp className="size-[13px]" style={{ color: '#25D366' }} /> Replying from the team WhatsApp number
                    </p>
                  )}
                  {composer(variant === 'email' ? 'Write a reply…' : 'Type a message')}
                </div>
              </div>
            </div>
          )}
        </AppShell>
        <Cursor state={cur} size={26} />
      </ScaleFrame>
    </div>
  );
}
