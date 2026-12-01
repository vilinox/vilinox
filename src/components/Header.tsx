"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Globe, Menu } from "lucide-react";
import type { MenuItem } from "@/lib/menu";
import { LOCALE_COOKIE, localizeHref, splitLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/zh";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const OPEN_DELAY = 120; // 鼠标划过时避免误触
const CLOSE_DELAY = 180;

function MegaMenuContent({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) {
  return (
    <div className="container-x flex flex-wrap gap-x-16 gap-y-8 pt-8 pb-14">
      {item.columns!.map((col, ci) => (
        <div
          key={col.title}
          className="animate-in fade-in slide-in-from-top-1 fill-mode-both duration-300"
          style={{ animationDelay: `${60 + ci * 40}ms` }}
        >
          <p className="text-xs text-muted-foreground">{col.title}</p>
          <ul className={cn("mt-3", col.primary ? "space-y-2" : "space-y-2.5")}>
            {col.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className={cn(
                    "transition-colors hover:text-primary",
                    col.primary
                      ? "text-2xl leading-tight font-semibold"
                      : "text-xs font-semibold text-foreground/80"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** 切换到另一种语言的同一页面，并记住选择 */
function LanguageSwitch({
  lang,
  t,
  className,
}: {
  lang: Locale;
  t: Dictionary["nav"];
  className?: string;
}) {
  const pathname = usePathname();
  const target: Locale = lang === "zh" ? "en" : "zh";
  const href = localizeHref(target, splitLocale(pathname)[1]);
  return (
    <Link
      href={href}
      // 不预取：预取发生在写入 cookie 之前，会拿到按自动检测结果跳转的旧响应
      prefetch={false}
      hrefLang={target === "zh" ? "zh-CN" : "en"}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      onClick={(e) => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
        // 保留当前锚点
        if (window.location.hash) {
          e.preventDefault();
          window.location.assign(href + window.location.hash);
        }
      }}
      className={cn(
        "inline-flex items-center gap-1 text-[13px] text-foreground/70 transition-colors hover:text-foreground",
        className
      )}
    >
      <Globe className="size-3.5" />
      {t.languageShort}
    </Link>
  );
}

export default function Header({
  lang,
  menu,
  t,
}: {
  lang: Locale;
  menu: MenuItem[];
  t: Dictionary["nav"];
}) {
  const pathname = usePathname();
  const homeHref = localizeHref(lang, "/");
  const logo = <Logo showTagline={false} size="sm" href={homeHref} ariaLabel={`Vilinox ${t.homeAria}`} />;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  // 收起动画期间保留上一次的内容
  const [shown, setShown] = useState<string | null>(null);
  const [measured, setMeasured] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const isActive = (href: string) =>
    href === homeHref ? pathname === homeHref : pathname.startsWith(href);

  const schedule = (next: string | null, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setActive(next);
      if (next) setShown(next);
    }, delay);
  };

  const openNow = (key: string | null) => {
    clearTimeout(timer.current);
    setActive(key);
    if (key) setShown(key);
  };

  const close = () => openNow(null);

  // 测量面板内容高度，实现平滑展开/切换（ResizeObserver 首次回调即给出初始高度）
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setMeasured(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown]);

  // Esc 关闭
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      clearTimeout(timer.current);
      setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer.current);
    };
  }, []);

  const height = active ? measured : 0;

  const shownItem = menu.find((m) => m.href === shown && m.columns);
  const open = active !== null;

  return (
    <>
      <header
        className="sticky top-0 z-50"
        onMouseLeave={() => schedule(null, CLOSE_DELAY)}
      >
        <div
          className={cn(
            "relative z-10 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300",
            open ? "border-transparent bg-white" : "border-black/5 bg-white/80"
          )}
        >
          <div className="container-x flex h-12 items-center justify-between">
            {logo}

            <nav className="hidden h-full items-center gap-9 md:flex" aria-label={t.mainNav}>
              {menu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() =>
                    item.columns ? schedule(item.href, active ? 0 : OPEN_DELAY) : schedule(null, CLOSE_DELAY)
                  }
                  onFocus={() => (item.columns ? openNow(item.href) : close())}
                  onClick={close}
                  aria-haspopup={item.columns ? "true" : undefined}
                  aria-expanded={item.columns ? active === item.href : undefined}
                  className={cn(
                    "flex h-full items-center text-[13px] transition-colors",
                    isActive(item.href) || active === item.href
                      ? "text-foreground"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                asChild
                size="sm"
                className="h-7 px-3.5 text-xs"
                onMouseEnter={() => schedule(null, CLOSE_DELAY)}
              >
                <Link href={localizeHref(lang, "/about#contact")} onFocus={close}>
                  {t.contact}
                </Link>
              </Button>
              <LanguageSwitch
                lang={lang}
                t={t}
                className="-ml-3 h-full"
              />
            </nav>

            <div className="-mr-2 flex items-center gap-1 md:hidden">
            <LanguageSwitch lang={lang} t={t} className="px-2" />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={t.openMenu}>
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" closeLabel={t.close} className="max-h-[100dvh] overflow-y-auto pb-10">
                <SheetHeader className="px-5">
                  <SheetTitle asChild>
                    <div>{logo}</div>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-6 px-5">
                  {menu.map((item) => (
                    <div key={item.href}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "text-[28px] font-semibold tracking-tight",
                            isActive(item.href) ? "text-foreground" : "text-foreground/60"
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                      {item.columns?.[0] && (
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                          {item.columns[0].links.map((l) => (
                            <SheetClose asChild key={l.label}>
                              <Link href={l.href} className="text-sm text-muted-foreground">
                                {l.label}
                              </Link>
                            </SheetClose>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            </div>
          </div>
        </div>

        {/* 苹果风格下拉面板 */}
        <div
          className="absolute inset-x-0 top-full hidden overflow-hidden bg-white shadow-[0_30px_40px_-30px_rgb(0_0_0/0.15)] transition-[height] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:block"
          style={{ height }}
          aria-hidden={!open}
          onTransitionEnd={(e) => e.target === e.currentTarget && !active && setShown(null)}
        >
          {shownItem && (
            <div ref={contentRef} key={shownItem.href} className={cn(!open && "pointer-events-none")}>
              <MegaMenuContent item={shownItem} onNavigate={close} />
            </div>
          )}
        </div>
      </header>

      {/* 背景模糊遮罩 */}
      <div
        aria-hidden
        onMouseEnter={() => schedule(null, 0)}
        className={cn(
          "fixed inset-0 z-40 hidden bg-black/20 backdrop-blur-md transition-opacity duration-300 md:block",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
    </>
  );
}
