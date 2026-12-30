import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Qatar Market Entry & Company Formation Services | Transmissions Doha",
  description:
    "End-to-end Company Formation Services, Qatar Market Entry, PRO services, Free Zone (QFZ) vs Mainland (MOCI) advisory, and industrial supply chain support for technology, automotive, and manufacturing companies.",
  keywords: siteKeywords.marketEntry,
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