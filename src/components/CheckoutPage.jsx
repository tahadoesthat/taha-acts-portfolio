import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Lock, Sparkles } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { pricingTiers } from '../data/pricingTiers';
import { usePaddlePrices } from '../hooks/usePaddlePrices';
import { LogoMark } from './ui/Primitives';
import PaddlePrice from './PaddlePrice';

const BILLING = {
  month: { label: 'Monthly', suffix: '/mo', note: 'Billed monthly' },
  year: { label: 'Yearly', suffix: '/yr', note: 'Billed yearly' },
};

/**
 * Formats a Paddle checkout amount (major units, e.g. 199.99) with its
 * currency. Paddle's checkout events expose tax and totals as numbers only —
 * there is no formattedTotals equivalent — so they are formatted for display
 * here. The values themselves always come from Paddle.
 */
function formatAmount(amount, currencyCode) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  if (!currencyCode) return null;

  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  } catch {
    return null;
  }
}

export default function CheckoutPage() {
  const params = new URLSearchParams(window.location.search);
  const tierId = params.get('tier') ?? '';
  const billing = params.get('billing') === 'year' ? 'year' : 'month';

  const tier = pricingTiers.find((item) => item.id === tierId) ?? null;
  const tierName = tier
    ? tier.name.charAt(0) + tier.name.slice(1).toLowerCase()
    : '';
  const billingInfo = BILLING[billing];

  const { paddle, prices, loading, error } = usePaddlePrices();
  const openedRef = useRef(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const [breakdown, setBreakdown] = useState(null);

  const mainPrice = tier ? prices[tier.priceId[billing]] : null;
  const setupPrice = tier ? prices[tier.priceId.setup] : null;
  const isMonthly = billing === 'month';

  const currencyCode = breakdown?.currencyCode;
  const total = formatAmount(breakdown?.totals?.total, currencyCode);
  const tax = formatAmount(breakdown?.totals?.tax, currencyCode);

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = tier
      ? `${tierName} checkout | ${siteContent.brand.name}`
      : `Checkout | ${siteContent.brand.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [tier, tierName]);

  // Capture the totals Paddle calculates for this checkout (tax included) so
  // the breakdown modal always shows the exact amount due.
  useEffect(() => {
    if (!paddle) return undefined;

    const handleEvent = (event) => {
      const data = event?.data;
      if (!data || (!data.totals && !data.items)) return;

      setBreakdown((prev) => ({
        currencyCode: data.currency_code ?? prev?.currencyCode ?? null,
        totals: data.totals ?? prev?.totals ?? null,
        recurringTotals:
          data.recurring_totals ?? prev?.recurringTotals ?? null,
        items:
          Array.isArray(data.items) && data.items.length > 0
            ? data.items
            : prev?.items ?? [],
      }));
    };

    try {
      paddle.Update({ eventCallback: handleEvent });
    } catch (err) {
      console.error(
        '[CheckoutPage] could not subscribe to checkout events:',
        err
      );
    }

    return () => {
      try {
        paddle.Update({ eventCallback: undefined });
      } catch {
        // Ignore: Paddle may already be torn down.
      }
    };
  }, [paddle]);

  // Open Paddle's inline checkout once both Paddle and the tier are ready.
  useEffect(() => {
    if (!paddle || !tier || openedRef.current) return;

    const priceId = tier.priceId[billing];
    if (!priceId) {
      setCheckoutError('This plan is not configured for checkout yet.');
      return;
    }

    openedRef.current = true;

    const items = [{ priceId, quantity: 1 }];
    if (isMonthly && tier.priceId.setup) {
      items.push({ priceId: tier.priceId.setup, quantity: 1 });
    }

    const settings = {
      displayMode: 'inline',
      variant: 'one-page',
      theme: 'dark',
      successUrl: `${window.location.origin}/welcome`,
    };

    try {
      paddle.Checkout.open({ items, settings });
    } catch (err) {
      console.error('[CheckoutPage] failed to open checkout:', err);
      setCheckoutError(
        err?.message || 'Could not load checkout. Please try again.'
      );
    }
  }, [paddle, tier, billing, isMonthly]);

  // Close the checkout frame when leaving the page.
  useEffect(() => {
    return () => {
      try {
        paddle?.Checkout?.close?.();
      } catch {
        // The frame may already be gone.
      }
    };
  }, [paddle]);

  const errorMessage = import.meta.env.DEV
    ? error
    : 'Live pricing is temporarily unavailable. Please try again or get in touch.';

  return (
    <div className="min-h-screen bg-[#050816] bg-network-mesh text-[#CBD5E1] font-body">
      <a
        href="#checkout-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#06B6D4] focus:px-5 focus:py-3 focus:font-heading focus:text-xs focus:font-bold focus:uppercase focus:text-[#031018] focus:shadow-cyan-glow"
      >
        Skip to content
      </a>

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-[rgba(34,211,238,0.16)] bg-[#050816]/85 backdrop-blur-md">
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

          <a
            href="/#packages"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,211,238,0.22)] bg-white/[0.04] px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] transition-colors hover:border-[rgba(34,211,238,0.5)] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to packages
          </a>
        </div>
      </header>

      <main id="checkout-main" className="mx-auto max-w-container px-4 py-10 sm:px-6 lg:py-14">
        {!tier ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[rgba(34,211,238,0.25)] bg-[#0A0F24] p-8 text-center">
            <h1 className="font-heading text-2xl font-bold text-[#F8FAFC]">
              Choose a plan first
            </h1>
            <p className="mt-3 text-sm text-[#94A3B8]">
              This checkout link doesn&apos;t include a valid plan. Pick a
              package and we&apos;ll bring you straight back here.
            </p>
            <a
              href="/#packages"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#06B6D4] px-6 py-3 font-heading text-sm font-semibold text-[#031018] transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              View packages
            </a>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="eyebrow-label">SECURE CHECKOUT</p>
              <h1 className="mt-3 font-heading text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Complete your order
              </h1>
              <p className="mt-2 text-sm text-[#94A3B8]">
                You&apos;re subscribing to the {tierName} plan, billed{' '}
                {billingInfo.label.toLowerCase()}. Tax is calculated at checkout.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
              {/* Order summary / service details */}
              <aside className="lg:col-span-2">
                <div className="rounded-2xl border border-[rgba(34,211,238,0.22)] bg-[#0A0F24] p-6 lg:sticky lg:top-24">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#22D3EE]">
                      {tier.name}
                    </span>
                    {tier.popularBadge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-accent px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-[#031018]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {tier.popularBadge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm font-medium text-[#CBD5E1]">
                    {tier.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-heading text-4xl font-bold text-[#F8FAFC]">
                      {mainPrice ? <PaddlePrice value={mainPrice} /> : loading ? '…' : '—'}
                    </span>
                    <span className="text-base text-[#94A3B8]">
                      {billingInfo.suffix}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {billingInfo.note}
                    {mainPrice ? ' · taxes calculated at checkout' : ''}
                  </p>

                  <div className="mt-6 rounded-xl border border-[rgba(34,211,238,0.22)] bg-white/[0.03] p-5">
                    <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#22D3EE]">
                      Order breakdown
                    </p>

                    <ul className="mt-4 space-y-3">
                      <li className="flex items-start justify-between gap-4">
                        <span className="text-base text-[#CBD5E1] sm:text-lg">
                          {billingInfo.label} subscription
                        </span>
                        <span className="shrink-0 text-right font-heading text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                          {mainPrice ? (
                            <>
                              <PaddlePrice value={mainPrice} />
                              <span className="text-sm font-normal text-[#94A3B8]">
                                {billingInfo.suffix}
                              </span>
                            </>
                          ) : (
                            '—'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start justify-between gap-4">
                        <span className="text-base text-[#CBD5E1] sm:text-lg">
                          One-time setup fee
                        </span>
                        <span className="shrink-0 text-right font-heading text-lg font-semibold sm:text-xl">
                          {isMonthly ? (
                            <span className="text-[#F8FAFC]">
                              {setupPrice ? (
                                <PaddlePrice value={setupPrice} />
                              ) : (
                                tier.setupPrice
                              )}
                            </span>
                          ) : (
                            <span className="text-emerald-300">Free</span>
                          )}
                        </span>
                      </li>
                    </ul>

                    <div className="my-5 border-t border-white/10" />

                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#94A3B8] sm:text-base">
                        Total due today
                      </span>
                      <span className="font-heading text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                        {total ? (
                          <PaddlePrice value={total} />
                        ) : error || checkoutError ? (
                          <span className="text-base font-normal text-amber-200 sm:text-lg">
                            Unavailable
                          </span>
                        ) : (
                          <span className="animate-pulse text-base font-normal text-[#94A3B8] sm:text-lg">
                            Calculating…
                          </span>
                        )}
                      </span>
                    </div>

                    {typeof breakdown?.totals?.tax === 'number' && (
                      <p className="mt-1 text-right text-xs text-[#64748B] sm:text-sm">
                        {breakdown.totals.tax > 0 && tax
                          ? `Includes ${tax} tax`
                          : 'No tax applies for your location.'}
                      </p>
                    )}

                    {mainPrice && (
                      <p className="mt-4 text-sm text-[#94A3B8]">
                        {isMonthly ? (
                          <>
                            Then{' '}
                            <span className="font-medium text-[#F8FAFC]">
                              {mainPrice}
                            </span>{' '}
                            per month after your first billing period.
                          </>
                        ) : (
                          <>
                            Renews at{' '}
                            <span className="font-medium text-[#F8FAFC]">
                              {mainPrice}
                            </span>{' '}
                            per year.
                          </>
                        )}
                      </p>
                    )}

                    <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
                      Amounts are calculated by Paddle, include any applicable
                      tax and are charged securely through the payment form.
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature.text}
                          className={`flex items-start gap-2.5 text-sm ${
                            feature.isPlus
                              ? 'rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-2.5 font-medium text-[#F8FAFC]'
                              : 'text-[#CBD5E1]'
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              feature.isPlus ? 'text-[#A3E635]' : 'text-[#22D3EE]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 text-xs leading-relaxed text-[#64748B]">
                    {siteContent.packages.microcopy}
                  </p>
                </div>
              </aside>

              {/* Paddle inline checkout */}
              <section className="lg:col-span-3">
                <div className="rounded-2xl border border-white/10 bg-[#0A0F24] p-5 sm:p-6">
                  <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                    <Lock className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    Payment details
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {checkoutError && (
                    <p
                      role="alert"
                      className="mb-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                    >
                      {checkoutError}
                    </p>
                  )}

                  <div className="rounded-xl border border-white/10 bg-[#050816] p-2 sm:p-4">
                    {loading && !mainPrice && (
                      <div className="flex min-h-[520px] items-center justify-center text-sm text-[#94A3B8]">
                        <span className="animate-pulse">Loading checkout…</span>
                      </div>
                    )}
                    <div className="taha-checkout-frame" />
                  </div>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
