"use client";

import { useTranslations, useLocale } from "next-intl";
import { notFound } from "next/navigation";
import { use } from "react";
import {
  Monitor,
  ShieldCheck,
  BarChart3,
  FileText,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useReveal } from "@/components/useReveal";

const SERVICE_MAP: Record<
  string,
  { num: number; icon: typeof Monitor }
> = {
  "remote-financial-management": { num: 1, icon: Monitor },
  "internal-control-systems": { num: 2, icon: ShieldCheck },
  "feasibility-studies": { num: 3, icon: BarChart3 },
  "tax-consultancy": { num: 4, icon: FileText },
};

const SLUGS = Object.keys(SERVICE_MAP);

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = use(params);
  const t = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const revealRef = useReveal();

  const service = SERVICE_MAP[slug];
  if (!service) notFound();

  const { num, icon: Icon } = service;
  const BackArrow = isRTL ? ChevronRight : ChevronLeft;
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  // Other services for the "explore" section
  const otherSlugs = SLUGS.filter((s) => s !== slug);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-950 to-[#0C3448]">
        {/* Ambient glows */}
        <div className="animate-glow-drift absolute top-40 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
        <div className="animate-glow-drift-reverse absolute top-[600px] right-1/4 w-[400px] h-[400px] bg-brand-green-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

        {/* Geometric texture */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <polygon points="200,50 300,200 100,200" fill="#16A573" />
          <polygon points="1200,100 1320,300 1080,300" fill="#16A573" />
          <polygon points="700,550 800,720 600,720" fill="#F0F4F8" />
        </svg>

        {/* Hero */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div ref={revealRef} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            {/* Back link */}
            <a
              href={`/${locale}`}
              className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-brand-green-400 transition-colors duration-200 mb-10"
            >
              <BackArrow className="w-4 h-4" />
              {t("backToServices")}
            </a>

            <div className="reveal">
              {/* Icon */}
              <div className="icon-depth w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Icon className="w-8 h-8 text-brand-green-400" />
              </div>

              {/* Title */}
              <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                {t(`service${num}.title`)}
              </h1>

              {/* Long description */}
              <p className="text-white/50 text-lg leading-[1.9] max-w-3xl">
                {t(`service${num}.longDescription`)}
              </p>
            </div>
          </div>
        </section>

        {/* Features grid */}
        <section className="relative pb-20 lg:pb-28">
          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-white mb-10">
              {t("keyFeatures")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[1, 2, 3, 4, 5, 6].map((f) => (
                <div
                  key={f}
                  className="glass-card rounded-xl p-6 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-white/60 text-sm leading-relaxed">
                    {t(`service${num}.feature${f}`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative pb-20 lg:pb-28">
          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <div className="glass-card rounded-2xl p-10 lg:p-14 text-center">
              <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl font-bold text-white mb-4">
                {t("whyChooseUs")}
              </h2>
              <p className="text-white/45 text-base leading-relaxed max-w-2xl mx-auto mb-8">
                {t("whyChooseDesc")}
              </p>
              <a
                href={`/${locale}/consultation`}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-green-500 text-white font-semibold rounded-xl text-sm hover:bg-brand-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/20 hover:-translate-y-0.5"
              >
                {t("getConsultation")}
                <Arrow className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Other services */}
        <section className="relative pb-24 lg:pb-32">
          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="font-[var(--font-heading)] text-xl sm:text-2xl font-bold text-white mb-10">
              {t("otherServices")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherSlugs.map((otherSlug) => {
                const other = SERVICE_MAP[otherSlug];
                const OtherIcon = other.icon;
                return (
                  <a
                    key={otherSlug}
                    href={`/${locale}/services/${otherSlug}`}
                    className="group glass-card rounded-xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02]"
                  >
                    <div className="icon-depth w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:bg-brand-green-500 group-hover:shadow-brand-green-500/20 group-hover:shadow-lg transition-all duration-300">
                      <OtherIcon className="w-5 h-5 text-brand-green-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-[var(--font-heading)] text-base font-bold text-white mb-2 group-hover:text-brand-green-300 transition-colors duration-300">
                      {t(`service${other.num}.title`)}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
                      {t(`service${other.num}.description`)}
                    </p>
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
