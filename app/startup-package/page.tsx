'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Globe,
  FileCheck2,
  Rocket,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Briefcase,
  Shield,
} from 'lucide-react';

export default function StartupPackagePage() {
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
      webDesignLink: 'تصميم المواقع',
      badge: 'باقة الانطلاق المتكاملة لرواد الأعمال والمستثمرين في قطر',
      slogan: 'ابدأ مشروعك في قطر متكاملاً من اليوم الأول',
      subSlogan: 'تأسيس شركتك القانوني وهويتك الرقمية في باقة واحدة متكاملة',
      desc: 'لا تبدأ شركتك بنصف جاهزية — نُنجز لك إجراءات تأسيس الشركة واستخراج السجل التجاري والرخصة الألكترونية، وبالتوازي نبني لك موقعك الإلكتروني الاحترافي لتنطلق في السوق القطري بقوة وثقة أمام عملائك وشركائك.',
      ctaStart: 'ابدأ طلب التأسيس والموقع الآن',
      ctaWhatsapp: 'تحدث مع مستشار التأسيس',
      journeyTitle: 'ماذا تشمل باقة التأسيس والموقع؟',
      journeySub: 'مساران متوازيان يختصران عليك الوقت والجهد لتستلم شركتك وموقعك جاهزين للعمل',
      pillars: [
        {
          step: 'المسار الأول: التأسيس القانوني والإداري',
          title: 'إجراءات تأسيس الشركة والرخصة الألكترونية',
          icon: Building2,
          items: [
            'حجز الاسم التجاري وصياغة عقد التأسيس وتوثيقه.',
            'استخراج السجل التجاري وتحديد الأنشطة التجارية بدقة.',
            'استخراج الرخصة التجارية وقيد المنشأة وتخليص المعاملات الحكومية.',
            'متابعة شاملة خطوة بخطوة حتى تسليم المستندات الرسمية.',
          ],
        },
        {
          step: 'المسار الثاني: التواجد الرقمي والهوية الإلكترونية',
          title: 'تصميم وإطلاق الموقع الإلكتروني للشركة',
          icon: Globe,
          items: [
            'تصميم موقع إلكتروني احترافي ثنائي اللغة (عربي / إنجليزي) يعكس نشاط شركتك.',
            'صفحات تعريفية متكاملة (من نحن، خدماتنا، بيانات التواصل، خريطة الموقع).',
            'ربط مباشر مع واتساب الأعمال ونماذج استقبال طلبات العملاء.',
            'تصميم الموقع وتطويره بأعلى درجات الحماية والتأمين وجاهزية كاملة لجميع الأجهزة',
          ],
        },
      ],
      stepsTitle: 'كيف تسير رحلتك معنا في 3 خطوات؟',
      steps: [
        {
          num: '01',
          title: 'تقديم البيانات والاستشارة الأولية',
          desc: 'تعبئة نموذج التأسيس المبدئي وتحديد الأنشطة التجارية وهوية المشروع.',
        },
        {
          num: '02',
          title: 'إنجاز الرخصة وبناء الموقع بالتوازي',
          desc: 'فريق العلاقات العامة ينجز التراخيص الحكومية، وفريقنا التقني يصمم موقعك في نفس الوقت.',
        },
        {
          num: '03',
          title: 'الاستلام والانطلاق الفوري في السوق',
          desc: 'تستلم أوراق شركتك الرسمية وموقعك الإلكتروني النشط جاهزاً لاستقبال العملاء.',
        },
      ],
      noteTitle: 'هل لديك شركة قائمة بالفعل وتريد موقعاً إلكترونياً أو صيانة فقط؟',
      noteDesc: 'يمكنك طلب خدمات تصميم المواقع وصيانة البرمجيات بشكل مستقل دون باقة التأسيس.',
      noteBtn: 'انتقل إلى صفحة تصميم المواقع',
      whatsappMsg: 'مرحباً ترانس ميشنز، أرغب في الاستفسار عن باقة تأسيس الشركة والموقع الإلكتروني في قطر.',
    },
    en: {
      backHome: 'Back to Home',
      webDesignLink: 'Web Design',
      badge: 'All-in-One Launch Package for Entrepreneurs & Investors in Qatar',
      slogan: 'Launch Complete in Qatar from Day One',
      subSlogan: 'Your Legal Company Setup & Digital Identity in One Unified Package',
      desc: 'Don’t launch halfway—we handle your company incorporation, Commercial Registration (CR), and E-License while simultaneously building your official corporate website so you enter the Qatari market fully established.',
      ctaStart: 'Start Your Setup & Web Application',
      ctaWhatsapp: 'Speak with a Setup Advisor',
      journeyTitle: 'What’s Included in the Setup & Web Package?',
      journeySub: 'Two parallel tracks designed to save time and deliver your licensed business and website together',
      pillars: [
        {
          step: 'Track 01: Legal & Corporate Incorporation',
          title: 'Comprehensive Company Setup & E-License Issuance',
          icon: Building2,
          items: [
            'Trade name reservation, Articles of Association drafting, and attestation.',
            'Commercial Registration (CR) issuance with accurate commercial activity coding.',
            'Trade License issuance, Establishment Card, and government PRO clearance.',
            'End-to-end follow-up until all official company documents are delivered.',
          ],
        },
        {
          step: 'Track 02: Digital Presence & Corporate Website',
          title: 'Official Company Website Design & Launch',
          icon: Globe,
          items: [
            'Bilingual (Arabic / English) corporate website tailored to your licensed activities.',
            'Complete corporate sections (About Us, Services, Contact Details, Location Map).',
            'Direct WhatsApp Business integration and client inquiry forms.',
            'Website design and development with the highest levels of protection, security, and full responsiveness across all devices.',
          ],
        },
      ],
      stepsTitle: 'Your Launch Journey in 3 Clear Steps',
      steps: [
        {
          num: '01',
          title: 'Initial Consultation & Application',
          desc: 'Complete the startup intake form to define your commercial activities and brand vision.',
        },
        {
          num: '02',
          title: 'Parallel Licensing & Web Development',
          desc: 'Our PRO specialists process your licenses while our web engineers build your website simultaneously.',
        },
        {
          num: '03',
          title: 'Handover & Immediate Market Launch',
          desc: 'Receive your official corporate licenses alongside a live, client-ready company website.',
        },
      ],
      noteTitle: 'Already Have an Established Company in Qatar?',
      noteDesc: 'You can request standalone corporate website design or software maintenance services anytime.',
      noteBtn: 'Go to Web Design Services',
      whatsappMsg: 'Hello Trans Missions, I would like to inquire about the Company Setup & Website Package in Qatar.',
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
              href="/web-services"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 border border-emerald-500/50 text-emerald-300 text-xs font-bold transition"
            >
              <span>💻</span>
              <span>{t.webDesignLink}</span>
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
            <Sparkles className="w-4 h-4" />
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
              href="/start-up-form"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm sm:text-base transition shadow-lg shadow-emerald-500/20"
            >
              <Rocket className="w-4 h-4" />
              <span>{t.ctaStart}</span>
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

      {/* Dual Pillars */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">{t.journeyTitle}</h2>
          <p className="text-neutral-400 text-sm sm:text-base">{t.journeySub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {t.pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-neutral-800/60 border border-neutral-700 hover:border-emerald-500/50 transition"
              >
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
                  <Shield className="w-4 h-4" />
                  <span>{pillar.step}</span>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                </div>
                <ul className="space-y-3.5">
                  {pillar.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-neutral-300 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Steps */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-10">{t.stepsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.steps.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-neutral-800/40 border border-neutral-700/80 relative"
            >
              <span className="text-3xl font-black text-emerald-500/30 block mb-2">{s.num}</span>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-link to Web Services */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-20">
        <div className="p-8 rounded-3xl bg-neutral-800/50 border border-neutral-700 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">{t.noteTitle}</h3>
            <p className="text-neutral-400 text-sm">{t.noteDesc}</p>
          </div>
          <Link
            href="/web-services"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-700 hover:bg-neutral-600 text-white font-bold text-sm transition"
          >
            <span>💻</span>
            <span>{t.noteBtn}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}