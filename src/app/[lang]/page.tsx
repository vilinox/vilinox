import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AppDownloadSection from "@/components/AppDownloadSection";
import CtaSection from "@/components/CtaSection";
import ChipVisual from "@/components/ChipVisual";
import TextLink from "@/components/TextLink";
import { Button } from "@/components/ui/button";
import { getDictionary, hasLocale, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";
import { getChips } from "@/lib/chips";
import { localeAlternates } from "@/lib/seo";
import { getSite } from "@/lib/site";
import { getSolutions, type Solution } from "@/lib/solutions";
import { cn } from "@/lib/utils";

const HERO_SRC = "/images/solutions/auto-knob-display-2.jpg";
// 卡片图避免与首屏大图重复
const tileImage = (s: Solution) => s.images.find((img) => img.src !== HERO_SRC) ?? s.images[0];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: localeAlternates(lang, "/") };
}

export default async function Home() {
  const lang = await getLang();
  const t = getDictionary(lang);
  const site = getSite(lang);
  const chips = getChips(lang);
  const solutions = getSolutions(lang);
  const loc = (href: string) => localizeHref(lang, href);

  const featured = solutions.find((s) => s.id === "ai-plush")!;
  const tiles = solutions.filter((s) => s.id !== "ai-plush");
  const heroImage = { src: HERO_SRC, alt: t.home.heroImageAlt };
  // 首个与最后一个（数量为奇数时）卡片横跨两列，避免出现空位
  const isWide = (i: number) => i === 0 || (i === tiles.length - 1 && (tiles.length - 1) % 2 === 1);

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-x pt-12 text-center md:pt-28">
          <Image
            src="/vilinox-wordmark-blue.svg"
            alt="VILINOX TECHNOLOGY"
            width={289}
            height={70}
            priority
            className="mx-auto h-9 w-auto md:h-11"
          />
          <h1 className="headline-hero mx-auto mt-3 max-w-5xl">
            {site.slogan.split(/(?<=[，,])\s*/).map((part, i) => (
              <span key={part}>
                {i > 0 && lang === "en" && " "}
                <span className="inline-block">{part}</span>
              </span>
            ))}
          </h1>
          <p className="subhead mx-auto mt-6 max-w-2xl text-muted-foreground">{site.description}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Button asChild size="lg">
              <Link href={loc("/solutions")}>{t.home.exploreSolutions}</Link>
            </Button>
            <TextLink href={loc("/products")}>{t.home.exploreChips}</TextLink>
          </div>
        </div>
        <div className="container-x mt-10 md:mt-20">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] md:aspect-[21/9]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              quality={90} sizes="(min-width: 1140px) 1140px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 重点方案：深色大区块 */}
      <section className="dark mt-16 bg-background text-foreground md:mt-32">
        <div className="container-x py-24 text-center md:py-32">
          <p className="eyebrow text-teal">{featured.title}</p>
          <h2 className="headline-hero mt-3">{featured.tagline}</h2>
          <p className="subhead mx-auto mt-6 max-w-2xl text-muted-foreground">{featured.desc}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <TextLink href={loc(`/solutions#${featured.id}`)} className="text-[#4c88ff]">
              {t.common.learnMore}
            </TextLink>
            <TextLink href={loc("/about#contact")} className="text-[#4c88ff]">
              {t.home.consultSolution}
            </TextLink>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {featured.images.slice(0, 2).map((img) => (
              <div key={img.src} className="relative aspect-[3/2] overflow-hidden rounded-[28px]">
                <Image src={img.src} alt={img.alt} fill quality={90} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 方案卡片墙 */}
      <section className="bg-muted py-3 md:py-4">
        <div className="mx-auto grid max-w-[1440px] gap-3 px-3 md:grid-cols-2 md:gap-4 md:px-4">
          {tiles.map((s, i) => {
            const wide = isWide(i);
            const img = tileImage(s);
            return (
            <article
              key={s.id}
              className={cn(
                "flex flex-col overflow-hidden rounded-[28px] bg-background text-center",
                wide && "md:col-span-2"
              )}
            >
              <div className="px-6 pt-12 md:pt-14">
                <h3 className="headline-sm">{s.title}</h3>
                <p className="mt-2 text-xl text-muted-foreground md:text-[21px]">{s.tagline}</p>
                <div className="mt-4 flex items-center justify-center gap-6">
                  <TextLink href={loc(`/solutions#${s.id}`)}>{t.common.learnMore}</TextLink>
                  <TextLink href={loc("/about#contact")}>{t.common.consult}</TextLink>
                </div>
              </div>
              <div
                className={cn(
                  "relative mt-8 w-full",
                  wide ? "aspect-[16/9] md:aspect-[5/2]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={90}
sizes={wide ? "(min-width: 1440px) 1440px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover"
                />
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* 芯片平台 */}
      <section className="dark bg-background text-foreground">
        <div className="container-x py-24 text-center md:py-32">
          <p className="eyebrow text-teal">{t.home.chipEyebrow}</p>
          <h2 className="headline mt-3">{t.home.chipTitle}</h2>
          <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
            {t.home.chipDesc}
          </p>
          <div className="mt-12 grid grid-cols-2 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-y-14">
            {chips.map((c) => (
              <Link key={c.id} href={loc(`/products#${c.id}`)} className="group flex flex-col items-center">
                <div className="grid h-36 place-items-center transition-transform md:h-48 duration-500 group-hover:-translate-y-2">
                  <ChipVisual chip={c} altSuffix={t.common.chipAlt} className="w-28 md:w-40" />
                </div>
                <div className="mt-4 text-[19px] font-semibold md:mt-6 md:text-[21px]">{c.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{c.category}</div>
              </Link>
            ))}
          </div>
          <TextLink href={loc("/products")} className="mt-12 text-[#4c88ff] md:mt-14">
            {t.home.allProducts}
          </TextLink>
        </div>
      </section>

      {/* 流程 */}
      <section className="container-x py-16 md:py-32">
        <div className="text-center">
          <h2 className="headline">{t.home.processTitle}</h2>
          <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
            {t.home.processDesc}
          </p>
        </div>
        <ol className="mt-10 grid sm:grid-cols-2 sm:gap-10 md:mt-16 md:grid-cols-5 md:gap-6">
          {t.home.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-3 border-t border-border py-5 sm:block sm:py-0 sm:pt-6"
            >
              <div className="text-brand-gradient row-span-2 text-3xl font-semibold tabular-nums sm:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-[19px] font-semibold sm:mt-4 sm:text-[21px]">{step.title}</div>
              <p className="mt-1 text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <AppDownloadSection app="vtag" compact />
      <AppDownloadSection app="vink" compact className="border-t border-border/60 !pt-0 md:!pt-4" />

      <CtaSection />
    </>
  );
}
