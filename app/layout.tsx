import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteKeywords } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.transmissions.qa"),
  title: {
    default: "تأسيس الشركات والخدمات التجارية في قطر | Trans Missions",
    template: "%s | Trans Missions Qatar",
  },
  description:
    "شركة ترانس ميشنز للتجارة والخدمات: شريكك المتكامل لتأسيس الشركات، استخراج ترخيص تجاري، إجراءات السجل التجاري، الترجمة المعتمدة، وتخليص المعاملات الحكومية في قطر.",
  keywords: siteKeywords.home,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "تأسيس الشركات والخدمات التجارية في قطر | Trans Missions",
    description:
      "حلول متكاملة لتأسيس الشركات، استخراج الترخيص التجاري، إجراءات السجل التجاري، الترجمة المعتمدة، والخدمات الحكومية في دولة قطر.",
    url: "https://www.transmissions.qa",
    siteName: "Trans Missions Trading And Services W.L.L",
    locale: "ar_QA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Trans Missions Trading And Services W.L.L",
    url: "https://www.transmissions.qa",
    telephone: "+97450080984",
    email: "info@transmissions.qa",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Mirqab Mall",
      addressLocality: "Doha",
      addressCountry: "QA",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Continent", name: "Europe" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "Bahrain" },
      { "@type": "Country", name: "Oman" },
    ],
  };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta
          name="google-site-verification"
          content="y_KTQO_9SwKWRKh3iaTubROJeipbvnEORlnwI-Cahtg"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-neutral-950 text-neutral-100 font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}