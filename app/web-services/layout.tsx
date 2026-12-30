import type { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'تصميم مواقع ومتاجر إلكترونية وحلول IT في قطر | Web Design, E-commerce & IT Solutions Qatar - ترانس ميشنز',
  description:
    'خدمات تصميم وتطوير المواقع الإلكترونية الاحترافية، المتاجر الإلكترونية، الحلول التقنية (IT Solutions)، وصيانة البرمجيات للشركات في قطر. Bespoke bilingual web design, e-commerce stores, IT solutions, software maintenance, and SEO services in Doha, Qatar by Trans Missions.',
  keywords: [
    'تصميم مواقع في قطر',
    'تصميم متاجر إلكترونية في قطر',
    'إنشاء متجر إلكتروني قطر',
    'أفضل شركة تصميم مواقع إلكترونية في قطر',
    'شركة تصميم مواقع الدوحة',
    'حلول تقنية المعلومات قطر',
    'IT solutions Qatar',
    'IT solutions Doha',
    'صيانة برمجيات قطر',
    'تطوير مواقع شركات قطر',
    'تحسين محركات البحث قطر',
    'ترانس ميشنز للتجارة والخدمات',
    'Web design Qatar',
    'E-commerce website design Qatar',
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
      'تصميم مواقع ومتاجر إلكترونية وحلول IT في قطر | Web Design, E-commerce & IT Solutions Qatar',
    description:
      'حضور رقمي يليق بمكانة شركتك — تصميم مواقع ومتاجر إلكترونية احترافية، حلول تقنية (IT Solutions)، وصيانة برمجيات متكاملة للشركات في قطر.',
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