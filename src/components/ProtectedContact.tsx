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

const phoneSize: Record<PhoneVariant, Size> = {
  footer: { width: 84, height: 19 },
  about: { width: 144, height: 30 },
  form: { width: 84, height: 19 },
};

const emailSize: Record<EmailVariant, Size> = {
  footer: { width: 114, height: 19 },
  about: { width: 196, height: 30 },
  form: { width: 132, height: 21 },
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
    about: { width: 256, height: 30 },
    aboutSub: { width: 172, height: 21 },
    footer: { width: 148, height: 19 },
  },
  en: {
    about: { width: 365, height: 30 },
    aboutSub: { width: 245, height: 21 },
    footer: { width: 210, height: 19 },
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
    about: { width: 411, height: 56 },
    aboutSub: { width: 419, height: 39 },
    footer: { width: 359, height: 34 },
  },
  en: {
    about: { width: 412, height: 135 },
    aboutSub: { width: 389, height: 74 },
    footer: { width: 334, height: 64 },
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
      className={cn("inline-block max-w-full h-auto align-middle", className)}
      draggable={false}
      decoding="async"
    />
  );
}

/** 页脚随正文字号缩放；关于页 / 表单用 SVG 固有尺寸（与公司名一致约 21px） */
function phoneEmailClass(variant: PhoneVariant, className?: string) {
  return cn(variant === "footer" ? "h-[1.05em] w-auto" : "h-auto w-auto", className);
}

/** 电话：路径描边 SVG */
export function ProtectedPhone({
  className,
  alt = "",
  variant = "footer",
}: ImgProps & { variant?: PhoneVariant }) {
  return (
    <ContactImg
      src={phoneSrc[variant]}
      size={phoneSize[variant]}
      className={phoneEmailClass(variant, className)}
      alt={alt}
    />
  );
}

/** 邮箱：路径描边 SVG（contact@…） */
export function ProtectedEmail({
  className,
  alt = "",
  variant = "footer",
}: ImgProps & { variant?: EmailVariant }) {
  return (
    <ContactImg
      src={emailSrc[variant]}
      size={emailSize[variant]}
      className={phoneEmailClass(variant, className)}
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
