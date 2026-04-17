import type { Metadata } from "next";
import TakeHomeCalculator from "@/app/components/TakeHomeCalculator";
import AdSlot from "@/app/components/AdSlot";

export const metadata: Metadata = {
  title: "Kenya PAYE Take-Home Pay Calculator 2026 — KaziPay",
  description:
    "Calculate your exact take-home pay in Kenya after PAYE income tax, NHIF, NSSF, and the Affordable Housing Levy. Free, accurate 2026 Kenya salary calculator.",
  keywords: "Kenya PAYE calculator, take-home pay Kenya, salary after tax Kenya, NHIF NSSF calculator",
  alternates: { canonical: "https://kazipay.co.ke/calculator" },
};

export default function CalculatorPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            Kenya Take-Home Pay Calculator
          </h1>
          <p className="text-base" style={{ color: "#94a3b8" }}>
            Calculate your exact net salary after PAYE, NHIF, NSSF and Housing Levy — based on 2026 KRA tax bands.
          </p>
        </div>

        <AdSlot size="728x90" className="mb-8" />

        {/* Calculator */}
        <div
          className="rounded-2xl p-6 sm:p-8"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <TakeHomeCalculator defaultSalary={100000} />
        </div>

        {/* Info */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Tax Bands (2026)",
              items: [
                "0–24,000: 10%",
                "24,001–32,333: 25%",
                "32,334–500,000: 30%",
                "Above 500,000: 35%",
              ],
            },
            {
              title: "Reliefs & Deductions",
              items: [
                "Personal Relief: KES 2,400/mo",
                "NHIF: KES 150–1,700/mo",
                "NSSF: 6% up to KES 36,000",
                "Housing Levy: 1.5% of gross",
              ],
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <h3 className="text-sm font-semibold mb-3" style={{ color: "#f1f5f9" }}>
                {box.title}
              </h3>
              <ul className="space-y-1.5">
                {box.items.map((item) => (
                  <li key={item} className="text-xs flex items-start gap-2" style={{ color: "#94a3b8" }}>
                    <span style={{ color: "#10b981" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-invert max-w-none">
          <h2 className="text-xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            How Kenya PAYE Tax is Calculated in 2026
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            Kenya uses a progressive income tax system under the Income Tax Act. Your employer deducts PAYE (Pay As You Earn) every month before crediting your salary. The 2026 bands range from 10% on the first KES 24,000 to 35% on income above KES 500,000 per month.
          </p>
          <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "#f1f5f9" }}>
            What is NHIF and NSSF?
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            The National Hospital Insurance Fund (NHIF) provides health cover for employees and their dependants. The National Social Security Fund (NSSF) is a retirement savings scheme. Both are mandatory deductions for all employees under Kenyan law.
          </p>
          <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "#f1f5f9" }}>
            Affordable Housing Levy
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            Since 2024, a 1.5% Housing Levy (matched by employer) is deducted from gross pay to fund affordable housing projects. Both employee and employer contribute 1.5% each, totalling 3% of gross salary.
          </p>
        </div>

        <AdSlot size="300x250" className="mt-8" />
      </div>
    </div>
  );
}
