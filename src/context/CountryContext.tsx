'use client';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import countries from '@/data/countries.json';
import { detectCountry } from '@/lib/country-detection';
import type { Country } from '@/types/currency';

export const allCountries = countries as Country[];
export const findCountry = (code: string | null) => allCountries.find((c) => c.alpha2 === code);
const HOME = findCountry('IN')!;
const KEY = 'mmw-country';
const Context = createContext<{ country: Country; setCountry: (code: string) => void }>({ country: HOME, setCountry: () => {} });

export function CountryProvider({ children }: { children: ReactNode }) {
  const [country, set] = useState<Country>(HOME);
  useEffect(() => {
    let alive = true;
    let saved: Country | undefined;
    try { saved = findCountry(sessionStorage.getItem(KEY)); } catch { /* private mode */ }
    if (saved) set(saved); // chosen by hand: kept for this visit only, the next visit opens with the visitor's location
    else detectCountry().then((code) => { const c = findCountry(code); if (alive && c) set((now) => (now === HOME ? c : now)); });
    return () => { alive = false; };
  }, []);
  const setCountry = useCallback((code: string) => {
    const c = findCountry(code);
    if (!c) return;
    set(c);
    try { sessionStorage.setItem(KEY, code); } catch { /* private mode */ }
  }, []);
  return <Context.Provider value={{ country, setCountry }}>{children}</Context.Provider>;
}
export const useCountry = () => useContext(Context);
