import { initializePaddle } from '@paddle/paddle-js';

let paddlePromise;

function requiredEnv(name, value) {
  if (!value || !String(value).trim()) {
    throw new Error(
      `Missing ${name}. Copy .env.example to .env and fill in your Paddle values.`
    );
  }
  return String(value).trim();
}

/**
 * Reads and validates the Paddle environment configuration.
 *
 * The environment is never defaulted: a missing value throws so we can never
 * accidentally run checkout against the wrong Paddle account.
 */
export function getPaddleConfig() {
  const environment = requiredEnv(
    'VITE_PADDLE_ENV',
    import.meta.env.VITE_PADDLE_ENV
  );

  if (environment !== 'sandbox' && environment !== 'production') {
    throw new Error(
      `VITE_PADDLE_ENV must be "sandbox" or "production" (received "${environment}").`
    );
  }

  const token = requiredEnv(
    'VITE_PADDLE_CLIENT_TOKEN',
    import.meta.env.VITE_PADDLE_CLIENT_TOKEN
  );

  const expectedPrefix = environment === 'sandbox' ? 'test_' : 'live_';
  if (!token.startsWith(expectedPrefix)) {
    throw new Error(
      `VITE_PADDLE_CLIENT_TOKEN must start with "${expectedPrefix}" when VITE_PADDLE_ENV is "${environment}". Refusing to initialise Paddle against the wrong account.`
    );
  }

  return { environment, token };
}

/**
 * Initialises Paddle.js once and reuses the same instance.
 * The returned promise rejects if configuration is missing or Paddle fails.
 */
export function loadPaddle() {
  if (!paddlePromise) {
    let config;
    try {
      config = getPaddleConfig();
    } catch (error) {
      // Surface configuration errors as a rejected promise so callers can
      // render a fallback instead of crashing the whole app.
      return Promise.reject(error);
    }

    const { environment, token } = config;

    paddlePromise = initializePaddle({
      environment,
      token,
      checkout: {
        settings: {
          // Inline checkout renders into this element (see CheckoutPanel).
          frameTarget: 'taha-checkout-frame',
          frameInitialHeight: 760,
          frameStyle: 'width: 100%; border: none; background: transparent;',
          theme: 'dark',
        },
      },
    })
      .then((paddle) => {
        if (!paddle) {
          throw new Error('Paddle.js did not initialise.');
        }
        return paddle;
      })
      .catch((error) => {
        // Allow a later attempt (e.g. after fixing env vars and reloading).
        paddlePromise = undefined;
        throw error;
      });
  }

  return paddlePromise;
}
