'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface OfficialStampProps {
  isArabic?: boolean;
  crNumber?: string;
}

export const OfficialStamp: React.FC<OfficialStampProps> = ({
  isArabic = false,
  crNumber = '210470',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderAuthenticSeal = (isLarge = false) => {
    const idPrefix = isLarge ? 'lg' : 'sm';
    return (
      <svg
        viewBox="0 0 200 200"
        className={`w-full h-full select-none ${
          isLarge
            ? 'drop-shadow-[0_0_12px_rgba(16,185,129,0.25)]'
            : 'drop-shadow-[0_0_4px_rgba(255,255,255,0.15)]'
        }`}
      >
        <defs>
          <filter id={`ink-texture-${idPrefix}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.08"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <path
            id={`top-text-arc-${idPrefix}`}
            d="M 26,100 A 74,74 0 1,1 174,100"
            fill="none"
          />
          <path
            id={`bottom-text-arc-${idPrefix}`}
            d="M 24,100 A 76,76 0 0,0 176,100"
            fill="none"
          />
        </defs>

        <g filter={`url(#ink-texture-${idPrefix})`} className="text-white">
          <circle
            cx="100"
            cy="100"
            r="93"
            fill="rgba(255, 255, 255, 0.03)"
            stroke="currentColor"
            strokeWidth="4.5"
          />
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="100"
            cy="100"
            r="58"
            fill="rgba(16, 185, 129, 0.08)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line x1="48" y1="84" x2="152" y2="84" stroke="#34d399" strokeWidth="1.5" />
          <line x1="48" y1="118" x2="152" y2="118" stroke="#34d399" strokeWidth="1.5" />
        </g>

        <g className="text-white">
          <text
            fill="currentColor"
            fontSize={isArabic ? '15.5' : '12'}
            fontWeight="800"
            letterSpacing={isArabic ? '0' : '1.2'}
          >
            <textPath
              href={`#top-text-arc-${idPrefix}`}
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {isArabic ? 'دولة قطر • معتمد رسمياً' : 'STATE OF QATAR • OFFICIAL'}
            </textPath>
          </text>

          <text
            fill="#34d399"
            fontSize={isArabic ? '15' : '11.5'}
            fontWeight="800"
            letterSpacing={isArabic ? '0' : '1'}
          >
            <textPath
              href={`#bottom-text-arc-${idPrefix}`}
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {isArabic ? 'بموجب القانون القطري' : 'UNDER QATARI LAW'}
            </textPath>
          </text>

          <text
            x="100"
            y="72"
            textAnchor="middle"
            fill="currentColor"
            fontSize={isArabic ? '11.5' : '8.2'}
            fontWeight="800"
            letterSpacing={isArabic ? '0' : '0.8'}
          >
            {isArabic ? 'ترانس ميشنز' : 'TRANS MISSIONS'}
          </text>

          <text
            x="100"
            y="101"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#34d399"
            fontSize={isArabic ? '19' : '18.5'}
            fontWeight="900"
            letterSpacing="0.8"
          >
            {isArabic ? `س.ت ${crNumber}` : `CR ${crNumber}`}
          </text>

          <text
            x="100"
            y="134"
            textAnchor="middle"
            fill="currentColor"
            fontSize={isArabic ? '11.5' : '9'}
            fontWeight="700"
            letterSpacing={isArabic ? '0' : '1.2'}
          >
            {isArabic ? 'ذ.م.م' : 'W.L.L'}
          </text>
        </g>
      </svg>
    );
  };

  return (
    <>
      <div
        className="relative flex items-center justify-center shrink-0 mx-0.5 md:mx-2 cursor-pointer"
        onClick={() => setIsOpen(true)}
        title={isArabic ? 'اضغط لعرض الختم الرسمي' : 'Click to view official stamp'}
      >
        <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-[96px] md:h-[96px] md:-my-2 -rotate-12 opacity-95 hover:opacity-100 hover:scale-105 hover:rotate-0 transition-all duration-300">
          {renderAuthenticSeal(false)}
        </div>
      </div>

      {/* النافذة التفاعلية فوق الصفحة كلها باستخدام Portal */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="relative w-full max-w-xs p-6 rounded-3xl bg-neutral-900 border-2 border-white/25 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col items-center gap-4"
              dir={isArabic ? 'rtl' : 'ltr'}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-3 end-3 p-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-52 h-52 -rotate-6 mt-2">
                {renderAuthenticSeal(true)}
              </div>

              <div className="text-center space-y-1 border-t border-white/15 pt-3 w-full">
                <p className="text-sm font-extrabold text-white">
                  {isArabic
                    ? 'تأسست بموجب القانون القطري'
                    : 'Established Under Qatari Law'}
                </p>
                <p className="text-lg font-black text-emerald-400 tracking-wider">
                  {isArabic ? `سجل تجاري رقم: ${crNumber}` : `CR No: ${crNumber}`}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};