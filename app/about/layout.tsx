import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "من نحن | ترانس ميشنز للتجارة والخدمات - تأسيس شركات بقطر",
  description:
    "تعرف على شركة ترانس ميشنز للتجارة والخدمات (ذ.م.م) في قطر، سجل تجاري رقم 210470، وخدماتنا المتكاملة في تأسيس شركات بقطر وتأسيس الشركات في قطر وتخليص المعاملات.",
  keywords: siteKeywords.home,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}