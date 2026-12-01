import { cn } from "@/lib/utils";

type Variant = "footer" | "about" | "form";

const phoneSrc: Record<Variant, string> = {
  footer: "/images/contact/phone.svg",
  about: "/images/contact/phone-lg.svg",
  form: "/images/contact/phone.svg",
};

const emailSrc: Record<Variant, string> = {
  footer: "/images/contact/email.svg",
  about: "/images/contact/email-lg.svg",
  form: "/images/contact/email-primary.svg",
};

const phoneSize: Record<Variant, { width: number; height: number }> = {
  footer: { width: 88, height: 20 },
  about: { width: 148, height: 29 },
  form: { width: 88, height: 20 },
};

const emailSize: Record<Variant, { width: number; height: number }> = {
  footer: { width: 119, height: 20 },
  about: { width: 203, height: 29 },
  form: { width: 138, height: 22 },
};

type Props = {
  className?: string;
  /** 无障碍说明，勿写入真实号码/邮箱 */
  alt?: string;
  variant?: Variant;
};

/**
 * 联系方式以路径描边 SVG 展示，HTML / 源码中无明文，降低爬虫抓取概率。
 */
export function ProtectedPhone({ className, alt = "", variant = "footer" }: Props) {
  const size = phoneSize[variant];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 故意用静态 SVG，避免优化链路改写资源
    <img
      src={phoneSrc[variant]}
      alt={alt}
      width={size.width}
      height={size.height}
      className={cn("inline-block h-[1.05em] w-auto align-middle", className)}
      draggable={false}
      decoding="async"
    />
  );
}

export function ProtectedEmail({ className, alt = "", variant = "footer" }: Props) {
  const size = emailSize[variant];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 故意用静态 SVG，避免优化链路改写资源
    <img
      src={emailSrc[variant]}
      alt={alt}
      width={size.width}
      height={size.height}
      className={cn("inline-block h-[1.05em] w-auto align-middle", className)}
      draggable={false}
      decoding="async"
    />
  );
}
