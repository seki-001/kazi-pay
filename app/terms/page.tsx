import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — KaziPay",
  description: "KaziPay terms of service. Read the terms governing use of our Kenya salary intelligence platform.",
  alternates: { canonical: "https://kazipay.co.ke/terms" },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using KaziPay (kazipay.co.ke), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our platform.

These terms apply to all visitors, users, and anyone who accesses or uses the service.`,
  },
  {
    title: "2. Description of Service",
    content: `KaziPay provides salary intelligence data, a PAYE tax calculator, job comparison tools, and cost of living information for Kenya. All salary data is for informational and educational purposes only.

The service is provided "as is" and "as available" without any warranties of any kind.`,
  },
  {
    title: "3. Accuracy of Information",
    content: `Salary data on KaziPay is based on publicly available information, industry surveys, and market research. While we strive to provide accurate and up-to-date information:

- Salary figures are approximate averages and may not reflect individual circumstances
- PAYE calculations are estimates based on current KRA tax bands and may not account for all individual deductions or exemptions
- Cost of living data is indicative and may vary
- We do not guarantee the accuracy, completeness, or timeliness of any data

KaziPay does not constitute financial, tax, or legal advice. Consult a qualified professional for advice specific to your situation.`,
  },
  {
    title: "4. User Conduct",
    content: `You agree not to:

- Use the service for any unlawful purpose
- Attempt to gain unauthorised access to any part of the service
- Scrape, crawl, or systematically extract data from the platform without permission
- Reproduce, distribute, or sell our data without written consent
- Interfere with or disrupt the integrity or performance of the service
- Upload or transmit malicious code`,
  },
  {
    title: "5. Intellectual Property",
    content: `All content, design, data compilations, code, and materials on KaziPay are owned by or licensed to us and protected by intellectual property laws.

You may share individual salary data points for personal, non-commercial purposes with attribution to KaziPay. Commercial use, reproduction of our compiled datasets, or systematic extraction of data is prohibited without written permission.`,
  },
  {
    title: "6. Advertising",
    content: `KaziPay displays advertisements through Google AdSense to fund our free service. These advertisements are provided by Google and subject to Google's advertising policies. We do not endorse any advertised products or services.

By using KaziPay, you acknowledge that you may be shown personalised advertisements based on your browsing history. You may opt out of personalised ads through Google's Ads Settings.`,
  },
  {
    title: "7. Limitation of Liability",
    content: `To the fullest extent permitted by law, KaziPay and its operators shall not be liable for:

- Any indirect, incidental, special, consequential, or punitive damages
- Loss of profits, data, or goodwill
- Any damages resulting from reliance on salary data, tax calculations, or cost of living estimates
- Service interruptions, errors, or inaccuracies

Your use of KaziPay is entirely at your own risk.`,
  },
  {
    title: "8. Third-Party Links",
    content: `Our platform may contain links to third-party websites. These links are provided for your convenience. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage arising from their use.`,
  },
  {
    title: "9. Modifications to Service",
    content: `We reserve the right to modify, suspend, or discontinue any part of KaziPay at any time without notice. We may also update these Terms of Service at any time. Continued use after changes constitutes acceptance of the revised terms.`,
  },
  {
    title: "10. Governing Law",
    content: `These Terms shall be governed by and construed in accordance with the laws of Kenya. Any disputes arising from these terms or your use of KaziPay shall be subject to the exclusive jurisdiction of Kenyan courts.`,
  },
  {
    title: "11. Contact",
    content: `For questions about these Terms of Service, please contact us at: legal@kazipay.co.ke`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-3xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#f1f5f9" }}>Terms of Service</h1>
          <p className="text-sm" style={{ color: "#64748b" }}>Last updated: April 2026</p>
        </div>

        <div
          className="rounded-2xl p-6 mb-8"
          style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.12)" }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            These Terms of Service govern your use of KaziPay&apos;s salary intelligence platform. Please read them carefully before using our services.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "#f1f5f9" }}>
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "#94a3b8" }}>
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
