"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useReveal } from "../useReveal";

export default function AboutSnapshot() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const revealRef = useReveal();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-navy-950 to-[#0C3448]">
      {/* Ambient glow */}
      <div className="animate-glow-drift absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      {/* Geometric texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
        <polygon points="1100,50 1200,200 1000,200" fill="#16A573" />
        <polygon points="300,300 400,500 200,500" fill="#F0F4F8" />
      </svg>

      <div ref={revealRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Visual placeholder */}
          <div className="reveal relative order-2 lg:order-1">
            <div className="group aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/15 shadow-xl shadow-black/40 ring-1 ring-white/10" style={{ boxShadow: '0 0 25px 2px rgba(255,255,255,0.06), 0 20px 40px -12px rgba(0,0,0,0.5)' }}>
              {/* Company photo */}
              <Image
                src="/images/company-building.jpg"
                alt={isRTL ? "مبنى مقر شركة نوباك" : "NUBAC headquarters building"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
                priority
              />
              {/* Tiny bottom-corner gradient only behind the badge for readability */}
              <div className={`absolute bottom-0 ${isRTL ? 'left-0' : 'right-0'} w-1/2 h-1/3 pointer-events-none ${isRTL ? 'bg-gradient-to-tr' : 'bg-gradient-to-tl'} from-navy-950/30 via-transparent to-transparent`} />
              {/* Triangle texture overlay - very subtle */}
              <svg
                className="absolute inset-0 w-full h-full opacity-[0.008] pointer-events-none"
                viewBox="0 0 400 300"
                preserveAspectRatio="xMidYMid slice"
              >
                <polygon points="50,50 120,170 -20,170" fill="#16A573" />
                <polygon points="100,100 150,170 50,170" fill="#F0F4F8" />
                <polygon points="250,20 350,190 150,190" fill="#16A573" />
                <polygon points="300,80 370,190 230,190" fill="#F0F4F8" />
                <polygon points="150,150 250,280 50,280" fill="#16A573" />
                <polygon points="320,130 400,270 240,270" fill="#F0F4F8" />
              </svg>
            </div>
            {/* Floating stat */}
            <div className="absolute -bottom-5 ltr:-right-4 rtl:-left-4 bg-brand-green-500 text-white rounded-xl px-5 py-4 shadow-lg shadow-brand-green-500/20 hidden sm:flex items-center gap-3">
              <span className="text-2xl font-bold">+50</span>
              <span className="text-sm text-white/80 leading-tight">
                {isRTL ? "سنوات\nخبرة" : "Years of\nExperience"}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="reveal order-1 lg:order-2">
            <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
              {t("sectionLabel")}
            </span>
            <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-6 leading-tight">
              {t("title")}
            </h2>
            <p className="text-white/45 text-base leading-[1.8] mb-10">
              {t("description")}
            </p>
            <a
              href={`/${locale}/about`}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-brand-green-500 text-white font-semibold rounded-xl text-sm hover:bg-brand-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/20 hover:-translate-y-0.5"
            >
              {t("learnMore")}
              <Arrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
