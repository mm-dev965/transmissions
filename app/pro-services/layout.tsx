import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "خدمات العلاقات العامة وتخليص المعاملات الحكومية في قطر | PRO Services",
  description:
    "خدمات العلاقات العامة وتخليص المعاملات الحكومية في قطر (PRO Services)، استخراج الرخص التجارية، إجراءات السجل التجاري، وخدمات الشركات من ترانس ميشنز.",
  keywords: siteKeywords.proServices,
  alternates: {
    canonical: "/pro-services",
  },
};

export default function ProServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}