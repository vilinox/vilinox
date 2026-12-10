import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale, htmlLang, locales } from "@/i18n";
import { getMenu } from "@/lib/menu";
import { getSite } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const site = getSite(lang);
  return {
    // 让 canonical / hreflang 等相对路径解析为绝对 URL
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${site.name} - ${site.slogan}`,
      template: `%s | ${site.name}`,
    },
    description: site.metaDescription,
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
