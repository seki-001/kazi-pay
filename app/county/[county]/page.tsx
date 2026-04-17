import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCounty, getAllCountySlugs } from "@/lib/countyData";
import CountyPageClient from "./CountyPageClient";

type Props = { params: Promise<{ county: string }> };

export async function generateStaticParams() {
  return getAllCountySlugs().map((slug) => ({ county: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { county: slug } = await params;
  const county = getCounty(slug);
  if (!county) return {};

  return {
    title: `Cost of Living in ${county.name} Kenya 2026 — KaziPay`,
    description: `How much does it cost to live in ${county.name}, Kenya? 1BR rent from KES ${new Intl.NumberFormat("en-KE").format(county.avgRent1BR)}/month. Compare ${county.name} living costs to Nairobi. Updated 2026.`,
    keywords: `cost of living ${county.name} Kenya, rent ${county.name} Kenya, ${county.name} living expenses 2026`,
    alternates: { canonical: `https://kazipay.co.ke/county/${slug}` },
  };
}

export default async function CountyPage({ params }: Props) {
  const { county: slug } = await params;
  const county = getCounty(slug);
  if (!county) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How much does it cost to live in ${county.name} Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `The overall cost of living in ${county.name} is approximately ${county.overallIndex}% relative to Nairobi (100 baseline). A 1-bedroom apartment costs around KES ${new Intl.NumberFormat("en-KE").format(county.avgRent1BR)}/month.`,
            },
          },
          {
            "@type": "Question",
            name: `What is the average rent in ${county.name} Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `A 1-bedroom apartment in ${county.name} costs KES ${new Intl.NumberFormat("en-KE").format(county.avgRent1BR)}/month on average. A 3-bedroom apartment costs KES ${new Intl.NumberFormat("en-KE").format(county.avgRent3BR)}/month.`,
            },
          },
          {
            "@type": "Question",
            name: `Is ${county.name} cheaper than Nairobi?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${county.overallIndex < 100 ? `Yes, ${county.name} is approximately ${100 - county.overallIndex}% cheaper than Nairobi overall.` : `${county.name} has similar costs to Nairobi.`}`,
            },
          },
          {
            "@type": "Question",
            name: `What is the monthly transport cost in ${county.name}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Average monthly transport costs in ${county.name} are approximately KES ${new Intl.NumberFormat("en-KE").format(county.transportMonthly)}.`,
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://kazipay.co.ke" },
          { "@type": "ListItem", position: 2, name: "Counties", item: "https://kazipay.co.ke/county" },
          { "@type": "ListItem", position: 3, name: county.name, item: `https://kazipay.co.ke/county/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CountyPageClient county={county} />
    </>
  );
}
