import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { LogoMark, Button } from './ui/Primitives';

export default function Navbar({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteContent.nav.links.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMobileOpen(false);
      toggleRef.current?.focus();
    };

    const onPointerDown = (event) => {
      if (
        panelRef.current?.contains(event.target) ||
        toggleRef.current?.contains(event.target)
      ) {
        return;
      }
      setMobileOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    panelRef.current?.querySelector('a, button')?.focus();
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 h-16 transition-colors duration-200 backdrop-blur-md ${
        scrolled
          ? 'bg-[#050816]/85 border-b border-[rgba(34,211,238,0.16)]'
          : 'bg-[#050816]/55 border-b border-transparent'
      }`}
    >
      <div className="max-w-container mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <LogoMark className="h-9 w-9" />
          <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-[#F8FAFC]">
            {siteContent.brand.name}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {siteContent.nav.links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-heading text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-150 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  isActive
                    ? 'text-[#22D3EE]'
                    : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <Button
            onClick={() => onOpenEnquiry?.()}
            className="min-h-[44px] px-5 text-xs uppercase tracking-wider"
          >
            {siteContent.nav.ctaLabel}
          </Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-full border border-[rgba(34,211,238,0.2)] bg-white/[0.04] text-[#F8FAFC] hover:border-[rgba(34,211,238,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          ref={panelRef}
          id="mobile-nav-panel"
          className="lg:hidden absolute top-16 inset-x-0 bg-[#0A0F24] border-b border-[rgba(34,211,238,0.2)] px-4 py-6 shadow-2xl sm:px-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {siteContent.nav.links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`min-h-[48px] flex items-center px-4 rounded-xl font-heading text-sm font-semibold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'bg-cyan-400/10 text-[#22D3EE]'
                      : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[rgba(34,211,238,0.12)]">
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry?.();
                }}
                className="w-full"
              >
                {siteContent.nav.ctaLabel}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
