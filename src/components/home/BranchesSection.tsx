"use client";

import { useTranslations } from "next-intl";
import { MapPin, Phone } from "lucide-react";
import { useReveal } from "../useReveal";

export default function BranchesSection() {
  const t = useTranslations("branches");
  const revealRef = useReveal();

  const branches = [
    { name: t("hq.name"), address: t("hq.address"), phone: "+2 0155 777 38 72", isHQ: true },
    { name: t("zayed.name"), address: t("zayed.address"), phone: "+2 0155 777 38 73", isHQ: false },
    { name: t("haram.name"), address: t("haram.address"), phone: "+2 0155 777 38 74", isHQ: false },
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-navy-950 to-[#081F2B]">
      {/* Ambient glow */}
      <div className="animate-glow-drift-reverse absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-brand-green-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
      {/* Geometric texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-none" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice">
        <polygon points="1100,400 1200,550 1000,550" fill="#16A573" />
        <polygon points="200,100 300,280 100,280" fill="#F0F4F8" />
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-stagger">
          {branches.map((branch, i) => (
            <div
              key={i}
              className={`reveal relative rounded-2xl p-7 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] ${
                branch.isHQ
                  ? "glass-card bg-brand-green-500/10 border-brand-green-500/20"
                  : "glass-card"
              }`}
            >
              {branch.isHQ && (
                <span className="absolute top-4 ltr:right-4 rtl:left-4 px-2.5 py-1 bg-brand-green-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-md shadow-lg shadow-brand-green-500/20">
                  HQ
                </span>
              )}
              <div className="icon-depth w-11 h-11 rounded-xl flex items-center justify-center mb-5">
                <MapPin className="w-5 h-5 text-brand-green-400" />
              </div>
              <h3 className="font-[var(--font-heading)] text-base font-bold text-white mb-2">{branch.name}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4">
                {branch.address}
              </p>
              <a
                href={`tel:${branch.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-brand-green-400 hover:text-brand-green-300 transition-colors"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5" />
                {branch.phone}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
