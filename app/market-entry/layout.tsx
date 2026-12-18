import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Qatar Market Entry & Company Formation Services | Transmissions Doha",
  description:
    "End-to-end Company Formation Services, Qatar Market Entry, PRO services, Free Zone (QFZ) vs Mainland (MOCI) advisory, and industrial supply chain support for technology, automotive, and manufacturing companies.",
  keywords: [
    "Company Formation Services",
    "Company Formation Qatar",
    "Qatar Market Entry",
    "Qatar Free Zone Company Setup",
    "Mainland Company Formation Qatar",
    "PRO Services Doha",
    "Industrial Supply Chain Qatar",
    "تأسيس شركات في قطر",
    "خدمات تأسيس الشركات قطر",
    "دخول السوق القطري",
  ],
  alternates: {
    canonical: "https://www.transmissions.qa/market-entry",
  },
  openGraph: {
    title:
      "Qatar Market Entry & Company Formation Services | Transmissions",
    description:
      "On-ground execution for international manufacturers and technology providers entering Qatar — covering company formation, PRO services, vendor prequalification, and supply chain coordination.",
    url: "https://www.transmissions.qa/market-entry",
    siteName: "Transmissions Trading & Services",
    type: "website",
  },
};

export default function MarketEntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}