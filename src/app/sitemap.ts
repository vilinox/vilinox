import type { MetadataRoute } from "next";
import { locales, defaultLocale, localizeHref } from "@/i18n/config";
import { SITE_URL } from "@/lib/site-url";

/** 静态导出必须强制静态，否则 next build 会失败 */
export const dynamic = "force-static";

const paths = ["/", "/about", "/products", "/solutions", "/download"] as const;

function withTrailingSlash(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    for (const path of paths) {
      const localized = localizeHref(lang, path);
      entries.push({
        url: withTrailingSlash(localized),
        lastModified: now,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? (lang === defaultLocale ? 1 : 0.9) : 0.8,
      });
    }
  }

  return entries;
}
