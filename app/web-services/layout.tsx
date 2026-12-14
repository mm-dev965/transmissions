import type { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'تصميم مواقع إلكترونية وصيانة برمجيات في قطر | Web Design & Software Maintenance Qatar - ترانس ميشنز',
  description:
    'خدمات تصميم وتطوير المواقع الإلكترونية الاحترافية وصيانة البرمجيات للشركات في قطر. Bespoke bilingual web design, software maintenance, and SEO services in Doha, Qatar by Trans Missions.',
  keywords: [
    'تصميم مواقع في قطر',
    'أفضل شركة تصميم مواقع إلكترونية في قطر',
    'شركة تصميم مواقع الدوحة',
    'صيانة برمجيات قطر',
    'تطوير مواقع شركات قطر',
    'تحسين محركات البحث قطر',
    'ترانس ميشنز للتجارة والخدمات',
    'Web design Qatar',
    'Best web design company in Qatar',
    'Website development Doha',
    'Software maintenance Qatar',
    'Corporate web design Doha',
    'SEO services Qatar',
    'Trans Missions Qatar',
  ],
  alternates: {
    canonical: 'https://www.transmissions.qa/web-services',
  },
  openGraph: {
    title:
      'تصميم مواقع وصيانة برمجيات في قطر | Web Design & Software Maintenance Qatar',
    description:
      'حضور رقمي يليق بمكانة شركتك — تصميم مواقع احترافية وصيانة برمجيات متكاملة للشركات في قطر. Bespoke web design & software maintenance in Qatar.',
    url: 'https://www.transmissions.qa/web-services',
    siteName: 'Trans Missions Trading & Services',
    locale: 'ar_QA',
    alternateLocale: ['en_QA'],
    type: 'website',
  },
};

export default function WebServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}