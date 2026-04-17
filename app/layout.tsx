import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kenya Salary Guide 2026 | KaziPay — Salaries for 80+ Professions",
  description:
    "Explore real salary data for 80+ professions across all 47 Kenya counties. Use our free PAYE calculator, compare jobs, and discover cost of living by county.",
  keywords: "Kenya salary, PAYE calculator, salary Kenya 2026, cost of living Kenya, job salary comparison",
  openGraph: {
    title: "KaziPay — Kenya Salary Intelligence",
    description: "Real salary data for 80+ professions across all 47 Kenya counties.",
    url: "https://kazipay.co.ke",
    siteName: "KaziPay",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KaziPay — Kenya Salary Intelligence",
    description: "Real salary data for 80+ professions across all 47 Kenya counties.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://kazipay.co.ke",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col" style={{ background: "#0a0a0f", color: "#f1f5f9" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
