"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const isRTL = locale === "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === "ar" ? "en" : "ar";
    const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  const services = [
    { href: `/${locale}/services/remote-financial-management`, label: locale === "ar" ? "الإدارة المالية عن بُعد" : "Remote Financial Management" },
    { href: `/${locale}/services/internal-control-systems`, label: locale === "ar" ? "نظام الرقابة الداخلية" : "Internal Control Systems" },
    { href: `/${locale}/services/feasibility-studies`, label: locale === "ar" ? "دراسات الجدوى" : "Feasibility Studies" },
    { href: `/${locale}/services/tax-consultancy`, label: locale === "ar" ? "الاستشارات الضريبية" : "Tax Consultancy" },
  ];

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/about`, label: t("about") },
    { href: `/${locale}/services`, label: t("services"), hasDropdown: true },
    { href: `/${locale}/careers`, label: t("careers") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  const logoSrc = isRTL ? "/images/logo-ar-dark.png" : "/images/logo-en-dark.png";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-navy-950/90 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/[0.04]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href={`/${locale}`} className="flex-shrink-0 group/logo">
              <Image
                src={logoSrc}
                alt="NUBAC"
                width={140}
                height={50}
                className="h-9 w-auto transition-transform duration-300 ease-in-out group-hover/logo:scale-105 group-hover/logo:-translate-y-0.5"
                priority
              />
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  <a
                    href={link.href}
                    className="px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg flex items-center gap-1 text-white/70 hover:text-white"
                    onMouseEnter={() => link.hasDropdown && setServicesOpen(true)}
                    onMouseLeave={() => link.hasDropdown && setServicesOpen(false)}
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-50" />}
                  </a>

                  {link.hasDropdown && (
                    <div
                      className={`absolute top-full ${isRTL ? "right-0" : "left-0"} mt-2 w-60 rounded-xl shadow-xl shadow-black/30 border border-white/[0.08] overflow-hidden transition-all duration-200 bg-navy-900/95 backdrop-blur-lg ${
                        servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                      }`}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {services.map((service) => (
                        <a
                          key={service.href}
                          href={service.href}
                          className="block px-5 py-3 text-sm text-white/60 hover:bg-brand-green-500/10 hover:text-brand-green-400 transition-colors"
                        >
                          {service.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={switchLocale}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-white/20 text-white/60 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                {t("language")}
              </button>
              <a
                href={`/${locale}/consultation`}
                className="px-5 py-2.5 bg-brand-green-500 text-white text-sm font-semibold rounded-lg shadow-sm shadow-brand-green-500/20 hover:bg-brand-green-600 hover:shadow-md hover:shadow-brand-green-500/25 transition-all duration-300 hover:-translate-y-px"
              >
                {t("consultation")}
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-0 ${isRTL ? "left-0" : "right-0"} w-72 max-w-[80vw] h-full bg-navy-900/95 backdrop-blur-xl shadow-2xl shadow-black/40 border-white/[0.04] transition-transform duration-300 ${
            mobileOpen
              ? "translate-x-0"
              : isRTL ? "-translate-x-full" : "translate-x-full"
          }`}
        >
          <div className="p-6 pt-24 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-white/70 text-sm font-medium rounded-lg hover:bg-brand-green-500/10 hover:text-brand-green-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <hr className="my-3 border-white/[0.06]" />
            <button
              onClick={() => { switchLocale(); setMobileOpen(false); }}
              className="px-4 py-3 text-white/50 text-sm font-medium rounded-lg hover:bg-white/[0.04] text-start"
            >
              {t("language")}
            </button>
            <a
              href={`/${locale}/consultation`}
              className="mt-3 px-5 py-3 bg-brand-green-500 text-white text-sm font-semibold rounded-xl text-center hover:bg-brand-green-600 transition-colors"
            >
              {t("consultation")}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
