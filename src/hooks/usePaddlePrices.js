import { useEffect, useState } from 'react';
import { loadPaddle } from '../lib/paddle';
import { allPriceItems, missingPriceEnvVars } from '../data/pricingTiers';

/**
 * Initialises Paddle.js and fetches country-localized prices for every tier.
 *
 * `country` uses the same contract as the Paddle skill: pass an ISO country
 * code, or omit it / pass "OTHERS" to let Paddle infer the visitor's location
 * from their IP. "OTHERS" is never sent to Paddle as a country code.
 */
export function usePaddlePrices(country = 'OTHERS') {
  const [paddle, setPaddle] = useState(null);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    loadPaddle()
      .then((instance) => {
        if (active) setPaddle(instance);
      })
      .catch((err) => {
        console.error('[Paddle] initialisation failed:', err);
        if (active) {
          setError(err?.message || 'Paddle could not be initialised.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!paddle) return undefined;

    const missing = missingPriceEnvVars();
    if (missing.length > 0) {
      const message = `Missing Paddle price IDs: ${missing.join(
        ', '
      )}. Add them to .env (see .env.example).`;
      console.error('[Paddle]', message);
      setError(message);
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError(null);

    const params = {
      items: allPriceItems(),
      ...(country && country !== 'OTHERS'
        ? { address: { countryCode: country } }
        : {}),
    };

    paddle
      .PricePreview(params)
      .then((response) => {
        if (!active) return;

        const nextPrices = {};
        const lineItems = response?.data?.details?.lineItems ?? [];
        for (const item of lineItems) {
          nextPrices[item.price.id] = item.formattedTotals.total;
        }

        setPrices(nextPrices);
        setLoading(false);
      })
      .catch((err) => {
        console.error('[Paddle] PricePreview failed:', err);
        if (!active) return;
        setError("We couldn't load live prices. Please refresh the page.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [paddle, country]);

  return { paddle, prices, loading, error };
}
