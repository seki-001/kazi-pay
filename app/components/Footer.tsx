"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  const sections = [
    {
      title: "Tools",
      links: [
        { href: "/calculator", label: "PAYE Calculator" },
        { href: "/explore", label: "Salary Explorer" },
        { href: "/compare", label: "Job Comparator" },
        { href: "/salaries", label: "Salary Index" },
      ],
    },
    {
      title: "Popular Salaries",
      links: [
        { href: "/salaries/software-engineer", label: "Software Engineer" },
        { href: "/salaries/doctor", label: "Doctor" },
        { href: "/salaries/lawyer", label: "Lawyer" },
        { href: "/salaries/accountant", label: "Accountant" },
        { href: "/salaries/nurse", label: "Nurse" },
        { href: "/salaries/civil-engineer", label: "Civil Engineer" },
      ],
    },
    {
      title: "Top Counties",
      links: [
        { href: "/county/nairobi", label: "Nairobi" },
        { href: "/county/mombasa", label: "Mombasa" },
        { href: "/county/kisumu", label: "Kisumu" },
        { href: "/county/nakuru", label: "Nakuru" },
        { href: "/county/kiambu", label: "Kiambu" },
        { href: "/county/eldoret", label: "Eldoret" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
      ],
    },
  ];

  return (
    <footer
      className="border-t mt-20"
      style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.015)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-3">
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                width: 30,
                height: 30,
                background: "linear-gradient(135deg, #10b981 0%, #059669 60%, #f59e0b 130%)",
                boxShadow: "0 0 12px rgba(16,185,129,0.25)",
                flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <path d="M4 3v12" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                <path d="M4 9l7-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 9l7 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="2" y1="7.5" x2="9" y2="7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span
              className="font-extrabold tracking-tight"
              style={{
                fontSize: 17,
                background: "linear-gradient(90deg, #f1f5f9 30%, #10b981 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.02em",
              }}
            >
              KaziPay
            </span>
          </div>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              Kenya&apos;s most comprehensive salary intelligence platform. Free, transparent data for every professional.
            </p>
            <p className="text-xs mt-3" style={{ color: "#475569" }}>
              Salary data is for informational purposes only.
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: "#f1f5f9" }}>
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-150"
                      style={{ color: "#64748b" }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#94a3b8")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#64748b")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t gap-4"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs" style={{ color: "#475569" }}>
            © {year} KaziPay. All rights reserved. Made in Kenya 🇰🇪
          </p>
          <p className="text-xs" style={{ color: "#475569" }}>
            Data updated monthly · Not financial advice
          </p>
        </div>
      </div>
    </footer>
  );
}
