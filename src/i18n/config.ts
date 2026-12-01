export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

/** 默认语言（中文）不带 URL 前缀：/about；英文为 /en/about */
export const defaultLocale: Locale = "zh";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** HTML lang 属性 */
export const htmlLang: Record<Locale, string> = { zh: "zh-CN", en: "en" };

/** 给站内链接加上语言前缀，如 ("en", "/about#contact") -> "/en/about#contact" */
export function localizeHref(lang: Locale, href: string) {
  if (lang === defaultLocale || !href.startsWith("/")) return href;
  return href === "/" ? `/${lang}` : `/${lang}${href.startsWith("/#") ? href.slice(1) : href}`;
}

/** 去掉路径中的语言前缀，返回 [语言, 无前缀路径] */
export function splitLocale(pathname: string): [Locale, string] {
  const seg = pathname.split("/")[1] ?? "";
  if (hasLocale(seg)) {
    const rest = pathname.slice(seg.length + 1);
    return [seg, rest || "/"];
  }
  return [defaultLocale, pathname || "/"];
}

/** 记住用户手动选择的语言 */
export const LOCALE_COOKIE = "NEXT_LOCALE";
