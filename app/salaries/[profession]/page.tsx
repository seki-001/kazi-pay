import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProfession,
  getRelatedProfessions,
  getAllSlugs,
} from "@/lib/salaryData";
import ProfessionPageClient from "./ProfessionPageClient";

type Props = { params: Promise<{ profession: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ profession: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession: slug } = await params;
  const prof = getProfession(slug);
  if (!prof) return {};

  const avgStr = new Intl.NumberFormat("en-KE").format(prof.avgSalary);

  return {
    title: `${prof.name} Salary in Kenya 2026 — KaziPay | Average KES ${avgStr}`,
    description: `What does a ${prof.name} earn in Kenya? Average salary KES ${avgStr}/month. Entry level KES ${new Intl.NumberFormat("en-KE").format(prof.entryLevel)} to senior KES ${new Intl.NumberFormat("en-KE").format(prof.seniorLevel)}. Updated 2026.`,
    keywords: `${prof.name} salary Kenya, ${prof.name} pay Kenya 2026, ${prof.industry} jobs Kenya salary`,
    alternates: { canonical: `https://kazipay.co.ke/salaries/${slug}` },
    openGraph: {
      title: `${prof.name} Salary in Kenya 2026 | KaziPay`,
      description: `Average ${prof.name} salary in Kenya is KES ${avgStr}/month. See full breakdown by experience and county.`,
    },
  };
}

export default async function ProfessionPage({ params }: Props) {
  const { profession: slug } = await params;
  const prof = getProfession(slug);
  if (!prof) notFound();

  const related = getRelatedProfessions(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `What is the average ${prof.name} salary in Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `The average ${prof.name} salary in Kenya is KES ${new Intl.NumberFormat("en-KE").format(prof.avgSalary)} per month as of 2026.`,
            },
          },
          {
            "@type": "Question",
            name: `What is the starting salary for a ${prof.name} in Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Entry-level ${prof.name} salaries in Kenya start from KES ${new Intl.NumberFormat("en-KE").format(prof.entryLevel)} per month.`,
            },
          },
          {
            "@type": "Question",
            name: `Which county pays ${prof.name}s the most in Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${prof.topCounty} offers the highest ${prof.name} salaries in Kenya, with an average of KES ${new Intl.NumberFormat("en-KE").format(prof.countyBreakdown[0]?.avg ?? prof.avgSalary)} per month.`,
            },
          },
          {
            "@type": "Question",
            name: `What qualifications do you need to become a ${prof.name} in Kenya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `To work as a ${prof.name} in Kenya, you typically need a ${prof.educationRequired}.`,
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://kazipay.co.ke" },
          { "@type": "ListItem", position: 2, name: "Salaries", item: "https://kazipay.co.ke/salaries" },
          { "@type": "ListItem", position: 3, name: `${prof.name} Salary`, item: `https://kazipay.co.ke/salaries/${prof.slug}` },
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
      <ProfessionPageClient prof={prof} related={related} />
    </>
  );
}
