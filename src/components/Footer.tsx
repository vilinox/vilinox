import Link from "next/link";
import { getNavItems, getSite } from "@/lib/site";
import { getSolutions } from "@/lib/solutions";
import { getChips } from "@/lib/chips";
import { getDictionary, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";
import Logo from "@/components/Logo";
import { ProtectedEmail, ProtectedPhone } from "@/components/ProtectedContact";

export default async function Footer() {
  const lang = await getLang();
  const { footer, nav } = getDictionary(lang);
  const site = getSite(lang);
  const loc = (href: string) => localizeHref(lang, href);

  const columns = [
    {
      title: footer.solutions,
      links: getSolutions(lang).map((s) => ({ href: `/solutions#${s.id}`, label: s.title })),
    },
    {
      title: footer.products,
      links: getChips(lang).map((c) => ({ href: `/products#${c.id}`, label: c.name })),
    },
    {
      title: footer.about,
      links: getNavItems(lang),
    },
  ];

  return (
    <footer className="mt-auto border-t border-border bg-muted text-muted-foreground">
      <div className="container-x py-12 md:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border/80 pb-10 lg:grid-cols-5">
          <div className="col-span-2">
            <Logo href={loc("/")} ariaLabel={`${site.name} ${nav.homeAria}`} />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed">{site.description}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-semibold tracking-wide text-foreground">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] leading-5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={loc(l.href)}
                      className="transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 联系行：电话 / 邮箱保持 SVG；公司地址还原文字 */}
        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <ProtectedPhone variant="footer" alt={lang === "zh" ? "电话" : "Phone"} />
            <span
              aria-hidden
              className="hidden h-3 w-px bg-border sm:inline-block"
            />
            <ProtectedEmail variant="footer" alt={lang === "zh" ? "邮箱" : "Email"} />
          </div>
          <p className="max-w-xl text-[12px] leading-relaxed tracking-[0.01em] sm:text-right">
            {site.address}
          </p>
        </div>

        {/* 合规行：版权 + ICP，留白与字重对齐苹果系页脚气质 */}
        <div className="mt-7 flex flex-col gap-2.5 border-t border-border/80 pt-5 text-[11px] leading-5 tracking-[0.01em] sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="text-muted-foreground/90">
              Copyright © {site.copyrightYear}
            </span>{" "}
            <span className="text-foreground/80">{site.fullName}</span>
            <span className="text-muted-foreground/90">
              {lang === "zh" ? "。" : ". "}
              {footer.rights}
            </span>
          </p>
          <a
            href={site.icpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-muted-foreground/90 transition-colors hover:text-foreground"
            aria-label={`${footer.icpLabel} ${site.icp}`}
          >
            {site.icp}
          </a>
        </div>
      </div>
    </footer>
  );
}
