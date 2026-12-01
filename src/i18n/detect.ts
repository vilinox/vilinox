import { LOCALE_COOKIE, hasLocale, type Locale } from "./config";

/** 视为中文地区的国家/地区代码（ISO 3166-1） */
const CHINESE_REGIONS = new Set(["CN", "TW", "HK", "MO"]);

/**
 * CDN / 托管平台注入的访客国家请求头（按顺序读取第一个存在的）。
 * - Vercel: x-vercel-ip-country
 * - Cloudflare: cf-ipcountry
 * - AWS CloudFront: cloudfront-viewer-country
 * - 自建 Nginx（GeoIP 模块）可自行设置 x-country-code
 */
const COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-country-code",
];

/** 搜索引擎与链接预览爬虫：不做自动跳转，保证中英文页面都能被正常收录 */
const BOT_UA =
  /bot|crawl|spider|slurp|bingpreview|mediapartners|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|lighthouse|headless/i;

export type DetectSource = "cookie" | "accept-language" | "ip" | "default";

/** 解析 Accept-Language，按 q 值从高到低返回语言标签（小写） */
export function parseAcceptLanguage(header: string | null): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      const weight = q ? Number(q.trim().slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), weight: Number.isNaN(weight) ? 0 : weight, index };
    })
    .filter((l) => l.tag && l.tag !== "*" && l.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index)
    .map((l) => l.tag);
}

/**
 * 根据浏览器语言选择：按偏好顺序找到第一个中文或英文；
 * 都没有（如只接受日语、法语）则视为“非中文”，返回英文。
 * 请求中没有 Accept-Language 时返回 null，交给 IP 判断。
 */
export function localeFromAcceptLanguage(header: string | null): Locale | null {
  const langs = parseAcceptLanguage(header);
  if (langs.length === 0) return null;
  for (const tag of langs) {
    if (tag === "zh" || tag.startsWith("zh-")) return "zh";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return "en";
}

/** 根据 IP 所在国家/地区选择；拿不到国家信息时返回 null */
export function localeFromCountry(headers: Headers): Locale | null {
  for (const name of COUNTRY_HEADERS) {
    const country = headers.get(name)?.trim().toUpperCase();
    // XX 为 Cloudflare 的“未知地区”标记
    if (country && /^[A-Z]{2}$/.test(country) && country !== "XX") {
      return CHINESE_REGIONS.has(country) ? "zh" : "en";
    }
  }
  return null;
}

export const isBot = (userAgent: string | null) => !!userAgent && BOT_UA.test(userAgent);

/**
 * 决定访客语言。优先级：
 * 1. 手动切换记录（cookie）
 * 2. 浏览器语言（Accept-Language）
 * 3. IP 所在地
 * 4. 默认中文
 */
export function detectLocale(request: {
  headers: Headers;
  cookies: { get(name: string): { value: string } | undefined };
}): { locale: Locale; source: DetectSource } {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return { locale: saved, source: "cookie" };

  const byLanguage = localeFromAcceptLanguage(request.headers.get("accept-language"));
  if (byLanguage) return { locale: byLanguage, source: "accept-language" };

  const byIp = localeFromCountry(request.headers);
  if (byIp) return { locale: byIp, source: "ip" };

  return { locale: "zh", source: "default" };
}
