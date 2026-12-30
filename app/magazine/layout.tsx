import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "مجلة ترانس ميشنز | أخبار الأعمال ودليل تأسيس الشركات في قطر",
  description:
    "مقالات وأخبار الأعمال في قطر، دليل المستثمر، ونصائح عملية حول تأسيس الشركات، القوانين التجارية، وتخليص المعاملات الحكومية من ترانس ميشنز.",
  keywords: siteKeywords.magazine,
  alternates: {
    canonical: "https://www.transmissions.qa/magazine",
  },
  openGraph: {
    title: "مجلة ترانس ميشنز | أخبار الأعمال ودليل تأسيس الشركات في قطر",
    description:
      "مقالات وأدلة عملية حول تأسيس الشركات، الاستثمار، وبيئة الأعمال في دولة قطر.",
    url: "https://www.transmissions.qa/magazine",
    siteName: "Trans Missions Trading & Services",
    locale: "ar_QA",
    type: "website",
  },
};

export default function MagazineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}