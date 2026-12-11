import React, { useEffect, useRef, useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  defaultPackageId,
  getPackageLabel,
  packageOptions,
} from '../data/pricingTiers';
import { sendQuery } from '../lib/discord';
import {
  ENQUIRY_LIMITS,
  HONEYPOT_FIELD,
  LAST_SUBMIT_KEY,
  getCooldownRemaining,
  isFilledTooQuickly,
  isHoneypotTripped,
  normalizeEnquiry,
  validateEnquiry,
} from '../lib/enquiry';
import { Button } from './ui/Primitives';

const inputBase =
  'w-full min-h-[48px] rounded-xl bg-[#050816] border px-4 text-sm sm:text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400';
const labelBase =
  'block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#CBD5E1] mb-2';

const VALID_PACKAGE_IDS = packageOptions.map((option) => option.id);

function readLastSubmitAt() {
  try {
    return Number(window.localStorage.getItem(LAST_SUBMIT_KEY)) || 0;
  } catch {
    return 0;
  }
}

function recordSubmitAt() {
  try {
    window.localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
  } catch {
    // Storage can be unavailable in private mode; the in-memory cooldown below
    // still protects the current visit.
  }
}

export default function EnquiryForm({
  selectedPackageId,
  idPrefix = 'enquiry',
  onSuccess,
}) {
  const [formData, setFormData] = useState(() => ({
    name: '',
    contact: '',
    businessName: '',
    packageId: selectedPackageId ?? defaultPackageId,
    message: '',
  }));
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error' | 'submitError' | 'rateLimited'
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [syncedPackageId, setSyncedPackageId] = useState(
    selectedPackageId ?? defaultPackageId
  );
  // Set after mount so the "too fast to be human" check has a stable start time.
  const formStartedAt = useRef(0);

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  // Adjust state when the caller picks a different package (React's documented
  // "derive state from props" pattern) instead of syncing in an effect.
  if (selectedPackageId && selectedPackageId !== syncedPackageId) {
    setSyncedPackageId(selectedPackageId);
    setFormData((prev) => ({ ...prev, packageId: selectedPackageId }));
  }

  const validate = () => {
    const nextErrors = validateEnquiry(formData, VALID_PACKAGE_IDS);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === HONEYPOT_FIELD) {
      setHoneypot(value);
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    // Honeypot and "too fast to be human" checks. Pretend the enquiry was sent
    // so simple bots do not learn that they were filtered out.
    if (
      isHoneypotTripped({ [HONEYPOT_FIELD]: honeypot }) ||
      isFilledTooQuickly(Date.now() - formStartedAt.current)
    ) {
      setStatus('success');
      return;
    }

    const remaining = getCooldownRemaining(readLastSubmitAt());
    if (remaining > 0) {
      setCooldownSeconds(Math.ceil(remaining / 1000));
      setStatus('rateLimited');
      return;
    }

    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      await sendQuery({
        ...normalizeEnquiry(formData),
        packageLabel: getPackageLabel(formData.packageId),
      });
      recordSubmitAt();
      setStatus('success');
      setFormData((prev) => ({
        ...prev,
        name: '',
        contact: '',
        businessName: '',
        message: '',
      }));
      formStartedAt.current = Date.now();
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Failed to send query:', err);
      setStatus('submitError');
    }
  };

  const fieldClasses = (hasError) =>
    `${inputBase} ${
      hasError
        ? 'border-rose-400/70'
        : 'border-[rgba(34,211,238,0.2)] focus:border-cyan-400'
    }`;

  const messageLength = formData.message.length;
  const messageNearLimit = messageLength >= ENQUIRY_LIMITS.message * 0.9;

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <div
        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor={`${idPrefix}-company-website`}>
          Leave this field blank
        </label>
        <input
          id={`${idPrefix}-company-website`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelBase}>
            Your Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={ENQUIRY_LIMITS.name}
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Ayesha Khan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className={fieldClasses(errors.name)}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1.5 text-xs text-rose-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-contact`} className={labelBase}>
            Contact *
          </label>
          <input
            id={`${idPrefix}-contact`}
            name="contact"
            type="text"
            autoComplete="tel"
            maxLength={ENQUIRY_LIMITS.contact}
            value={formData.contact}
            onChange={handleChange}
            placeholder="Number/Email"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? `${idPrefix}-contact-error` : undefined}
            className={fieldClasses(errors.contact)}
          />
          {errors.contact && (
            <p id={`${idPrefix}-contact-error`} className="mt-1.5 text-xs text-rose-300">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-business`} className={labelBase}>
            Business Name{' '}
            <span className="font-body normal-case tracking-normal text-[#94A3B8]">
              (optional)
            </span>
          </label>
          <input
            id={`${idPrefix}-business`}
            name="businessName"
            type="text"
            autoComplete="organization"
            maxLength={ENQUIRY_LIMITS.businessName}
            value={formData.businessName}
            onChange={handleChange}
            placeholder="e.g. Studio Bloom"
            className={fieldClasses(false)}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-package`} className={labelBase}>
            Package *
          </label>
          <select
            id={`${idPrefix}-package`}
            name="packageId"
            value={formData.packageId}
            onChange={handleChange}
            aria-invalid={Boolean(errors.packageId)}
            aria-describedby={errors.packageId ? `${idPrefix}-package-error` : undefined}
            className={fieldClasses(errors.packageId)}
          >
            {packageOptions.map((option) => (
              <option key={option.id} value={option.id} className="bg-[#0A0F24] text-[#F8FAFC]">
                {option.label}
              </option>
            ))}
          </select>
          {errors.packageId && (
            <p id={`${idPrefix}-package-error`} className="mt-1.5 text-xs text-rose-300">
              {errors.packageId}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelBase}>
          Tell us about your business *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          maxLength={ENQUIRY_LIMITS.message}
          value={formData.message}
          onChange={handleChange}
          placeholder="What do you sell or offer, and when would you like to launch?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : `${idPrefix}-message-count`}
          className={`w-full rounded-xl bg-[#050816] border p-4 text-sm sm:text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
            errors.message
              ? 'border-rose-400/70'
              : 'border-[rgba(34,211,238,0.2)] focus:border-cyan-400'
          }`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          {errors.message ? (
            <p id={`${idPrefix}-message-error`} className="text-xs text-rose-300">
              {errors.message}
            </p>
          ) : (
            <span className="text-xs text-[#64748B]">
              Long messages are capped so Discord can accept them.
            </span>
          )}
          <span
            id={`${idPrefix}-message-count`}
            className={`shrink-0 text-xs tabular-nums ${
              messageNearLimit ? 'text-amber-300' : 'text-[#64748B]'
            }`}
          >
            {messageLength}/{ENQUIRY_LIMITS.message}
          </span>
        </div>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <span>Please fix the highlighted fields above before sending.</span>
        </div>
      )}

      {status === 'rateLimited' && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30 px-4 py-3 text-sm text-amber-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Please wait about {cooldownSeconds} second
            {cooldownSeconds === 1 ? '' : 's'} before sending another enquiry.
          </span>
        </div>
      )}

      {status === 'submitError' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" aria-hidden="true" />
          <span>
            Something went wrong sending your message. Please try again, or reach us directly
            on WhatsApp or email.
          </span>
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-3 text-sm text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <span>Thanks! Your enquiry is on its way — we'll get back to you soon.</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
