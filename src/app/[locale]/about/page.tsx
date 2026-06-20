"use client";

import { useTranslations, useLocale } from "next-intl";
import { Target, Eye, Heart, Shield, Award } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useReveal } from "@/components/useReveal";

export default function AboutPage() {
  const t = useTranslations("aboutPage");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const revealRef = useReveal();

  const values = [
    { icon: Shield, title: t("value1"), desc: t("value1Desc") },
    { icon: Award, title: t("value2"), desc: t("value2Desc") },
    { icon: Heart, title: t("value3"), desc: t("value3Desc") },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-950 to-[#0C3448]">
        <div className="animate-glow-drift absolute top-40 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
        <div className="animate-glow-drift-reverse absolute top-[700px] right-1/4 w-[400px] h-[400px] bg-brand-green-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

        {/* Hero */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div ref={revealRef} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 reveal">
              <span className="inline-block text-xs font-semibold text-brand-green-400 uppercase tracking-[0.2em] mb-4">
                {t("sectionLabel")}
              </span>
              <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                {t("title")}
              </h1>
              <p className="text-white/50 text-lg leading-[1.9] max-w-3xl mx-auto">
                {t("intro")}
              </p>
            </div>

            {/* Company photo */}
            <div className="reveal mb-20">
              <div className="aspect-[16/7] rounded-2xl overflow-hidden relative border border-white/15 shadow-xl shadow-black/40 ring-1 ring-white/10">
                <Image
                  src="/images/company-building.jpg"
                  alt={isRTL ? "مبنى مقر شركة نوباك" : "NUBAC headquarters building"}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
              <div className="glass-card rounded-2xl p-8 lg:p-10">
                <div className="icon-depth w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-brand-green-400" />
                </div>
                <h2 className="font-[var(--font-heading)] text-xl font-bold text-white mb-4">
                  {t("mission")}
                </h2>
                <p className="text-white/45 text-sm leading-[1.8]">
                  {t("missionDesc")}
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8 lg:p-10">
                <div className="icon-depth w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6 text-brand-green-400" />
                </div>
                <h2 className="font-[var(--font-heading)] text-xl font-bold text-white mb-4">
                  {t("vision")}
                </h2>
                <p className="text-white/45 text-sm leading-[1.8]">
                  {t("visionDesc")}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="reveal flex items-center justify-center gap-12 sm:gap-20 mb-20">
              {[
                { value: t("experience"), label: t("experienceLabel") },
                { value: t("branches"), label: t("branchesLabel") },
                { value: t("coreServices"), label: t("coreServicesLabel") },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-3xl sm:text-4xl font-bold text-brand-green-400 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-xs text-white/35 mt-2 font-medium uppercase tracking-widest text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="reveal">
              <h2 className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-white mb-10 text-center">
                {t("values")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {values.map((v, i) => (
                  <div key={i} className="glass-card rounded-xl p-7 text-center">
                    <div className="icon-depth w-11 h-11 rounded-xl flex items-center justify-center mb-5 mx-auto">
                      <v.icon className="w-5 h-5 text-brand-green-400" />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-base font-bold text-white mb-2">
                      {v.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
