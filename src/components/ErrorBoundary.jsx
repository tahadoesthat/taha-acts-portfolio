import React from 'react';
import { AlertTriangle, Mail, MessageCircle, RotateCcw } from 'lucide-react';
import { siteContent } from '../data/siteContent';

/**
 * Last-resort UI when a render error would otherwise leave a blank page.
 * Contact links stay available so a visitor can still reach the business.
 */
export default class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Replace with a real error-reporting endpoint when one exists.
    console.error('Unexpected UI error:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { brand } = siteContent;

    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050816] px-4 text-center text-[#CBD5E1]">
        <div className="max-w-md">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-300">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-heading text-3xl font-bold text-[#F8FAFC]">
            Something went wrong
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
            This page hit an unexpected error. Please reload, or reach us
            directly and we will help right away.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#06B6D4] px-6 py-3 font-heading text-sm font-semibold text-[#031018] transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reload site
            </a>
            <a
              href={`https://wa.me/${brand.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[rgba(34,211,238,0.3)] bg-white/[0.04] px-6 py-3 font-heading text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.6)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          <a
            href={`mailto:${brand.email}`}
            className="mt-4 inline-flex items-center gap-2 text-sm text-[#94A3B8] underline underline-offset-2 transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {brand.email}
          </a>
        </div>
      </main>
    );
  }
}
