"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Profession } from "@/lib/salaryData";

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

function formatSalary(n: number) {
  if (n >= 1000000) return `KES ${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `KES ${(n / 1000).toFixed(0)}K`;
  return `KES ${n}`;
}

type Props = {
  profession: Profession;
  compact?: boolean;
};

export default function ProfessionCard({ profession, compact = false }: Props) {
  const color = industryColors[profession.industry] ?? "#10b981";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: compact ? "16px" : "20px",
        minWidth: compact ? 200 : 240,
        display: "block",
      }}
    >
      <Link href={`/salaries/${profession.slug}`} className="block">
        <div className="flex items-start justify-between mb-3">
          <div
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{
              background: `${color}18`,
              color,
              border: `1px solid ${color}30`,
            }}
          >
            {industryLabels[profession.industry] ?? profession.industry}
          </div>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: i < profession.careerGrowth ? color : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
          </div>
        </div>

        <h3
          className="font-semibold mb-1 text-sm leading-tight"
          style={{ color: "#f1f5f9" }}
        >
          {profession.name}
        </h3>

        {!compact && (
          <p className="text-xs mb-3" style={{ color: "#64748b" }}>
            {profession.topCounty} · {profession.educationRequired.split(" ").slice(0, 3).join(" ")}
          </p>
        )}

        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-lg font-bold" style={{ color }}>
            {formatSalary(profession.avgSalary)}
          </span>
          <span className="text-xs" style={{ color: "#475569" }}>
            /mo avg
          </span>
        </div>

        {!compact && (
          <div className="flex gap-2 mt-3">
            <div className="flex-1 text-center">
              <div className="text-xs font-medium" style={{ color: "#94a3b8" }}>
                {formatSalary(profession.entryLevel)}
              </div>
              <div className="text-xs" style={{ color: "#475569" }}>
                Entry
              </div>
            </div>
            <div className="flex-1 text-center">
              <div className="text-xs font-medium" style={{ color: "#94a3b8" }}>
                {formatSalary(profession.seniorLevel)}
              </div>
              <div className="text-xs" style={{ color: "#475569" }}>
                Senior
              </div>
            </div>
          </div>
        )}
      </Link>
    </motion.div>
  );
}
