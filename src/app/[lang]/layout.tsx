import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale, htmlLang, locales, localizeHref } from "@/i18n";
import { getMenu } from "@/lib/menu";
import { getSite } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const site = getSite(lang);
  return {
    title: {
      default: `${site.name} - ${site.slogan}`,
      template: `%s | ${site.name}`,
    },
    description: site.metaDescription,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [htmlLang[l], localizeHref(l, "/")])),
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={htmlLang[lang]} className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <Header lang={lang} menu={getMenu(lang)} t={dict.nav} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
