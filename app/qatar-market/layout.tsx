import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "تأسيس شركات بقطر وتأسيس الشركات في قطر | دليل السوق القطري",
  description:
    "دليلك الشامل حول تأسيس شركات بقطر وتأسيس الشركات في قطر، الملكية الأجنبية 100%، استخراج السجل والرخصة التجارية، ودخول السوق القطري.",
  keywords: siteKeywords.qatarMarket,
  alternates: {
    canonical: "/qatar-market",
  },
};

export default function QatarMarketLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}