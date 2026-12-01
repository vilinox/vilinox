import Link from "next/link";
import { cn } from "@/lib/utils";

/** 折叠 V 标志：左片亮蓝、右片青绿，交叠处深蓝 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 84"
      className={cn("h-7 w-auto", className)}
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="0,0 32,0 60.5,84 39.5,84" fill="#3370FF" />
      <polygon points="68,0 100,0 60.5,84 39.5,84" fill="#00D6B9" />
      <polygon points="50,53.05 60.5,84 39.5,84" fill="#133C9A" />
    </svg>
  );
}

/** VILINOX 字标：字母随文字色（适配深色模式），O 为蓝色圆环 */
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="25 23 289 44"
      className={cn("h-4 w-auto", className)}
      role="img"
      aria-label="VILINOX"
    >
      <path
        d="M36.36 66 25.2 24h7.44l9.48 37.38h.84L52.5 24h7.44L48.72 66Z M75.22 66V24h7.26v42Z M100.76 66V24h7.26v35.46h19.68V66Z M143.34 66V24h7.26v42Z M168.88 66V24h13.8l9.9 37.14h.96V24h7.14v42h-13.74l-9.9-37.14h-1.02V66Z M278.26 66l12.66-21.18L278.44 24h8.22l8.94 15.72h1.02L305.5 24h8.28L301.3 44.82 313.9 66h-8.22l-9.06-16.08h-1.02L286.54 66Z"
        fill="currentColor"
      />
      <g transform="translate(214.82 19) scale(0.52)">
        <path
          d="M82.8 41.2 A34 34 0 1 1 58.8 17.2"
          stroke="#3370FF"
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="74" cy="26" r="8" fill="#3370FF" />
      </g>
    </svg>
  );
}

export default function Logo({
  className,
  showTagline = true,
  size = "md",
  href = "/",
  ariaLabel = "Vilinox 首页",
}: {
  className?: string;
  href?: string;
  ariaLabel?: string;
  showTagline?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn("flex items-center gap-2.5 text-foreground", className)}
    >
      <LogoMark className={size === "sm" ? "h-5" : "h-7"} />
      <span className="flex flex-col leading-none">
        <LogoWordmark className={size === "sm" ? "h-3.5" : "h-4"} />
        {showTagline && (
          <span className="mt-1 text-[0.5rem] font-medium tracking-[0.42em] text-muted-foreground">
            TECHNOLOGY
          </span>
        )}
      </span>
    </Link>
  );
}
