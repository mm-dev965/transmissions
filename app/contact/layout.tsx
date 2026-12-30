import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "تواصل معنا | شركة ترانس ميشنز للتجارة والخدمات في قطر",
  description:
    "تواصل مع فريق شركة ترانس ميشنز للتجارة والخدمات في مول المرقاب، السد - الدوحة، قطر. استفسر عن تأسيس الشركات، تخليص المعاملات الحكومية، وتصميم المواقع.",
  keywords: siteKeywords.home,
  alternates: {
    canonical: "https://www.transmissions.qa/contact",
  },
  openGraph: {
    title: "تواصل معنا | Trans Missions Trading & Services Qatar",
    description:
      "تواصل مع فريق ترانس ميشنز في الدوحة، قطر لتأسيس الشركات وتخليص المعاملات وحلول تكنولوجيا المعلومات.",
    url: "https://www.transmissions.qa/contact",
    siteName: "Trans Missions Trading & Services",
    locale: "ar_QA",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}