"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "../components/Footer";

const content = {
  en: {
    dir: "ltr" as const,
    backHome: "← Back to Home",
    badge: "Transmissions — Doha, Qatar",
    title: "Qatar Market Entry & Industrial Supply Chain Support",
    subtitle:
      "On-ground execution for international manufacturers and technology providers entering Qatar and serving GCC and African markets — covering company formation, PRO services, vendor prequalification, and supply chain coordination.",
    ctaPrimary: "Request Market Entry Profile",
    ctaSecondary: "Book Consultation",
    sectors: [
      {
        title: "Technology & Electronics",
        desc: "Support for OSAT/assembly partners, motherboard and component supply chains, raw material sourcing, and IT equipment logistics.",
      },
      {
        title: "Automotive & Components",
        desc: "Market entry, licensing, and supply chain integration for EV projects, spare parts distributors, and regional manufacturers.",
      },
      {
        title: "Sheet Metal & Fabrication",
        desc: "Coordination for precision metal fabrication, industrial enclosures, and supplier qualification serving energy and infrastructure.",
      },
    ],
    compareTitle: "Mainland vs. Free Zones (Transparent Overview)",
    mainlandTitle: "Mainland (MOCI)",
    mainlandDesc:
      "Suited for direct local market operations. Up to 100% foreign ownership is available across most activities, typically subject to standard corporate tax (generally 10% on foreign share) and customs duties (generally 5%).",
    freeZoneTitle: "Free Zones (QFZ)",
    freeZoneDesc:
      "Designed for manufacturing, assembly, and re-export corridors with eligible tax and customs incentives subject to activity requirements and regulations.",
    toggleLabel: "العربية",
  },
  ar: {
    dir: "rtl" as const,
    backHome: "العودة للرئيسية →",
    badge: "ترانس ميشنز — الدوحة، قطر",
    title: "دخول السوق القطري ودعم سلاسل الإمداد الصناعية",
    subtitle:
      "تنفيذ ميداني متكامل للشركات الصناعية والتقنية الدولية الراغبة في العمل بقطر وخدمة أسواق الخليج وأفريقيا — يشمل التأسيس، خدمات PRO، التأهيل المسبق للموردين، وتنسيق سلاسل الإمداد.",
    ctaPrimary: "اطلب ملف دخول السوق",
    ctaSecondary: "احجز استشارة",
    sectors: [
      {
        title: "التكنولوجيا والإلكترونيات",
        desc: "دعم شركاء التجميع والاختبار، سلاسل إمداد اللوحات الأم والمكونات، توفير المواد الخام، ولوجستيات معدات تقنية المعلومات.",
      },
      {
        title: "السيارات وقطع الغيار",
        desc: "دخول السوق، التراخيص، ودمج سلاسل الإمداد لمشاريع السيارات الكهربائية وموزعي قطع الغيار والمصنعين الإقليميين.",
      },
      {
        title: "الرقائق والألواح المعدنية",
        desc: "تنسيق التصنيع المعدني الدقيق، الصناديق والحاويات الصناعية، وتأهيل الموردين لقطاعي الطاقة والبنية التحتية.",
      },
    ],
    compareTitle: "البر الرئيسي مقابل المناطق الحرة (نظرة شفافة)",
    mainlandTitle: "البر الرئيسي (وزارة التجارة والصناعة)",
    mainlandDesc:
      "مناسب للعمليات المباشرة في السوق المحلي. تتاح ملكية أجنبية تصل إلى 100% في معظم الأنشطة، وتُطبّق عادةً ضريبة الشركات القياسية (غالباً 10% على حصة الشريك الأجنبي) والرسوم الجمركية (غالباً 5%).",
    freeZoneTitle: "المناطق الحرة (QFZ)",
    freeZoneDesc:
      "مصممة لممرات التصنيع والتجميع وإعادة التصدير مع حوافز وإعفاءات ضريبية وجمركية محتملة وفق اشتراطات النشاط واللوائح.",
    toggleLabel: "English",
  },
};

export default function MarketEntryPage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const t = content[lang];

  return (
    <div dir={t.dir} className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="rounded-lg border border-neutral-800 hover:border-emerald-400 bg-neutral-900/70 px-4 py-1.5 text-xs font-medium text-neutral-200 hover:text-emerald-400 transition"
            >
              {t.backHome}
            </Link>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="rounded-lg border border-neutral-700 hover:border-emerald-400 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 transition"
            >
              {t.toggleLabel}
            </button>
          </div>

          <section className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-8 space-y-4">
            <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
              {t.badge}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">{t.title}</h1>
            <p className="text-neutral-300 leading-relaxed max-w-3xl">{t.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold px-5 py-2.5 text-sm transition"
              >
                {t.ctaPrimary}
              </Link>
              <Link
                href="/consultancy"
                className="rounded-lg border border-neutral-700 hover:border-emerald-400 text-white px-5 py-2.5 text-sm transition"
              >
                {t.ctaSecondary}
              </Link>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.sectors.map((sector) => (
              <div
                key={sector.title}
                className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-2"
              >
                <h2 className="text-lg font-bold text-emerald-400">{sector.title}</h2>
                <p className="text-sm text-neutral-300 leading-relaxed">{sector.desc}</p>
              </div>
            ))}
          </section>

          <section className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 space-y-4">
            <h2 className="text-xl font-bold text-white">{t.compareTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-neutral-300">
              <div className="space-y-1.5">
                <h3 className="font-semibold text-emerald-400">{t.mainlandTitle}</h3>
                <p>{t.mainlandDesc}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-emerald-400">{t.freeZoneTitle}</h3>
                <p>{t.freeZoneDesc}</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}