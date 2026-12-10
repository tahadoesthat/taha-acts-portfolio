import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { legalNav } from '../data/legalContent';
import { openCookieSettings } from '../lib/cookieConsent';
import { LogoMark } from './ui/Primitives';

export default function Footer({ homeHref = '#top' }) {
  const { brand, footer } = siteContent;

  return (
    <footer
      id="site-footer"
      className="bg-[#050816] py-12 lg:py-16 border-t border-[rgba(34,211,238,0.12)]"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* Left: Logo + tagline */}
          <div className="max-w-sm">
            <a
              href={homeHref}
              className="inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <LogoMark className="h-9 w-9" />
              <span className="font-heading font-bold text-lg text-[#F8FAFC]">
                {brand.name}
              </span>
            </a>
            <p className="mt-3 text-sm text-[#94A3B8]">{brand.tagline}</p>
          </div>

          {/* Right: Phone, Email, Location with line icons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-5 sm:gap-7 text-sm text-[#CBD5E1]">
            <a
              href={`tel:${brand.phone}`}
              className="inline-flex items-center gap-2 hover:text-[#22D3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
            >
              <Phone className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span>{brand.phone}</span>
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-2 hover:text-[#22D3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
            >
              <Mail className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span>{brand.email}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span>{brand.location}</span>
            </span>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col items-center gap-5 text-xs font-heading tracking-[0.14em] text-[#94A3B8] lg:flex-row lg:justify-between lg:gap-4">
          <p>{footer.copyright}</p>

          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            {legalNav.map((item) => (
              <a
                key={item.key}
                href={item.path}
                className="rounded transition-colors hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openCookieSettings}
              className="rounded transition-colors hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Cookie settings
            </button>
          </nav>

          <p>{footer.rightNote}</p>
        </div>
      </div>
    </footer>
  );
}
