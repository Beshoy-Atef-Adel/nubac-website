"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Mail,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ConsultationPage() {
  const t = useTranslations("consultationPage");
  const st = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const serviceOptions = [
    st("service1.title"),
    st("service2.title"),
    st("service3.title"),
    st("service4.title"),
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const phone = data.get("phone") as string;
    const service = data.get("service") as string;
    const message = data.get("message") as string;

    // Save to database (best-effort — don't block on failure)
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message }),
      });
    } catch {
      // Silently continue — mailto fallback below still works
    }

    // Open email client as fallback
    const subject = encodeURIComponent(
      `Consultation Request from ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:info@nubac-eg.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 500);
  }

  const inputClasses =
    "w-full bg-white/[0.04] border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-brand-green-500/50 focus:ring-1 focus:ring-brand-green-500/20 transition-all duration-200";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-950 to-[#0C3448]">
        <div className="animate-glow-drift absolute top-40 left-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-14">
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

            {submitted ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <CheckCircle2 className="w-16 h-16 text-brand-green-400 mx-auto mb-6" />
                <h2 className="font-[var(--font-heading)] text-2xl font-bold text-white mb-3">
                  {t("successTitle")}
                </h2>
                <p className="text-white/50 text-base leading-relaxed">
                  {t("successMessage")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 lg:p-10 space-y-6">
                {/* Name & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-2 font-medium">
                      {t("name")}
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder={t("namePlaceholder")}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2 font-medium">
                      {t("email")}
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder={t("emailPlaceholder")}
                      className={inputClasses}
                    />
                  </div>
                </div>

                {/* Phone & Service row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-2 font-medium">
                      {t("phone")}
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder={t("phonePlaceholder")}
                      className={inputClasses}
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2 font-medium">
                      {t("service")}
                    </label>
                    <select name="service" required className={`${inputClasses} appearance-none`}>
                      <option value="" className="bg-navy-950">{t("servicePlaceholder")}</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} className="bg-navy-950">{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-white/60 mb-2 font-medium">
                    {t("message")}
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={t("messagePlaceholder")}
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand-green-500 text-white font-semibold rounded-xl text-sm hover:bg-brand-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t("submit")}
                  <Arrow className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Direct contact fallback */}
            <div className="mt-12 text-center">
              <p className="text-white/30 text-sm mb-5">{t("or")}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/201557773872"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-brand-green-400" />
                  {t("whatsapp")}
                </a>
                <a
                  href="mailto:info@nubac-eg.com"
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.04] transition-all duration-200"
                >
                  <Mail className="w-4 h-4 text-brand-green-400" />
                  {t("emailUs")}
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
