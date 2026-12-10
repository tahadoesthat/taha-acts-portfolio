import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Cookie,
  Megaphone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Button } from './ui/Primitives';
import {
  defaultCookiePreferences,
  OPEN_COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from '../lib/cookieConsent';

function ConsentToggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F24] ${
        checked
          ? 'border-[#22D3EE] bg-[#06B6D4]'
          : 'border-white/25 bg-white/10'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-[#F8FAFC] shadow transition-transform ${
          checked ? 'translate-x-[22px]' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

function CategoryRow({ icon: Icon, title, description, checked, onChange }) {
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

        {onChange ? (
          <ConsentToggle
            checked={checked}
            onChange={onChange}
            label={`${title} cookies`}
          />
        ) : (
          <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            Always on
          </span>
        )}
      </div>
    </div>
  );
}

export default function CookieBanner() {
  const [bannerOpen, setBannerOpen] = useState(() => !readCookieConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [draft, setDraft] = useState(
    () => readCookieConsent()?.preferences ?? { ...defaultCookiePreferences }
  );

  useEffect(() => {
    const handleOpenSettings = () => {
      const stored = readCookieConsent();
      setDraft(stored?.preferences ?? { ...defaultCookiePreferences });
      setBannerOpen(!stored);
      setPreferencesOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  useEffect(() => {
    if (!preferencesOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreferencesOpen(false);
        setBannerOpen(!readCookieConsent());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [preferencesOpen]);

  const closePreferences = () => {
    setPreferencesOpen(false);
    setBannerOpen(!readCookieConsent());
  };

  const save = (preferences) => {
    saveCookieConsent(preferences);
    setBannerOpen(false);
    setPreferencesOpen(false);
  };

  const acceptAll = () =>
    save({ necessary: true, analytics: true, marketing: true });

  const essentialOnly = () => save({ ...defaultCookiePreferences });

  const savePreferences = () => save(draft);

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
                    this website, remember your choice, and support core site functionality. We do not use advertising
                    or analytics cookies. Read our{' '}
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
                <Button onClick={acceptAll} className="w-full sm:w-auto">
                  Accept all
                </Button>
                <Button
                  variant="secondary"
                  onClick={essentialOnly}
                  className="w-full sm:w-auto"
                >
                  Essential only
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

      {preferencesOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePreferences();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-preferences-title"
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
                  We keep cookies to a minimum. Choose whether to allow optional
                  cookies. You can change this at any time using the{' '}
                  <strong className="font-semibold text-[#CBD5E1]">
                    Cookie settings
                  </strong>{' '}
                  link in the footer.
                </p>
              </div>

              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
                autoFocus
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
              <CategoryRow
                icon={BarChart3}
                title="Analytics"
                description="Would help us understand how visitors use the site so we can improve it. We do not currently set analytics cookies."
                checked={draft.analytics}
                onChange={(value) =>
                  setDraft((prev) => ({ ...prev, analytics: value }))
                }
              />
              <CategoryRow
                icon={Megaphone}
                title="Marketing"
                description="Would help measure advertising campaigns or show relevant ads. We do not currently set marketing or advertising cookies."
                checked={draft.marketing}
                onChange={(value) =>
                  setDraft((prev) => ({ ...prev, marketing: value }))
                }
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
              <Button
                variant="secondary"
                onClick={essentialOnly}
                className="w-full sm:w-auto"
              >
                Essential only
              </Button>
              <Button
                variant="secondary"
                onClick={acceptAll}
                className="w-full sm:w-auto"
              >
                Accept all
              </Button>
              <Button onClick={savePreferences} className="w-full sm:w-auto">
                Save preferences
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
