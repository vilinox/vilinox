import { cn } from "@/lib/utils";

type Size = { width: number; height: number };

type PhoneVariant = "footer" | "about" | "form";
type EmailVariant = PhoneVariant;

const phoneSrc: Record<PhoneVariant, string> = {
  footer: "/images/contact/phone.svg",
  about: "/images/contact/phone-lg.svg",
  form: "/images/contact/phone.svg",
};

const emailSrc: Record<EmailVariant, string> = {
  footer: "/images/contact/email.svg",
  about: "/images/contact/email-lg.svg",
  form: "/images/contact/email-primary.svg",
};

/** 与 public/images/contact 中 SVG 的 width/height 一致（内部已按 3x 描边） */
const phoneSize: Record<PhoneVariant, Size> = {
  footer: { width: 106, height: 25 },
  about: { width: 146, height: 33 },
  form: { width: 106, height: 25 },
};

const emailSize: Record<EmailVariant, Size> = {
  footer: { width: 144, height: 25 },
  about: { width: 199, height: 33 },
  form: { width: 144, height: 25 },
};

type ImgProps = {
  className?: string;
  /** 无障碍说明，勿写入真实号码 / 邮箱 */
  alt?: string;
};

function ContactImg({
  src,
  size,
  className,
  alt = "",
}: ImgProps & { src: string; size: Size }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 故意用静态路径 SVG，避免优化链路改写资源
    <img
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      className={cn(
        "inline-block max-w-full h-auto w-auto align-middle [image-rendering:-webkit-optimize-contrast]",
        className,
      )}
      draggable={false}
      decoding="async"
    />
  );
}

/** 电话：路径描边 SVG（3x 描边，显示尺寸见 phoneSize） */
export function ProtectedPhone({
  className,
  alt = "",
  variant = "footer",
}: ImgProps & { variant?: PhoneVariant }) {
  return (
    <ContactImg
      src={phoneSrc[variant]}
      size={phoneSize[variant]}
      className={className}
      alt={alt}
    />
  );
}

/** 邮箱：路径描边 SVG */
export function ProtectedEmail({
  className,
  alt = "",
  variant = "footer",
}: ImgProps & { variant?: EmailVariant }) {
  return (
    <ContactImg
      src={emailSrc[variant]}
      size={emailSize[variant]}
      className={className}
      alt={alt}
    />
  );
}
