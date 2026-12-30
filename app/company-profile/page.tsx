"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import HTMLFlipBook from "react-pageflip";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  ChevronRight,
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  Globe,
  Building2,
  FileCheck2,
  Languages,
  Laptop,
  ShoppingCart,
  Printer,
  MessageCircle,
  Home,
  Cpu,
  FlaskConical,
  Shirt,
  FileText,
} from "lucide-react";

const Page = React.forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string; dir?: "rtl" | "ltr" }
>((props, ref) => {
  return (
    <div
      className={`bg-white shadow-inner border-r border-slate-200 overflow-hidden ${props.className || ""}`}
      ref={ref}
      dir={props.dir || "rtl"}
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
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const totalPages = 8;

  const toggleLang = () => setLang(isAr ? "en" : "ar");
  const nextPage = () => bookRef.current?.pageFlip()?.flipNext();
  const prevPage = () => bookRef.current?.pageFlip()?.flipPrev();
  const onFlip = (e: any) => setCurrentPage(e.data);

  return (
    <div
      className="min-h-screen flex flex-col bg-neutral-950 text-white"
      dir={dir}
    >
      {/* الهيدر الرئيسي (غير ثابت في صفحة البروفايل فقط لمنع التداخل) */}
      <div className="[&>div]:!relative [&>div]:!top-auto">
        <Header lang={lang} onToggleLang={toggleLang} />
      </div>

      <main className="flex-1 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 flex flex-col items-center justify-start pt-10 pb-14 px-4 select-none">
        {/* شريط التحكم العلوي */}
        <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-4 mb-6 text-white">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-emerald-400 text-xs sm:text-sm font-bold transition"
            >
              <Home size={16} />
              <span>{isAr ? "عودة إلى الموقع" : "Back to Website"}</span>
            </Link>
            <div>
              <h1 className="text-base md:text-xl font-bold text-emerald-400">
                {isAr
                  ? "البروفايل التعريفي | ترانس ميشنز"
                  : "Company Profile | Trans Missions"}
              </h1>
              <p className="text-[11px] text-neutral-300">
                {isAr
                  ? "اضغطي على طرف الصفحة أو اسحبيها للتقليب كالمجلة"
                  : "Click page edges or drag to flip like a magazine"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 border border-emerald-500/60 text-emerald-300 text-xs font-bold px-3 py-2 rounded-lg transition cursor-pointer"
            >
              <Globe size={15} />
              <span>{isAr ? "English" : "عربي"}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs px-3 py-2 rounded-lg transition cursor-pointer"
            >
              <Printer size={15} />
              <span>{isAr ? "طباعة / PDF" : "Print / PDF"}</span>
            </button>

            <a
              href="tel:+97450080984"
              className="flex items-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs px-3 py-2 rounded-lg transition"
            >
              <Phone size={15} className="text-emerald-400" />
              <span dir="ltr">+974 5008 0984</span>
            </a>

            <a
              href="https://wa.me/97431230084"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-lg transition"
            >
              <MessageCircle size={15} />
              <span dir="ltr">+974 3123 0084</span>
            </a>
          </div>
        </div>

        {/* المجلة التفاعلية مع خلفية اللوجو على جانبي الصفحة */}
        <div className="relative w-full max-w-[960px] mx-auto flex justify-center items-center overflow-hidden py-2">
          {/* خلفية اللوجو (تظهر في النص الفاضي عندما يكون الكتاب مقفولاً يميناً أو يساراً) */}
          <div className="pointer-events-none hidden md:grid grid-cols-2 absolute inset-0 items-center justify-items-center z-0 px-8">
            <div className="flex items-center justify-center opacity-90">
              <img
                src="/logo1.png"
                alt="Trans Missions Logo Left"
                className="w-64 h-64 object-contain drop-shadow-2xl"
              />
            </div>
            <div className="flex items-center justify-center opacity-90">
              <img
                src="/logo1.png"
                alt="Trans Missions Logo Right"
                className="w-64 h-64 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="relative z-10 w-full flex justify-center">
            <HTMLFlipBook
              key={lang}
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
              {/* الصفحة 1: الغلاف الأمامي */}
              <Page className="bg-neutral-900 text-white border-none" dir={dir}>
                <div className="relative h-full w-full flex flex-col justify-between p-6">
                  <img
                    src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80"
                    alt="Doha Qatar Skyline"
                    className="absolute inset-0 w-full h-full object-cover opacity-25"
                  />
                  <div className="relative z-10 flex flex-col justify-between h-full border-2 border-emerald-500/60 rounded-xl p-6 bg-neutral-950/75 backdrop-blur-[2px]">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] tracking-widest uppercase text-emerald-400 font-bold">
                        Company Profile 2026
                      </span>
                      <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full">
                        {isAr ? "سجل تجاري: 210470" : "CR No: 210470"}
                      </span>
                    </div>

                    <div className="text-center my-auto space-y-5">
                      <div className="w-44 h-44 mx-auto rounded-3xl bg-neutral-900 border-2 border-emerald-400/70 flex items-center justify-center p-4 shadow-2xl shadow-emerald-950/80">
                        <img
                          src="/logo1.png"
                          alt="Trans Missions Logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h2 className="text-3xl font-extrabold leading-snug text-white">
                        {isAr ? "ترانس ميشنز" : "Trans Missions"}
                        <span className="block text-xl font-semibold text-emerald-400 mt-1">
                          {isAr
                            ? "للتجارة والخدمات ذ.م.م"
                            : "Trading & Services W.L.L"}
                        </span>
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed max-w-xs mx-auto">
                        {isAr
                          ? "تأسيس الشركات • الترجمة المعتمدة • تصميم المواقع وحلول الـ IT • والخدمات التجارية المتكاملة في قطر."
                          : "Company Formation • Certified Translation • Web Design & IT Solutions • Integrated Commercial Services in Qatar."}
                      </p>
                    </div>

                    <div className="border-t border-neutral-700 pt-3 flex items-center justify-between text-[11px] text-neutral-300">
                      <span>
                        {isAr
                          ? "مول المرقاب - السد، الدوحة، قطر"
                          : "Al Mirqab Mall - Al Sadd, Doha, Qatar"}
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        www.transmissions.qa
                      </span>
                    </div>
                  </div>
                </div>
              </Page>

              {/* الصفحة 2: من نحن */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="rounded-xl overflow-hidden h-36 mb-4 shadow-sm border border-neutral-200">
                      <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
                        alt="Modern Business Office"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1">
                      <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                      <span>{isAr ? "من نحن" : "About Us"}</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                      {isAr
                        ? "شريكك المعتمد في قلب السوق القطري"
                        : "Your Trusted Partner in the Qatari Market"}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-6 mb-4">
                      {isAr
                        ? "شركة ترانس ميشنز للتجارة والخدمات (ذ.م.م) مسجلة رسمياً في دولة قطر (سجل تجاري رقم 210470) ومقرها مول المرقاب - السد، الدوحة. نجمع بين خدمات تأسيس الشركات وتعقيب المعاملات، الترجمة والطباعة، والحلول الرقمية وتوريد المستلزمات التجارية تحت سقف واحد."
                        : "Trans Missions Trading & Services W.L.L is officially registered in Qatar (CR No: 210470), headquartered at Al Mirqab Mall - Al Sadd, Doha. We unite company formation, PRO services, translation & printing, digital IT solutions, and commercial trading under one roof."}
                    </p>

                    <div className="space-y-2.5">
                      <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3">
                        <h4 className="font-bold text-neutral-900 text-xs mb-1">
                          {isAr ? "رؤيتنا" : "Our Vision"}
                        </h4>
                        <p className="text-[11px] text-neutral-600 leading-5">
                          {isAr
                            ? "أن نكون الخيار الأول لرواد الأعمال والشركات لتأسيس وتشغيل وتطوير أعمالهم في دولة قطر بسرعة وكفاءة."
                            : "To be the first choice for entrepreneurs and companies to establish, operate, and grow their business in Qatar."}
                        </p>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        <h4 className="font-bold text-emerald-900 text-xs mb-1">
                          {isAr ? "قيمنا الأساسية" : "Core Values"}
                        </h4>
                        <p className="text-[11px] text-emerald-800 leading-5">
                          {isAr
                            ? "السرعة • الشفافية • الالتزام بالقوانين القطرية • الدعم المستمر بعد التأسيس."
                            : "Speed • Transparency • Compliance with Qatari Law • Ongoing Post-Setup Support."}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>02</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 3: الأولوية 1 - تأسيس الشركات وتعقيب المعاملات */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="rounded-xl overflow-hidden h-36 mb-4 shadow-sm border border-neutral-200">
                      <img
                        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
                        alt="Company Setup & PRO"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                        <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                        <span>{isAr ? "الأولوية 1" : "Priority 1"}</span>
                      </div>
                      <span className="text-[10px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-mono">
                        Code: 829903
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                      {isAr
                        ? "تأسيس الشركات وتعقيب المعاملات"
                        : "Company Formation & PRO Services"}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                          <Building2 size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "تأسيس الشركات ودخول السوق القطري"
                              : "Company Setup & Market Entry"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "إصدار وتعديل السجلات والرخص التجارية، اختيار الأنشطة عبر النافذة الواحدة، وتأسيس شركات بملكية أجنبية أو بشراكة قطرية."
                              : "Issuing and amending CRs & trade licenses, Single Window activity selection, foreign ownership or local partnership setup."}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
                          <FileCheck2 size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "مكاتب تعقيب المعاملات (PRO)"
                              : "Government Relations & Document Clearing"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "تخليص معاملات وزارة التجارة والصناعة، وزارة العمل، ووزارة الداخلية (قيد المنشأة، التأشيرات، الإقامات، نقل الكفالة)."
                              : "Clearing transactions across MOCI, Ministry of Labour, and MOI (Establishment cards, visas, residencies, sponsorship transfers)."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>03</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 4: الأولوية 2 - خدمات الترجمة والطباعة */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="rounded-xl overflow-hidden h-36 mb-4 shadow-sm border border-neutral-200">
                      <img
                        src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80"
                        alt="Translation & Printing Services"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                        <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                        <span>{isAr ? "الأولوية 2" : "Priority 2"}</span>
                      </div>
                      <span className="text-[10px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-mono">
                        Code: 829901 / 181172
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                      {isAr
                        ? "خدمات الترجمة المعتمدة والطباعة"
                        : "Translation & Computer Printing"}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0">
                          <Languages size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "خدمات الترجمة (829901)"
                              : "Translation Services (829901)"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "ترجمة قانونية وتجارية ومعتمدة للعقود، السجلات التجارية، المستندات الرسمية، والميزانيات باللغتين العربية والإنجليزية."
                              : "Legal, commercial, and certified translation for contracts, CR documents, official papers, and financial statements."}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0">
                          <FileText size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "الطباعة باستخدام الحاسب الآلي (181172)"
                              : "Printing by Computer (181172)"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "تجهيز وطباعة ملفات الشركات، المناقصات الحكومية (أشغال وغيرها)، والخطابات الرسمية بأعلى جودة."
                              : "Preparing and printing corporate files, government tender submissions, and official business letters."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>04</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 5: الأولوية 3 - تصميم المواقع وحلول الـ IT */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="rounded-xl overflow-hidden h-36 mb-4 shadow-sm border border-neutral-200">
                      <img
                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
                        alt="Web Design & IT Solutions"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs">
                        <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                        <span>{isAr ? "الأولوية 3" : "Priority 3"}</span>
                      </div>
                      <span className="text-[10px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-mono">
                        Code: 620103
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                      {isAr
                        ? "تصميم المواقع وحلول تكنولوجيا المعلومات"
                        : "Web Design & IT Solutions"}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-sky-100 text-sky-700 rounded-lg shrink-0">
                          <Laptop size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "صيانة برمجيات وتصميم صفحات المواقع (620103)"
                              : "Maintenance of Web Pages Software & Design"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "تطوير وصيانة مواقع الشركات الاحترافية ثنائية اللغة (عربي/إنجليزي)، لوحات التحكم، وحلول الأتمتة والـ IT Solutions."
                              : "Bilingual corporate websites, custom dashboards, automation, software maintenance, and enterprise IT solutions."}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 items-start bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                        <div className="p-2 bg-sky-100 text-sky-700 rounded-lg shrink-0">
                          <ShoppingCart size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-neutral-900 text-xs">
                            {isAr
                              ? "تصميم المتاجر الإلكترونية والـ SEO"
                              : "E-Commerce Stores & SEO"}
                          </h4>
                          <p className="text-[11px] text-neutral-600 leading-5 mt-1">
                            {isAr
                              ? "إنشاء متاجر إلكترونية سريعة متجاوبة مع الهواتف، مربوطة ببوابات الدفع ومهيأة للظهور في نتائج بحث جوجل."
                              : "Fast mobile-responsive online stores integrated with payment gateways and optimized for Google search rankings."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>05</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 6: باقي أنشطة السجل التجاري (بصورة لكل نشاط) */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1">
                      <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                      <span>
                        {isAr
                          ? "أنشطة السجل التجاري الأخرى"
                          : "Other CR Activities"}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-3">
                      {isAr
                        ? "التجارة والتوريدات والتجزئة"
                        : "Commercial Trading & Retail"}
                    </h3>

                    <div className="space-y-3">
                      {/* أجهزة الكمبيوتر والطابعات */}
                      <div className="flex gap-3 items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-200">
                        <img
                          src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=300&q=80"
                          alt="Computers and Printers"
                          className="w-20 h-20 rounded-lg object-cover shrink-0 border border-neutral-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-bold text-neutral-900 text-xs flex items-center gap-1">
                              <Cpu size={14} className="text-purple-600" />
                              <span>
                                {isAr
                                  ? "أجهزة الكمبيوتر والطابعات"
                                  : "Computers & Printers"}
                              </span>
                            </h4>
                            <span className="text-[10px] font-mono text-neutral-500">
                              474110
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-600 leading-4 mt-1">
                            {isAr
                              ? "البيع بالتجزئة لأجهزة الكمبيوتر والإكسسوارات والطابعات والحبر."
                              : "Retail sale of computers, accessories, printers, and ink."}
                          </p>
                        </div>
                      </div>

                      {/* أدوات معملية وتعليمية */}
                      <div className="flex gap-3 items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-200">
                        <img
                          src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=300&q=80"
                          alt="Laboratory and Educational Tools"
                          className="w-20 h-20 rounded-lg object-cover shrink-0 border border-neutral-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-bold text-neutral-900 text-xs flex items-center gap-1">
                              <FlaskConical
                                size={14}
                                className="text-teal-600"
                              />
                              <span>
                                {isAr
                                  ? "أدوات معملية وتعليمية"
                                  : "Lab & Educational Tools"}
                              </span>
                            </h4>
                            <span className="text-[10px] font-mono text-neutral-500">
                              477328
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-600 leading-4 mt-1">
                            {isAr
                              ? "توريد وبيع الأدوات المعملية والتعليمية للمدارس والمختبرات."
                              : "Retail sale of laboratory and educational tools."}
                          </p>
                        </div>
                      </div>

                      {/* ملابس جاهزة للأطفال */}
                      <div className="flex gap-3 items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-200">
                        <img
                          src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=300&q=80"
                          alt="Children Clothing"
                          className="w-20 h-20 rounded-lg object-cover shrink-0 border border-neutral-200"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-bold text-neutral-900 text-xs flex items-center gap-1">
                              <Shirt size={14} className="text-rose-600" />
                              <span>
                                {isAr
                                  ? "ملابس جاهزة للأطفال"
                                  : "Children's Clothing"}
                              </span>
                            </h4>
                            <span className="text-[10px] font-mono text-neutral-500">
                              477113
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-600 leading-4 mt-1">
                            {isAr
                              ? "البيع بالتجزئة للملابس الجاهزة للأطفال بخامات عالية الجودة."
                              : "Retail sale of ready-made clothing for children."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>06</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 7: لماذا تختارنا */}
              <Page dir={dir}>
                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="rounded-xl overflow-hidden h-36 mb-4 shadow-sm border border-neutral-200">
                      <img
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                        alt="Professional Team"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-1">
                      <span className="w-6 h-0.5 bg-emerald-500 inline-block"></span>
                      <span>
                        {isAr ? "لماذا ترانس ميشنز؟" : "Why Choose Us?"}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-neutral-900 mb-4">
                      {isAr
                        ? "شريك واحد يختصر عليك الوقت والجهد"
                        : "One Partner Saving You Time & Effort"}
                    </h3>

                    <ul className="space-y-3 text-xs text-neutral-700">
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          1
                        </span>
                        <span>
                          <strong>
                            {isAr ? "تكامل الخدمات: " : "Integrated Services: "}
                          </strong>
                          {isAr
                            ? "نجمع بين التأسيس القانوني والإداري وبين الترجمة وتصميم المواقع وحلول الـ IT."
                            : "We combine legal setup & PRO services with translation, web design, and IT solutions."}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          2
                        </span>
                        <span>
                          <strong>
                            {isAr ? "خبرة بالسوق القطري: " : "Local Expertise: "}
                          </strong>
                          {isAr
                            ? "متابعة دقيقة لمعاملاتك مع الجهات الحكومية القطرية أولاً بأول."
                            : "Close follow-up on all government portal submissions in Qatar."}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          3
                        </span>
                        <span>
                          <strong>
                            {isAr ? "شفافية وسرعة: " : "Speed & Transparency: "}
                          </strong>
                          {isAr
                            ? "خطوات واضحة وتقارير مستمرة حتى استلام أوراقك أو إطلاق موقعك."
                            : "Clear milestones and continuous updates until delivery."}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          4
                        </span>
                        <span>
                          <strong>
                            {isAr ? "دعم مستمر: " : "Ongoing Support: "}
                          </strong>
                          {isAr
                            ? "نستمر معك بعد التأسيس في إدارة العمليات وتطوير حضورك الرقمي."
                            : "We stay with you post-setup to support operations and digital growth."}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-neutral-400 border-t pt-2.5">
                    <span>
                      {isAr
                        ? "ترانس ميشنز للتجارة والخدمات"
                        : "Trans Missions W.L.L"}
                    </span>
                    <span>07</span>
                  </div>
                </div>
              </Page>

              {/* الصفحة 8: الغلاف الخلفي */}
              <Page className="bg-neutral-900 text-white border-none" dir={dir}>
                <div className="flex flex-col justify-between h-full p-6">
                  <div className="flex flex-col justify-between h-full border-2 border-emerald-500/60 rounded-xl p-5 bg-neutral-950/75">
                    <div className="text-center mt-2">
                      <div className="w-40 h-40 mx-auto mb-4 rounded-3xl bg-neutral-900 border-2 border-emerald-400/70 p-4 flex items-center justify-center shadow-2xl shadow-emerald-950/80">
                        <img
                          src="/logo1.png"
                          alt="Trans Missions Logo"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h3 className="text-xl font-extrabold text-emerald-400 mb-1">
                        {isAr ? "لنبدأ العمل معاً" : "Let's Work Together"}
                      </h3>
                    </div>

                    <div className="space-y-2 my-auto text-xs">
                      <div className="flex items-center gap-3 bg-neutral-800/80 p-2.5 rounded-lg border border-neutral-700">
                        <MapPin
                          className="text-emerald-400 shrink-0"
                          size={16}
                        />
                        <span>
                          {isAr
                            ? "مول المرقاب، منطقة السد - الدوحة، قطر"
                            : "Al Mirqab Mall, Al Sadd - Doha, Qatar"}
                        </span>
                      </div>
                      <a
                        href="tel:+97450080984"
                        className="flex items-center gap-3 bg-neutral-800/80 hover:bg-neutral-700/80 p-2.5 rounded-lg border border-neutral-700 transition"
                      >
                        <Phone
                          className="text-emerald-400 shrink-0"
                          size={16}
                        />
                        <span dir="ltr">+974 5008 0984</span>
                      </a>
                      <a
                        href="https://wa.me/97431230084"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-neutral-800/80 hover:bg-neutral-700/80 p-2.5 rounded-lg border border-neutral-700 transition"
                      >
                        <MessageCircle
                          className="text-emerald-400 shrink-0"
                          size={16}
                        />
                        <span dir="ltr">+974 3123 0084 (WhatsApp)</span>
                      </a>
                      <a
                        href="mailto:transmissions.qatar@gmail.com"
                        className="flex items-center gap-3 bg-neutral-800/80 hover:bg-neutral-700/80 p-2.5 rounded-lg border border-neutral-700 transition"
                      >
                        <Mail
                          className="text-emerald-400 shrink-0"
                          size={16}
                        />
                        <span>transmissions.qatar@gmail.com</span>
                      </a>
                      <a
                        href="https://www.transmissions.qa"
                        className="flex items-center gap-3 bg-neutral-800/80 hover:bg-neutral-700/80 p-2.5 rounded-lg border border-neutral-700 transition"
                      >
                        <Globe
                          className="text-emerald-400 shrink-0"
                          size={16}
                        />
                        <span>https://www.transmissions.qa</span>
                      </a>
                    </div>

                    <div className="text-center text-[11px] text-neutral-400 border-t border-neutral-700 pt-2.5">
                      {isAr
                        ? "© 2026 شركة ترانس ميشنز للتجارة والخدمات ذ.م.م"
                        : "© 2026 Trans Missions Trading & Services W.L.L"}
                    </div>
                  </div>
                </div>
              </Page>
            </HTMLFlipBook>
          </div>
        </div>

        {/* أزرار التقليب السفلية */}
        <div className="flex items-center gap-6 mt-6 bg-neutral-800/90 px-6 py-2.5 rounded-full border border-neutral-700 text-white shadow-lg">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="flex items-center gap-1 text-xs sm:text-sm hover:text-emerald-400 disabled:opacity-30 cursor-pointer transition"
          >
            {isAr ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            <span>{isAr ? "السابق" : "Prev"}</span>
          </button>

          <span className="text-xs text-neutral-300 font-medium">
            {isAr
              ? `صفحة ${currentPage + 1} من ${totalPages}`
              : `Page ${currentPage + 1} of ${totalPages}`}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage >= totalPages - 1}
            className="flex items-center gap-1 text-xs sm:text-sm hover:text-emerald-400 disabled:opacity-30 cursor-pointer transition"
          >
            <span>{isAr ? "التالي" : "Next"}</span>
            {isAr ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}