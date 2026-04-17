"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedCounter from "./components/AnimatedCounter";
import ProfessionCard from "./components/ProfessionCard";
import AdSlot from "./components/AdSlot";
import { professions } from "@/lib/salaryData";

const featuredProfessions = [...professions]
  .sort((a, b) => b.avgSalary - a.avgSalary)
  .slice(0, 16);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const tools = [
  {
    href: "/calculator",
    icon: "🧮",
    title: "PAYE Calculator",
    description: "Find your exact take-home pay after all deductions — PAYE, NHIF, NSSF & Housing Levy.",
    cta: "Calculate Now",
    color: "#10b981",
  },
  {
    href: "/explore",
    icon: "🌐",
    title: "Salary Explorer",
    description: "Visualise 80 professions as an interactive 3D bubble chart. Click any bubble to explore.",
    cta: "Explore Salaries",
    color: "#f59e0b",
  },
  {
    href: "/compare",
    icon: "⚖️",
    title: "Job Comparator",
    description: "Compare any two careers side by side — salary, growth, work-life balance and more.",
    cta: "Compare Jobs",
    color: "#8b5cf6",
  },
];

const stats = [
  { to: 80, suffix: "+", label: "Professions" },
  { to: 47, suffix: "", label: "Counties" },
  { to: 2026, suffix: "", label: "Data Year" },
  { to: 100, suffix: "%", label: "Free" },
];

export default function HomePage() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <div style={{ background: "#0a0a0f" }}>
      {/* HERO */}
      <section
        className="animated-gradient relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16"
        style={{ overflow: "hidden" }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,185,129,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)",
            transform: "translate(50%, 50%)",
          }}
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-3xl"
        >
          <motion.div variants={item}>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
              style={{
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                color: "#10b981",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Updated for 2026
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(36px, 6vw, 56px)", color: "#f1f5f9" }}
          >
            What does Kenya{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #10b981, #f59e0b)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              actually pay?
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg mb-8 max-w-xl mx-auto"
            style={{ color: "#94a3b8" }}
          >
            Explore real salary data for 80+ professions across all 47 counties. Free, transparent, always up-to-date.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/salaries"
              className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #10b981, #059669)",
                color: "#fff",
                boxShadow: "0 0 24px rgba(16,185,129,0.25)",
              }}
            >
              Explore Salaries →
            </Link>
            <Link
              href="/calculator"
              className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#f1f5f9",
              }}
            >
              Calculate Take-Home
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-1" style={{ color: "#475569" }}>
            <span className="text-xs">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↓
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* STATS BAR */}
      <section
        className="py-8 border-y"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold" style={{ color: "#10b981" }}>
                  <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                </div>
                <div className="text-sm mt-1" style={{ color: "#64748b" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AD SLOT */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <AdSlot size="728x90" />
      </div>

      {/* FEATURED TOOLS */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              Salary intelligence tools
            </h2>
            <p style={{ color: "#94a3b8" }}>Everything you need to navigate the Kenyan job market</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.href}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={tool.href} className="block h-full">
                  <div
                    className="h-full rounded-2xl p-6 transition-all duration-200 cursor-pointer group"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.border = `1px solid ${tool.color}40`;
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${tool.color}15`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.07)";
                      (e.currentTarget as HTMLElement).style.transform = "none";
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                      style={{ background: `${tool.color}15` }}
                    >
                      {tool.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-2" style={{ color: "#f1f5f9" }}>
                      {tool.title}
                    </h3>
                    <p className="text-sm mb-4" style={{ color: "#64748b" }}>
                      {tool.description}
                    </p>
                    <span className="text-sm font-semibold" style={{ color: tool.color }}>
                      {tool.cta} →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE — salary preview */}
      <section
        className="py-10 border-y overflow-hidden"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="mb-4 text-center">
          <p className="text-sm font-medium" style={{ color: "#64748b" }}>
            Top professions by average monthly salary
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div ref={marqueeRef} className="flex gap-4 marquee-track" style={{ width: "max-content" }}>
            {[...featuredProfessions, ...featuredProfessions].map((prof, i) => (
              <ProfessionCard key={`${prof.slug}-${i}`} profession={prof} compact />
            ))}
          </div>
        </div>
      </section>

      {/* TOP INDUSTRIES */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              Highest paying industries in Kenya
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: "Tech", icon: "💻", avg: 160000, slug: "tech", color: "#10b981" },
              { name: "Finance", icon: "💰", avg: 143000, slug: "finance", color: "#f59e0b" },
              { name: "Legal", icon: "⚖️", avg: 129000, slug: "legal", color: "#8b5cf6" },
              { name: "Engineering", icon: "🏗️", avg: 148000, slug: "engineering", color: "#f97316" },
              { name: "Healthcare", icon: "🏥", avg: 117000, slug: "healthcare", color: "#3b82f6" },
              { name: "Government", icon: "🏛️", avg: 89000, slug: "government", color: "#ef4444" },
              { name: "Business", icon: "📊", avg: 140000, slug: "business", color: "#14b8a6" },
              { name: "Education", icon: "🎓", avg: 93000, slug: "education", color: "#6b7280" },
              { name: "Media", icon: "📱", avg: 87000, slug: "media", color: "#ec4899" },
              { name: "Agriculture", icon: "🌿", avg: 119000, slug: "agriculture", color: "#84cc16" },
            ].map((ind, i) => (
              <motion.div
                key={ind.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/salaries?industry=${ind.slug}`}>
                  <div
                    className="rounded-xl p-4 text-center transition-all duration-200 cursor-pointer"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${ind.color}10`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${ind.color}30`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                    }}
                  >
                    <div className="text-2xl mb-2">{ind.icon}</div>
                    <div className="text-xs font-semibold mb-1" style={{ color: "#f1f5f9" }}>
                      {ind.name}
                    </div>
                    <div className="text-xs" style={{ color: ind.color }}>
                      KES {(ind.avg / 1000).toFixed(0)}K avg
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTIES TEASER */}
      <section
        className="py-16 px-4 border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#f1f5f9" }}>
              Cost of living by county
            </h2>
            <p className="mb-8 text-base" style={{ color: "#94a3b8" }}>
              Nairobi is 2× more expensive than most counties. Discover where your salary goes further.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {["nairobi", "mombasa", "kisumu", "nakuru", "kiambu", "eldoret", "meru", "nyeri", "kisii", "nakuru"].map(
                (slug) => (
                  <Link
                    key={slug}
                    href={`/county/${slug}`}
                    className="px-4 py-2 rounded-full text-sm font-medium capitalize transition-all duration-150"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#94a3b8",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#10b981";
                      (e.target as HTMLElement).style.borderColor = "rgba(16,185,129,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#94a3b8";
                      (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    }}
                  >
                    {slug.replace(/-/g, " ")}
                  </Link>
                )
              )}
            </div>
            <Link
              href="/county"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              style={{
                background: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.25)",
                color: "#f59e0b",
              }}
            >
              View all 47 counties →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AD SLOT */}
      <div className="max-w-4xl mx-auto px-4 py-6 pb-16">
        <AdSlot size="300x250" />
      </div>
    </div>
  );
}
