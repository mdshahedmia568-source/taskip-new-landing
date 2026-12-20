import { ImageResponse } from 'next/og';
import { cloneElement, type ReactElement } from 'react';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ClaudeIcon, CursorIcon, OpenAIIcon } from '../_components/brandIcons';

export const dynamic = 'force-static';

// public/logo.svg wraps an embedded PNG; satori can't render nested SVG images, so pull the PNG out.
async function taskipLogoDataUri() {
  const svg = await readFile(path.join(process.cwd(), 'public/logo.svg'), 'utf8');
  const base64 = svg.match(/xlink:href="data:image\/png;base64,([^"]+)"/)?.[1];
  return `data:image/png;base64,${base64}`;
}

const TOOLS = [
  { name: 'ChatGPT', Icon: OpenAIIcon, color: '#111827' },
  { name: 'Claude', Icon: ClaudeIcon, color: '#D97757' },
  { name: 'Cursor', Icon: CursorIcon, color: '#111827' },
];

export async function GET() {
  const logo = await taskipLogoDataUri();

  const chip = {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    width: 200,
    height: 200,
    borderRadius: 36,
    background: '#F3F4F6',
    fontSize: 26,
    fontWeight: 600,
    color: '#4B5563',
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          background: 'linear-gradient(135deg, #ffffff 0%, #E8F8F3 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          {TOOLS.map(({ name, Icon, color }) => (
            <div key={name} style={{ ...chip, color: '#4B5563' }}>
              <div style={{ display: 'flex', color }}>
                {/* satori sizes <svg> from width/height attrs, which the shared icons don't take */}
                {cloneElement((Icon as (p: object) => ReactElement)({}) as ReactElement<{ width: number; height: number }>, { width: 80, height: 80 })}
              </div>
              {name}
            </div>
          ))}
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1DB894" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7" />
          </svg>
          <div style={{ ...chip, background: '#ffffff', border: '3px solid #1DB894' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={150} height={46} alt="Taskip" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 800, color: '#111827' }}>
            Connect AI to Taskip with MCP
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#4B5563' }}>
            Taskip MCP Server for AI assistants
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
