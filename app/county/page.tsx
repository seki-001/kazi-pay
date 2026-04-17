"use client";

import Link from "next/link";
import { uniqueCounties } from "@/lib/countyData";
import { formatKES } from "@/lib/payeCalc";

function CostBadge({ index }: { index: number }) {
  const label = index <= 55 ? "Very Affordable" : index <= 70 ? "Affordable" : index <= 85 ? "Moderate" : "Expensive";
  const color = index <= 55 ? "#10b981" : index <= 70 ? "#84cc16" : index <= 85 ? "#f59e0b" : "#ef4444";
  return (
    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
      {label}
    </span>
  );
}

export default function CountyIndexPage() {
  const sorted = [...uniqueCounties].sort((a, b) => a.overallIndex - b.overallIndex);

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
            Cost of Living by County — Kenya 2026
          </h1>
          <p style={{ color: "#94a3b8" }}>
            Compare living costs across all {uniqueCounties.length} Kenya counties. Sorted from most affordable to most expensive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((county) => (
            <Link key={county.slug} href={`/county/${county.slug}`}>
              <div
                className="rounded-2xl p-5 transition-all duration-200 cursor-pointer"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.transform = "none";
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-base font-bold" style={{ color: "#f1f5f9" }}>{county.name}</h2>
                  <CostBadge index={county.overallIndex} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs" style={{ color: "#475569" }}>1BR Rent</p>
                    <p className="text-sm font-semibold" style={{ color: "#94a3b8" }}>{formatKES(county.avgRent1BR)}/mo</p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "#475569" }}>Food Index</p>
                    <p className="text-sm font-semibold" style={{ color: "#94a3b8" }}>{county.foodIndex}/100</p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "#475569" }}>Transport</p>
                    <p className="text-sm font-semibold" style={{ color: "#94a3b8" }}>{formatKES(county.transportMonthly)}/mo</p>
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: "#475569" }}>Cost Index</p>
                    <p className="text-sm font-bold" style={{ color: "#10b981" }}>{county.overallIndex}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
