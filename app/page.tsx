'use client';

import React, { useState, useEffect } from 'react';
import { Building2, Languages as LangIcon, Cpu, ShoppingCart, ArrowRight, ShieldCheck, CheckCircle2, X, Mail, Phone, MapPin, Send, FileText, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import emailjs from '@emailjs/browser';
import AiChatWidget from './components/AiChatWidget';
import Footer from './components/Footer';
import FaqSection from './components/FaqSection';
import Header from './components/Header';

export default function Home() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [activeSection, setActiveSection] = useState('home');

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isMessageSent, setIsMessageSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedService, setSelectedService] = useState<{ title: string; desc: string; details: string[]; actionText?: string; linkHref?: string; linkText?: string } | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem('app_lang') as 'ar' | 'en';
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactPhone || !contactMessage) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "contact_messages"), {
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        message: contactMessage,
        createdAt: new Date().toISOString(),
      });

      await emailjs.send(
        "service_qtbr79k",
        "template_whk6cxn",
        {
          from_name: contactName,
          from_email: contactEmail,
          phone: contactPhone,
          message: contactMessage,
        },
        "mvQrmbMTkV4nm9Lzz"
      );

      setIsMessageSent(true);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    } catch (error) {
      console.error("Error:", error);
      alert(lang === 'ar' ? "حدث خطأ، يرجى المحاولة مرة أخرى." : "An error occurred, please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const t = {
    ar: {
      startUpFormMenu: "نموذج التأسيس (Start Up Form)",
      consultationBtn: "حجز استشارة - مجاناً",
      badge: "تأسيس شركات بقطر وتخليص معاملات رسمية معتمدة",
      title1: "تأسيس شركات بقطر وتخليص المعاملات الحكومية",
      titleHighlight: "تأسيس الشركات في قطر بكل سهولة وأمان",
      desc: "نقدم خدمات تأسيس شركات بقطر واستخراج السجل التجاري والرخص التجارية والترجمة المعتمدة وتخليص المعاملات الحكومية للمستثمرين ورواد الأعمال في الدوحة.",
      explore: "استكشف خدمات التأسيس",

      experienceHeading: "خبرة واسعة في تأسيس الشركات في قطر",
      experienceText: "مع خبرة واسعة في تأسيس شركات بقطر وإدارة كافة الإجراءات الحكومية، يحرص فريقنا القانوني المتخصص على ضمان عملية سلسة، آمنة ومطابقة للقوانين. لقد ساعدنا بنجاح عملاء من حول العالم في تأسيس العديد من الشركات الوطنية والأجنبية في دولة قطر.",

      qatarMarketHeading: "تأسيس الشركات في قطر: فرص واعدة",
      qatarMarketText: "تُعد دولة قطر واحدة من أكثر الاقتصاديات حيوية ونمواً في المنطقة. نرافقك خطوة بخطوة في تأسيس شركات بقطر من استخراج السجل التجاري وترخيص البلدية وحتى فتح الحسابات البنكية لتبدأ رحلتك الاستثمارية بثقة تامة.",

      servicesTitle: "خدمات تأسيس الشركات والخدمات الأساسية",
      servicesSubtitle: "خدمات متكاملة لتأسيس شركات بقطر وتسهيل كافة الإجراءات الرسمية والتجارية.",

      s1Title: "تأسيس الشركات وتخليص المعاملات",
      s1Desc: "تأسيس شركات بقطر وتخليص كافة المعاملات الحكومية وبدء الأعمال التجارية وإنهاء الأوراق الرسمية بكفاءة عالية.",
      s1Details: [
        "تأسيس الشركات في قطر وإنهاء كافة إجراءات وزارة التجارة والصناعة.",
        "إصدار السجل التجاري ورخص البلدية والموافقات الرسمية.",
        "عرض التأسيس: نمنحك موقعاً إلكترونياً احترافياً عند طلب الحصول على رخصة تجارية.",
        "التقديم الإلكتروني على كافة المعاملات الحكومية."
      ],

      s2Title: "الترجمة المعتمدة",
      s2Desc: "تقديم الترجمة القانونية المعتمدة وتوثيق المستندات الرسمية من الجهات المختصة.",
      s2Details: [
        "خدمات ترجمة قانونية معتمدة لجميع اللغات.",
        "مقبولة لدى كافة السفارات والوزارات والجهات القضائية في قطر.",
        "توثيق وختم المستندات الرسمية بدقة وسرعة."
      ],
      s3Title: "تصميم المواقع ودعم تكنولوجيا المعلومات",
      s3Desc: "تصميم وتطوير المواقع والمتاجر الإلكترونية، توفير حلول ودعم تكنولوجيا المعلومات (IT Solutions)، وتجهيز البنية التحتية التقنية للمكاتب والشركات.",
      s3Details: [
        "تصميم وتطوير المواقع والمتاجر الإلكترونية الاحترافية للشركات.",
        "صيانة البرمجيات ودعم حلول تكنولوجيا المعلومات (IT Solutions).",
        "تجهيز البنية التحتية للشبكات وأجهزة الكمبيوتر واللابتوب.",
        "توريد إكسسوارات وأنظمة حماية الشركات والطابعات والأحبار.",
        "دعم فني متكامل وصيانة دورية."
      ],
      webOfferBtn: "اكتشف صفحة تصميم المواقع وعرض التأسيس",

      s4Title: "خدمات التجارة",
      s4Desc: "خدمات تجارية متكاملة وتوريد بعض السلع المختارة بعناية في السوق القطري.",
      s4Details: [
        "أزياء تفاعلية تناسب فعاليات الأطفال وتنمية مهاراتهم.",
        "إكسسوارات الكمبيوتر.",
        "توريد وتسهيل عقود السلع المختارة بدقة عالية."
      ],

      proMainTitle: "خدمات العلاقات العامة وتأسيس الشركات",
      proMainSubtitle: "إنجاز معاملات الوزارات، الجوازات، البلدية، وتأسيس شركات بقطر باحترافية تامة.",

      pro1Title: "تأسيس وتعديل الشركات في قطر",
      pro1Desc: "تولي كافة مهام تأسيس شركات بقطر، إضافة أو حذف مخولين بالتوقيع، تعديل نسب الشركاء، وتجديد السجلات.",
      pro1Details: [
        "التأسيس الشامل للشركات وإصدار السجلات ورخص البلدية.",
        "تعديل الأنشطة وإضافة أو حذف الشركاء والمخولين بالتوقيع.",
        "تنفيذ عقود البيع والتوكيلات.",
        "تجديد رخص القيد منشأة والسجلات التجارية."
      ],

      pro2Title: "وزارة العدل",
      pro2Desc: "توثيق العقود، التوكيلات الخاصة والعامة، وعقود البيع وتأسيس الشركات رسمياً.",
      pro2Details: [
        "عمل التوكيلات الخاصة والعامة.",
        "توثيق عقود البيع وعقود التأسيس."
      ],

      pro3Title: "خدمات الجوازات والعمل",
      pro3Desc: "إنجاز كافة أعمال الإدارة العامة للجوازات، إقامات الموظفين، وقيد المنشأة وأذونات العمل.",
      pro3Details: [
        "إصدار وتجديد إقامات الموظفين وقيد المنشأة.",
        "تغيير المستقدم والإعارات وأذونات العمل.",
        "خدمات التأشيرات ومتابعة معاملات وزارة العمل."
      ],

      pro4Title: "وزارة البلدية والجهات الأخرى",
      pro4Desc: "تسجيل عقود الإيجار، تصنيف المهندسين، ومكاتب الاستشارات الهندسية.",
      pro4Details: [
        "تسجيل وتوثيق عقود الإيجار.",
        "خدمات تصنيف المهندسين ومكاتب الاستشارات الهندسية.",
        "المواعيد الطبية وقومسيون التأشيرات."
      ],

      aboutTitle: "من نحن",
      aboutDesc: "شركة ترانس ميشنز للتجارة والخدمات (ذ.م.م) مسجلة بموجب القوانين القطرية (رقم السجل: 210470) لتكون شريكك الاستراتيجي في تأسيس شركات بقطر وتطوير أعمالك.",
      consultancyTitle: "الاستشارات أونلاين",
      consultancyDesc: "احصل على استشارات مباشرة أونلاين حول تأسيس الشركات في قطر مع خبرائنا المتخصصين (مجاناً).",

      contactSectionTitle: "تواصل معنا",
      contactSectionSubtitle: "نحن هنا دائماً للإجابة على استفساراتكم حول تأسيس شركات بقطر ومساعدة أعمالكم على النمو.",
      locationText: "مول المرقاب، الدوحة، قطر (Al Mirqab Mall, Doha, Qatar)",
      phoneText: "+974 50080984",
      emailText: "info@transmissions.qa",
      qrTitle: "امسح الكود للاتصال السريع",
      qrDesc: "وجه كاميرا هاتفك نحو الكود للتواصل المباشر معنا.",

      mapTitle: "موقعنا على الخريطة",
      sendMessageTitle: "أرسل لنا رسالة",
      nameLabel: "الاسم",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "رقم الهاتف",
      messageLabel: "الرسالة",
      sendBtn: "إرسال الرسالة",
      successMsg: "تم ارسال رسالتك بنجاح!",

      closeBtn: "إغلاق",
      requestService: "قدم طلبك الآن"
    },
    en: {
      startUpFormMenu: "Start Up Form",
      consultationBtn: "Book Consultation - Free",
      badge: "Company Formation & Business Setup in Qatar",
      title1: "Company Formation in Qatar & Government PRO Services",
      titleHighlight: "Business Setup in Qatar Made Simple",
      desc: "We provide company formation in Qatar, commercial registration, trade licensing, certified translation, and government PRO services for investors in Doha.",
      explore: "Explore Setup Services",

      experienceHeading: "Extensive Experience in Company Formation in Qatar",
      experienceText: "With extensive experience in company formation in Qatar and handling all government procedures, our knowledgeable legal team ensures a smooth, secure, and compliant process. We have successfully assisted clients from around the world in establishing numerous national and foreign companies in Qatar.",

      qatarMarketHeading: "Business Setup in Qatar: Promising Opportunities",
      qatarMarketText: "Qatar is one of the most dynamic and growing economies in the region. We accompany you step-by-step in company formation in Qatar from obtaining the commercial register and municipal license to opening bank accounts to start your investment journey with full confidence.",

      servicesTitle: "Company Setup & Core Services",
      servicesSubtitle: "Comprehensive services designed for company formation in Qatar and streamlining operations.",

      s1Title: "Company Formation & Transaction Clearance",
      s1Desc: "Company formation in Qatar, clearing government transactions, and finalizing official paperwork with high efficiency.",
      s1Details: [
        "Company formation in Qatar and MOCI procedures.",
        "Commercial registration and municipal licenses.",
        "Launch Offer: Receive a professional website when requesting a commercial license.",
        "Online government applications."
      ],

      s2Title: "Translation Services",
      s2Desc: "Providing certified legal translation and official document attestation from competent authorities.",
      s2Details: [
        "Certified legal translation for all languages.",
        "Accepted by embassies and Qatari authorities.",
        "Fast document attestation."
      ],

      s3Title: "Web Design & IT Support",
      s3Desc: "Bespoke website & e-commerce development, IT solutions & support, and technical infrastructure setup for offices and businesses.",
      s3Details: [
        "Professional corporate website and e-commerce store design.",
        "Software maintenance and comprehensive IT solutions.",
        "Network infrastructure, computers, and laptop setup.",
        "Supply of office accessories, security systems, printers, and ink.",
        "Integrated technical support and periodic maintenance."
      ],
      webOfferBtn: "Explore Web Design & Setup Offer",

      s4Title: "Trading Services",
      s4Desc: "Integrated commercial services and supplying carefully selected goods in the Qatari market.",
      s4Details: [
        "Interactive fashion tailored for children's events and skill development.",
        "Computer accessories.",
        "Supply and facilitation of selected goods contracts."
      ],

      proMainTitle: "PRO & Company Setup Services",
      proMainSubtitle: "Handling government department transactions, MOCI, MOJ, immigration, municipal services, and company formation in Qatar.",

      pro1Title: "Companies Setup in Qatar (MOCI)",
      pro1Desc: "Handling company formation in Qatar, signatories, activity additions, and license renewals.",
      pro1Details: [
        "Complete company setup and licensing.",
        "Shareholders and signatories amendments.",
        "Sales agreements and POA (Arabic & English)."
      ],

      pro2Title: "Ministry of Justice (MOJ)",
      pro2Desc: "Document attestation, special/general POAs, and company establishment contracts.",
      pro2Details: [
        "General and special POAs.",
        "Sale and establishment contracts."
      ],

      pro3Title: "Immigration & Labour (MOL)",
      pro3Desc: "Handling general Directorate of Passports, RP processing, computer cards, and work permits.",
      pro3Details: [
        "RP processing and computer cards.",
        "Employer changes and secondments."
      ],

      pro4Title: "Municipality (MME)",
      pro4Desc: "Lease agreements registration, engineers classification, and consultancy offices.",
      pro4Details: [
        "Lease agreements registration.",
        "Engineers and consultancy classification.",
        "QVC appointments and medical commission."
      ],

      aboutTitle: "About Us",
      aboutDesc: "Trans Missions Trading and Services W.L.L (C.R. No: 210470) is established under Qatari law to be your strategic partner in company formation in Qatar and business growth.",
      consultancyTitle: "Online Consultancy",
      consultancyDesc: "Get direct online consultations on company formation in Qatar with our specialists (Free).",

      contactSectionTitle: "Contact Us",
      contactSectionSubtitle: "We are always here to answer your inquiries about company formation in Qatar and help your business grow.",
      locationText: "Al Mirqab Mall, Doha, Qatar",
      phoneText: "+974 50080984",
      emailText: "info@transmissions.qa",
      qrTitle: "Scan QR for Quick Contact",
      qrDesc: "Point your phone camera to connect directly.",

      mapTitle: "Our Location on Map",
      sendMessageTitle: "Send Us a Message",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      messageLabel: "Message",
      sendBtn: "Send Message",
      successMsg: "Your message has been sent successfully!",

      closeBtn: "Close",
      requestService: "Submit Order Now"
    }
  };

  const current = t[lang];
  const mirqabMapSrc = "https://maps.google.com/maps?q=Al%20Mirqab%20Mall,%20Doha,%20Qatar&t=&z=15&ie=UTF8&iwloc=&output=embed";
  const mirqabExternalUrl = "https://www.google.com/maps/search/?api=1&query=Al+Mirqab+Mall,+Doha,+Qatar";
  const whatsappQrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent("https://wa.me/97450080984")}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-800 via-neutral-900 to-neutral-950 text-neutral-100 font-sans" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* الهيدر الموحد */}
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      {/* Hero Section */}
      <section id="home" className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-neutral-700">
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">

          <div className="inline-flex items-center gap-2 border px-3 py-1.5 rounded-full text-xs font-medium mb-4 shadow-sm bg-neutral-700/60 text-neutral-200 border-neutral-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{current.badge}</span>
          </div>

          <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
            {current.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-100 via-neutral-300 to-neutral-400">
              {current.titleHighlight}
            </span>
          </h1>

          <p className="text-xs sm:text-sm opacity-85 max-w-2xl mx-auto mb-6 leading-relaxed">
            {current.desc}
          </p>

          <div className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-emerald-600/60 mb-6 bg-neutral-900 aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/kBjZFhVGhIc?autoplay=1&mute=1&controls=1&loop=1&playlist=kBjZFhVGhIc&rel=0&modestbranding=1"
              title="Trans Missions Trading And Services | Company Formation in Qatar"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full object-cover"
            ></iframe>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 w-full">
            <a href="#services" className="px-5 py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 bg-neutral-100 hover:bg-white text-neutral-950 font-bold text-xs sm:text-sm">
              <span>{current.explore}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </a>
            <Link href="/start-up-form" className="px-5 py-2.5 rounded-xl backdrop-blur-md transition flex items-center justify-center gap-2 bg-neutral-700 hover:bg-neutral-600 border border-neutral-600 text-neutral-100 text-xs sm:text-sm font-bold">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{current.startUpFormMenu}</span>
            </Link>
          </div>

        </div>
      </section>

      {/* قسم الخبرة وسوق العمل */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-neutral-800/40 p-8 sm:p-10 rounded-3xl border border-neutral-700 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/50 transition">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">{current.experienceHeading}</h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">{current.experienceText}</p>
            </div>
          </div>

          <div className="bg-neutral-800/40 p-8 sm:p-10 rounded-3xl border border-neutral-700 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/50 transition">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -ml-10 -mb-10"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-400 mb-6">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">{current.qatarMarketHeading}</h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">{current.qatarMarketText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* الخدمات الأساسية */}
      <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">{current.servicesTitle}</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">{current.servicesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => setSelectedService({ title: current.s1Title, desc: current.s1Desc, details: current.s1Details, linkHref: '/web-services', linkText: current.webOfferBtn })} className="bg-neutral-800/50 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{current.s1Title}</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{current.s1Desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
              <span>{lang === 'ar' ? 'المزيد من التفاصيل' : 'More Details'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </span>
          </div>

          <div onClick={() => setSelectedService({ title: current.s2Title, desc: current.s2Desc, details: current.s2Details })} className="bg-neutral-800/50 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center mb-4">
                <LangIcon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{current.s2Title}</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{current.s2Desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
              <span>{lang === 'ar' ? 'المزيد من التفاصيل' : 'More Details'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </span>
          </div>

          <div onClick={() => setSelectedService({ title: current.s3Title, desc: current.s3Desc, details: current.s3Details, linkHref: '/web-services', linkText: current.webOfferBtn })} className="bg-neutral-800/50 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{current.s3Title}</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{current.s3Desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
              <span>{lang === 'ar' ? 'المزيد من التفاصيل' : 'More Details'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </span>
          </div>

          <div onClick={() => setSelectedService({ title: current.s4Title, desc: current.s4Desc, details: current.s4Details })} className="bg-neutral-800/50 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center mb-4">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">{current.s4Title}</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{current.s4Desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
              <span>{lang === 'ar' ? 'المزيد من التفاصيل' : 'More Details'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </span>
          </div>
        </div>
      </section>

      {/* خدمات العلاقات العامة */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">{current.proMainTitle}</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">{current.proMainSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div onClick={() => setSelectedService({ title: current.pro1Title, desc: current.pro1Desc, details: current.pro1Details })} className="bg-neutral-800/40 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer">
            <h3 className="font-bold text-lg mb-2 text-white">{current.pro1Title}</h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4">{current.pro1Desc}</p>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              {current.pro1Details.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div onClick={() => setSelectedService({ title: current.pro2Title, desc: current.pro2Desc, details: current.pro2Details })} className="bg-neutral-800/40 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer">
            <h3 className="font-bold text-lg mb-2 text-white">{current.pro2Title}</h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4">{current.pro2Desc}</p>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              {current.pro2Details.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div onClick={() => setSelectedService({ title: current.pro3Title, desc: current.pro3Desc, details: current.pro3Details })} className="bg-neutral-800/40 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer">
            <h3 className="font-bold text-lg mb-2 text-white">{current.pro3Title}</h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4">{current.pro3Desc}</p>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              {current.pro3Details.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div onClick={() => setSelectedService({ title: current.pro4Title, desc: current.pro4Desc, details: current.pro4Details })} className="bg-neutral-800/40 p-6 rounded-2xl border border-neutral-700 hover:border-emerald-500/60 transition cursor-pointer">
            <h3 className="font-bold text-lg mb-2 text-white">{current.pro4Title}</h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4">{current.pro4Desc}</p>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              {current.pro4Details.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* من نحن والاستشارات */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-neutral-800/40 p-8 rounded-3xl border border-neutral-700">
            <h2 className="text-2xl font-bold mb-3 text-white">{current.aboutTitle}</h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-5">{current.aboutDesc}</p>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:underline">
              <span>{lang === 'ar' ? 'اعرف المزيد عنا' : 'Learn More About Us'}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="bg-neutral-800/40 p-8 rounded-3xl border border-neutral-700">
            <h2 className="text-2xl font-bold mb-3 text-white">{current.consultancyTitle}</h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-5">{current.consultancyDesc}</p>
            <Link href="/consultancy" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm transition">
              <span>{current.consultationBtn}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* الأسئلة الشائعة */}
      <FaqSection lang={lang} />

      {/* تواصل معنا والخريطة على مول المرقاب */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">{current.contactSectionTitle}</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">{current.contactSectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* كرت 1: أرسل لنا رسالة */}
          <div className="bg-neutral-800/40 p-6 rounded-3xl border border-neutral-700 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-xl font-bold mb-5 text-white">{current.sendMessageTitle}</h3>
              {isMessageSent ? (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm font-semibold">
                  {current.successMsg}
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-neutral-300">{current.nameLabel}</label>
                    <input
                      type="text"
                      required
                      placeholder="Mohamed Ali"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-neutral-300">{current.emailLabel}</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-neutral-300">{current.phoneLabel}</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-neutral-300">{current.messageLabel}</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="...Write message"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>{current.sendBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* كرت 2: بيانات التواصل + QR */}
          <div className="bg-neutral-800/40 p-6 rounded-3xl border border-neutral-700 flex flex-col justify-between gap-5 h-full">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">{current.contactSectionTitle}</h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">{current.contactSectionSubtitle}</p>

              <div className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-neutral-900/70 border border-neutral-700/80">
                <span className="text-xs sm:text-sm text-neutral-200">{current.locationText}</span>
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-neutral-900/70 border border-neutral-700/80">
                <a href="tel:+97450080984" dir="ltr" className="text-xs sm:text-sm text-neutral-200 hover:text-emerald-400 transition">{current.phoneText}</a>
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-neutral-900/70 border border-neutral-700/80">
                <a href="mailto:info@transmissions.qa" className="text-xs sm:text-sm text-neutral-200 hover:text-emerald-400 transition">{current.emailText}</a>
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-700/80 flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white">{current.qrTitle}</p>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">{current.qrDesc}</p>
                </div>
                <img
                  src={whatsappQrSrc}
                  alt="QR Code"
                  className="w-20 h-20 rounded-xl bg-white p-1 shrink-0"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href="/consultancy" className="flex-1 min-w-[130px] text-center px-3.5 py-2.5 rounded-xl bg-neutral-700 hover:bg-neutral-600 text-xs font-bold text-white transition">
                {current.consultationBtn}
              </Link>
              <Link href="/start-up-form" className="flex-1 min-w-[130px] text-center px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 border border-emerald-500/50 text-emerald-300 hover:text-neutral-950 text-xs font-bold transition">
                {current.startUpFormMenu}
              </Link>
            </div>
          </div>

          {/* كرت 3: موقعنا على الخريطة - مول المرقاب */}
          <div className="bg-neutral-800/40 p-6 rounded-3xl border border-neutral-700 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between gap-2 shrink-0">
              <h3 className="text-xl font-bold text-white">{current.mapTitle}</h3>
              <a
                href={mirqabExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-700 border border-neutral-700 text-xs text-neutral-200 transition"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
              </a>
            </div>

            <div className="w-full flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-neutral-700 bg-neutral-900">
              <iframe
                src={mirqabMapSrc}
                title="Al Mirqab Mall Doha Qatar"
                width="100%"
                height="100%"
                loading="lazy"
                className="w-full h-full border-0 block"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* نافذة تفاصيل الخدمة */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedService(null)}>
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="text-lg font-bold text-white">{selectedService.title}</h3>
              <button onClick={() => setSelectedService(null)} className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">{selectedService.desc}</p>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-200">
              {selectedService.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap items-center justify-end gap-2.5 border-t border-neutral-800">
              <button onClick={() => setSelectedService(null)} className="px-4 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-neutral-300">
                {current.closeBtn}
              </button>
              {selectedService.linkHref && (
                <Link href={selectedService.linkHref} onClick={() => setSelectedService(null)} className="px-4 py-2 rounded-xl bg-neutral-700 hover:bg-neutral-600 border border-emerald-500/50 text-xs font-bold text-emerald-300 transition">
                  {selectedService.linkText}
                </Link>
              )}
              <Link href="/start-up-form" onClick={() => setSelectedService(null)} className="px-4 py-2 rounded-xl bg-emerald-500 text-xs font-bold text-neutral-950">
                {selectedService.actionText || current.requestService}
              </Link>
            </div>
          </div>
        </div>
      )}

      <AiChatWidget />
      <Footer lang={lang} />
    </div>
  );
}