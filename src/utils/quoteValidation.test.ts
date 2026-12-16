import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatFrenchDate,
  formatQuoteReference,
  getServiceById,
  isValidPhone,
  normalizePhone,
  validateQuoteForm,
  type QuoteFormInput,
} from './quoteValidation';

const VALID_INPUT: QuoteFormInput = {
  fullName: 'Aminata Diallo',
  email: 'aminata.diallo@horizon-dakar.sn',
  phone: '+221 77 450 28 19',
  serviceId: 'conferences',
  eventDate: '2026-12-20',
  guestCount: '180',
  message: 'Conférence annuelle sur la finance durable à Dakar avec traduction simultanée.',
};

test('normalizePhone strips formatting characters', () => {
  assert.equal(normalizePhone('+221 (77) 450-28.19'), '+221774502819');
});

test('isValidPhone accepts Senegalese and international numbers and rejects invalid ones', () => {
  assert.equal(isValidPhone('+221 77 450 28 19'), true);
  assert.equal(isValidPhone('06 12 34 56 78'), true);
  assert.equal(isValidPhone('1234'), false);
  assert.equal(isValidPhone('abc 77 450'), false);
});

test('validateQuoteForm passes for valid submission', () => {
  const result = validateQuoteForm(VALID_INPUT, '2026-12-06');
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateQuoteForm catches empty fields, past date, invalid email, and short message', () => {
  const result = validateQuoteForm(
    {
      fullName: 'A',
      email: 'invalide',
      phone: '123',
      serviceId: 'mariages',
      eventDate: '2025-01-01',
      guestCount: '5',
      message: 'Trop court',
    },
    '2026-12-06'
  );

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.eventDate);
  assert.ok(result.errors.guestCount);
  assert.ok(result.errors.message);
});

test('formatQuoteReference creates deterministic prefixed codes', () => {
  assert.equal(formatQuoteReference('mariages', 42), 'TE-MAR-1042');
  assert.equal(formatQuoteReference('conferences', 1205), 'TE-CNF-2205');
  assert.equal(formatQuoteReference('professionnels', 0), 'TE-PRO-1000');
});

test('getServiceById resolves matching service metadata', () => {
  const service = getServiceById('ceremonies');
  assert.equal(service.id, 'ceremonies');
  assert.equal(service.category, 'Privé');
});

test('formatFrenchDate formats ISO dates in natural French', () => {
  assert.equal(formatFrenchDate('2026-12-22'), '22 décembre 2026');
  assert.equal(formatFrenchDate('2027-01-01'), '1er janvier 2027');
  assert.equal(formatFrenchDate('invalide'), 'invalide');
});
