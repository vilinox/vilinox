import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Factory,
  Gem,
  HeartHandshake,
  Lightbulb,
  Smartphone,
  Target,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { ProtectedEmail, ProtectedPhone } from "@/components/ProtectedContact";
import { localeAlternates } from "@/lib/seo";
import { company } from "@/lib/site";
import { getDictionary, hasLocale } from "@/i18n";
import { getLang } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: getDictionary(lang).aboutPage.title,
    alternates: localeAlternates(lang, "/about"),
  };
}

// 一站式服务的四个环节 / 价值观 的图标（文案见字典，按顺序对应）
const stageIcons = [Cpu, Code2, Smartphone, Factory];
const valueIcons = [Users, Lightbulb, HeartHandshake, Gem];

export default async function AboutPage() {
  const lang = await getLang();
  const dict = getDictionary(lang);
  const t = dict.aboutPage;
  const stages = t.stages.map((st, i) => ({ ...st, icon: stageIcons[i] }));
  const values = t.values.map((v, i) => ({ ...v, icon: valueIcons[i] }));

  // 中文页：中文为主、英文为辅；英文页反之
  const zh = lang === "zh";
  const contacts: {
    label: string;
    value: ReactNode;
    sub?: string;
  }[] = [
    {
      label: t.labelCompany,
      value: zh ? company.nameCn : company.nameEn,
      sub: zh ? company.nameEn : company.nameCn,
    },
    {
      label: t.labelAddress,
      value: zh ? company.addressCn : company.addressEn,
      sub: zh ? company.addressEn : company.addressCn,
    },
    {
      label: t.labelPhone,
      value: <ProtectedPhone variant="about" alt="" />,
    },
    {
      label: t.labelEmail,
      value: <ProtectedEmail variant="about" alt="" />,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        description={t.heroDesc}
      />

      {/* 一站式：宣言式大字 + 四个环节 */}
      <section className="dark bg-background text-foreground">
        <div className="container-x py-16 md:py-36">
          <p className="eyebrow text-teal">{t.oneStop}</p>
          <p className="headline mt-5 max-w-4xl text-balance">
            <span className="text-muted-foreground">{t.oneStopLead}</span>
            <span className="text-brand-gradient">{t.oneStopEmphasis}</span>
          </p>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-8">
            {stages.map(({ icon: Icon, ...st }, i) => (
              <li key={st.title} className="border-t border-white/15 pt-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-teal" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-[21px] font-semibold">{st.title}</h3>
                <p className="mt-2 text-muted-foreground">{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 使命 / 愿景 / 价值观：卡片拼贴 */}
      <section id="mission" className="scroll-mt-12">
        <div className="container-x py-16 md:py-32">
          <h2 className="headline text-center">{t.beliefs}</h2>

          <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-3">
            {/* 使命：大卡片 + 配图 */}
            <article className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] bg-ink md:col-span-2 md:min-h-[480px]">
              <Image
                src="/images/solutions/bt-module-pcb.jpg"
                alt={t.missionImageAlt}
                fill
                quality={90}
                sizes="(min-width: 768px) 760px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative p-6 text-white md:p-12">
                <p className="flex items-center gap-2 text-sm font-semibold text-teal">
                  <Target className="size-4" /> {t.mission}
                </p>
                <p className="headline-sm mt-3 max-w-xl">
                  {t.missionLead}
                  <wbr />
                  {t.missionTail}
                </p>
              </div>
            </article>

            {/* 愿景：深色卡片 */}
            <article className="dark flex min-h-[220px] flex-col gap-10 justify-between overflow-hidden rounded-[28px] bg-background p-8 text-foreground md:min-h-[320px] md:p-10">
              <p className="flex items-center gap-2 text-sm font-semibold text-teal">
                <Lightbulb className="size-4" /> {t.vision}
              </p>
              <p className="headline-sm">
                {t.visionLead}
                <wbr />
                <span className="text-brand-gradient">{t.visionTail}</span>
              </p>
            </article>

            {/* 价值观：通栏卡片，四项并列 */}
            <article className="rounded-[28px] bg-muted p-8 md:col-span-3 md:p-12">
              <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Gem className="size-4" /> {t.valuesTitle}
              </p>
              <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {values.map(({ icon: Icon, ...v }) => (
                  <li key={v.title}>
                    <div className="grid size-12 place-items-center rounded-2xl bg-background text-primary shadow-sm">
                      <Icon className="size-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 text-[21px] font-semibold">{v.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{v.desc}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-12 bg-muted">
        <div className="container-x py-16 md:py-32">
          <div className="text-center">
            <h2 className="headline">{t.contactTitle}</h2>
            <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
              {t.contactDesc}
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 lg:grid-cols-5">
            <dl className="space-y-8 lg:col-span-2 lg:pt-6">
              {contacts.map((c) => (
                <div key={c.label}>
                  <dt className="text-sm text-muted-foreground">{c.label}</dt>
                  <dd className="mt-1.5 text-[15px] leading-snug text-foreground">
                    {c.value}
                  </dd>
                  {c.sub && (
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {c.sub}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
            <div className="lg:col-span-3">
              <ContactForm t={dict.contactForm} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
