/* Builds countries.json and currencies.json from the maintained "world-countries" reference package (195 states).
   Run again after updating that package: node scripts/setup-data.mjs */
import fs from 'node:fs';
import { createRequire } from 'node:module';
const all = createRequire(import.meta.url)('world-countries');
// Reference data gaps / countries where another currency is the practical default.
const FIX = { FM: ['USD'], ZW: ['USD', 'ZWG'], BG: ['EUR'], BT: ['BTN', 'INR'], PA: ['USD', 'PAB'], PS: ['ILS', 'JOD'], KH: ['KHR', 'USD'], KI: ['AUD'] };
const names = new Intl.DisplayNames(['en'], { type: 'currency' });
const symbol = (c) => new Intl.NumberFormat('en', { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol' }).formatToParts(1).find((p) => p.type === 'currency').value;
const countries = all.filter((c) => c.unMember || ['VAT', 'PSE'].includes(c.cca3)).map((c) => {
  const codes = FIX[c.cca2] || Object.keys(c.currencies);
  return {
    name: c.name.common, alpha2: c.cca2, alpha3: c.cca3, currency: codes[0], currencies: codes,
    currencyName: names.of(codes[0]), currencySymbol: symbol(codes[0]), locale: `en-${c.cca2}`, flag: c.flag, languages: Object.values(c.languages || {}),
  };
});
// Names and order as given by the client in src/data/country-order.txt.
const ALIAS = { 'Democratic Republic of the Congo': 'CD', 'Republic of the Congo': 'CG', 'Turkey (Türkiye)': 'TR', "Côte d'Ivoire": 'CI', 'Czech Republic (Czechia)': 'CZ', 'State of Palestine': 'PS', 'Cabo Verde': 'CV', 'São Tomé and Príncipe': 'ST', 'Nauru (Naoero)': 'NR', 'Holy See (Vatican City)': 'VA' };
const order = fs.readFileSync('src/data/country-order.txt', 'utf8').split(/\r?\n/).filter(Boolean);
const sorted = order.map((name) => {
  const c = countries.find((x) => (ALIAS[name] ? x.alpha2 === ALIAS[name] : x.name === name));
  if (!c) throw new Error(`Country not recognised: ${name}`);
  return { ...c, name };
});
const left = countries.filter((c) => !sorted.some((s) => s.alpha2 === c.alpha2));
if (left.length || new Set(sorted.map((s) => s.alpha2)).size !== sorted.length) throw new Error('Missing or repeated: ' + left.map((c) => c.name));
const codes = [...new Set(countries.flatMap((c) => c.currencies))].sort();
fs.writeFileSync('src/data/countries.json', JSON.stringify(sorted, null, 1) + '\n');
fs.writeFileSync('src/data/currencies.json', JSON.stringify(codes.map((code) => ({ code, name: names.of(code), symbol: symbol(code) })), null, 1) + '\n');
console.log(countries.length, 'countries,', codes.length, 'currencies');
