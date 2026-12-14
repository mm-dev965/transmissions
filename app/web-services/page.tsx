'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe,
  Code2,
  Wrench,
  ShieldCheck,
  Zap,
  Search,
  Smartphone,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Layers,
  HeadphonesIcon,
} from 'lucide-react';

export default function WebServicesPage() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as 'ar' | 'en' | null;
    if (savedLang === 'ar' || savedLang === 'en') {
      setLang(savedLang);
    }
  }, []);

  const toggleLang = () => {
    const nextLang = lang === 'ar' ? 'en' : 'ar';
    setLang(nextLang);
    localStorage.setItem('lang', nextLang);
  };

  const isAr = lang === 'ar';

  const content = {
    ar: {
      backHome: 'العودة للرئيسية',
      otherOffer: 'باقة التأسيس والموقع',
      badge: 'نشاط معتمد: صيانة برمجيات وتصميم صفحات المواقع',
      slogan: 'حضور رقمي يليق بمكانة شركتك',
      subSlogan: 'تصميم مواقع إلكترونية احترافية وصيانة برمجيات متكاملة للشركات والمؤسسات في قطر',
      desc: 'نطوّر لشركتك واجهة رقمية عصرية تعكس قوة أعمالك وتكسب ثقة عملائك، مع عقود صيانة دورية وتحديثات برمجية مستمرة تضمن استقرار وأمان موقعك على مدار الساعة.',
      ctaPrimary: 'اطلب عرض سعر لموقعك الآن',
      ctaWhatsapp: 'استشارة فنية عبر واتساب',
      servicesTitle: 'حلولنا التقنية والرقمية المتكاملة',
      servicesSub: 'خدمات مصممة خصيصاً لتلبية احتياجات الشركات والمؤسسات في السوق القطري',
      services: [
        {
          title: 'تصميم مواقع الشركات والمؤسسات',
          desc: 'مواقع تعريفية احترافية ثنائية اللغة (عربي / إنجليزي) بتصميم عصري متجاوب مع الجوال ويعكس هوية شركتك التجارية.',
          icon: Globe,
        },
        {
          title: 'تطوير الصفحات التعريفية والمنصات',
          desc: 'بناء صفحات هبوط تسويقية ومنصات عرض خدمات تفاعلية سريعة التحميل ومهيأة لتحويل الزوار إلى عملاء فعليين.',
          icon: Code2,
        },
        {
          title: 'صيانة البرمجيات والتحديث الدوري',
          desc: 'مراقبة مستمرة للأداء، إصلاح الأعطال البرمجية، تحديث المحتوى والأنظمة، وأخذ نسخ احتياطية دورية لحماية بياناتك.',
          icon: Wrench,
        },
        {
          title: 'خدمة تصميم الموقع وتطويره بأعلى درجات الحماية والتأمين',
          desc: 'تأمين المواقع ضد الثغرات، تفعيل شهادات الحماية المشفرة، وضمان استقرار الاستضافة وسرعة الاستجابة.',
          icon: ShieldCheck,
        },
        {
          title: 'تحسين الظهور في محركات البحث (SEO)',
          desc: 'تهيئة بنية الموقع والكلمات المفتاحية ليتصدر نشاطك التجاري نتائج البحث في جوجل داخل دولة قطر.',
          icon: Search,
        },
        {
          title: 'دعم فني وتطوير مستمر',
          desc: 'فريق تقني مساند لإضافة صفحات أو ميزات جديدة مستقبلاً مع نمو شركتك وتوسع خدماتها.',
          icon: HeadphonesIcon,
        },
      ],
      whyTitle: 'لماذا تختار ترانس ميشنز لتطوير وصيانة موقعك؟',
      points: [
        'فهم عميق لطبيعة الشركات والأنشطة التجارية في دولة قطر ومتطلبات السوق المحلي.',
        'تصميم متجاوب 100% يعمل بسلاسة فائقة على الهواتف الذكية والأجهزة اللوحية والحواسيب.',
        'ربط مباشر مع واتساب، خرائط جوجل، نماذج التواصل، وحسابات التواصل الاجتماعي.',
        'سرعة فائقة في التحميل وأكواد نظيفة متوافقة مع أحدث معايير الويب العالمية.',
      ],
      startupBannerTitle: 'هل تؤسس شركة جديدة في قطر؟',
      startupBannerDesc: 'تعرّف على باقة التأسيس المتكاملة التي تجمع بين استخراج الرخصة التجارية وإطلاق موقعك الإلكتروني من اليوم الأول.',
      startupBannerBtn: 'استكشف باقة التأسيس والموقع',
      whatsappMsg: 'مرحباً ترانس ميشنز، أرغب في الاستفسار عن خدمات تصميم المواقع وصيانة البرمجيات.',
    },
    en: {
      backHome: 'Back to Home',
      otherOffer: 'Setup & Web Package',
      badge: 'Licensed Activity: Software Maintenance & Web Page Design',
      slogan: 'A Digital Presence Worthy of Your Brand',
      subSlogan: 'Bespoke Web Design & Comprehensive Software Maintenance for Businesses in Qatar',
      desc: 'We craft modern, high-performing digital interfaces that reflect your company’s stature and win client trust—backed by ongoing software maintenance and technical support.',
      ctaPrimary: 'Request a Website Quote',
      ctaWhatsapp: 'Technical Consultation on WhatsApp',
      servicesTitle: 'Our Integrated Digital & Software Solutions',
      servicesSub: 'Tailored web engineering and maintenance services built for the Qatari business landscape',
      services: [
        {
          title: 'Corporate & Business Website Design',
          desc: 'Bilingual (Arabic / English) corporate websites with sleek, mobile-first layouts tailored to your brand identity.',
          icon: Globe,
        },
        {
          title: 'Landing Pages & Interactive Portals',
          desc: 'High-converting service showcases and custom web pages engineered for speed, clarity, and lead generation.',
          icon: Code2,
        },
        {
          title: 'Software Maintenance & Updates',
          desc: 'Proactive performance monitoring, bug fixes, content/system updates, and regular backups to keep your site running smoothly.',
          icon: Wrench,
        },
        {
          title: 'Website Design & Development with Top-Tier Security & Protection',
          desc: 'Full data encryption, vulnerability protection, and reliable cloud deployment for uninterrupted uptime.',
          icon: ShieldCheck,
        },
        {
          title: 'Search Engine Optimization (SEO)',
          desc: 'Technical SEO structure and targeted indexing to help your business rank prominently on Google in Qatar.',
          icon: Search,
        },
        {
          title: 'Dedicated Technical Support',
          desc: 'Ongoing engineering support to scale pages, features, and integrations as your enterprise grows.',
          icon: HeadphonesIcon,
        },
      ],
      whyTitle: 'Why Partner with Trans Missions for Your Digital Presence?',
      points: [
        'Deep understanding of Qatari commercial sectors, regulations, and client expectations.',
        '100% responsive design engineered for seamless viewing across smartphones, tablets, and desktops.',
        'Direct integration with WhatsApp Business, Google Maps, lead forms, and social channels.',
        'Clean, modern architecture built for rapid load speeds and global web standards.',
      ],
      startupBannerTitle: 'Setting Up a New Company in Qatar?',
      startupBannerDesc: 'Explore our all-in-one package combining commercial registration, trade licensing, and your official website from day one.',
      startupBannerBtn: 'Explore Setup & Web Package',
      whatsappMsg: 'Hello Trans Missions, I would like to inquire about Web Design and Software Maintenance services.',
    },
  };

  const t = content[lang];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 text-neutral-100 font-sans"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-200 hover:text-emerald-400 transition"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{t.backHome}</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/startup-package"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 border border-emerald-500/50 text-emerald-300 text-xs font-bold transition"
            >
              <span>🚀</span>
              <span>{t.otherOffer}</span>
            </Link>

            <button
              onClick={toggleLang}
              className="px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs font-bold text-neutral-200 transition"
            >
              {isAr ? 'EN 🌐' : 'عربي 🌐'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-neutral-800 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold mb-6">
            <Layers className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
            {t.slogan}
          </h1>

          <p className="text-lg sm:text-2xl font-bold text-emerald-400 mb-6">
            {t.subSlogan}
          </p>

          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-10">
            {t.desc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm sm:text-base transition shadow-lg shadow-emerald-500/20"
            >
              <Zap className="w-4 h-4" />
              <span>{t.ctaPrimary}</span>
            </Link>

            <a
              href={`https://wa.me/97450080984?text=${encodeURIComponent(t.whatsappMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-semibold text-sm sm:text-base transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">{t.servicesTitle}</h2>
          <p className="text-neutral-400 text-sm sm:text-base">{t.servicesSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-neutral-800/60 border border-neutral-700/80 hover:border-emerald-500/50 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-105 transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-10 rounded-3xl bg-neutral-800/40 border border-neutral-700">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-emerald-400" />
            <span>{t.whyTitle}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.points.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-neutral-300 text-sm leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-link to Startup Package */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-20">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-neutral-800/80 to-neutral-900 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">{t.startupBannerTitle}</h3>
            <p className="text-neutral-300 text-sm max-w-xl">{t.startupBannerDesc}</p>
          </div>
          <Link
            href="/startup-package"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm transition"
          >
            <span>🚀</span>
            <span>{t.startupBannerBtn}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}