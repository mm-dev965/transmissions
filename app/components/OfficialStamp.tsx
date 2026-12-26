'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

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
  const [coords, setCoords] = useState<{ top: number; left: number; isRightAligned: boolean }>({
    top: 0,
    left: 0,
    isRightAligned: false,
  });
  const stampRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = () => {
    if (!stampRef.current) return;
    const rect = stampRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;

    if (isMobile) {
      setCoords({
        top: rect.bottom + 8,
        left: window.innerWidth / 2,
        isRightAligned: false,
      });
    } else {
      setCoords({
        top: rect.bottom + 10,
        left: isArabic ? rect.right : rect.left,
        isRightAligned: isArabic,
      });
    }
  };

  const handleOpen = () => {
    updatePosition();
    setIsOpen(true);
  };

  const handleToggle = () => {
    if (!isOpen) {
      updatePosition();
    }
    setIsOpen((prev) => !prev);
  };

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
              scale="1.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* القوس العلوي */}
          <path
            id={`top-text-arc-${idPrefix}`}
            d="M 28,100 A 72,72 0 1,1 172,100"
            fill="none"
          />
          {/* القوس السفلي */}
          <path
            id={`bottom-text-arc-${idPrefix}`}
            d="M 26,100 A 74,74 0 0,0 174,100"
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
          {/* القوس العلوي: شركة ترانس ميشنز للتجارة والخدمات في العربي، و STATE OF QATAR في الإنجليزي */}
          <text
            fill="currentColor"
            fontSize={isArabic ? '11.5' : '15'}
            fontWeight="900"
            letterSpacing={isArabic ? '0' : '3.5'}
          >
            <textPath
              href={`#top-text-arc-${idPrefix}`}
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="central"
              textLength={isArabic ? undefined : '145'}
              lengthAdjust={isArabic ? undefined : 'spacing'}
            >
              {isArabic ? 'شركة ترانس ميشنز للتجارة والخدمات' : 'STATE OF QATAR'}
            </textPath>
          </text>

          {/* نجمتان فاصلتان على الجانبين */}
          <text
            x="28"
            y={isArabic ? '95' : '82'}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#34d399"
            fontSize="13"
            fontWeight="900"
          >
            ★
          </text>
          <text
            x="172"
            y={isArabic ? '95' : '82'}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#34d399"
            fontSize="13"
            fontWeight="900"
          >
            ★
          </text>

          {/* القوس السفلي: شركة ذات مسئولية محدودة في العربي */}
          <text
            fill="#34d399"
            fontSize={isArabic ? '13' : '7.5'}
            fontWeight="900"
            letterSpacing={isArabic ? '0' : '0.3'}
          >
            <textPath
              href={`#bottom-text-arc-${idPrefix}`}
              startOffset="50%"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {isArabic
                ? 'شركة ذات مسئولية محدودة'
                : 'ESTABLISHED & OFFICIALLY CERTIFIED UNDER QATARI LAW'}
            </textPath>
          </text>

          {/* اسم الشركة */}
          <text
            x="100"
            y="72"
            textAnchor="middle"
            fill="currentColor"
            fontSize={isArabic ? '12.5' : '9'}
            fontWeight="800"
            letterSpacing={isArabic ? '0' : '0.8'}
          >
            {isArabic ? 'ترانس ميشنز' : 'TRANS MISSIONS'}
          </text>

          {/* رقم السجل التجاري */}
          <text
            x="100"
            y="101"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#34d399"
            fontSize={isArabic ? '16' : '15.5'}
            fontWeight="900"
            letterSpacing="0.5"
          >
            {isArabic ? `س.ت ${crNumber}` : `CR ${crNumber}`}
          </text>

          {/* الشكل القانوني */}
          <text
            x="100"
            y="134"
            textAnchor="middle"
            fill="currentColor"
            fontSize={isArabic ? '12.5' : '9.5'}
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
        ref={stampRef}
        className="relative flex items-center justify-center shrink-0 mx-0.5 md:mx-2 cursor-pointer"
        onMouseEnter={handleOpen}
        onMouseLeave={() => setIsOpen(false)}
        onClick={handleToggle}
      >
        <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-[96px] md:h-[96px] md:-my-2 -rotate-12 opacity-95 hover:opacity-100 hover:scale-105 hover:rotate-0 transition-all duration-300">
          {renderAuthenticSeal(false)}
        </div>
      </div>

      {mounted &&
        isOpen &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              transform:
                typeof window !== 'undefined' && window.innerWidth < 640
                  ? 'translateX(-50%)'
                  : coords.isRightAligned
                  ? 'translateX(-100%)'
                  : 'none',
            }}
            className="w-64 sm:w-72 p-5 sm:p-6 rounded-3xl bg-neutral-900 border-2 border-white/25 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col items-center gap-3 pointer-events-none z-[999999]"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            <div className="w-44 h-44 sm:w-48 sm:h-48 -rotate-6">
              {renderAuthenticSeal(true)}
            </div>
            <div className="text-center space-y-1 border-t border-white/15 pt-3 w-full">
              <p className="text-xs font-extrabold text-white">
                {isArabic
                  ? 'شركة تأسست ومعتمدة رسمياً بموجب القانون القطري'
                  : 'Established & Officially Certified Under Qatari Law'}
              </p>
              <p className="text-base font-black text-emerald-400 tracking-wider">
                {isArabic ? `سجل تجاري رقم: ${crNumber}` : `CR No: ${crNumber}`}
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};