"use client";

import { useTranslations, useLocale } from "next-intl";
import { TrendingUp, Users, Gift, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useReveal } from "@/components/useReveal";

export default function CareersPage() {
  const t = useTranslations("careersPage");
  const locale = useLocale();
  const revealRef = useReveal();

  const benefits = [
    { icon: TrendingUp, title: t("benefit1"), desc: t("benefit1Desc") },
    { icon: Users, title: t("benefit2"), desc: t("benefit2Desc") },
    { icon: Gift, title: t("benefit3"), desc: t("benefit3Desc") },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-950 to-[#0C3448]">
        <div className="animate-glow-drift absolute top-40 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div ref={revealRef} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16 reveal">
              <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
                {t("sectionLabel")}
              </span>
              <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                {t("title")}
              </h1>
              <p className="text-white/45 text-base leading-relaxed max-w-2xl mx-auto">
                {t("subtitle")}
              </p>
            </div>

            {/* Why Join */}
            <div className="reveal mb-16">
              <h2 className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-white mb-10 text-center">
                {t("whyJoin")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {benefits.map((b, i) => (
                  <div key={i} className="glass-card rounded-xl p-7 text-center">
                    <div className="icon-depth w-11 h-11 rounded-xl flex items-center justify-center mb-5 mx-auto">
                      <b.icon className="w-5 h-5 text-brand-green-400" />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-base font-bold text-white mb-2">
                      {b.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* No openings + Send CV */}
            <div className="reveal glass-card rounded-2xl p-10 lg:p-14 text-center">
              <h2 className="font-[var(--font-heading)] text-2xl font-bold text-white mb-3">
                {t("noOpenings")}
              </h2>
              <p className="text-white/45 text-base leading-relaxed max-w-xl mx-auto mb-8">
                {t("noOpeningsDesc")}
              </p>
              <div className="glass-card rounded-xl p-6 max-w-md mx-auto">
                <div className="icon-depth w-10 h-10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Mail className="w-5 h-5 text-brand-green-400" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{t("sendCV")}</h3>
                <p className="text-white/40 text-sm mb-4">{t("sendCVDesc")}</p>
                <a
                  href="mailto:info@nubac-eg.com?subject=CV%20Submission"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-green-500 text-white font-semibold rounded-xl text-sm hover:bg-brand-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/20 hover:-translate-y-0.5"
                >
                  info@nubac-eg.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
