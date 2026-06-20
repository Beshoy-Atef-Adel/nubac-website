"use client";

import { useTranslations, useLocale } from "next-intl";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useReveal } from "@/components/useReveal";

export default function ContactPage() {
  const t = useTranslations("contactPage");
  const locale = useLocale();
  const revealRef = useReveal();

  const branches = [
    { title: t("hqTitle"), address: t("hqAddress"), icon: MapPin },
    { title: t("zayedTitle"), address: t("zayedAddress"), icon: MapPin },
    { title: t("haramTitle"), address: t("haramAddress"), icon: MapPin },
  ];

  const contacts = [
    { icon: Phone, label: t("phone"), value: "+2 0155 777 38 72", href: "tel:+201557773872", ltr: true },
    { icon: Mail, label: t("email"), value: "info@nubac-eg.com", href: "mailto:info@nubac-eg.com", ltr: false },
    { icon: MessageCircle, label: t("whatsapp"), value: "+2 0155 777 38 72", href: "https://wa.me/201557773872", ltr: true },
    { icon: Clock, label: t("workingHours"), value: t("workingHoursValue"), href: null, ltr: false },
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
              <p className="text-white/45 text-base leading-relaxed max-w-xl mx-auto">
                {t("subtitle")}
              </p>
            </div>

            {/* Contact methods */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
              {contacts.map((c, i) => {
                const content = (
                  <div className="glass-card rounded-xl p-6 text-center h-full transition-all duration-300 hover:-translate-y-0.5">
                    <div className="icon-depth w-11 h-11 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <c.icon className="w-5 h-5 text-brand-green-400" />
                    </div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-2 font-medium">
                      {c.label}
                    </p>
                    <p className="text-white/70 text-sm font-medium" dir={c.ltr ? "ltr" : undefined}>
                      {c.value}
                    </p>
                  </div>
                );
                return c.href ? (
                  <a
                    key={i}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={i}>{content}</div>
                );
              })}
            </div>

            {/* Branches */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-5">
              {branches.map((b, i) => (
                <div key={i} className="glass-card rounded-xl p-7">
                  <div className="icon-depth w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                    <b.icon className="w-5 h-5 text-brand-green-400" />
                  </div>
                  <h3 className="font-[var(--font-heading)] text-base font-bold text-white mb-2">
                    {b.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {b.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
