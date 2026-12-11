import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENQUIRY_LIMITS,
  MIN_FILL_TIME_MS,
  SUBMIT_COOLDOWN_MS,
  getCooldownRemaining,
  isFilledTooQuickly,
  isHoneypotTripped,
  normalizeEnquiry,
  validateEnquiry,
} from '../src/lib/enquiry.js';

const PACKAGE_IDS = ['starter', 'growth', 'pro', 'enterprise'];

const validEnquiry = {
  name: 'Ayesha Khan',
  contact: 'ayesha@example.com',
  businessName: 'Studio Bloom',
  packageId: 'growth',
  message: 'We sell flowers and want to launch next month.',
};

test('validEnquiry passes validation', () => {
  assert.deepEqual(validateEnquiry(validEnquiry, PACKAGE_IDS), {});
});

test('empty enquiry reports every required field', () => {
  const errors = validateEnquiry({}, PACKAGE_IDS);
  assert.deepEqual(Object.keys(errors).sort(), [
    'contact',
    'message',
    'name',
    'packageId',
  ]);
});

test('short and over-long messages are rejected', () => {
  assert.match(
    validateEnquiry({ ...validEnquiry, message: 'short' }, PACKAGE_IDS).message,
    /at least/i
  );
  assert.match(
    validateEnquiry(
      { ...validEnquiry, message: 'x'.repeat(ENQUIRY_LIMITS.message + 1) },
      PACKAGE_IDS
    ).message,
    /under/i
  );
});

test('unknown package ids are rejected when a catalog is supplied', () => {
  assert.match(
    validateEnquiry({ ...validEnquiry, packageId: 'gold' }, PACKAGE_IDS).packageId,
    /available packages/i
  );
});

test('over-long optional business name is rejected', () => {
  assert.match(
    validateEnquiry(
      {
        ...validEnquiry,
        businessName: 'x'.repeat(ENQUIRY_LIMITS.businessName + 1),
      },
      PACKAGE_IDS
    ).businessName,
    /under/i
  );
});

test('normalizeEnquiry trims values and coerces missing fields', () => {
  assert.deepEqual(
    normalizeEnquiry({ name: '  Ada  ', message: ' hi ', extra: 'ignored' }),
    {
      name: 'Ada',
      contact: '',
      businessName: '',
      packageId: '',
      message: 'hi',
    }
  );
});

test('honeypot and fill-time heuristics behave as expected', () => {
  assert.equal(isHoneypotTripped({}), false);
  assert.equal(isHoneypotTripped({ companyWebsite: '   ' }), false);
  assert.equal(isHoneypotTripped({ companyWebsite: 'spam.example' }), true);

  assert.equal(isFilledTooQuickly(MIN_FILL_TIME_MS - 1), true);
  assert.equal(isFilledTooQuickly(MIN_FILL_TIME_MS), false);
});

test('cooldown counts down and clamps at zero', () => {
  const submittedAt = 1_000_000;
  assert.equal(getCooldownRemaining(0), 0);
  assert.equal(
    getCooldownRemaining(submittedAt, submittedAt + 10_000),
    SUBMIT_COOLDOWN_MS - 10_000
  );
  assert.equal(
    getCooldownRemaining(submittedAt, submittedAt + SUBMIT_COOLDOWN_MS),
    0
  );
  assert.equal(
    getCooldownRemaining(submittedAt, submittedAt + SUBMIT_COOLDOWN_MS + 5000),
    0
  );
});
