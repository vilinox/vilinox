import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

/** 在任意 Server Component 中读取当前语言（来自 app/[lang] 根参数） */
export async function getLang(): Promise<Locale> {
  const value = await rootLang();
  if (!hasLocale(value)) notFound();
  return value;
}
