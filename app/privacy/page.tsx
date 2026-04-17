import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — KaziPay",
  description: "KaziPay privacy policy. Learn how we collect, use, and protect your data.",
  alternates: { canonical: "https://kazipay.co.ke/privacy" },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: `KaziPay collects minimal data to provide and improve our services. We may collect:
    
- **Usage data**: Pages visited, features used, time spent, browser type, device type, and referring URLs — collected automatically through analytics cookies.
- **Search queries**: Profession or county searches you perform on our platform (not linked to your identity).
- **Technical data**: IP address (anonymised), operating system, and browser information.

We do NOT collect names, email addresses, phone numbers, or any personally identifiable information unless you voluntarily contact us.`,
  },
  {
    title: "2. Cookies & Tracking",
    content: `We use cookies and similar tracking technologies:

- **Essential cookies**: Required for the website to function correctly.
- **Analytics cookies**: Google Analytics 4 to understand how users interact with our platform. Data is anonymised.
- **Advertising cookies**: Google AdSense places cookies to serve relevant advertisements. These are third-party cookies controlled by Google.

You may disable cookies in your browser settings. Note that disabling certain cookies may affect website functionality.`,
  },
  {
    title: "3. Google AdSense",
    content: `KaziPay uses Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies to serve ads based on your prior visits to our website and other websites on the internet.

Google's use of advertising cookies enables it and its partners to serve ads based on your visit to our site and other internet sites. You may opt out of personalized advertising by visiting Google's Ads Settings at https://www.google.com/settings/ads.

We may earn revenue from these advertisements. Displayed ads are provided by Google and are subject to Google's Privacy Policy.`,
  },
  {
    title: "4. How We Use Your Information",
    content: `We use collected information to:

- Provide, maintain, and improve our salary intelligence platform
- Analyse usage patterns to enhance user experience
- Serve relevant advertisements through Google AdSense
- Comply with legal obligations
- Protect against fraudulent or malicious activity

We do not sell, trade, or rent your personal information to third parties.`,
  },
  {
    title: "5. Data Retention",
    content: `Analytics data is retained for a maximum of 26 months, consistent with Google Analytics default settings. We do not store any personally identifiable information beyond what is necessary for the operation of the website.`,
  },
  {
    title: "6. Third-Party Services",
    content: `Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites. We encourage you to review their privacy policies.

Third-party services we use include:
- **Google Analytics 4** — website analytics
- **Google AdSense** — advertising
- **Vercel** — hosting and infrastructure`,
  },
  {
    title: "7. Children's Privacy",
    content: `KaziPay is not directed at children under 13 years of age. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can delete it.`,
  },
  {
    title: "8. Your Rights",
    content: `Under applicable data protection laws, you have the right to:

- Access the personal data we hold about you
- Request correction of inaccurate data
- Request deletion of your data
- Object to processing of your data
- Withdraw consent at any time

To exercise these rights, please contact us.`,
  },
  {
    title: "9. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. We will notify users of significant changes by updating the date at the top of this page. Continued use of KaziPay after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "10. Contact Us",
    content: `If you have questions about this Privacy Policy, please contact us at: privacy@kazipay.co.ke`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#0a0a0f" }}>
      <div className="max-w-3xl mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#f1f5f9" }}>Privacy Policy</h1>
          <p className="text-sm" style={{ color: "#64748b" }}>Last updated: April 2026</p>
        </div>

        <div
          className="rounded-2xl p-6 mb-8"
          style={{ background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.12)" }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
            KaziPay (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This policy explains how we collect, use, and share information when you use our salary intelligence platform at kazipay.co.ke.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-bold mb-3" style={{ color: "#f1f5f9" }}>
                {section.title}
              </h2>
              <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "#94a3b8" }}>
                {section.content.split("**").map((part, i) =>
                  i % 2 === 1 ? (
                    <strong key={i} style={{ color: "#f1f5f9" }}>
                      {part}
                    </strong>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
