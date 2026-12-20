import { OpenAIIcon, ClaudeIcon, ClaudeCodeIcon, CursorIcon, VSCodeIcon } from './brandIcons';

const TOOLS = [
  { name: 'ChatGPT', icon: OpenAIIcon, chipBg: '#F3F4F6', iconClass: 'text-gray-900' },
  { name: 'Claude', icon: ClaudeIcon, chipBg: '#D977571A', iconClass: '' },
  { name: 'Claude Code', icon: ClaudeCodeIcon, chipBg: '#D977571A', iconClass: '' },
  { name: 'Cursor', icon: CursorIcon, chipBg: '#F3F4F6', iconClass: 'text-gray-900' },
  { name: 'VS Code', icon: VSCodeIcon, chipBg: '#E6F4FC', iconClass: '' },
] as const;

export default function AiToolsBand() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xl"
      style={{ height: 340 }}
    >
      <p className="max-w-[280px] text-[13px] font-semibold leading-snug text-gray-900">
        Works with the AI tools your team already uses
      </p>
      <div className="flex flex-wrap items-center justify-center gap-5">
        {TOOLS.map((t) => (
          <div key={t.name} className="flex flex-col items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: t.chipBg }}>
              <t.icon className={`h-5 w-5 ${t.iconClass}`} />
            </span>
            <span className="text-[9.5px] font-medium text-gray-500">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
