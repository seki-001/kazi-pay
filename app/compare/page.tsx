"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip as RechartsTip } from "recharts";
import { professions, getProfession } from "@/lib/salaryData";
import type { Profession } from "@/lib/salaryData";
import { calculatePAYE, formatKES } from "@/lib/payeCalc";
import AdSlot from "@/app/components/AdSlot";

const industryColors: Record<string, string> = {
  tech: "#10b981", finance: "#f59e0b", healthcare: "#3b82f6",
  education: "#6b7280", legal: "#8b5cf6", engineering: "#f97316",
  government: "#ef4444", business: "#14b8a6", media: "#ec4899", agriculture: "#84cc16",
};

function SearchDropdown({
  value, onChange, label, color,
}: { value: string; onChange: (slug: string) => void; label: string; color: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const selected = getProfession(value);

  const filtered = useMemo(() => {
    if (!query.trim()) return professions.slice(0, 10);
    const q = query.toLowerCase();
    return professions.filter((p) => p.name.toLowerCase().includes(q) || p.industry.includes(q)).slice(0, 10);
  }, [query]);

  return (
    <div className="relative flex-1">
      <label className="block text-xs font-medium mb-2" style={{ color: "#94a3b8" }}>{label}</label>
      <button
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm text-left"
        style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${selected ? color + "40" : "rgba(255,255,255,0.1)"}`, color: selected ? "#f1f5f9" : "#64748b" }}
        onClick={() => setOpen(!open)}
      >
        <span>{selected ? selected.name : "Select profession..."}</span>
        <span style={{ color: "#64748b" }}>▾</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 right-0 mt-1 rounded-xl overflow-hidden z-20"
            style={{ background: "rgba(10,10,20,0.98)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}
          >
            <div className="p-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ background: "rgba(255,255,255,0.05)", color: "#f1f5f9", caretColor: color, border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </div>
            <div className="max-h-56 overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.slug}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-white/5"
                  onClick={() => { onChange(p.slug); setOpen(false); setQuery(""); }}
                >
                  <span style={{ color: "#f1f5f9" }}>{p.name}</span>
                  <span className="text-xs" style={{ color: industryColors[p.industry] ?? "#10b981" }}>
                    {formatKES(p.avgSalary)}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MetricRow({ label, a, b, formatFn, lowerIsBetter = false }: {
  label: string; a: number; b: number; formatFn: (n: number) => string; lowerIsBetter?: boolean;
}) {
  const aWins = lowerIsBetter ? a < b : a > b;
  const tie = a === b;

  return (
    <div className="flex items-center py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
      <div className="flex-1 text-right pr-4">
        <span className="text-sm font-semibold flex items-center justify-end gap-2" style={{ color: "#f1f5f9" }}>
          {!tie && aWins && <span style={{ color: "#10b981" }}>✓</span>}
          {formatFn(a)}
        </span>
      </div>
      <div className="w-32 text-center text-xs flex-shrink-0" style={{ color: "#64748b" }}>{label}</div>
      <div className="flex-1 pl-4">
        <span className="text-sm font-semibold flex items-center gap-2" style={{ color: "#f1f5f9" }}>
          {!tie && !aWins && <span style={{ color: "#f59e0b" }}>✓</span>}
          {formatFn(b)}
        </span>
      </div>
    </div>
  );
}

function DotRating({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="w-2 h-2 rounded-full" style={{ background: i < value ? color : "rgba(255,255,255,0.1)" }} />
      ))}
    </div>
  );
}

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [slugA, setSlugA] = useState(searchParams.get("a") ?? "");
  const [slugB, setSlugB] = useState(searchParams.get("b") ?? "");

  const profA = slugA ? getProfession(slugA) : null;
  const profB = slugB ? getProfession(slugB) : null;

  useEffect(() => {
    const params = new URLSearchParams();
    if (slugA) params.set("a", slugA);
    if (slugB) params.set("b", slugB);
    router.replace(`/compare?${params.toString()}`, { scroll: false });
  }, [slugA, slugB, router]);

  const makeRadarData = (a: Profession, b: Profession) => [
    { axis: "Salary", A: (a.avgSalary / 400000) * 100, B: (b.avgSalary / 400000) * 100 },
    { axis: "Growth", A: a.careerGrowth * 20, B: b.careerGrowth * 20 },
    { axis: "Work-Life", A: a.workLifeBalance * 20, B: b.workLifeBalance * 20 },
    { axis: "Top Pay", A: (a.topPercent / 1200000) * 100, B: (b.topPercent / 1200000) * 100 },
    { axis: "Entry Pay", A: (a.entryLevel / 200000) * 100, B: (b.entryLevel / 200000) * 100 },
    { axis: "Senior Pay", A: (a.seniorLevel / 700000) * 100, B: (b.seniorLevel / 700000) * 100 },
  ];

  const whatsappMsg = profA && profB
    ? encodeURIComponent(
        `I compared ${profA.name} (${formatKES(profA.avgSalary)}/mo) vs ${profB.name} (${formatKES(profB.avgSalary)}/mo) salaries in Kenya — ${profA.avgSalary > profB.avgSalary ? profA.name : profB.name} wins. See full comparison at https://kazipay.co.ke/compare?a=${profA.slug}&b=${profB.slug}`
      )
    : "";

  const colorA = profA ? (industryColors[profA.industry] ?? "#10b981") : "#10b981";
  const colorB = profB ? (industryColors[profB.industry] ?? "#f59e0b") : "#f59e0b";

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            Kenya Job Comparator
          </h1>
          <p style={{ color: "#94a3b8" }}>Compare any two careers side-by-side</p>
        </div>

        {/* Dropdowns */}
        <div className="flex flex-col sm:flex-row gap-4 items-end mb-6">
          <SearchDropdown value={slugA} onChange={setSlugA} label="Job A" color={colorA} />
          <div className="flex-shrink-0 pb-0.5">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}
            >
              VS
            </div>
          </div>
          <SearchDropdown value={slugB} onChange={setSlugB} label="Job B" color={colorB} />
        </div>

        <AdSlot size="728x90" className="mb-8" />

        <AnimatePresence>
          {profA && profB && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Side-by-side cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[{ prof: profA, color: colorA }, { prof: profB, color: colorB }].map(({ prof, color }) => (
                  <div
                    key={prof.slug}
                    className="rounded-2xl p-5"
                    style={{ background: `${color}08`, border: `1px solid ${color}25` }}
                  >
                    <div className="text-xs font-semibold mb-2 capitalize" style={{ color }}>{prof.industry}</div>
                    <h2 className="text-lg font-bold mb-1" style={{ color: "#f1f5f9" }}>{prof.name}</h2>
                    <div className="text-2xl font-bold mb-1" style={{ color }}>{formatKES(prof.avgSalary)}</div>
                    <div className="text-xs mb-3" style={{ color: "#64748b" }}>avg/month</div>
                    <div className="text-xs mb-1" style={{ color: "#94a3b8" }}>Take-home</div>
                    <div className="text-base font-semibold" style={{ color: "#f1f5f9" }}>
                      {formatKES(calculatePAYE(prof.avgSalary).netPay)}/mo
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span style={{ color: "#64748b" }}>Career Growth</span>
                        <DotRating value={prof.careerGrowth} color={color} />
                      </div>
                      <div className="flex justify-between text-xs">
                        <span style={{ color: "#64748b" }}>Work-Life</span>
                        <DotRating value={prof.workLifeBalance} color={color} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Detailed comparison */}
              <div className="rounded-2xl p-6 mb-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="grid grid-cols-3 mb-2">
                  <div className="text-center text-sm font-semibold" style={{ color: colorA }}>{profA.name}</div>
                  <div />
                  <div className="text-center text-sm font-semibold" style={{ color: colorB }}>{profB.name}</div>
                </div>

                <MetricRow label="Avg Salary" a={profA.avgSalary} b={profB.avgSalary} formatFn={formatKES} />
                <MetricRow label="Take-Home" a={calculatePAYE(profA.avgSalary).netPay} b={calculatePAYE(profB.avgSalary).netPay} formatFn={formatKES} />
                <MetricRow label="Entry Level" a={profA.entryLevel} b={profB.entryLevel} formatFn={formatKES} />
                <MetricRow label="Senior Level" a={profA.seniorLevel} b={profB.seniorLevel} formatFn={formatKES} />
                <MetricRow label="Top 10%" a={profA.topPercent} b={profB.topPercent} formatFn={formatKES} />
                <MetricRow label="Career Growth" a={profA.careerGrowth} b={profB.careerGrowth} formatFn={(n) => `${n}/5`} />
                <MetricRow label="Work-Life" a={profA.workLifeBalance} b={profB.workLifeBalance} formatFn={(n) => `${n}/5`} />

                <div className="flex items-center py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <div className="flex-1 text-right pr-4 text-sm" style={{ color: "#f1f5f9" }}>{profA.topCounty}</div>
                  <div className="w-32 text-center text-xs flex-shrink-0" style={{ color: "#64748b" }}>Top County</div>
                  <div className="flex-1 pl-4 text-sm" style={{ color: "#f1f5f9" }}>{profB.topCounty}</div>
                </div>
                <div className="flex items-center py-3">
                  <div className="flex-1 text-right pr-4 text-sm" style={{ color: "#f1f5f9" }}>{profA.educationRequired.split(" ").slice(0, 3).join(" ")}</div>
                  <div className="w-32 text-center text-xs flex-shrink-0" style={{ color: "#64748b" }}>Education</div>
                  <div className="flex-1 pl-4 text-sm" style={{ color: "#f1f5f9" }}>{profB.educationRequired.split(" ").slice(0, 3).join(" ")}</div>
                </div>
              </div>

              {/* Radar chart */}
              <div className="rounded-2xl p-6 mb-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <h2 className="text-lg font-bold mb-4 text-center" style={{ color: "#f1f5f9" }}>Skills & Metrics Radar</h2>
                <div className="flex justify-center gap-6 mb-4 text-xs">
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full" style={{ background: colorA }} /><span style={{ color: "#94a3b8" }}>{profA.name}</span></div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full" style={{ background: colorB }} /><span style={{ color: "#94a3b8" }}>{profB.name}</span></div>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={makeRadarData(profA, profB)}>
                    <PolarGrid stroke="rgba(255,255,255,0.07)" />
                    <PolarAngleAxis dataKey="axis" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <Radar name={profA.name} dataKey="A" stroke={colorA} fill={colorA} fillOpacity={0.15} strokeWidth={2} />
                    <Radar name={profB.name} dataKey="B" stroke={colorB} fill={colorB} fillOpacity={0.15} strokeWidth={2} />
                    <RechartsTip contentStyle={{ background: "rgba(10,10,15,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f1f5f9" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* WhatsApp share */}
              <a
                href={`https://wa.me/?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold mb-6"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", color: "#fff" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Share Comparison on WhatsApp
              </a>

              <AdSlot size="300x250" />
            </motion.div>
          )}
        </AnimatePresence>

        {!profA && !profB && (
          <div className="text-center py-20" style={{ color: "#64748b" }}>
            <p className="text-4xl mb-4">⚖️</p>
            <p className="text-lg mb-2" style={{ color: "#94a3b8" }}>Select two professions to compare</p>
            <p className="text-sm">Use the dropdowns above to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f", color: "#64748b" }}>Loading...</div>}>
      <CompareContent />
    </Suspense>
  );
}
