import React, { useEffect } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { applyPageMeta } from '../lib/seo';

export default function NotFound() {
  const { brand } = siteContent;

  useEffect(
    () =>
      applyPageMeta({
        title: `Page not found | ${brand.name}`,
        description:
          'The page you are looking for could not be found. Return to the Taha Acts homepage or contact us directly.',
        path: window.location.pathname || '/',
        canonical: false,
        robots: 'noindex, follow',
      }),
    [brand.name]
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050816] px-4 text-center text-[#CBD5E1]">
      <div className="max-w-md">
        <span className="eyebrow-label">404</span>
        <h1 className="mt-4 font-heading text-4xl font-bold text-[#F8FAFC]">
          Page not found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
          The page you are looking for may have moved, or the link may be
          incorrect.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#06B6D4] px-6 py-3 font-heading text-sm font-semibold text-[#031018] transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to homepage
          </a>
          <a
            href={`https://wa.me/${brand.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[rgba(34,211,238,0.3)] bg-white/[0.04] px-6 py-3 font-heading text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.6)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
    </main>
  );
}
