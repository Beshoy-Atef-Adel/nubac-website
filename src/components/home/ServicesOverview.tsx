"use client";

import { useTranslations, useLocale } from "next-intl";
import {
  Monitor,
  ShieldCheck,
  BarChart3,
  FileText,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useReveal } from "../useReveal";

const serviceIcons = [Monitor, ShieldCheck, BarChart3, FileText];
const serviceSlugs = [
  "remote-financial-management",
  "internal-control-systems",
  "feasibility-studies",
  "tax-consultancy",
];

export default function ServicesOverview() {
  const t = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const revealRef = useReveal();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-[#0C3448] via-navy-950 to-navy-950">
      {/* Ambient glows */}
      <div className="animate-glow-drift absolute top-20 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="animate-glow-drift-reverse absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-brand-green-400/[0.03] rounded-full blur-[120px] pointer-events-none" />
      {/* Geometric texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
        <polygon points="200,50 300,200 100,200" fill="#16A573" />
        <polygon points="1200,100 1320,300 1080,300" fill="#16A573" />
        <polygon points="700,350 800,520 600,520" fill="#F0F4F8" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
            {t("sectionLabel")}
          </span>
          <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-5">
            {t("title")}
          </h2>
          <p className="text-base text-white/40 max-w-xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Service Cards */}
        <div ref={revealRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-stagger">
          {[1, 2, 3, 4].map((num, i) => {
            const Icon = serviceIcons[i];
            return (
              <a
                key={num}
                href={`/${locale}/services/${serviceSlugs[i]}`}
                className="reveal group relative glass-card rounded-2xl p-7 lg:p-8 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="icon-depth w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-green-500 group-hover:shadow-brand-green-500/20 group-hover:shadow-lg transition-all duration-300">
                  <Icon className="w-6 h-6 text-brand-green-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-[var(--font-heading)] text-lg font-bold text-white mb-2.5 group-hover:text-brand-green-300 transition-colors duration-300">
                  {t(`service${num}.title`)}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  {t(`service${num}.description`)}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t("learnMore")}
                  <Arrow className="w-3.5 h-3.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
