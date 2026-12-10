import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import ImageGallery from "@/components/ImageGallery";
import TextLink from "@/components/TextLink";
import { getDictionary, hasLocale, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";
import { localeAlternates } from "@/lib/seo";
import { getSolutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: getDictionary(lang).solutionsPage.title,
    alternates: localeAlternates(lang, "/solutions"),
  };
}

export default async function SolutionsPage() {
  const lang = await getLang();
  const dict = getDictionary(lang);
  const t = dict.solutionsPage;
  const solutions = getSolutions(lang);

  return (
    <>
      <nav className="sticky top-12 z-30 border-b border-black/5 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="container-x flex h-12 items-center gap-6 overflow-x-auto">
          <span className="hidden shrink-0 text-[19px] font-semibold md:block">{t.title}</span>
          <div className="flex gap-5 md:ml-auto">
            {solutions.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 text-xs text-foreground/70 transition-colors hover:text-foreground"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <PageHero
        title={t.heroTitle}
        description={t.heroDesc}
      />

      {solutions.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={cn("scroll-mt-24", i % 2 === 0 ? "bg-muted" : "bg-background")}
        >
          <div className="container-x py-16 md:py-32">
            <div className="text-center">
              <p className="eyebrow text-primary">{s.title}</p>
              <h2 className="headline mt-3">{s.tagline}</h2>
              <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">{s.desc}</p>
              <TextLink href={localizeHref(lang, "/about#contact")} className="mt-6">
                {t.consult}
              </TextLink>
            </div>

            <div className="mx-auto mt-14 max-w-4xl">
              <ImageGallery images={s.images} priority={i === 0} t={dict.gallery} />
            </div>

            <div className="mx-auto mt-16 grid max-w-4xl gap-10 md:grid-cols-3">
              {s.points.map((p) => (
                <div key={p.title} className="text-center md:text-left">
                  <h3 className="text-[21px] font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaSection title={t.ctaTitle} description={t.ctaDesc} />
    </>
  );
}
