import { getDictionary, localizeHref, type Locale } from "@/i18n";
import { getChips } from "@/lib/chips";
import { getSolutions } from "@/lib/solutions";

export type MenuLink = { href: string; label: string };
export type MenuColumn = { title: string; links: MenuLink[]; primary?: boolean };
export type MenuItem = { href: string; label: string; columns?: MenuColumn[] };

/** 顶部导航：带 columns 的项在悬停时展开苹果风格的下拉面板（href 均已带语言前缀） */
export function getMenu(lang: Locale): MenuItem[] {
  const { nav, menu: m } = getDictionary(lang);
  const chips = getChips(lang);
  const solutions = getSolutions(lang);

  const items: MenuItem[] = [
    { href: "/", label: nav.home },
    {
      href: "/solutions",
      label: nav.solutions,
      columns: [
        {
          title: m.browseSolutions,
          primary: true,
          links: solutions.map((s) => ({ href: `/solutions#${s.id}`, label: s.title })),
        },
        {
          title: m.byChip,
          links: chips.map((c) => ({ href: `/products#${c.id}`, label: c.name })),
        },
        {
          title: m.cooperation,
          links: [
            { href: "/solutions", label: m.allSolutions },
            { href: "/about#contact", label: m.consult },
            { href: "/about#contact", label: m.custom },
          ],
        },
      ],
    },
    {
      href: "/products",
      label: nav.products,
      columns: [
        {
          title: m.chipPlatforms,
          primary: true,
          links: chips.map((c) => ({ href: `/products#${c.id}`, label: c.name })),
        },
        {
          title: m.chipTypes,
          links: Array.from(new Set(chips.map((c) => c.category))).map((cat) => ({
            href: `/products#${chips.find((c) => c.category === cat)!.id}`,
            label: cat,
          })),
        },
        {
          title: m.support,
          links: [
            { href: "/products", label: m.allProducts },
            { href: "/about#contact", label: m.datasheet },
            { href: "/about#contact", label: m.chipConsult },
          ],
        },
      ],
    },
    { href: "/download", label: nav.download },
    {
      href: "/about",
      label: nav.about,
      columns: [
        {
          title: m.aboutVilinox,
          primary: true,
          links: [
            { href: "/about", label: m.companyIntro },
            { href: "/about#mission", label: m.mission },
            { href: "/about#contact", label: nav.contact },
          ],
        },
        {
          title: m.contactInfo,
          links: [
            { href: "/download", label: nav.download },
            { href: "/about#contact", label: m.message },
            { href: "/about#contact", label: m.business },
          ],
        },
      ],
    },
  ];

  const loc = (href: string) => localizeHref(lang, href);
  return items.map((item) => ({
    ...item,
    href: loc(item.href),
    columns: item.columns?.map((col) => ({
      ...col,
      links: col.links.map((l) => ({ ...l, href: loc(l.href) })),
    })),
  }));
}
