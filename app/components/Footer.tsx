"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

interface FooterProps {
  lang?: "ar" | "en";
}

export default function Footer({ lang = "ar" }: FooterProps) {
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";

  return (
    <footer
      className="bg-neutral-950 border-t border-neutral-800 text-neutral-300 text-xs"
      dir={dir}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
        {/* 4 أعمدة ملمومة ومتناسقة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {/* العمود 1: عن الشركة */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2">
              {isAr
                ? "ترانس ميشنز للتجارة والخدمات ذ.م.م"
                : "Trans Missions Trading & Services W.L.L"}
            </h3>
            <p className="text-neutral-400 leading-5 text-[11px]">
              {isAr
                ? "شريككم الاستراتيجي لتأسيس الشركات، تخليص المعاملات الحكومية، والحلول الرقمية المتكاملة في دولة قطر."
                : "Your strategic partner for company formation, government PRO services, and integrated digital solutions in Qatar."}
            </p>
          </div>

          {/* العمود 2: من نحن */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2">
              {isAr ? "من نحن" : "About Us"}
            </h3>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition">
                  {isAr ? "نبذة عن الشركة" : "Company Overview"}
                </Link>
              </li>
              <li>
                <Link
                  href="/consultancy"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "الاستشارات والدراسات" : "Consultancy & Studies"}
                </Link>
              </li>
              <li>
                <Link
                  href="/qatar-market"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "دليل السوق القطري" : "Qatar Market Guide"}
                </Link>
              </li>
              <li>
                <Link
                  href="/magazine"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "المجلة والأخبار" : "Magazine & News"}
                </Link>
              </li>
            </ul>
          </div>

          {/* العمود 3: خدماتنا وحلولنا */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2">
              {isAr ? "خدماتنا وحلولنا" : "Services & Solutions"}
            </h3>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link
                  href="/pro-services"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr
                    ? "خدمات العلاقات العامة والتخليص"
                    : "PRO & Clearing Services"}
                </Link>
              </li>
              <li>
                <Link
                  href="/startup-package"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr
                    ? "باقة التأسيس والموقع الإلكتروني"
                    : "Setup & Web Package"}
                </Link>
              </li>
              <li>
                <Link
                  href="/web-services"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr
                    ? "تصميم المواقع والحلول الرقمية"
                    : "Web Design & IT Solutions"}
                </Link>
              </li>
              <li>
                <Link
                  href="/start-up-form"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "نموذج طلب تأسيس شركة" : "Start Up Form"}
                </Link>
              </li>
              <li>
                <Link
                  href="/market-entry"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "دخول السوق القطري" : "Market Entry Qatar"}
                </Link>
              </li>
            </ul>
          </div>

          {/* العمود 4: التواصل والبوابات */}
          <div>
            <h3 className="text-white font-bold text-sm mb-2">
              {isAr ? "التواصل والبوابات" : "Contact & Portals"}
            </h3>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "تواصل معنا" : "Contact Us"}
                </Link>
              </li>
              <li>
                <Link
                  href="/client-portal"
                  className="hover:text-emerald-400 transition"
                >
                  {isAr ? "بوابة العملاء" : "Client Portal"}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 transition"
                >
                  <ShieldCheck size={13} />
                  <span>{isAr ? "دخول الإدارة (Admin)" : "Admin Login"}</span>
                </Link>
              </li>
              <li className="flex items-center gap-1.5 pt-1">
                <Mail size={13} className="text-emerald-400 shrink-0" />
                <a
                  href="mailto:info@transmissions.qa"
                  className="hover:text-emerald-400 transition"
                >
                  info@transmissions.qa
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <Mail size={13} className="text-emerald-400 shrink-0" />
                <a
                  href="mailto:transmissions.qatar@gmail.com"
                  className="hover:text-emerald-400 transition"
                >
                  transmissions.qatar@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone size={13} className="text-emerald-400 shrink-0" />
                <a
                  href="tel:+97450080984"
                  dir="ltr"
                  className="hover:text-emerald-400 transition"
                >
                  +974 5008 0984
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin size={13} className="text-emerald-400 shrink-0" />
                <span>
                  {isAr
                    ? "مول المرقاب، الدوحة، قطر"
                    : "Al Mirqab Mall, Doha, Qatar"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* الشريط السفلي */}
        <div className="mt-6 pt-3 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500">
          <span>
            {isAr
              ? "ترانس ميشنز للتجارة والخدمات ذ.م.م"
              : "Trans Missions Trading & Services W.L.L"}
          </span>
          <span>
            {isAr
              ? "جميع الحقوق محفوظة © 2026 Trans Missions"
              : "© 2026 Trans Missions. All rights reserved."}
          </span>
        </div>
      </div>
    </footer>
  );
}