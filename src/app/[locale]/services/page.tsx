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
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useReveal } from "@/components/useReveal";

const services = [
  { num: 1, slug: "remote-financial-management", icon: Monitor },
  { num: 2, slug: "internal-control-systems", icon: ShieldCheck },
  { num: 3, slug: "feasibility-studies", icon: BarChart3 },
  { num: 4, slug: "tax-consultancy", icon: FileText },
];

export default function ServicesPage() {
  const t = useTranslations("services");
  const sp = useTranslations("servicesPage");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const revealRef = useReveal();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-950 to-[#0C3448]">
        <div className="animate-glow-drift absolute top-40 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
        <div className="animate-glow-drift-reverse absolute top-[600px] right-1/4 w-[400px] h-[400px] bg-brand-green-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div ref={revealRef} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16 reveal">
              <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
                {sp("sectionLabel")}
              </span>
              <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                {sp("title")}
              </h1>
              <p className="text-white/45 text-base leading-relaxed max-w-xl mx-auto">
                {sp("subtitle")}
              </p>
            </div>

            {/* Service cards */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.slug}
                    href={`/${locale}/services/${s.slug}`}
                    className="group glass-card rounded-2xl p-8 lg:p-10 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01]"
                  >
                    <div className="icon-depth w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-green-500 group-hover:shadow-brand-green-500/20 group-hover:shadow-lg transition-all duration-300">
                      <Icon className="w-7 h-7 text-brand-green-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h2 className="font-[var(--font-heading)] text-xl font-bold text-white mb-3 group-hover:text-brand-green-300 transition-colors duration-300">
                      {t(`service${s.num}.title`)}
                    </h2>
                    <p className="text-white/40 text-sm leading-relaxed mb-6">
                      {t(`service${s.num}.description`)}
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
      </main>
      <Footer />
    </>
  );
}
