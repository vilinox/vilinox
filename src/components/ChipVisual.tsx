import Image from "next/image";
import type { Chip } from "@/lib/chips";
import { cn } from "@/lib/utils";

/** 芯片图；没有图片时渲染一个同风格的芯片示意 */
export default function ChipVisual({
  chip,
  className,
  altSuffix = "芯片",
}: {
  chip: Chip;
  className?: string;
  altSuffix?: string;
}) {
  if (chip.image) {
    return (
      <Image
        src={chip.image}
        alt={`${chip.name} ${altSuffix}`}
        width={220}
        height={220}
        className={cn("h-auto w-40 drop-shadow-2xl md:w-48", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${chip.name} ${altSuffix}`}
      className={cn(
        "grid aspect-square w-36 place-items-center rounded-md border border-white/15 bg-gradient-to-br from-neutral-700 to-neutral-950 text-white shadow-2xl md:w-44",
        className
      )}
    >
      <span className="text-2xl font-semibold tracking-wide text-white/90">{chip.name}</span>
    </div>
  );
}
