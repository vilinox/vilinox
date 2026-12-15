import Image from "next/image";
import { getDictionary } from "@/i18n";
import { getLang } from "@/i18n/server";
import { appDownloads, type AppId } from "@/lib/app-download";
import { cn } from "@/lib/utils";

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M16.7 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.7-.4 6.6 1.1 8.8.7 1 1.6 2.2 2.8 2.1 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-.1 2.9-2.1.7-.9 1-1.9 1-1.9s-1.9-.7-1.9-3.3zm-1.8-5.3c.6-.8 1-1.8.9-2.9-0.9 0-1.9.6-2.5 1.3-.6.7-1.1 1.8-.9 2.8 1 .1 1.9-.5 2.5-1.2z" />
    </svg>
  );
}

function AndroidGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.6 9.5c-.4 0-.7.3-.7.7v4.7c0 .4.3.7.7.7s.7-.3.7-.7v-4.7c0-.4-.3-.7-.7-.7zm-11.2 0c-.4 0-.7.3-.7.7v4.7c0 .4.3.7.7.7s.7-.3.7-.7v-4.7c0-.4-.3-.7-.7-.7zm11.5-1.6L19.4 6c.1-.2 0-.4-.1-.5-.2-.1-.4 0-.5.1l-1.6 1.8A7.7 7.7 0 0 0 12 6.3c-1.9 0-3.6.7-5.1 1.1L5.3 5.6c-.1-.1-.3-.2-.5-.1-.2.1-.3.3-.1.5l1.5 1.9C3.8 9.2 2.7 11.1 2.7 13.3v.6h18.6v-.6c0-2.2-1.1-4.1-3.4-5.4zM8.2 11.1a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4zm7.6 0a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4zM4.1 14.7c0 3.3 2.7 5.2 7.9 5.2s7.9-1.9 7.9-5.2v-.1H4.1v.1z" />
    </svg>
  );
}

type Props = {
  app: AppId;
  /** 首页嵌入时可去掉过大留白 */
  compact?: boolean;
  /** 独立下载页已有总标题时可隐藏本区大标题 */
  showIntro?: boolean;
  className?: string;
};

export default async function AppDownloadSection({
  app,
  compact = false,
  showIntro = true,
  className,
}: Props) {
  const lang = await getLang();
  const { appDownload: t } = getDictionary(lang);
  const meta = t.apps[app];
  const downloads = appDownloads[app];
  const headingId = `${app}-download-heading`;

  const platforms = [
    {
      key: "ios" as const,
      href: downloads.ios.href,
      qr: downloads.ios.qr,
      title: t.iosTitle,
      subtitle: t.iosSubtitle,
      cta: t.iosCta,
      Icon: AppleGlyph,
    },
    {
      key: "android" as const,
      href: downloads.android.href,
      qr: downloads.android.qr,
      title: t.androidTitle,
      subtitle: t.androidSubtitle,
      cta: t.androidCta,
      Icon: AndroidGlyph,
    },
  ];

  return (
    <section
      id={downloads.anchor}
      className={cn("scroll-mt-16 bg-muted", className)}
      aria-labelledby={headingId}
    >
      <div
        className={cn(
          "container-x text-center",
          compact ? "py-12 md:py-20" : "py-14 md:py-24",
        )}
      >
        {showIntro ? (
          <>
            <p className="eyebrow text-primary">{meta.eyebrow}</p>
            <h2 id={headingId} className="headline mt-3">
              {meta.title}
            </h2>
            <p className="subhead mx-auto mt-5 max-w-2xl text-muted-foreground">
              {meta.description}
            </p>
          </>
        ) : (
          <h2 id={headingId} className="sr-only">
            {meta.title}
          </h2>
        )}

        <div
          className={cn(
            "mx-auto grid max-w-lg gap-4 sm:max-w-[36rem] sm:grid-cols-2 sm:gap-5 md:gap-6",
            showIntro ? "mt-10 md:mt-14" : "mt-2 md:mt-4",
          )}
        >
          {platforms.map(({ key, href, qr, title, subtitle, cta, Icon }) => (
            <article
              key={key}
              className="flex flex-col rounded-[24px] bg-background px-5 py-6 text-foreground shadow-sm ring-1 ring-black/[0.04] sm:rounded-[28px] sm:px-6 sm:py-8 md:px-8 md:py-10"
            >
              <div className="mx-auto hidden w-[10rem] overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-border/70 sm:block md:w-[10.5rem]">
                <Image
                  src={qr}
                  alt={meta.qrAlt.replace("{platform}", title)}
                  width={960}
                  height={960}
                  className="h-auto w-full"
                />
              </div>

              <div className="flex flex-1 flex-col items-center text-center sm:mt-6">
                <div className="flex items-center justify-center gap-2">
                  <Icon className="size-5 opacity-90" />
                  <span className="text-[17px] font-semibold tracking-tight">{title}</span>
                </div>
                <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{subtitle}</p>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] sm:mt-6"
                >
                  {cta}
                </a>

                <div className="mt-5 w-[7.25rem] overflow-hidden rounded-xl bg-white p-2 ring-1 ring-border/70 sm:hidden">
                  <Image
                    src={qr}
                    alt={meta.qrAlt.replace("{platform}", title)}
                    width={960}
                    height={960}
                    className="h-auto w-full"
                  />
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground sm:hidden">{t.mobileQrHint}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-[13px] leading-relaxed text-muted-foreground md:mt-10">
          {meta.note}
          {downloads.privacyHref ? (
            <>
              {" "}
              <a
                href={downloads.privacyHref}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {t.privacyLink}
              </a>
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
