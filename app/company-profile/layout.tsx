import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "البروفايل التعريفي | شركة ترانس ميشنز للتجارة والخدمات - قطر",
  description:
    "تصفح البروفايل التفاعلي لشركة ترانس ميشنز للتجارة والخدمات (ذ.م.م) في الدوحة، قطر. خدمات تأسيس الشركات، تخليص المعاملات الحكومية (PRO)، حلول تكنولوجيا المعلومات، وتصميم المواقع والمتاجر الإلكترونية.",
  keywords: [
    ...siteKeywords.home,
    ...siteKeywords.proServices,
    ...siteKeywords.webServices,
    "بروفايل شركة ترانس ميشنز",
    "Company Profile Trans Missions Qatar",
  ],
  alternates: {
    canonical: "https://www.transmissions.qa/company-profile",
  },
  openGraph: {
    title: "البروفايل التعريفي | ترانس ميشنز للتجارة والخدمات",
    description:
      "شريكك الاستراتيجي لتأسيس الشركات، تخليص المعاملات الحكومية، وحلول تكنولوجيا المعلومات في دولة قطر.",
    url: "https://www.transmissions.qa/company-profile",
    siteName: "Trans Missions Trading & Services",
    type: "website",
  },
};

export default function CompanyProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}