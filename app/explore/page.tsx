"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { industries } from "@/lib/salaryData";

// CRITICAL: Three.js must be loaded client-side only
const SalaryBubbleChart = dynamic(() => import("@/app/components/SalaryBubbleChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center" style={{ color: "#64748b" }}>
      <div className="text-center">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin mx-auto mb-3"
          style={{ borderColor: "#10b981", borderTopColor: "transparent" }}
        />
        <p className="text-sm">Loading 3D chart...</p>
      </div>
    </div>
  ),
});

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

export default function ExplorePage() {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-16 flex flex-col" style={{ background: "#0a0a0f" }}>
      {/* Header */}
      <div className="text-center py-8 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: "#f1f5f9" }}>
          Kenya Salary Explorer
        </h1>
        <p style={{ color: "#94a3b8" }}>
          Each bubble represents a profession. Size = average salary. Click any bubble to explore.
        </p>
      </div>

      {/* 3D Chart — explicit pixel-level height so Three.js always gets non-zero dimensions */}
      <div
        className="mx-4 rounded-2xl overflow-hidden"
        style={{ height: "60vh", minHeight: 420, flexShrink: 0, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", position: "relative" }}
      >
        <SalaryBubbleChart activeIndustry={activeIndustry} />
      </div>

      {/* Filter bar */}
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setActiveIndustry(null)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: activeIndustry === null ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                border: activeIndustry === null ? "1px solid rgba(16,185,129,0.4)" : "1px solid rgba(255,255,255,0.08)",
                color: activeIndustry === null ? "#10b981" : "#94a3b8",
              }}
            >
              All Industries
            </button>

            {industries.map((ind) => {
              const color = industryColors[ind];
              const active = activeIndustry === ind;
              return (
                <button
                  key={ind}
                  onClick={() => setActiveIndustry(active ? null : ind)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5"
                  style={{
                    background: active ? `${color}18` : "rgba(255,255,255,0.04)",
                    border: active ? `1px solid ${color}40` : "1px solid rgba(255,255,255,0.08)",
                    color: active ? color : "#94a3b8",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: color }}
                  />
                  {industryLabels[ind]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 pb-8 text-center text-xs" style={{ color: "#475569" }}>
        Hover over bubbles to see salary data · Click to view full profile · Drag to orbit
      </div>
    </div>
  );
}
