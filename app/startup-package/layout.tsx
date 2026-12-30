import type { Metadata } from 'next';
import { siteKeywords } from '@/lib/seo';

export const metadata: Metadata = {
  title:
    'باقة تأسيس الشركات والموقع الإلكتروني في قطر | Company Setup & Website Package Qatar - ترانس ميشنز',
  description:
    'ابدأ مشروعك في قطر متكاملاً من اليوم الأول — تأسيس الشركات، استخراج السجل التجاري والرخصة التجارية، وتصميم الموقع الإلكتروني الرسمي. Complete company formation, CR, trade license, and corporate website in Doha, Qatar.',
  keywords: siteKeywords.startupPackage,
  alternates: {
    canonical: 'https://www.transmissions.qa/startup-package',
  },
  openGraph: {
    title:
      'باقة تأسيس الشركات والموقع الإلكتروني في قطر | Company Setup & Website Package Qatar',
    description:
      'تأسيس شركتك القانوني وهويتك الرقمية في باقة واحدة متكاملة في قطر. Legal company setup & official corporate website in one unified package.',
    url: 'https://www.transmissions.qa/startup-package',
    siteName: 'Trans Missions Trading & Services',
    locale: 'ar_QA',
    alternateLocale: ['en_QA'],
    type: 'website',
  },
};

export default function StartupPackageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}