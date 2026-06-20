"use client";

import { useTranslations } from "next-intl";
import { Award, ShieldCheck, PiggyBank } from "lucide-react";
import { useReveal } from "../useReveal";

export default function WhyNubac() {
  const t = useTranslations("whyUs");
  const revealRef = useReveal();

  const pillars = [
    { icon: Award, title: t("expertise.title"), description: t("expertise.description") },
    { icon: ShieldCheck, title: t("security.title"), description: t("security.description") },
    { icon: PiggyBank, title: t("savings.title"), description: t("savings.description") },
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-[#0C3448] via-navy-950 to-navy-950">
      {/* Ambient glow */}
      <div className="animate-glow-drift absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-brand-green-500/[0.04] rounded-full blur-[140px] pointer-events-none" />
      {/* Geometric texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
        <polygon points="100,400 200,550 0,550" fill="#16A573" />
        <polygon points="1300,50 1400,200 1200,200" fill="#F0F4F8" />
        <polygon points="600,100 700,280 500,280" fill="#16A573" />
      </svg>

      <div ref={revealRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
            {t("sectionLabel")}
          </span>
          <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-stagger">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="reveal relative glass-card rounded-2xl p-8 lg:p-10 text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] group"
              >
                <span className="absolute top-5 ltr:right-6 rtl:left-6 text-5xl font-extrabold text-white/[0.03] select-none font-[var(--font-heading)]">
                  0{i + 1}
                </span>
                <div className="icon-depth w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-green-500 group-hover:shadow-brand-green-500/20 group-hover:shadow-lg transition-all duration-300">
                  <Icon className="w-7 h-7 text-brand-green-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-[var(--font-heading)] text-lg font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
