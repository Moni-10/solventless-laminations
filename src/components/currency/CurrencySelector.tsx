'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { allCountries, CountryProvider, useCountry } from '@/context/CountryContext';
import { CurrencyProvider, useCurrency } from '@/context/CurrencyContext';
import currencies from '@/data/currencies.json';
import { convertPrice } from '@/lib/currency-format';

const track = (event: string, value: string) => document.dispatchEvent(new CustomEvent('mmw:track', { detail: { event, value } }));

/** Sits in the machine's price box and converts every price on the page (elements with data-inr). */
function Selector() {
  const { country, setCountry } = useCountry();
  const { currency, rates, setCurrency } = useCurrency();
  const [box, setBox] = useState<HTMLElement | null>(null);
  const rate = rates.rates[currency];

  useEffect(() => { setBox(document.getElementById('lam-currency')); }, []);
  useEffect(() => {
    const apply = () => document.querySelectorAll<HTMLElement>('[data-inr]').forEach((el) => {
      const text = convertPrice(Number(el.dataset.inr), currency, rate, country.locale);
      // the size buttons are narrow: no sign and no second currency code there
      el.textContent = el.closest('.lam-size-options') ? text.replace(/^≈ /, '').replace(/ [A-Z]{3}$/, '') : text;
    });
    apply();
    document.addEventListener('lam:prices', apply); // js/lam-prices.js: another size was chosen
    return () => document.removeEventListener('lam:prices', apply);
  }, [currency, rate, country]);

  if (!box) return null;
  return createPortal(
    <div className={currency === 'INR' ? 'lam-currency' : 'lam-currency lam-currency-foreign'}>
      <select aria-label="Country" value={country.alpha2} onChange={(e) => { setCountry(e.target.value); setCurrency(null); track('country_change', e.target.value); }}>
        {allCountries.map((c) => <option key={c.alpha2} value={c.alpha2}>{c.name}</option>)}
      </select>
      <select aria-label="Currency" value={currency} onChange={(e) => { setCurrency(e.target.value); track('currency_change', e.target.value); }}>
        {currencies.filter((c) => rates.rates[c.code]).map((c) => <option key={c.code} value={c.code} title={c.name}>{c.code}</option>)}
      </select>
      {currency !== 'INR' && <p>Estimated price, converted from INR at the rate of {rates.date}. Shipping, taxes, duties and the final quotation may differ.</p>}
    </div>, box);
}
export default function CurrencySelector() {
  return <CountryProvider><CurrencyProvider><Selector /></CurrencyProvider></CountryProvider>;
}
