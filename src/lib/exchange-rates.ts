import fallback from '@/data/exchange-rates.json';
import type { Rates } from '@/types/currency';

const KEY = 'mmw-rates', HOURS = 12;
const SOURCES = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.min.json',
  'https://latest.currency-api.pages.dev/v1/currencies/inr.min.json',
];
export const fallbackRates = fallback as Rates;

export function validRates(value: unknown): value is Rates {
  const r = value as Rates | null;
  return !!r && typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && typeof r.rates === 'object' && !!r.rates && Number.isFinite(r.rates.USD) && r.rates.USD > 0;
}
function cached(): Rates | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    return c && Date.now() - c.at < HOURS * 3600e3 && validRates(c.data) ? c.data : null;
  } catch { return null; }
}
/** One request for the whole site, kept for 12 hours. Any failure gives the rates stored with the site. */
export async function loadRates(): Promise<Rates> {
  const hit = cached();
  if (hit) return hit;
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(5000), referrerPolicy: 'no-referrer' });
      if (!res.ok) continue;
      const json = (await res.json()) as { date?: string; inr?: Record<string, number> };
      const rates: Record<string, number> = { INR: 1 };
      for (const code of Object.keys(fallbackRates.rates)) {
        const v = json.inr?.[code.toLowerCase()];
        if (typeof v === 'number' && Number.isFinite(v) && v > 0) rates[code] = v;
      }
      const data = { base: 'INR', date: json.date, rates } as Rates;
      if (!validRates(data)) continue;
      try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* private mode */ }
      return data;
    } catch { /* try the next source */ }
  }
  return fallbackRates;
}
