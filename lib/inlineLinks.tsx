import Link from 'next/link';
import type { ReactNode } from 'react';

/** Markdown-style inline links inside data-file copy: "[label](/path/)" renders as a Next <Link>
 * for internal paths, or a new-tab <a> for absolute URLs. Lets content in data/*.ts carry
 * contextual internal links without turning every field into JSX. */
const PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function withInlineLinks(text: string, linkClass = 'font-medium text-brand hover:underline'): ReactNode {
  const re = new RegExp(PATTERN.source, 'g');
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith('/') ? (
        <Link key={key++} href={href} className={linkClass}>{label}</Link>
      ) : (
        <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.length === 1 ? out[0] : <>{out}</>;
}

/** Plain-text version for JSON-LD and meta: keeps the label, drops the link syntax. */
export function stripInlineLinks(text: string): string {
  return text.replace(new RegExp(PATTERN.source, 'g'), '$1');
}
