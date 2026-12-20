import Link from 'next/link';

export type ProofQuote = {
  quote: string;
  name: string;
  role?: string;
  url: string;
};

export type ProofResult = {
  text: string;
  href?: string;
};

/**
 * Quote and result slots for Sharifur to fill later.
 * Renders nothing when both are empty, so no "quote to be added" text ships.
 * A quote, when passed, must be a verbatim G2 quote with the name as G2 shows it.
 */
export default function ProofSlot({
  audience,
  quote = null,
  result = null,
}: {
  audience: string;
  quote?: ProofQuote | null;
  result?: ProofResult | null;
}) {
  if (!quote && !result) return null;

  return (
    <section className="bg-white py-16" aria-label="Customer proof">
      <div className="container mx-auto max-w-[760px] px-6">
        {quote ? (
          <figure data-proof="quote" data-audience={audience}>
            <blockquote>
              <p className="text-[16px] leading-relaxed text-gray-800">&ldquo;{quote.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-3 text-[13.5px] text-gray-500">
              <span className="font-semibold text-gray-900">{quote.name}</span>
              {quote.role ? <span> · {quote.role}</span> : null}
              {' · '}
              <a href={quote.url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                Verified on G2
              </a>
            </figcaption>
          </figure>
        ) : null}
        {result ? (
          <p data-proof="result" className={quote ? 'mt-4 text-[15px] leading-relaxed text-gray-700' : 'text-[15px] leading-relaxed text-gray-700'}>
            {result.href ? (
              <Link href={result.href} className="font-semibold text-brand hover:underline">
                {result.text}
              </Link>
            ) : (
              result.text
            )}
          </p>
        ) : null}
      </div>
    </section>
  );
}
