"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import HTMLFlipBook from "react-pageflip";
import {
  ChevronRight,
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  Globe,
  Building2,
  FileCheck2,
  Laptop,
  ShoppingCart,
  Printer,
  MessageCircle,
  Home,
} from "lucide-react";

const Page = React.forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string }
>((props, ref) => {
  return (
    <div
      className={`bg-white shadow-inner border-r border-slate-200 overflow-hidden ${props.className || ""}`}
      ref={ref}
      dir="rtl"
    >
      <div className="h-full w-full flex flex-col justify-between relative">
        {props.children}
      </div>
    </div>
  );
});
Page.displayName = "Page";

export default function CompanyProfilePage() {
  const bookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 6;

  const nextPage = () => {
    bookRef.current?.pageFlip()?.flipNext();
  };

  const prevPage = () => {
    bookRef.current?.pageFlip()?.flipPrev();
  };

  const onFlip = (e: any) => {
    setCurrentPage(e.data);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 flex flex-col items-center justify-center py-8 px-4 select-none"
      dir="rtl"
    >
      {/* شريط التحكم العلوي */}
      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-4 mb-6 text-white">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-emerald-400 transition"
            title="العودة للرئيسية"
          >
            <Home size={18} />
          </Link>
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-emerald-400">
              البروفايل التعريفي | ترانس ميشنز للتجارة والخدمات
            </h1>
            <p className="text-xs text-neutral-300 mt-0.5">
              اضغطي على طرف الصفحة أو اسحبيها بالماوس أو الصباع للتقليب كالمجلة تماماً
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs sm:text-sm px-3.5 py-2 rounded-lg transition cursor-pointer"
          >
            <Printer size={16} />
            <span>طباعة / PDF</span>
          </button>
          <a
            href="https://wa.me/97431230084"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm px-3.5 py-2 rounded-lg transition"
          >
            <MessageCircle size={16} />
            <span>تواصل واتساب</span>
          </a>
        </div>
      </div>

      {/* المجلة التفاعلية */}
      <div className="w-full flex justify-center items-center overflow-hidden py-2">
        <HTMLFlipBook
          width={460}
          height={640}
          size="stretch"
          minWidth={300}
          maxWidth={500}
          minHeight={430}
          maxHeight={680}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={onFlip}
          ref={bookRef}
          className="shadow-2xl rounded-md"
          style={{}}
          startPage={0}
          drawShadow={true}
          flippingTime={750}
          usePortrait={true}
          startZIndex={0}
          autoSize={true}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
        >
          {/* الصفحة 1: الغلاف الأمامي مع صورة خلفية الدوحة ولوجو الشركة */}
          <Page className="bg-neutral-900 text-white border-none">
            <div className="relative h-full w-full flex flex-col justify-between p-6">
              <img
                src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80"
                alt="Doha Qatar Skyline"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 flex flex-col justify-between h-full border border-emerald-500/50 rounded-xl p-5 bg-neutral-950/60 backdrop-blur-[2px]">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] tracking-widest uppercase text-emerald-400 font-bold">
                    Company Profile 2026
                  </span>
                  <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full">
                    سجل تجاري: 210470
                  </span>
                </div>

                <div className="text-center my-auto space-y-4">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-neutral-900/90 border border-emerald-400/50 flex items-center justify-center p-2 shadow-lg">
                    <img
                      src="/logo1.png"
                      alt="Trans Missions Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h2 className="text-3xl font-extrabold leading-snug text-white">
                    ترانس ميشنز
                    <span className="block text-xl font-semibold text-emerald-400 mt-1">
                      للتجارة والخدمات ذ.م.م
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed max-w-xs mx-auto">
                    شريكك الاستراتيجي لتأسيس الشركات، تخليص المعاملات الحكومية،
                    وحلول تكنولوجيا المعلومات وتصميم المواقع في دولة قطر.
                  </p>
                </div>

                <div className="border-t border-neutral-700 pt-3 flex items-center justify-between text-[11px] text-neutral-300">
                  <span>مول المرقاب - السد، الدوحة، قطر</span>
                  <span className="text-emerald-400 font-semibold">
                    www.transmissions.qa
                  </span>
                </div>
              </div>
            </div>
          </Page>

          {/* الصفحة 2: من نحن */}
          <Page>
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <div className="rounded-xl overflow-hidden h-40 mb-4 shadow-sm border border-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
                    alt="Modern Business Office"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1.5">
                  <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                  <span>من نحن</span>
                </div>
                <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                  خبرة متكاملة في قلب السوق القطري
                </h3>
                <p className="text-neutral-600 text-xs leading-6 mb-4">
                  شركة <strong>ترانس ميشنز للتجارة والخدمات (ذ.م.م)</strong> هي
                  مؤسسة رائدة مقرها الدوحة، قطر (مول المرقاب - السد). نقدم حلولاً
                  عملية وشاملة لرواد الأعمال، المستثمرين، والشركات المحلية
                  والدولية لتسهيل دخول السوق القطري وإدارة العمليات اليومية بكفاءة.
                </p>

                <div className="space-y-2.5">
                  <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3">
                    <h4 className="font-bold text-neutral-900 text-xs mb-1">
                      رؤيتنا
                    </h4>
                    <p className="text-[11px] text-neutral-600 leading-5">
                      أن نكون الشريك الأول للمستثمرين والشركات في قطر عبر خدمات
                      التأسيس والتشغيل والحلول الرقمية تحت سقف واحد.
                    </p>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <h4 className="font-bold text-emerald-900 text-xs mb-1">
                      قيمنا الأساسية
                    </h4>
                    <p className="text-[11px] text-emerald-800 leading-5">
                      السرعة في الإنجاز • الشفافية • الالتزام بالقوانين القطرية
                      • الدعم المستمر بعد التأسيس.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                <span>ترانس ميشنز للتجارة والخدمات</span>
                <span>02</span>
              </div>
            </div>
          </Page>

          {/* الصفحة 3: تأسيس الشركات وتخليص المعاملات */}
          <Page>
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <div className="rounded-xl overflow-hidden h-40 mb-4 shadow-sm border border-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
                    alt="Company Setup & Documents"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1.5">
                  <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                  <span>الخدمات الرئيسية (1)</span>
                </div>
                <h3 className="text-xl font-extrabold text-neutral-900 mb-4">
                  تأسيس الشركات والمعاملات الحكومية
                </h3>

                <div className="space-y-3">
                  <div className="flex gap-3 items-start bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-xs">
                        تأسيس الشركات ودخول السوق القطري
                      </h4>
                      <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                        إصدار وتعديل السجلات التجارية، الرخص التجارية، اختيار
                        الأنشطة عبر النافذة الواحدة، وتأسيس الشركات بنسبة ملكية
                        أجنبية 100% أو بشراكة قطرية.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                    <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                      <FileCheck2 size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-xs">
                        خدمات المندوب وتخليص المعاملات (PRO)
                      </h4>
                      <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                        إنهاء كافة المعاملات لدى وزارة التجارة والصناعة، وزارة
                        العمل، ووزارة الداخلية (قيد المنشأة، الإقامات، التأشيرات،
                        نقل الكفالة).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                <span>ترانس ميشنز للتجارة والخدمات</span>
                <span>03</span>
              </div>
            </div>
          </Page>

          {/* الصفحة 4: حلول الـ IT والمواقع والمتاجر */}
          <Page>
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <div className="rounded-xl overflow-hidden h-40 mb-4 shadow-sm border border-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
                    alt="IT Solutions & Web Development"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1.5">
                  <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                  <span>الخدمات الرئيسية (2)</span>
                </div>
                <h3 className="text-xl font-extrabold text-neutral-900 mb-4">
                  الحلول الرقمية وتكنولوجيا المعلومات
                </h3>

                <div className="space-y-3">
                  <div className="flex gap-3 items-start bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                    <div className="p-2 bg-sky-100 text-sky-700 rounded-lg shrink-0">
                      <Laptop size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-xs">
                        حلول تكنولوجيا المعلومات (IT Solutions)
                      </h4>
                      <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                        تطوير الأنظمة الإدارية، لوحات التحكم المخصصة، حلول الربط
                        التقني والأتمتة، والدعم التقني المتكامل للشركات والمؤسسات.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start bg-neutral-50 p-3.5 rounded-xl border border-neutral-200">
                    <div className="p-2 bg-sky-100 text-sky-700 rounded-lg shrink-0">
                      <ShoppingCart size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 text-xs">
                        تصميم المواقع والمتاجر الإلكترونية
                      </h4>
                      <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                        بناء مواقع شركات احترافية ومتاجر إلكترونية سريعة متجاوبة
                        مع الهواتف، مهيأة لمحركات البحث (SEO)، ومرتبطة ببوابات
                        الدفع.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                <span>ترانس ميشنز للتجارة والخدمات</span>
                <span>04</span>
              </div>
            </div>
          </Page>

          {/* الصفحة 5: لماذا ترانس ميشنز */}
          <Page>
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <div className="rounded-xl overflow-hidden h-40 mb-4 shadow-sm border border-neutral-200">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                    alt="Professional Team"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1.5">
                  <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                  <span>لماذا تختارنا؟</span>
                </div>
                <h3 className="text-xl font-extrabold text-neutral-900 mb-4">
                  شريك واحد يختصر عليك الوقت والجهد
                </h3>

                <ul className="space-y-3 text-xs text-neutral-700">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      <strong>تكامل الخدمات:</strong> نجمع بين التأسيس القانوني
                      والإداري وبين البنية الرقمية والمواقع والمتاجر الإلكترونية.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      <strong>فريق متخصص:</strong> متابعة دقيقة لمعاملاتك مع
                      الجهات الحكومية القطرية أولاً بأول.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      <strong>شفافية وسرعة:</strong> خطوات واضحة وتقارير مستمرة
                      حتى استلام أوراقك أو إطلاق مشروعك الرقمي.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      4
                    </span>
                    <span>
                      <strong>دعم ما بعد التأسيس:</strong> نستمر معك في تشغيل
                      الشركة وتطوير حضورها الرقمي والتسويقي.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                <span>ترانس ميشنز للتجارة والخدمات</span>
                <span>05</span>
              </div>
            </div>
          </Page>

          {/* الصفحة 6: الغلاف الخلفي والتواصل */}
          <Page className="bg-neutral-900 text-white border-none">
            <div className="flex flex-col justify-between h-full p-6">
              <div className="flex flex-col justify-between h-full border border-emerald-500/40 rounded-xl p-5 bg-neutral-950/60">
                <div className="text-center mt-4">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-neutral-900 border border-emerald-400/40 p-2 flex items-center justify-center">
                    <img
                      src="/logo1.png"
                      alt="Trans Missions Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-2xl font-extrabold text-emerald-400 mb-1.5">
                    لنبدأ العمل معاً
                  </h3>
                  <p className="text-xs text-neutral-300">
                    يسعدنا تواصلكم للاستفسار عن أي خدمة أو حجز استشارة مبدئية
                  </p>
                </div>

                <div className="space-y-3 my-auto text-xs">
                  <div className="flex items-center gap-3 bg-neutral-800/80 p-3 rounded-lg border border-neutral-700">
                    <MapPin className="text-emerald-400 shrink-0" size={16} />
                    <span>مول المرقاب، منطقة السد - الدوحة، قطر</span>
                  </div>
                  <div className="flex items-center gap-3 bg-neutral-800/80 p-3 rounded-lg border border-neutral-700">
                    <Phone className="text-emerald-400 shrink-0" size={16} />
                    <span dir="ltr">+974 5008 0984</span>
                  </div>
                  <div className="flex items-center gap-3 bg-neutral-800/80 p-3 rounded-lg border border-neutral-700">
                    <MessageCircle className="text-emerald-400 shrink-0" size={16} />
                    <span dir="ltr">+974 3123 0084 (WhatsApp)</span>
                  </div>
                  <div className="flex items-center gap-3 bg-neutral-800/80 p-3 rounded-lg border border-neutral-700">
                    <Mail className="text-emerald-400 shrink-0" size={16} />
                    <span>transmissions.qatar@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 bg-neutral-800/80 p-3 rounded-lg border border-neutral-700">
                    <Globe className="text-emerald-400 shrink-0" size={16} />
                    <span>https://www.transmissions.qa</span>
                  </div>
                </div>

                <div className="text-center text-[11px] text-neutral-400 border-t border-neutral-700 pt-3">
                  © {new Date().getFullYear()} شركة ترانس ميشنز للتجارة والخدمات
                  ذ.م.م
                </div>
              </div>
            </div>
          </Page>
        </HTMLFlipBook>
      </div>

      {/* أزرار التقليب السفلية */}
      <div className="flex items-center gap-6 mt-6 bg-neutral-800/90 px-6 py-2.5 rounded-full border border-neutral-700 text-white shadow-lg">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className="flex items-center gap-1 text-xs sm:text-sm hover:text-emerald-400 disabled:opacity-30 cursor-pointer transition"
        >
          <ChevronRight size={18} />
          <span>السابق</span>
        </button>

        <span className="text-xs text-neutral-300 font-medium">
          صفحة {currentPage + 1} من {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage >= totalPages - 1}
          className="flex items-center gap-1 text-xs sm:text-sm hover:text-emerald-400 disabled:opacity-30 cursor-pointer transition"
        >
          <span>التالي</span>
          <ChevronLeft size={18} />
        </button>
      </div>
    </div>
  );
}