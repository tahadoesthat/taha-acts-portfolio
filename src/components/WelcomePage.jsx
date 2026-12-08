import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export default function WelcomePage() {
  const params = new URLSearchParams(window.location.search);
  const transactionId =
    params.get('_ptxn') || params.get('transaction_id') || null;

  return (
    <main className="min-h-screen bg-[#050816] bg-network-mesh flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-[20px] border border-[rgba(34,211,238,0.28)] bg-[#0A0F24] p-8 sm:p-10 text-center shadow-2xl">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>

        <p className="eyebrow-label mt-6">PAYMENT RECEIVED</p>
        <h1 className="mt-3 text-3xl font-bold text-[#F8FAFC]">
          Welcome aboard.
        </h1>
        <p className="mt-4 text-sm text-[#94A3B8]">
          Your subscription is being set up and a receipt is on its way from
          Paddle. We&apos;ll be in touch shortly to start onboarding.
        </p>

        {transactionId && (
          <p className="mt-4 break-all text-xs text-[#64748B]">
            Transaction reference:{' '}
            <span className="font-mono text-[#CBD5E1]">{transactionId}</span>
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#06B6D4] px-6 py-3 font-heading text-sm font-semibold text-[#031018] transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F24]"
          >
            Back to homepage
          </a>
          <a
            href={`https://wa.me/${siteContent.brand.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[rgba(34,211,238,0.22)] bg-white/[0.04] px-6 py-3 font-heading text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.5)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
