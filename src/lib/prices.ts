import data from '@/data/prices.json';

export interface PriceRow { size: string; amount: number }
const sets = data.sets as Record<string, PriceRow[]>;
const machines = data.machines as Record<string, string>;

/** Sizes and INR prices of a machine; an empty list means "Price on Request". */
export const priceRows = (machine: string): PriceRow[] => sets[machines[machine] ?? ''] ?? [];
export const machineKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
