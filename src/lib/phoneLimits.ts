import { findCountryByCode } from '@/data/countryCodes';

// Countries whose mobile numbers always have the same length.
const FIXED_LENGTH = new Set(['in', 'us', 'ca', 'ae', 'sg', 'au', 'cn', 'fr', 'sa', 'pk', 'bd']);

/** Allowed number of digits (without country code) for the selected country. */
export function phoneLimits(code: string, iso?: string) {
  const country = findCountryByCode(code, iso);
  const typical = country.digits;
  const fixed = FIXED_LENGTH.has(country.iso);
  return {
    name: country.name,
    min: fixed ? typical : Math.max(4, typical - 2),
    max: fixed ? typical : typical + 2,
  };
}

/** Returns true when valid (empty is allowed), otherwise an error message. */
export function validatePhone(value: string, code: string, iso?: string) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return true;
  const { name, min, max } = phoneLimits(code, iso);
  if (digits.length >= min && digits.length <= max) return true;
  return min === max
    ? `Enter exactly ${min} digits for ${name} (${code})`
    : `Enter ${min}–${max} digits for ${name} (${code})`;
}