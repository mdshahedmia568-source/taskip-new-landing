import Image from 'next/image';
import {
  Search, ChevronDown, ChevronRight, Braces, Copy, ThumbsUp, ThumbsDown, Share2,
  RefreshCw, Laptop, Globe, PanelRight, RotateCcw, Volume2, Plus, Mic, MoreHorizontal,
  Check, Circle, Sparkles,
} from 'lucide-react';
import { OpenAIIcon, ClaudeIcon } from './brandIcons';

function BrowserChrome({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      <div className="flex items-center gap-2.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#28C940' }} />
        </div>
        {icon}
        <span className="text-[11px] font-semibold text-gray-500">{title}</span>
      </div>
      {children}
    </div>
  );
}

/* ─── Claude-style chat window ───────────────────────────────────────────── */
export function ClaudeChatMockup({
  conversationTitle, prompt, toolLabel, children,
}: {
  conversationTitle: string;
  prompt: string;
  toolLabel: string;
  children: React.ReactNode;
}) {
  return (
    <BrowserChrome title="Claude" icon={<ClaudeIcon className="h-3 w-3" />}>
      <div className="flex overflow-hidden bg-white" style={{ height: 400 }}>
        {/* main column */}
        <div className="flex min-w-0 flex-1 flex-col p-4">
          <div className="mb-3 flex shrink-0 items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
            <div className="flex min-w-0 items-center gap-1.5 text-gray-500">
              <span className="relative shrink-0">
                <Laptop size={9} />
                <span className="absolute -right-0.5 -top-0.5 h-1 w-1 rounded-full bg-green-500" />
              </span>
              <span className="truncate text-[7.5px] font-medium">{conversationTitle}</span>
              <ChevronDown size={8} className="shrink-0 text-gray-400" />
            </div>
            <div className="flex shrink-0 items-center gap-1.5 text-gray-300">
              <Globe size={8} />
              <span className="flex h-4 w-4 items-center justify-center rounded" style={{ backgroundColor: '#E8FBF6' }}>
                <PanelRight size={7} className="text-brand" />
              </span>
            </div>
          </div>

          <div className="flex shrink-0 justify-end">
            <div className="max-w-[85%] rounded-2xl bg-gray-100 px-3 py-2 text-[7.5px] leading-snug text-gray-800">
              {prompt}
            </div>
          </div>
          <div className="mt-1 flex shrink-0 items-center justify-end gap-1.5 text-gray-300">
            <span className="text-[6px]">1 hour ago</span>
            <RotateCcw size={7} />
            <Copy size={7} />
          </div>

          <div className="mt-3 shrink-0 space-y-1 border-l-2 border-gray-100 pl-2.5">
            <p className="-ml-2.5 mb-1 pl-2.5 text-[6.5px] text-gray-400">Loaded tools, used Taskip integration</p>
            <div className="flex items-center gap-1.5">
              <Search size={7} className="text-gray-300" />
              <span className="text-[7px] text-gray-400">Loaded tools</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded" style={{ backgroundColor: '#E8FBF6' }}>
                <Image src="/icon.png" alt="Taskip" width={9} height={9} className="h-[9px] w-[9px]" />
              </span>
              <span className="text-[7px] font-medium text-gray-600">{toolLabel}</span>
            </div>
          </div>

          <div className="mt-3 flex-1 overflow-hidden font-serif text-[7.5px] leading-relaxed text-gray-800">
            {children}
          </div>

          <div className="mt-2 flex shrink-0 items-center gap-2 text-gray-300">
            <Copy size={7} />
            <Volume2 size={7} />
            <ThumbsUp size={7} />
            <ThumbsDown size={7} />
            <span className="ml-1 text-[6px] text-gray-300">1 hour ago</span>
          </div>

          <div className="mt-2 flex shrink-0 items-center gap-1.5 rounded-xl border border-gray-200 px-2.5 py-1.5 text-gray-300">
            <Plus size={8} />
            <span className="flex-1 text-[7px] text-gray-300">Write a message...</span>
            <Mic size={8} />
          </div>
        </div>

        {/* right rail */}
        <div className="hidden w-[78px] shrink-0 flex-col gap-3 border-l border-gray-100 bg-gray-50 p-2 sm:flex">
          <div>
            <p className="mb-1.5 flex items-center justify-between text-[6px] font-semibold text-gray-600">
              Progress <ChevronDown size={6} />
            </p>
            <div className="flex items-center gap-0.5">
              <Check size={8} className="rounded-full border border-brand/40 p-[1px] text-brand" />
              <span className="h-px w-1.5 bg-gray-300" />
              <Check size={8} className="rounded-full border border-brand/40 p-[1px] text-brand" />
              <span className="h-px w-1.5 bg-gray-300" />
              <Circle size={8} className="text-gray-300" />
            </div>
          </div>
          <div>
            <p className="mb-1 text-[6px] font-semibold text-gray-600">Context</p>
            <p className="mb-1 text-[5.5px] text-gray-400">Connectors</p>
            <span className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-1.5 py-0.5">
              <Image src="/icon.png" alt="" width={7} height={7} className="h-[7px] w-[7px]" />
              <span className="text-[6px] font-medium text-gray-600">Taskip</span>
            </span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

/* ─── ChatGPT-style chat window ──────────────────────────────────────────── */
export function ChatGptChatMockup({
  prompt, workedFor, children,
}: {
  prompt: string;
  workedFor: string;
  children: React.ReactNode;
}) {
  return (
    <BrowserChrome title="ChatGPT" icon={<OpenAIIcon className="h-3 w-3 text-gray-900" />}>
      <div className="relative flex flex-col overflow-hidden bg-white p-4" style={{ height: 400 }}>
        <span className="absolute right-4 top-4 flex shrink-0 items-center gap-1 text-[6.5px] font-semibold text-blue-500">
          <Sparkles size={7} /> Upgrade
        </span>

        <div className="mt-4 flex shrink-0 justify-end">
          <div className="max-w-[85%] rounded-[16px] bg-blue-600 px-3 py-2 text-[7.5px] leading-snug text-white">
            use{' '}
            <span className="inline-flex items-center gap-1 align-middle">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white">
                <Image src="/icon.png" alt="Taskip" width={8} height={8} className="h-2 w-2" />
              </span>
              <b>Taskip</b>
            </span>{' '}
            {prompt}
          </div>
        </div>

        <div className="mt-2.5 shrink-0 space-y-1">
          <p className="flex items-center gap-1 text-[6.5px] text-gray-400">
            Worked for {workedFor} <ChevronRight size={7} />
          </p>
          <p className="flex items-center gap-1 text-[6.5px] text-gray-400">
            <Braces size={7} /> Received app response <ChevronDown size={7} />
          </p>
        </div>

        <div className="mt-2.5 flex-1 overflow-hidden text-[7.5px] leading-relaxed text-gray-800">
          {children}
        </div>

        <div className="mt-2 flex shrink-0 items-center gap-2.5 border-t border-gray-100 pt-2 text-gray-300">
          <Copy size={8} />
          <ThumbsDown size={8} />
          <Share2 size={8} />
          <RefreshCw size={8} />
          <MoreHorizontal size={8} />
        </div>

        <p className="mt-2 shrink-0 text-center text-[5.5px] text-gray-300">ChatGPT can make mistakes. Check important info.</p>
        <div className="mt-1.5 flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 px-2.5 py-1.5 text-gray-300">
          <Plus size={8} />
          <span className="flex-1 text-[7px] text-gray-300">Ask anything</span>
          <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[6px] font-medium text-gray-500">Think</span>
          <Mic size={8} />
        </div>
      </div>
    </BrowserChrome>
  );
}
