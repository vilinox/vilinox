import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import ChipVisual from "@/components/ChipVisual";
import TextLink from "@/components/TextLink";
import { getDictionary, hasLocale, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";
import { getChips, type Chip } from "@/lib/chips";
import { localeAlternates } from "@/lib/seo";
import { getSolutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).productsPage;
  return {
    title: t.title,
    description: t.metaDescription,
    alternates: localeAlternates(lang, "/products"),
  };
}

export default async function ProductsPage() {
  const lang = await getLang();
  const dict = getDictionary(lang);
  const t = dict.productsPage;
  const chips = getChips(lang);
  const solutions = getSolutions(lang);
  const loc = (href: string) => localizeHref(lang, href);
  const chipAlt = dict.common.chipAlt;

  const compareRows: { label: string; get: (c: Chip) => string }[] = [
    { label: t.rowCategory, get: (c) => c.category },
    { label: t.rowWireless, get: (c) => c.specs.wireless },
    { label: t.rowCore, get: (c) => c.specs.core },
    { label: t.rowFocus, get: (c) => c.specs.focus },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        description={t.heroDesc}
      />

      {/* 快速导航 */}
      <nav className="container-x -mt-4 mb-14 flex flex-wrap justify-center gap-x-10 gap-y-6 md:mb-20">
        {chips.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="group flex flex-col items-center">
            <ChipVisual chip={c} altSuffix={chipAlt} className="w-16 drop-shadow-md md:w-20" />
            <span className="mt-3 text-sm font-semibold group-hover:text-primary">{c.name}</span>
            <span className="text-xs text-muted-foreground">{c.category}</span>
          </a>
        ))}
      </nav>

      <div className="grid gap-3 px-3 pb-3 md:gap-4 md:px-4 md:pb-4">
        {chips.map((c, i) => {
          const used = solutions.filter((s) => s.chip === c.name);
          const dark = i % 2 === 0;
          return (
            <section
              key={c.id}
              id={c.id}
              className={cn(
                "mx-auto w-full max-w-[1440px] scroll-mt-16 overflow-hidden rounded-[28px]",
                dark ? "dark bg-background text-foreground" : "bg-muted"
              )}
            >
              <div className="px-6 py-20 md:px-16 md:py-28">
                <div className="grid items-center gap-12 md:grid-cols-2">
                  <div className={cn("flex justify-center", !dark && "md:order-2")}>
                    <ChipVisual chip={c} altSuffix={chipAlt} className="w-48 md:w-60" />
                  </div>
                  <div className="text-center md:text-left">
                    <p className="eyebrow text-primary">{c.category}</p>
                    <h2 className="headline mt-2">{c.name}</h2>
                    <p className="mt-3 text-[21px] font-semibold md:text-2xl">{c.tagline}</p>
                    <p className="mt-4 text-muted-foreground md:text-[19px]">{c.desc}</p>
                    <TextLink href={loc("/about#contact")} className="mt-6">
                      {t.datasheet}
                    </TextLink>
                  </div>
                </div>

                {/* 关键卖点 */}
                <dl className="mt-16 grid gap-10 border-t border-border pt-12 text-center sm:grid-cols-3 md:mt-20">
                  {c.highlights.map((h) => (
                    <div key={h.label}>
                      <dt className="text-brand-gradient text-3xl font-semibold tracking-tight md:text-4xl">
                        {h.value}
                      </dt>
                      <dd className="mt-2 text-sm text-muted-foreground md:text-base">{h.label}</dd>
                    </div>
                  ))}
                </dl>

                {/* 应用 */}
                <div className="mt-14 grid gap-10 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm text-muted-foreground">{t.applications}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.applications.map((a) => (
                        <li
                          key={a}
                          className={cn(
                            "rounded-full px-4 py-1.5 text-sm",
                            dark ? "bg-white/10" : "bg-background"
                          )}
                        >
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {used.length > 0 && (
                    <div>
                      <h3 className="text-sm text-muted-foreground">{t.vilinoxSolutions}</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {used.map((s) => (
                          <li key={s.id}>
                            <Link
                              href={loc(`/solutions#${s.id}`)}
                              className="group inline-flex items-center gap-0.5 rounded-full bg-accent py-1.5 pr-3 pl-4 text-sm text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                            >
                              {s.title}
                              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 芯片对比 */}
      <section className="container-x py-16 md:py-32">
        <div className="text-center">
          <h2 className="headline">{t.compareTitle}</h2>
          <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
            {t.compareDesc}
          </p>
        </div>
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[720px] table-fixed border-collapse text-left">
            <thead>
              <tr>
                <th className="w-32 pb-6" />
                {chips.map((c) => (
                  <th key={c.id} className="pb-6 text-center align-bottom font-normal">
                    <div className="flex justify-center">
                      <ChipVisual chip={c} altSuffix={chipAlt} className="w-20 drop-shadow-md md:w-24" />
                    </div>
                    <div className="mt-4 text-[21px] font-semibold">{c.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <th scope="row" className="py-5 pr-4 align-top text-sm font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  {chips.map((c) => (
                    <td key={c.id} className="px-3 py-5 text-center align-top text-[15px]">
                      {row.get(c)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-border">
                <th scope="row" className="py-5 pr-4 align-top text-sm font-normal text-muted-foreground">
                  {t.applications}
                </th>
                {chips.map((c) => (
                  <td key={c.id} className="px-3 py-5 text-center align-top text-[15px] text-muted-foreground">
                    {c.applications.slice(0, 3).join(dict.common.listSeparator)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">
          {t.disclaimer}
        </p>
      </section>

      <CtaSection title={t.ctaTitle} description={t.ctaDesc} />
    </>
  );
}
