import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import PageTracker from "@/components/analytics/PageTracker";
import HtmlAttrs from "@/components/HtmlAttrs";

export const metadata: Metadata = {
  title: {
    default: "NUBAC | نوباك — شريكك المالي الموثوق",
    template: "%s | NUBAC نوباك",
  },
  description:
    "نوباك — رائدون في تقديم الخدمات المحاسبية والمالية والاستشارية بأعلى جودة وفقاً للمعايير الدولية. NUBAC — Pioneers in accounting, financial, and consultancy services.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon-192.png",
  },
  openGraph: {
    title: "NUBAC | نوباك — Your Trusted Financial Partner",
    description:
      "Comprehensive accounting, financial, and consultancy services with international standards.",
    type: "website",
    locale: "ar_EG",
    alternateLocale: "en_US",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (await import(`../../messages/${locale}.json`)).default;
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlAttrs lang={locale} dir={dir} />
      <PageTracker />
      {children}
    </NextIntlClientProvider>
  );
}
