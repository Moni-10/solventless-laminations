import { inr } from './prices';

/** INR amount in another currency, e.g. "≈ $65,400 USD". Falls back to INR when the rate is missing or wrong. */
export function convertPrice(amount: number, currency: string, rate: number | undefined, locale: string): string {
  if (!Number.isFinite(amount) || amount <= 0) return 'Request a Quote';
  if (currency === 'INR' || !rate || !Number.isFinite(rate) || rate <= 0) return inr(amount);
  const value = amount * rate;
  try {
    const text = new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', ...(value >= 100 ? { maximumFractionDigits: 0 } : {}) }).format(value);
    return `≈ ${text}${text.includes(currency) ? '' : ` ${currency}`}`;
  } catch { return inr(amount); }
}
