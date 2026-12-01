import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

type Size = { width: number; height: number };

type PhoneVariant = "footer" | "about" | "form";
type EmailVariant = PhoneVariant;
type TextVariant = "about" | "aboutSub" | "footer";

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

const companySrc: Record<Locale, Record<TextVariant, string>> = {
  zh: {
    about: "/images/contact/company-cn-lg.svg",
    aboutSub: "/images/contact/company-cn-sub.svg",
    footer: "/images/contact/company-cn-footer.svg",
  },
  en: {
    about: "/images/contact/company-en-lg.svg",
    aboutSub: "/images/contact/company-en-sub.svg",
    footer: "/images/contact/company-en-footer.svg",
  },
};

const companySize: Record<Locale, Record<TextVariant, Size>> = {
  zh: {
    about: { width: 258, height: 33 },
    aboutSub: { width: 174, height: 24 },
    footer: { width: 162, height: 23 },
  },
  en: {
    about: { width: 368, height: 33 },
    aboutSub: { width: 247, height: 24 },
    footer: { width: 230, height: 23 },
  },
};

const addressSrc: Record<Locale, Record<TextVariant, string>> = {
  zh: {
    about: "/images/contact/address-cn-lg.svg",
    aboutSub: "/images/contact/address-cn-sub.svg",
    footer: "/images/contact/address-cn-footer.svg",
  },
  en: {
    about: "/images/contact/address-en-lg.svg",
    aboutSub: "/images/contact/address-en-sub.svg",
    footer: "/images/contact/address-en-footer.svg",
  },
};

const addressSize: Record<Locale, Record<TextVariant, Size>> = {
  zh: {
    about: { width: 435, height: 60 },
    aboutSub: { width: 432, height: 24 },
    footer: { width: 383, height: 39 },
  },
  en: {
    about: { width: 426, height: 140 },
    aboutSub: { width: 433, height: 60 },
    footer: { width: 364, height: 73 },
  },
};

type ImgProps = {
  className?: string;
  /** 无障碍说明，勿写入真实公司名 / 地址 / 号码 / 邮箱 */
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

/** 公司名 */
export function ProtectedCompany({
  lang,
  className,
  alt = "",
  variant = "about",
}: ImgProps & { lang: Locale; variant?: TextVariant }) {
  return (
    <ContactImg
      src={companySrc[lang][variant]}
      size={companySize[lang][variant]}
      className={className}
      alt={alt}
    />
  );
}

/** 地址 */
export function ProtectedAddress({
  lang,
  className,
  alt = "",
  variant = "about",
}: ImgProps & { lang: Locale; variant?: TextVariant }) {
  return (
    <ContactImg
      src={addressSrc[lang][variant]}
      size={addressSize[lang][variant]}
      className={className}
      alt={alt}
    />
  );
}
