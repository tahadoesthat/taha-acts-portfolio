import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { Button } from './ui/Primitives';
import {
  defaultCookiePreferences,
  OPEN_COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from '../lib/cookieConsent';
import { useModalA11y } from '../lib/useModalA11y';

function CategoryRow({ icon: Icon, title, description }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            <p className="font-heading text-sm font-semibold text-[#F8FAFC]">
              {title}
            </p>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
            {description}
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-emerald-300">
          Always on
        </span>
      </div>
    </div>
  );
}

export default function CookieBanner() {
  const [bannerOpen, setBannerOpen] = useState(() => !readCookieConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const handleOpenSettings = () => setPreferencesOpen(true);

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  // Escape, focus trap, background inerting, scroll lock, and focus restore.
  const panelRef = useModalA11y(
    preferencesOpen,
    () => {
      setPreferencesOpen(false);
      setBannerOpen(!readCookieConsent());
    },
    { initialFocusSelector: 'button[aria-label="Close cookie preferences"]' }
  );

  const acknowledge = () => {
    saveCookieConsent(defaultCookiePreferences);
    setBannerOpen(false);
    setPreferencesOpen(false);
  };

  if (!bannerOpen && !preferencesOpen) return null;

  return (
    <>
      {bannerOpen && (
        <div className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-4 sm:pb-4">
          <div
            role="region"
            aria-label="Cookie notice"
            className="mx-auto max-w-container rounded-2xl border border-[rgba(34,211,238,0.28)] bg-[#0A0F24]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(34,211,238,0.25)] bg-cyan-400/10 text-[#22D3EE]">
                  <Cookie className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold text-[#F8FAFC]">
                    Cookies on this site
                  </p>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                    We use strictly necessary cookies and local storage to run
                    this website and remember your choice. We do not use
                    advertising, analytics, or marketing cookies. Read our{' '}
                    <a
                      href="/cookie-policy"
                      className="text-[#22D3EE] underline underline-offset-2 transition-colors hover:text-[#67E8F9]"
                    >
                      Cookie Policy
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
                <Button onClick={acknowledge} className="w-full sm:w-auto">
                  Got it
                </Button>
                <button
                  type="button"
                  onClick={() => setPreferencesOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {preferencesOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setPreferencesOpen(false);
                setBannerOpen(!readCookieConsent());
              }
            }}
          >
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-preferences-title"
              tabIndex={-1}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[rgba(34,211,238,0.28)] bg-[#0A0F24] p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow-label">PRIVACY</p>
                  <h2
                    id="cookie-preferences-title"
                    className="mt-2 font-heading text-2xl font-bold text-[#F8FAFC]"
                  >
                    Cookie preferences
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#94A3B8]">
                    This site currently uses only strictly necessary cookies and
                    local storage. There are no analytics, advertising, or
                    marketing cookies to opt into at the moment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPreferencesOpen(false);
                    setBannerOpen(!readCookieConsent());
                  }}
                  aria-label="Close cookie preferences"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[rgba(34,211,238,0.5)] hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-3">
                <CategoryRow
                  icon={ShieldCheck}
                  title="Strictly necessary"
                  description="Required for the website to work, including remembering your cookie choice and core site functionality. These cannot be turned off."
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
                If we introduce optional cookies in the future, we will ask for
                your permission before setting them and update this dialog with
                the relevant choices.
              </p>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                <Button onClick={acknowledge} className="w-full sm:w-auto">
                  Got it
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
