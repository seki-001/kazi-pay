"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { professions, industries } from "@/lib/salaryData";
import ProfessionCard from "@/app/components/ProfessionCard";
import AdSlot from "@/app/components/AdSlot";

const industryLabels: Record<string, string> = {
  tech: "Tech",
  finance: "Finance",
  healthcare: "Healthcare",
  education: "Education",
  legal: "Legal",
  engineering: "Engineering",
  government: "Government",
  business: "Business",
  media: "Media",
  agriculture: "Agri & Other",
};

export default function SalariesPage() {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"salary" | "name">("salary");

  const filtered = useMemo(() => {
    let list = [...professions];
    if (activeIndustry) list = list.filter((p) => p.industry === activeIndustry);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.industry.includes(q));
    }
    if (sortBy === "salary") list.sort((a, b) => b.avgSalary - a.avgSalary);
    else list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeIndustry, search, sortBy]);

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            Kenya Salary Guide 2026 — All Professions
          </h1>
          <p style={{ color: "#94a3b8" }}>
            Explore salary data for {professions.length} professions across all industries in Kenya
          </p>
        </motion.div>

        <AdSlot size="728x90" className="mb-8" />

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔍</span>
            <input
              type="text"
              placeholder="Search professions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "#f1f5f9",
                caretColor: "#10b981",
              }}
            />
          </div>
          <div className="flex gap-2">
            {(["salary", "name"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className="px-4 py-3 rounded-xl text-sm font-medium capitalize"
                style={{
                  background: sortBy === s ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)",
                  border: sortBy === s ? "1px solid rgba(16,185,129,0.3)" : "1px solid rgba(255,255,255,0.08)",
                  color: sortBy === s ? "#10b981" : "#94a3b8",
                }}
              >
                Sort by {s}
              </button>
            ))}
          </div>
        </div>

        {/* Industry pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveIndustry(null)}
            className="px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: !activeIndustry ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
              border: !activeIndustry ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.08)",
              color: !activeIndustry ? "#10b981" : "#94a3b8",
            }}
          >
            All ({professions.length})
          </button>
          {industries.map((ind) => {
            const count = professions.filter((p) => p.industry === ind).length;
            const active = activeIndustry === ind;
            return (
              <button
                key={ind}
                onClick={() => setActiveIndustry(active ? null : ind)}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: active ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                  border: active ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.08)",
                  color: active ? "#10b981" : "#94a3b8",
                }}
              >
                {industryLabels[ind]} ({count})
              </button>
            );
          })}
        </div>

        {/* Count */}
        <p className="text-sm mb-6" style={{ color: "#64748b" }}>
          Showing {filtered.length} profession{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((prof, i) => (
            <motion.div
              key={prof.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.4) }}
            >
              <ProfessionCard profession={prof} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20" style={{ color: "#64748b" }}>
            <p className="text-lg mb-2">No professions found</p>
            <p className="text-sm">Try a different search term or industry filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
