import type { Metadata } from "next";
import { defaultLocale, htmlLang, locales, localizeHref, type Locale } from "@/i18n/config";
import { SITE_URL } from "@/lib/site-url";

/** 与 trailingSlash: true 对齐的站点内路径（用于 canonical / hreflang） */
export function withTrailingSlash(path: string) {
  if (!path || path === "/") return "/";
  const [pathname, hash = ""] = path.split("#");
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** 拼出绝对 URL */
export function absoluteUrl(path: string) {
  const slashPath = withTrailingSlash(path);
  return new URL(slashPath, SITE_URL).toString();
}

/**
 * 某条路径在各语言下的 canonical + hreflang。
 * path 为无语言前缀路径，如 "/"、"/about"。
 */
export function localeAlternates(lang: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[htmlLang[l]] = absoluteUrl(localizeHref(l, path));
  }
  // 默认语言（中文无前缀）作为 x-default
  languages["x-default"] = absoluteUrl(localizeHref(defaultLocale, path));

  return {
    canonical: absoluteUrl(localizeHref(lang, path)),
    languages,
  };
}
