import type { Metadata } from "next";
import { siteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "نموذج تأسيس شركة في قطر | اطلب استشارة تأسيس مجانية",
  description:
    "قدّم طلب تأسيس شركتك في قطر الآن عبر نموذج ترانس ميشنز، واحصل على استشارة مبدئية وتقدير للتكاليف والإجراءات المطلوبة لإصدار السجل والرخصة التجارية.",
  keywords: siteKeywords.startUpForm,
  alternates: {
    canonical: "https://www.transmissions.qa/start-up-form",
  },
  openGraph: {
    title: "نموذج تأسيس شركة في قطر | Start-Up Form - Trans Missions",
    description:
      "ابدأ إجراءات تأسيس شركتك في قطر الآن عبر إرسال بيانات نشاطك التجاري لفريق ترانس ميشنز.",
    url: "https://www.transmissions.qa/start-up-form",
    siteName: "Trans Missions Trading & Services",
    locale: "ar_QA",
    type: "website",
  },
};

export default function StartUpFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}