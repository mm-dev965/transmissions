'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  lang: 'ar' | 'en';
}

export default function Footer({ lang }: FooterProps) {
  const t = {
    ar: {
      companyName: "ترانس ميشنز للتجارة والخدمات ذ.م.م",
      companyDesc: "شريككم الاستراتيجي لتأسيس الشركات، تخليص المعاملات الحكومية، والحلول الرقمية المتكاملة في دولة قطر.",
      rights: "جميع الحقوق محفوظة © 2026 Trans Missions.",
      
      colAbout: "من نحن",
      linksAbout: [
        { label: "نبذة عن الشركة", href: "/#about" },
        { label: "الاستشارات والدراسات", href: "/consultancy" },
        { label: "دليل السوق القطري", href: "/qatar-market" },
        { label: "المجلة والأخبار", href: "/magazine" },
      ],

      colServices: "خدماتنا وحلولنا",
      linksServices: [
        { label: "خدمات العلاقات العامة والتخليص", href: "/pro-services" },
        { label: "باقة التأسيس والموقع الإلكتروني", href: "/startup-package" },
        { label: "تصميم المواقع والحلول الرقمية", href: "/web-services" },
        { label: "نموذج طلب تأسيس شركة", href: "/start-up-form" },
        { label: "دخول السوق الصناعي", href: "/market-entry" },
      ],

      colContact: "التواصل والبوابات",
      linksPortals: [
        { label: "تواصل معنا", href: "/#contact" },
        { label: "بوابة العملاء", href: "/client-login" },
      ],
      adminPortal: "دخول الإدارة (Admin)",
      address: "مول المرقاب، الدوحة، قطر",
      phone: "+974 50080984",
      email: "info@transmissions.qa"
    },
    en: {
      companyName: "Trans Missions Trading And Services W.L.L",
      companyDesc: "Your strategic partner for company formation, government PRO services, and integrated digital solutions in Qatar.",
      rights: "© 2026 Trans Missions. All rights reserved.",

      colAbout: "About Us",
      linksAbout: [
        { label: "Company Overview", href: "/#about" },
        { label: "Business Consultancy", href: "/consultancy" },
        { label: "Qatar Market Guide", href: "/qatar-market" },
        { label: "Magazine & Insights", href: "/magazine" },
      ],

      colServices: "Our Services",
      linksServices: [
        { label: "PRO & Government Services", href: "/pro-services" },
        { label: "Startup & Web Package", href: "/startup-package" },
        { label: "Web & Digital Solutions", href: "/web-services" },
        { label: "Company Setup Form", href: "/start-up-form" },
        { label: "Industrial Market Entry", href: "/market-entry" },
      ],

      colContact: "Contact & Portals",
      linksPortals: [
        { label: "Contact Us", href: "/#contact" },
        { label: "Client Portal", href: "/client-login" },
      ],
      adminPortal: "Admin Login",
      address: "Al Mirqab Mall, Doha, Qatar",
      phone: "+974 50080984",
      email: "info@transmissions.qa"
    }
  };

  const current = t[lang];

  return (
    <footer
      className="bg-neutral-900 border-t border-neutral-800 text-neutral-400 text-xs pt-10 pb-6 px-6 mt-12"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-6xl mx-auto">
        {/* شبكة الأعمدة الرئيسية (4 أعمدة على الشاشات الكبيرة) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-neutral-800/80">
          
          {/* العمود 1: تعريف الشركة */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm">{current.companyName}</h3>
            <p className="text-neutral-400 leading-relaxed text-[12px]">
              {current.companyDesc}
            </p>
          </div>

          {/* العمود 2: من نحن */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">{current.colAbout}</h4>
            <ul className="space-y-2">
              {current.linksAbout.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-emerald-400 transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 3: خدماتنا وحلولنا */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">{current.colServices}</h4>
            <ul className="space-y-2">
              {current.linksServices.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-emerald-400 transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 4: التواصل والبوابات */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">{current.colContact}</h4>
            <ul className="space-y-2.5">
              {current.linksPortals.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-emerald-400 transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/admin"
                  className="hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 font-bold text-amber-500/90"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{current.adminPortal}</span>
                </Link>
              </li>

              <li className="pt-1 border-t border-neutral-800/60">
                <a
                  href={`mailto:${current.email}`}
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                  dir="ltr"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{current.email}</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+97450080984"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{current.phone}</span>
                </a>
              </li>

              <li className="flex items-center gap-1.5 text-neutral-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{current.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* الشريط السفلي لحقوق النشر */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500">
          <span>{current.companyName}</span>
          <span>{current.rights}</span>
        </div>
      </div>
    </footer>
  );
}