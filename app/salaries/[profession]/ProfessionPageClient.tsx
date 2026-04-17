"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTip,
  ResponsiveContainer, Cell
} from "recharts";
import type { Profession } from "@/lib/salaryData";
import TakeHomeCalculator from "@/app/components/TakeHomeCalculator";
import ProfessionCard from "@/app/components/ProfessionCard";
import AdSlot from "@/app/components/AdSlot";
import { formatKES } from "@/lib/payeCalc";

const industryColors: Record<string, string> = {
  tech: "#10b981",
  finance: "#f59e0b",
  healthcare: "#3b82f6",
  education: "#6b7280",
  legal: "#8b5cf6",
  engineering: "#f97316",
  government: "#ef4444",
  business: "#14b8a6",
  media: "#ec4899",
  agriculture: "#84cc16",
};

function RatingDots({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: i < value ? color : "rgba(255,255,255,0.1)" }}
        />
      ))}
    </div>
  );
}

const faqs = (prof: Profession) => [
  {
    q: `What does a ${prof.name} earn in Kenya?`,
    a: `The average ${prof.name} earns KES ${new Intl.NumberFormat("en-KE").format(prof.avgSalary)} per month in Kenya as of 2026. Salaries range from KES ${new Intl.NumberFormat("en-KE").format(prof.entryLevel)} at entry level to KES ${new Intl.NumberFormat("en-KE").format(prof.seniorLevel)} at senior level, with top earners making KES ${new Intl.NumberFormat("en-KE").format(prof.topPercent)} or more per month.`,
  },
  {
    q: `How to increase your salary as a ${prof.name} in Kenya?`,
    a: `To increase your salary as a ${prof.name}, focus on professional certifications and continuous education, build expertise in high-demand specialisations, gain experience in ${prof.topCounty} where pay is highest, and consider transitioning to the private sector or multinational firms which typically pay premium rates.`,
  },
  {
    q: `Is ${prof.name} a good career in Kenya?`,
    a: `${prof.name} is ${prof.careerGrowth >= 4 ? "an excellent" : prof.careerGrowth >= 3 ? "a solid" : "a stable"} career choice in Kenya with a career growth rating of ${prof.careerGrowth}/5. The profession requires ${prof.educationRequired} and offers ${prof.workLifeBalance >= 4 ? "good" : prof.workLifeBalance >= 3 ? "reasonable" : "challenging"} work-life balance.`,
  },
  {
    q: `What qualifications do I need to be a ${prof.name} in Kenya?`,
    a: `To become a ${prof.name} in Kenya, you need ${prof.educationRequired}. Professional experience, industry certifications, and membership in relevant professional bodies will also significantly boost your earning potential.`,
  },
];

export default function ProfessionPageClient({
  prof,
  related,
}: {
  prof: Profession;
  related: Profession[];
}) {
  const color = industryColors[prof.industry] ?? "#10b981";
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const barData = [
    { label: "Entry", value: prof.entryLevel },
    { label: "Mid", value: prof.midLevel },
    { label: "Senior", value: prof.seniorLevel },
    { label: "Top 10%", value: prof.topPercent },
  ];

  const countyData = prof.countyBreakdown.slice(0, 5).map((c) => ({
    county: c.county,
    value: c.avg,
  }));

  const whatsappMsg = encodeURIComponent(
    `${prof.name} average salary in Kenya is ${formatKES(prof.avgSalary)}/month. See full breakdown at https://kazipay.co.ke/salaries/${prof.slug}`
  );

  return (
    <div className="min-h-screen pt-20" style={{ background: "#0a0a0f" }}>
      <div className="max-w-4xl mx-auto px-4 pb-16">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs mb-6 pt-4" style={{ color: "#475569" }}>
          <Link href="/" style={{ color: "#475569" }}>Home</Link>
          <span>/</span>
          <Link href="/salaries" style={{ color: "#475569" }}>Salaries</Link>
          <span>/</span>
          <span style={{ color: "#94a3b8" }}>{prof.name}</span>
        </nav>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
          >
            {prof.industry.charAt(0).toUpperCase() + prof.industry.slice(1)}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#f1f5f9" }}>
            {prof.name} Salary in Kenya (2026)
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div>
              <span className="text-4xl font-bold" style={{ color }}>
                {formatKES(prof.avgSalary)}
              </span>
              <span className="text-base ml-2" style={{ color: "#64748b" }}>/month avg</span>
            </div>
            <div
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
            >
              {formatKES(prof.entryLevel)} — {formatKES(prof.topPercent)}
            </div>
            <div className="text-xs" style={{ color: "#475569" }}>
              Updated: April 2026
            </div>
          </div>
        </motion.div>

        <AdSlot size="728x90" className="mb-8" />

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Entry Level", value: prof.entryLevel },
            { label: "Mid Level", value: prof.midLevel },
            { label: "Senior Level", value: prof.seniorLevel },
            { label: "Top 10%", value: prof.topPercent },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-4 text-center"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="text-lg font-bold" style={{ color }}>
                {formatKES(s.value)}
              </div>
              <div className="text-xs mt-1" style={{ color: "#64748b" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Salary by experience bar chart */}
        <div
          className="rounded-2xl p-6 mb-8"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-lg font-bold mb-4" style={{ color: "#f1f5f9" }}>
            Salary by Experience Level
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="label" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <RechartsTip
                formatter={(v) => [formatKES(Number(v)), "Salary"]}
                contentStyle={{ background: "rgba(10,10,15,0.95)", border: `1px solid ${color}30`, borderRadius: 8, color: "#f1f5f9" }}
                labelStyle={{ color: "#94a3b8" }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={color} opacity={0.5 + i * 0.17} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* County breakdown */}
        <div
          className="rounded-2xl p-6 mb-8"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-lg font-bold mb-4" style={{ color: "#f1f5f9" }}>
            Salary by County — Top 5
          </h2>
          <div className="space-y-3">
            {countyData.map((c) => {
              const pct = (c.value / countyData[0].value) * 100;
              return (
                <div key={c.county}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: "#94a3b8" }}>{c.county}</span>
                    <span className="font-semibold" style={{ color: "#f1f5f9" }}>{formatKES(c.value)}</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Profile details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <h3 className="text-sm font-semibold mb-4" style={{ color: "#f1f5f9" }}>Career Profile</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "#94a3b8" }}>Career Growth</span>
                <RatingDots value={prof.careerGrowth} color={color} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "#94a3b8" }}>Work-Life Balance</span>
                <RatingDots value={prof.workLifeBalance} color={color} />
              </div>
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: "#94a3b8" }}>Top County</span>
                <span className="text-sm font-medium" style={{ color: "#f1f5f9" }}>{prof.topCounty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm" style={{ color: "#94a3b8" }}>Education</span>
                <span className="text-sm font-medium text-right ml-4" style={{ color: "#f1f5f9" }}>{prof.educationRequired}</span>
              </div>
            </div>
          </div>

          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <h3 className="text-sm font-semibold mb-4" style={{ color: "#f1f5f9" }}>Share This Data</h3>
            <a
              href={`https://wa.me/?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold"
              style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", color: "#fff" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Share on WhatsApp
            </a>
            <Link
              href={`/compare?a=${prof.slug}`}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold mt-3"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
            >
              Compare with another job →
            </Link>
          </div>
        </div>

        {/* Mini PAYE Calculator */}
        <div
          className="rounded-2xl p-6 mb-8"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-lg font-bold mb-1" style={{ color: "#f1f5f9" }}>
            Calculate {prof.name} Take-Home Pay
          </h2>
          <p className="text-sm mb-6" style={{ color: "#64748b" }}>
            Pre-filled with the average {prof.name} salary
          </p>
          <TakeHomeCalculator defaultSalary={prof.avgSalary} compact />
        </div>

        <AdSlot size="300x250" className="mb-8" />

        {/* SEO Content */}
        <div className="mb-10 space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              What does a {prof.name} earn in Kenya?
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
              A {prof.name} in Kenya earns an average of {formatKES(prof.avgSalary)} per month as of 2026. Entry-level {prof.name}s starting out can expect to earn around {formatKES(prof.entryLevel)}, while experienced mid-level professionals earn {formatKES(prof.midLevel)}. Senior {prof.name}s at the top of their career can earn {formatKES(prof.seniorLevel)} or more, with the top 10% of earners making up to {formatKES(prof.topPercent)} per month. {prof.topCounty} offers the highest salaries in the country for this profession.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              How to increase your salary as a {prof.name}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
              To increase your earning potential as a {prof.name} in Kenya, consider pursuing advanced professional certifications relevant to {prof.industry}. Specialising in high-demand niche areas, relocating to {prof.topCounty} where salaries are significantly higher, and gaining experience in private-sector firms or multinationals can accelerate salary growth. Networking through professional associations and continuously upskilling in emerging areas also pays dividends.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              Is {prof.name} a good career in Kenya?
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
              {prof.name} is a {prof.careerGrowth >= 4 ? "highly rewarding and fast-growing" : prof.careerGrowth >= 3 ? "solid and stable" : "stable"} career in Kenya. With a career growth rating of {prof.careerGrowth}/5 and {prof.workLifeBalance >= 4 ? "a healthy work-life balance" : prof.workLifeBalance >= 3 ? "reasonable work-life balance" : "demanding work conditions"}, it suits professionals who want {prof.careerGrowth >= 4 ? "rapid advancement and competitive pay" : "stable employment and clear career progression"}. The profession requires {prof.educationRequired}, and the job market in Kenya remains {prof.careerGrowth >= 4 ? "very strong" : "steady"}.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4" style={{ color: "#f1f5f9" }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs(prof).map((faq, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <button
                  className="w-full flex items-center justify-between p-4 text-left"
                  style={{ background: openFaq === i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)" }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-medium pr-4" style={{ color: "#f1f5f9" }}>
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    style={{ color: "#64748b", flexShrink: 0 }}
                  >
                    ▾
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4">
                        <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Related professions */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4" style={{ color: "#f1f5f9" }}>
              Related Professions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.slice(0, 6).map((r) => (
                <ProfessionCard key={r.slug} profession={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
