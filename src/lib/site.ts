import { getDictionary, type Locale } from "@/i18n";

const base = {
  name: "Vilinox",
  // 公司名 / 地址 / 邮箱 / 手机号以 SVG 展示，见 public/images/contact/
  copyrightYear: 2026,
};

export const getSite = (lang: Locale) => ({ ...base, ...getDictionary(lang).site });

export const getNavItems = (lang: Locale) => {
  const { nav } = getDictionary(lang);
  return [
    { href: "/", label: nav.home },
    { href: "/solutions", label: nav.solutions },
    { href: "/products", label: nav.products },
    { href: "/about", label: nav.about },
  ];
};
