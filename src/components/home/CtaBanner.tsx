"use client";

import { useTranslations, useLocale } from "next-intl";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function CtaBanner() {
  const t = useTranslations("cta");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative py-24 lg:py-28 overflow-hidden bg-brand-green-500">
      {/* Depth overlay — subtle dark gradient at edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-green-600/30 via-transparent to-brand-green-600/20 pointer-events-none" />
      {/* Subtle accents */}
      <div className="absolute inset-0 opacity-[0.06]">
        <svg className="w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice">
          <polygon points="0,120 80,280 -80,280" fill="white" />
          <polygon points="1360,60 1440,220 1280,220" fill="white" />
          <polygon points="720,20 800,180 640,180" fill="white" />
        </svg>
      </div>
      {/* Ambient glow */}
      <div className="animate-glow-drift absolute top-1/4 left-1/2 w-[400px] h-[400px] bg-white/[0.06] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-4">
          {t("title")}
        </h2>
        <p className="text-base text-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
        <a
          href={`/${locale}/consultation`}
          className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-brand-green-600 font-bold rounded-xl text-[15px] hover:bg-navy-950 hover:text-white transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
        >
          {t("button")}
          <Arrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
