import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "استشارات الأعمال وتأسيس الشركات في قطر | Business Consultancy",
  description:
    "استشارات تأسيس الأعمال والشركات في قطر، اختيار الأنشطة التجارية المناسبة، دراسة الجدوى، وخطط بدء المشاريع لرواد الأعمال والمستثمرين.",
  keywords: siteKeywords.home,
  alternates: {
    canonical: "/consultancy",
  },
};

export default function ConsultancyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}