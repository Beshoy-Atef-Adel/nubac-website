"use client";

import { useTranslations, useLocale } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      {/* Layered background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950 to-[#081F2B]" />
        {/* Geometric texture */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <polygon points="100,80 200,260 0,260" fill="#16A573" />
          <polygon points="160,150 220,260 100,260" fill="#F0F4F8" />
          <polygon points="1250,40 1380,250 1120,250" fill="#16A573" />
          <polygon points="1310,120 1400,250 1220,250" fill="#F0F4F8" />
          <polygon points="500,500 620,700 380,700" fill="#16A573" />
          <polygon points="560,580 640,700 480,700" fill="#F0F4F8" />
          <polygon points="1100,550 1250,780 950,780" fill="#16A573" />
          <polygon points="1160,630 1270,780 1050,780" fill="#F0F4F8" />
          <polygon points="300,650 380,800 220,800" fill="#16A573" />
          <polygon points="800,150 870,280 730,280" fill="#F0F4F8" />
        </svg>
        {/* Animated radial glows */}
        <div className="animate-glow-drift absolute top-1/4 left-1/3 w-[700px] h-[700px] bg-brand-green-500/[0.05] rounded-full blur-[140px]" />
        <div className="animate-glow-drift-reverse absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-green-400/[0.03] rounded-full blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-24 sm:pt-36 sm:pb-28 text-center flex flex-col items-center">
        {/* Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-green-400 animate-pulse" />
          <span className="text-xs tracking-wide text-white/50 font-medium">
            {locale === "ar"
              ? "نوباك للخدمات المحاسبية والمالية والاستشارية"
              : "NUBAC Accounting, Financial & Consultancy Services"}
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up font-[var(--font-heading)] text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-extrabold text-white leading-[1.15] tracking-tight mb-6">
          {t("title")}
        </h1>

        {/* Subheadline */}
        <p className="animate-fade-up delay-100 text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed mb-12">
          {t("subtitle")}
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up delay-200 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`/${locale}/consultation`}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-brand-green-500 text-white font-semibold rounded-xl text-[15px] shadow-lg shadow-brand-green-500/20 hover:bg-brand-green-600 hover:shadow-xl hover:shadow-brand-green-500/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            {t("cta")}
            <Arrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </a>
          <a
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-white/80 font-medium rounded-xl text-[15px] hover:bg-white/[0.06] hover:text-white hover:border-white/25 transition-all duration-300"
          >
            {t("secondary")}
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-up delay-400 mt-20 sm:mt-24 flex items-center justify-center gap-12 sm:gap-20">
          {[
            { value: t("stat1Value"), label: t("stat1Label") },
            { value: t("stat2Value"), label: t("stat2Label") },
            { value: t("stat3Value"), label: t("stat3Label") },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold text-brand-green-400 tracking-tight">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs text-white/35 mt-1.5 font-medium uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom separator — blends into next dark section */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-12 sm:h-14" preserveAspectRatio="none">
          <path d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" fill="#0C3448" />
        </svg>
      </div>
    </section>
  );
}
