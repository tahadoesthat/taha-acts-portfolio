import React, { useEffect } from 'react';
import { ArrowLeft, CalendarDays, FileText } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getLegalPage, legalNav } from '../data/legalContent';
import { LogoMark } from './ui/Primitives';
import Footer from './Footer';

export default function LegalPage({ pageKey }) {
  const page = getLegalPage(pageKey);

  useEffect(() => {
    if (!page) return undefined;

    window.scrollTo(0, 0);

    const previousTitle = document.title;
    document.title = `${page.title} | ${siteContent.brand.name}`;

    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content') ?? null;
    meta?.setAttribute('content', page.intro);

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription);
      }
    };
  }, [page]);

  if (!page) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050816] px-4 text-center">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">
            Page not found
          </h1>
          <a
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#06B6D4] px-6 py-3 font-heading text-sm font-semibold text-[#031018] transition-colors hover:bg-[#22D3EE]"
          >
            Back to homepage
          </a>
        </div>
      </main>
    );
  }

  const otherPages = legalNav.filter((item) => item.key !== page.key);

  return (
    <div className="min-h-screen bg-[#050816] text-[#CBD5E1] font-body">
      <a
        href="#legal-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#06B6D4] focus:px-5 focus:py-3 focus:font-heading focus:text-xs focus:font-bold focus:uppercase focus:text-[#031018] focus:shadow-cyan-glow"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-[rgba(34,211,238,0.16)] bg-[#050816]/85 backdrop-blur-md">
        <div className="max-w-container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-3 rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <LogoMark className="h-9 w-9" />
            <span className="font-heading text-base font-bold tracking-tight text-[#F8FAFC] sm:text-lg">
              {siteContent.brand.name}
            </span>
          </a>

          <nav
            aria-label="Legal pages"
            className="hidden items-center gap-5 lg:flex"
          >
            {legalNav.map((item) => {
              const isCurrent = item.key === page.key;
              return (
                <a
                  key={item.key}
                  href={item.path}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded font-heading text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isCurrent
                      ? 'text-[#22D3EE]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgba(34,211,238,0.22)] bg-white/[0.04] px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.5)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to site
          </a>
        </div>
      </header>

      <main id="legal-main">
        <section className="border-b border-[rgba(34,211,238,0.1)] bg-network-mesh">
          <div className="max-w-container mx-auto px-4 py-12 sm:px-6 lg:py-16">
            <p className="eyebrow-label">{page.eyebrow}</p>
            <h1 className="mt-4 font-heading text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base text-[#94A3B8] sm:text-lg">
              {page.intro}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(34,211,238,0.18)] bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#CBD5E1]">
              <CalendarDays
                className="h-4 w-4 text-[#22D3EE]"
                aria-hidden="true"
              />
              Last updated: {page.lastUpdated}
            </p>
          </div>
        </section>

        <div className="max-w-container mx-auto grid grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-24 rounded-2xl border border-[rgba(34,211,238,0.15)] bg-white/[0.03] p-5"
            >
              <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#22D3EE]">
                On this page
              </p>
              <ul className="mt-4 space-y-2.5">
                {page.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded text-sm leading-snug text-[#94A3B8] transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-[75ch] lg:col-span-9">
            <div className="space-y-10">
              {page.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                >
                  <h2 className="font-heading text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="legal-prose mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-[rgba(34,211,238,0.2)] bg-[#0A0F24] p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-[#F8FAFC]">
                  Other legal pages
                </h2>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {otherPages.map((item) => (
                  <a
                    key={item.key}
                    href={item.path}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[rgba(34,211,238,0.22)] bg-white/[0.04] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.5)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer homeHref="/" />
    </div>
  );
}
