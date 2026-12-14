import type { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'باقة تأسيس الشركات والموقع الإلكتروني في قطر | Company Setup & Website Package Qatar - ترانس ميشنز',
  description:
    'ابدأ مشروعك في قطر متكاملاً من اليوم الأول — تأسيس الشركات، استخراج السجل التجاري والرخصة التجارية، وتصميم الموقع الإلكتروني الرسمي. Complete company formation, CR, trade license, and corporate website in Doha, Qatar.',
  keywords: [
    'تأسيس شركات في قطر',
    'باقة تأسيس شركة قطر',
    'استخراج سجل تجاري ورخصة تجارية قطر',
    'تأسيس شركة وموقع إلكتروني الدوحة',
    'خدمات رجال الأعمال قطر',
    'تخليص معاملات حكومية الدوحة',
    'ترانس ميشنز قطر',
    'Company formation Qatar',
    'Business setup Doha package',
    'CR and Trade License Qatar',
    'Startup package Qatar',
    'Company registration and website Doha',
    'PRO services Qatar',
    'Trans Missions Trading and Services',
  ],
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