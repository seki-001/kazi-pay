"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTip,
  ResponsiveContainer, Cell
} from "recharts";
import type { CostOfLiving } from "@/lib/countyData";
import { professions } from "@/lib/salaryData";
import AdSlot from "@/app/components/AdSlot";
import { formatKES } from "@/lib/payeCalc";
import { getCounty } from "@/lib/countyData";

const NAIROBI_SLUG = "nairobi";

type Props = { county: CostOfLiving };

export default function CountyPageClient({ county }: Props) {
  const [salary, setSalary] = useState("");
  const nairobi = getCounty(NAIROBI_SLUG);

  const salaryNum = parseInt(salary.replace(/,/g, ""), 10) || 0;
  const monthlyCosts = county.avgRent1BR + Math.round((county.foodIndex / 100) * 15000) + county.transportMonthly + county.utilitiesMonthly;
  const canAfford = salaryNum > 0 ? salaryNum >= monthlyCosts : null;

  // Top professions in this county based on countyBreakdown match
  const topProfessions = professions
    .filter((p) => p.countyBreakdown.some((cb) => cb.county === county.name))
    .sort((a, b) => {
      const aVal = a.countyBreakdown.find((cb) => cb.county === county.name)?.avg ?? 0;
      const bVal = b.countyBreakdown.find((cb) => cb.county === county.name)?.avg ?? 0;
      return bVal - aVal;
    })
    .slice(0, 5);

  const costBreakdown = [
    { label: "Rent (1BR)", value: county.avgRent1BR, color: "#10b981" },
    { label: "Food", value: Math.round((county.foodIndex / 100) * 15000), color: "#f59e0b" },
    { label: "Transport", value: county.transportMonthly, color: "#3b82f6" },
    { label: "Utilities", value: county.utilitiesMonthly, color: "#8b5cf6" },
  ];

  const comparisons = nairobi
    ? [
        { label: "1BR Rent", county: county.avgRent1BR, nairobi: nairobi.avgRent1BR },
        { label: "3BR Rent", county: county.avgRent3BR, nairobi: nairobi.avgRent3BR },
        { label: "Food Index", county: county.foodIndex, nairobi: 100, isIndex: true },
        { label: "Transport", county: county.transportMonthly, nairobi: nairobi.transportMonthly },
        { label: "Utilities", county: county.utilitiesMonthly, nairobi: nairobi.utilitiesMonthly },
      ]
    : [];

  const faqs = [
    {
      q: `How much does it cost to live in ${county.name}?`,
      a: `The estimated monthly cost of living in ${county.name} is around ${formatKES(monthlyCosts)} for a single person renting a 1-bedroom apartment. This includes rent (${formatKES(county.avgRent1BR)}), food (approx. ${formatKES(Math.round((county.foodIndex / 100) * 15000))}), transport (${formatKES(county.transportMonthly)}), and utilities (${formatKES(county.utilitiesMonthly)}).`,
    },
    {
      q: `Is ${county.name} cheaper than Nairobi?`,
      a: `${county.overallIndex < 100 ? `Yes, ${county.name} is approximately ${100 - county.overallIndex}% cheaper than Nairobi overall. The cost of living index for ${county.name} is ${county.overallIndex} compared to Nairobi's baseline of 100.` : `${county.name} has a similar cost of living to Nairobi.`}`,
    },
    {
      q: `What salary do I need to live comfortably in ${county.name}?`,
      a: `To live comfortably in ${county.name}, you should earn at least ${formatKES(monthlyCosts * 1.5)} per month. This allows for basic living expenses plus savings and discretionary spending. A salary of ${formatKES(monthlyCosts)} would cover basic needs.`,
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-4xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs mb-6 pt-4" style={{ color: "#475569" }}>
          <Link href="/" style={{ color: "#475569" }}>Home</Link>
          <span>/</span>
          <Link href="/county" style={{ color: "#475569" }}>Counties</Link>
          <span>/</span>
          <span style={{ color: "#94a3b8" }}>{county.name}</span>
        </nav>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            Cost of Living in {county.name}, Kenya 2026
          </h1>
          <div className="flex flex-wrap gap-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: county.overallIndex < 70 ? "rgba(16,185,129,0.12)" : county.overallIndex < 90 ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)",
                color: county.overallIndex < 70 ? "#10b981" : county.overallIndex < 90 ? "#f59e0b" : "#ef4444",
                border: `1px solid ${county.overallIndex < 70 ? "rgba(16,185,129,0.25)" : county.overallIndex < 90 ? "rgba(245,158,11,0.25)" : "rgba(239,68,68,0.25)"}`,
              }}
            >
              Cost Index: {county.overallIndex}/100
            </span>
            <span className="px-3 py-1 rounded-full text-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}>
              Updated April 2026
            </span>
          </div>
        </motion.div>

        <AdSlot size="728x90" className="mb-8" />

        {/* Stats cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "1BR Rent", value: formatKES(county.avgRent1BR), sub: "/month" },
            { label: "3BR Rent", value: formatKES(county.avgRent3BR), sub: "/month" },
            { label: "Food Index", value: `${county.foodIndex}`, sub: "vs 100 Nairobi" },
            { label: "Transport", value: formatKES(county.transportMonthly), sub: "/month" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="text-lg font-bold" style={{ color: "#10b981" }}>{s.value}</div>
              <div className="text-xs mt-0.5" style={{ color: "#475569" }}>{s.sub}</div>
              <div className="text-xs mt-1" style={{ color: "#64748b" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Cost breakdown chart */}
        <div className="rounded-2xl p-6 mb-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <h2 className="text-lg font-bold mb-4" style={{ color: "#f1f5f9" }}>Monthly Cost Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={costBreakdown} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="label" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <RechartsTip formatter={(v) => [formatKES(Number(v)), "Cost"]} contentStyle={{ background: "rgba(10,10,15,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f1f5f9" }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {costBreakdown.map((item, i) => (
                  <Cell key={i} fill={item.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-between mt-4 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <span className="text-sm font-medium" style={{ color: "#94a3b8" }}>Estimated Total (basic)</span>
            <span className="text-base font-bold" style={{ color: "#10b981" }}>{formatKES(monthlyCosts)}/month</span>
          </div>
        </div>

        {/* Can I afford it? */}
        <div className="rounded-2xl p-6 mb-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <h2 className="text-lg font-bold mb-2" style={{ color: "#f1f5f9" }}>
            Can you afford to live in {county.name}?
          </h2>
          <p className="text-sm mb-4" style={{ color: "#64748b" }}>Enter your monthly salary to find out</p>
          <div className="relative mb-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold" style={{ color: "#10b981" }}>KES</span>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="Enter your monthly salary"
              className="w-full pl-14 pr-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9", caretColor: "#10b981" }}
            />
          </div>
          <AnimatePresence>
            {canAfford !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-xl p-4"
                style={{
                  background: canAfford ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
                  border: `1px solid ${canAfford ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.25)"}`,
                }}
              >
                <p className="font-semibold text-sm" style={{ color: canAfford ? "#10b981" : "#ef4444" }}>
                  {canAfford
                    ? `✓ Yes! ${formatKES(salaryNum)} covers the ${formatKES(monthlyCosts)} estimated monthly costs, leaving ${formatKES(salaryNum - monthlyCosts)} for savings.`
                    : `✗ Your salary of ${formatKES(salaryNum)} is below the estimated ${formatKES(monthlyCosts)} needed for basic living in ${county.name}.`}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Compare to Nairobi */}
        {nairobi && (
          <div className="rounded-2xl p-6 mb-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: "#f1f5f9" }}>
              {county.name} vs Nairobi
            </h2>
            <div className="space-y-3">
              {comparisons.map((c) => {
                const diff = ((c.county - c.nairobi) / c.nairobi) * 100;
                const cheaper = diff < 0;
                return (
                  <div key={c.label} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <span className="text-sm" style={{ color: "#94a3b8" }}>{c.label}</span>
                    <div className="flex items-center gap-3">
                      {!c.isIndex && <span className="text-sm" style={{ color: "#64748b" }}>{formatKES(c.county)}</span>}
                      {c.isIndex && <span className="text-sm" style={{ color: "#64748b" }}>{c.county}</span>}
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: cheaper ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
                          color: cheaper ? "#10b981" : "#ef4444",
                        }}
                      >
                        {cheaper ? "" : "+"}{diff.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Top professions */}
        {topProfessions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold mb-4" style={{ color: "#f1f5f9" }}>
              Top Paying Professions in {county.name}
            </h2>
            <div className="space-y-3">
              {topProfessions.map((prof) => {
                const countyAvg = prof.countyBreakdown.find((cb) => cb.county === county.name)?.avg ?? prof.avgSalary;
                return (
                  <Link key={prof.slug} href={`/salaries/${prof.slug}`}>
                    <div className="flex items-center justify-between p-4 rounded-xl transition-all" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.25)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}
                    >
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>{prof.name}</p>
                        <p className="text-xs capitalize" style={{ color: "#64748b" }}>{prof.industry}</p>
                      </div>
                      <span className="text-sm font-bold" style={{ color: "#10b981" }}>{formatKES(countyAvg)}/mo</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* SEO Content */}
        <div className="mb-10 space-y-5">
          <h2 className="text-xl font-bold" style={{ color: "#f1f5f9" }}>
            Cost of Living Tips for {county.name}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            Living in {county.name} offers {county.overallIndex < 70 ? "a very affordable lifestyle compared to Nairobi" : county.overallIndex < 90 ? "moderate costs relative to Nairobi" : "costs comparable to Nairobi"}. The overall cost of living index is {county.overallIndex} (Nairobi = 100), meaning your money {county.overallIndex < 100 ? `goes ${Math.round(100 / county.overallIndex * 100 - 100)}% further here` : "has similar purchasing power"}.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            Rental costs are {county.overallIndex < 80 ? "significantly lower" : "somewhat lower"} than Nairobi, with a 1-bedroom apartment averaging {formatKES(county.avgRent1BR)}/month compared to {nairobi ? formatKES(nairobi.avgRent1BR) : "KES 25,000"}/month in the capital. Food costs track at {county.foodIndex}% of Nairobi levels, and monthly transport runs around {formatKES(county.transportMonthly)}.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            When budgeting for life in {county.name}, allocate approximately 30–35% of your salary to rent, 20–25% to food, 10% to transport, and keep 20–25% for savings and discretionary expenses. A take-home salary of at least {formatKES(Math.round(monthlyCosts * 1.4))} per month allows a comfortable lifestyle in {county.name}.
          </p>
        </div>

        <AdSlot size="300x250" className="mb-8" />

        {/* FAQ */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4" style={{ color: "#f1f5f9" }}>Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                <button
                  className="w-full flex items-center justify-between p-4 text-left"
                  style={{ background: openFaq === i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)" }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-medium pr-4" style={{ color: "#f1f5f9" }}>{faq.q}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} style={{ color: "#64748b", flexShrink: 0 }}>▾</motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <div className="px-4 pb-4">
                        <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
