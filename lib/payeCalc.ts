/**
 * Kenya PAYE (Pay As You Earn) Tax Calculator — 2026
 * Based on KRA tax bands as of 2025/2026 Finance Act.
 */

export type PAYEResult = {
  grossSalary: number;
  taxablePay: number;
  incomeTax: number;
  personalRelief: number;
  insuranceRelief: number;
  netTax: number;
  nhif: number;
  nssf: number;
  housingLevy: number;
  totalDeductions: number;
  netPay: number;
};

// KRA 2024/2025 tax bands (monthly)
const TAX_BANDS = [
  { limit: 24000, rate: 0.1 },
  { limit: 8333, rate: 0.25 },
  { limit: 467667, rate: 0.3 },
  { limit: Infinity, rate: 0.35 },
];

const PERSONAL_RELIEF = 2400; // per month

function calcIncomeTax(taxable: number): number {
  let tax = 0;
  let remaining = taxable;

  for (const band of TAX_BANDS) {
    if (remaining <= 0) break;
    const taxable_in_band = Math.min(remaining, band.limit);
    tax += taxable_in_band * band.rate;
    remaining -= taxable_in_band;
  }

  return Math.max(0, tax);
}

function calcNHIF(gross: number): number {
  if (gross <= 5999) return 150;
  if (gross <= 7999) return 300;
  if (gross <= 11999) return 400;
  if (gross <= 14999) return 500;
  if (gross <= 19999) return 600;
  if (gross <= 24999) return 750;
  if (gross <= 29999) return 850;
  if (gross <= 34999) return 900;
  if (gross <= 39999) return 950;
  if (gross <= 44999) return 1000;
  if (gross <= 49999) return 1100;
  if (gross <= 59999) return 1200;
  if (gross <= 69999) return 1300;
  if (gross <= 79999) return 1400;
  if (gross <= 89999) return 1500;
  if (gross <= 99999) return 1600;
  return 1700;
}

function calcNSSF(gross: number): number {
  // NSSF Tier I: 6% on lower earnings limit (KES 7,000), capped at KES 420
  // NSSF Tier II: 6% on earnings above KES 7,000 up to KES 36,000
  const TIER_I_LIMIT = 7000;
  const TIER_II_LIMIT = 36000;
  const RATE = 0.06;

  const tier1 = Math.min(gross, TIER_I_LIMIT) * RATE;
  const tier2 = Math.max(0, Math.min(gross, TIER_II_LIMIT) - TIER_I_LIMIT) * RATE;
  return Math.round(tier1 + tier2);
}

function calcHousingLevy(gross: number): number {
  // 1.5% of gross (Affordable Housing Levy)
  return Math.round(gross * 0.015);
}

export function calculatePAYE(gross: number): PAYEResult {
  const nssf = calcNSSF(gross);
  const taxablePay = Math.max(0, gross - nssf);
  const rawTax = calcIncomeTax(taxablePay);
  const nhif = calcNHIF(gross);
  const insuranceRelief = Math.round(nhif * 0.15);
  const netTax = Math.max(0, rawTax - PERSONAL_RELIEF - insuranceRelief);
  const housingLevy = calcHousingLevy(gross);

  const totalDeductions = netTax + nhif + nssf + housingLevy;
  const netPay = gross - totalDeductions;

  return {
    grossSalary: gross,
    taxablePay,
    incomeTax: Math.round(rawTax),
    personalRelief: PERSONAL_RELIEF,
    insuranceRelief,
    netTax: Math.round(netTax),
    nhif,
    nssf,
    housingLevy,
    totalDeductions: Math.round(totalDeductions),
    netPay: Math.round(netPay),
  };
}

export function formatKES(n: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}
