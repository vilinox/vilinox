"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Dictionary } from "@/i18n/dictionaries/zh";

type GalleryImage = { src: string; alt: string };
type Labels = Dictionary["gallery"];

function ArrowButton({
  dir,
  onClick,
  className,
  t,
}: {
  dir: "prev" | "next";
  t: Labels;
  onClick: () => void;
  className?: string;
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? t.prev : t.next}
      className={cn(
        "absolute top-1/2 z-10 grid -translate-y-1/2 cursor-pointer place-items-center rounded-full shadow-md backdrop-blur transition",
        dir === "prev" ? "left-3" : "right-3",
        className
      )}
    >
      <Icon className="size-5" />
    </button>
  );
}

export default function ImageGallery({
  images,
  priority = false,
  t,
}: {
  images: GalleryImage[];
  t: Labels;
  priority?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef<number | null>(null);
  const multiple = images.length > 1;
  const current = images[active];

  const go = (delta: number) => setActive((i) => (i + delta + images.length) % images.length);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (multiple && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  return (
    <div className="flex flex-col gap-3">
      {/* 主图：点击打开大图查看 */}
      <div
        className="group relative aspect-[3/2] overflow-hidden rounded-[28px] bg-muted"
        {...swipe}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${t.view}${current.alt}`}
          className="absolute inset-0 cursor-zoom-in outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            priority={priority}
            quality={90} sizes="(min-width: 1024px) 900px, 100vw"
            className="animate-in object-cover fade-in duration-300 group-hover:scale-[1.02] transition-transform"
          />
        </button>

        <span className="pointer-events-none absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>

        {multiple && (
          <>
            <ArrowButton
              t={t}
              dir="prev"
              onClick={() => go(-1)}
              className="size-10 bg-background/80 text-foreground hover:bg-background md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            />
            <ArrowButton
              t={t}
              dir="next"
              onClick={() => go(1)}
              className="size-10 bg-background/80 text-foreground hover:bg-background md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            />
            <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/50 px-2.5 py-0.5 text-xs text-white tabular-nums">
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* 缩略图 */}
      {multiple && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${t.switchTo}${img.alt}`}
              aria-pressed={i === active}
              className={cn(
                "relative aspect-[3/2] cursor-pointer overflow-hidden rounded-2xl border-2 transition",
                i === active ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img.src} alt={img.alt} fill sizes="150px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* 大图查看（灯箱） */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-black/90"
          className="flex h-[100dvh] max-w-none flex-col gap-0 rounded-none border-0 bg-transparent p-0 shadow-none sm:max-w-none"
          onKeyDown={(e) => {
            if (!multiple) return;
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <DialogTitle className="sr-only">{current.alt}</DialogTitle>
          <DialogDescription className="sr-only">
            {t.hint.replace("{i}", String(active + 1)).replace("{n}", String(images.length))}
          </DialogDescription>

          <div className="flex items-center justify-between px-4 py-3 text-white">
            <span className="text-sm">
              {current.alt}
              {multiple && (
                <span className="ml-3 text-white/60 tabular-nums">
                  {active + 1} / {images.length}
                </span>
              )}
            </span>
            <DialogClose
              aria-label={t.close}
              className="grid size-10 cursor-pointer place-items-center rounded-full text-white transition hover:bg-white/10"
            >
              <XIcon className="size-6" />
            </DialogClose>
          </div>

          <div className="relative min-h-0 flex-1" {...swipe}>
            <DialogClose asChild>
              <button type="button" aria-label={t.close} className="absolute inset-0 cursor-zoom-out" tabIndex={-1} />
            </DialogClose>
            <div className="pointer-events-none absolute inset-4 md:inset-x-20">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                quality={90} sizes="100vw"
                className="animate-in object-contain fade-in zoom-in-95 duration-300"
              />
            </div>
            {multiple && (
              <>
                <ArrowButton
              t={t}
                  dir="prev"
                  onClick={() => go(-1)}
                  className="size-12 bg-white/10 text-white hover:bg-white/25 md:left-6"
                />
                <ArrowButton
              t={t}
                  dir="next"
                  onClick={() => go(1)}
                  className="size-12 bg-white/10 text-white hover:bg-white/25 md:right-6"
                />
              </>
            )}
          </div>

          {multiple && (
            <div className="flex justify-center gap-2 px-4 py-4">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${t.switchTo}${img.alt}`}
                  aria-pressed={i === active}
                  className={cn(
                    "relative aspect-[3/2] w-16 cursor-pointer overflow-hidden rounded-md border-2 transition sm:w-24",
                    i === active ? "border-white" : "border-transparent opacity-50 hover:opacity-100"
                  )}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
