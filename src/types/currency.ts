export interface Country {
  name: string; alpha2: string; alpha3: string; currency: string; currencies: string[];
  currencyName: string; currencySymbol: string; locale: string; flag: string; languages: string[];
}
export interface Rates { base: 'INR'; date: string; rates: Record<string, number> }
