"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { calculatePAYE, formatKES } from "@/lib/payeCalc";

type Props = {
  defaultSalary?: number;
  compact?: boolean;
};

export default function TakeHomeCalculator({ defaultSalary = 100000, compact = false }: Props) {
  const [salary, setSalary] = useState(defaultSalary);
  const [inputValue, setInputValue] = useState(String(defaultSalary));
  const [showBreakdown, setShowBreakdown] = useState(!compact);

  const result = calculatePAYE(salary);

  const handleInput = useCallback((v: string) => {
    setInputValue(v);
    const n = parseInt(v.replace(/,/g, ""), 10);
    if (!isNaN(n) && n > 0 && n <= 10000000) setSalary(n);
  }, []);

  const whatsappMsg = encodeURIComponent(
    `My take-home pay in Kenya is ${formatKES(result.netPay)}/month on a gross of ${formatKES(salary)} — calculate yours at https://kazipay.co.ke/calculator`
  );

  const breakdownItems = [
    { label: "Gross Salary", value: result.grossSalary, color: "#10b981", positive: true },
    { label: "Income Tax (PAYE)", value: -result.netTax, color: "#ef4444" },
    { label: "NHIF", value: -result.nhif, color: "#f59e0b" },
    { label: "NSSF", value: -result.nssf, color: "#f59e0b" },
    { label: "Housing Levy", value: -result.housingLevy, color: "#f97316" },
  ];

  return (
    <div className="w-full">
      {/* Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: "#94a3b8" }}>
          Monthly Gross Salary (KES)
        </label>
        <div className="relative">
          <span
            className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold"
            style={{ color: "#10b981" }}
          >
            KES
          </span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => handleInput(e.target.value)}
            className="w-full pl-14 pr-4 py-4 rounded-xl text-lg font-semibold outline-none transition-all"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#f1f5f9",
              caretColor: "#10b981",
            }}
            placeholder="100,000"
          />
        </div>
        {/* Slider */}
        <input
          type="range"
          min="10000"
          max="2000000"
          step="5000"
          value={salary}
          onChange={(e) => {
            const v = Number(e.target.value);
            setSalary(v);
            setInputValue(String(v));
          }}
          className="w-full mt-3 accent-emerald-500"
          style={{ accentColor: "#10b981" }}
        />
        <div className="flex justify-between text-xs mt-1" style={{ color: "#475569" }}>
          <span>KES 10K</span>
          <span>KES 2M</span>
        </div>
      </div>

      {/* Net Pay Hero */}
      <motion.div
        key={result.netPay}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-xl p-6 mb-4 text-center"
        style={{
          background: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.04))",
          border: "1px solid rgba(16,185,129,0.25)",
        }}
      >
        <p className="text-sm mb-1" style={{ color: "#94a3b8" }}>Monthly Take-Home Pay</p>
        <p className="text-4xl font-bold" style={{ color: "#10b981" }}>
          {formatKES(result.netPay)}
        </p>
        <p className="text-sm mt-1" style={{ color: "#64748b" }}>
          {((result.netPay / result.grossSalary) * 100).toFixed(1)}% of gross
        </p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { label: "Total Deductions", value: result.totalDeductions, color: "#ef4444" },
          { label: "Effective Tax Rate", value: `${((result.netTax / result.grossSalary) * 100).toFixed(1)}%`, color: "#f59e0b", isStr: true },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl p-4 text-center"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-lg font-bold" style={{ color: item.color }}>
              {item.isStr ? item.value : formatKES(item.value as number)}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>{item.label}</p>
          </div>
        ))}
      </div>

      {/* Breakdown toggle */}
      <button
        onClick={() => setShowBreakdown(!showBreakdown)}
        className="w-full py-3 rounded-xl text-sm font-medium transition-all mb-3"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#94a3b8",
        }}
      >
        {showBreakdown ? "Hide" : "Show"} full breakdown
      </button>

      <AnimatePresence>
        {showBreakdown && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className="rounded-xl p-4 mb-4"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {breakdownItems.map((item) => (
                <div key={item.label} className="flex justify-between items-center py-2.5 border-b last:border-0" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                  <span className="text-sm" style={{ color: "#94a3b8" }}>{item.label}</span>
                  <span className="text-sm font-semibold" style={{ color: item.color }}>
                    {item.positive ? "+" : "-"}{formatKES(Math.abs(item.value))}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2.5">
                <span className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>Net Take-Home</span>
                <span className="text-base font-bold" style={{ color: "#10b981" }}>
                  {formatKES(result.netPay)}
                </span>
              </div>
            </div>

            {/* Tax details */}
            <div
              className="rounded-xl p-4 mb-4 text-xs"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", color: "#64748b" }}
            >
              <div className="flex justify-between py-1">
                <span>Taxable Pay (after NSSF)</span>
                <span style={{ color: "#94a3b8" }}>{formatKES(result.taxablePay)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Gross Income Tax</span>
                <span style={{ color: "#94a3b8" }}>{formatKES(result.incomeTax)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Personal Relief</span>
                <span style={{ color: "#10b981" }}>-{formatKES(result.personalRelief)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Insurance Relief (15% of NHIF)</span>
                <span style={{ color: "#10b981" }}>-{formatKES(result.insuranceRelief)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Share */}
      <a
        href={`https://wa.me/?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          color: "#fff",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Share on WhatsApp
      </a>
    </div>
  );
}
