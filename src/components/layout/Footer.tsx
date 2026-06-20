"use client";

import { useTranslations, useLocale } from "next-intl";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const services = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#071D2A] text-white overflow-hidden">
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-green-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src={isRTL ? "/images/logo-ar-dark.png" : "/images/logo-en-dark.png"}
              alt="NUBAC"
              width={160}
              height={56}
              className="h-10 w-auto mb-5"
            />
            <p className="text-white/35 text-sm leading-relaxed max-w-xs">
              {t("tagline")}
            </p>
            <div className="flex gap-2.5 mt-6">
              {[
                { href: "https://wa.me/201557773872", icon: MessageCircle, label: "WhatsApp" },
                { href: "mailto:info@nubac-eg.com", icon: Mail, label: "Email" },
                { href: "tel:+201557773872", icon: Phone, label: "Phone" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center hover:bg-brand-green-500 transition-all duration-300 hover:-translate-y-0.5"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-white/50 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-400 mb-5">
              {t("company")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: `/${locale}/about`, label: nav("about") },
                { href: `/${locale}/careers`, label: nav("careers") },
                { href: `/${locale}/consultation`, label: nav("consultation") },
                { href: `/${locale}/contact`, label: nav("contact") },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/40 hover:text-white text-sm transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-400 mb-5">
              {t("servicesTitle")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: `/${locale}/services/remote-financial-management`, label: services("service1.title") },
                { href: `/${locale}/services/internal-control-systems`, label: services("service2.title") },
                { href: `/${locale}/services/feasibility-studies`, label: services("service3.title") },
                { href: `/${locale}/services/tax-consultancy`, label: services("service4.title") },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/40 hover:text-white text-sm transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-green-400 mb-5">
              {t("contactTitle")}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-green-400/60 mt-0.5 flex-shrink-0" />
                <span className="text-white/40 text-sm">
                  {locale === "ar"
                    ? "القاهرة – التجمع الخامس – الحي الرابع – عمارة ٥٢٠"
                    : "Cairo, Fifth Settlement, Fourth District, Building 520"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-green-400/60 flex-shrink-0" />
                <a href="tel:+201557773872" className="text-white/40 hover:text-white transition-colors text-sm" dir="ltr">
                  +2 0155 777 38 72
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-green-400/60 flex-shrink-0" />
                <a href="mailto:info@nubac-eg.com" className="text-white/40 hover:text-white transition-colors text-sm">
                  info@nubac-eg.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] text-center">
          <p className="text-white/25 text-xs tracking-wide">
            &copy; {year} NUBAC / نوباك — {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
