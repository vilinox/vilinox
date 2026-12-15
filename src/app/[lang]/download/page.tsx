import type { Metadata } from "next";
import AppDownloadSection from "@/components/AppDownloadSection";
import PageHero from "@/components/PageHero";
import { getDictionary, hasLocale } from "@/i18n";
import { getLang } from "@/i18n/server";
import { localeAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/download">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).appDownload;
  return {
    title: t.pageTitle,
    description: t.pageHeroDesc,
    alternates: localeAlternates(lang, "/download"),
  };
}

export default async function DownloadPage() {
  const lang = await getLang();
  const t = getDictionary(lang).appDownload;

  return (
    <>
      <PageHero eyebrow={t.pageEyebrow} title={t.pageHeroTitle} description={t.pageHeroDesc} />
      <AppDownloadSection app="vtag" />
      <AppDownloadSection app="vink" className="border-t border-border/60" />
    </>
  );
}
