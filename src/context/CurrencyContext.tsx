'use client';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { fallbackRates, loadRates } from '@/lib/exchange-rates';
import type { Rates } from '@/types/currency';
import { useCountry } from './CountryContext';

const KEY = 'mmw-currency';
interface Value { currency: string; rates: Rates; setCurrency: (code: string | null) => void }
const Context = createContext<Value>({ currency: 'INR', rates: fallbackRates, setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const { country } = useCountry();
  const [chosen, setChosen] = useState<string | null>(null);
  const [rates, setRates] = useState<Rates>(fallbackRates);
  useEffect(() => { try { const c = sessionStorage.getItem(KEY); if (c && fallbackRates.rates[c]) setChosen(c); } catch { /* private mode */ } }, []);
  // The country's first currency that has a rate; INR when there is none.
  const currency = chosen ?? country.currencies.find((c) => rates.rates[c]) ?? 'INR';
  const foreign = currency !== 'INR';
  useEffect(() => {
    if (!foreign) return;
    let alive = true;
    loadRates().then((r) => { if (alive) setRates(r); });
    return () => { alive = false; };
  }, [foreign]);
  const setCurrency = useCallback((code: string | null) => {
    setChosen(code);
    try { if (code) sessionStorage.setItem(KEY, code); else sessionStorage.removeItem(KEY); } catch { /* private mode */ }
  }, []);
  return <Context.Provider value={{ currency, rates, setCurrency }}>{children}</Context.Provider>;
}
export const useCurrency = () => useContext(Context);
