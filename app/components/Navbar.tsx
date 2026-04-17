"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/calculator", label: "Calculator" },
  { href: "/compare", label: "Compare" },
  { href: "/salaries", label: "Salaries" },
  { href: "/county", label: "Counties" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      setMenuOpen(false);
    }
  }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(10,10,15,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          {/* Icon mark */}
          <div
            className="relative flex items-center justify-center rounded-xl"
            style={{
              width: 34,
              height: 34,
              background: "linear-gradient(135deg, #10b981 0%, #059669 60%, #f59e0b 130%)",
              boxShadow: "0 0 16px rgba(16,185,129,0.35)",
              flexShrink: 0,
            }}
          >
            {/* KES currency symbol stylised as a K + bar */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 3v12" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
              <path d="M4 9l7-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 9l7 6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              {/* horizontal earnings bar */}
              <line x1="2" y1="7.5" x2="9" y2="7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Wordmark */}
          <div className="flex flex-col leading-none">
            <span
              className="font-extrabold tracking-tight"
              style={{
                fontSize: 18,
                background: "linear-gradient(90deg, #f1f5f9 30%, #10b981 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.02em",
              }}
            >
              KaziPay
            </span>
            <span
              className="font-medium"
              style={{ fontSize: 9, color: "#475569", letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              Kenya Salary Intel
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: active ? "#10b981" : "#94a3b8",
                  background: active ? "rgba(16,185,129,0.1)" : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!active) (e.target as HTMLElement).style.color = "#f1f5f9";
                }}
                onMouseLeave={(e) => {
                  if (!active) (e.target as HTMLElement).style.color = "#94a3b8";
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/calculator"
            className="ml-3 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #10b981, #059669)",
              color: "#fff",
            }}
          >
            Calculate Pay
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ background: "rgba(255,255,255,0.05)" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1">
            <span
              className="h-0.5 w-full rounded transition-all duration-300"
              style={{
                background: "#f1f5f9",
                transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none",
              }}
            />
            <span
              className="h-0.5 w-full rounded transition-all duration-300"
              style={{
                background: "#f1f5f9",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="h-0.5 w-full rounded transition-all duration-300"
              style={{
                background: "#f1f5f9",
                transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none",
              }}
            />
          </div>
        </button>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t"
            style={{
              background: "rgba(10,10,15,0.97)",
              backdropFilter: "blur(20px)",
              borderColor: "rgba(255,255,255,0.06)",
            }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {links.map((link) => {
                const active = pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 rounded-lg text-sm font-medium"
                    style={{
                      color: active ? "#10b981" : "#f1f5f9",
                      background: active ? "rgba(16,185,129,0.1)" : "transparent",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/calculator"
                className="mt-2 px-4 py-3 rounded-lg text-sm font-semibold text-center"
                style={{
                  background: "linear-gradient(135deg, #10b981, #059669)",
                  color: "#fff",
                }}
              >
                Calculate Take-Home Pay
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
