import Link from "next/link";
import { getNavItems, getSite } from "@/lib/site";
import { getSolutions } from "@/lib/solutions";
import { getChips } from "@/lib/chips";
import { getDictionary, localizeHref } from "@/i18n";
import { getLang } from "@/i18n/server";
import Logo from "@/components/Logo";
import {
  ProtectedAddress,
  ProtectedCompany,
  ProtectedEmail,
  ProtectedPhone,
} from "@/components/ProtectedContact";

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
    <footer className="mt-auto border-t border-border bg-muted text-xs leading-5 text-muted-foreground">
      <div className="container-x py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border pb-8 lg:grid-cols-5">
          <div className="col-span-2">
            <Logo href={loc("/")} ariaLabel={`${site.name} ${nav.homeAria}`} />
            <p className="mt-4 max-w-xs">{site.description}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={loc(l.href)} className="hover:text-foreground hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 pt-5 md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-x-1.5">
            <span>Copyright © {site.copyrightYear}</span>
            <ProtectedCompany lang={lang} variant="footer" alt="" />
            <span>
              {lang === "zh" ? "。" : ". "}
              {footer.rights}
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ProtectedPhone variant="footer" alt={lang === "zh" ? "电话" : "Phone"} />
            <ProtectedEmail variant="footer" alt={lang === "zh" ? "邮箱" : "Email"} />
            <ProtectedAddress lang={lang} variant="footer" alt={lang === "zh" ? "地址" : "Address"} />
          </p>
        </div>
      </div>
    </footer>
  );
}
