import { getDictionary, type Locale } from "@/i18n";

const base = {
  name: "Vilinox",
  // 邮箱 / 手机号以 SVG 展示，见 public/images/contact/
  copyrightYear: 2026,
  /** 工信部 ICP 备案号 */
  icp: "粤ICP备2026002381号-1",
  icpUrl: "https://beian.miit.gov.cn/",
};

export const getSite = (lang: Locale) => ({ ...base, ...getDictionary(lang).site });

/** 公司工商信息（关于我们页双语展示） */
export const company = {
  nameCn: "深圳维林智创技术有限公司",
  nameEn: "Shenzhen Vilinox Technology Co., Ltd.",
  addressCn: "深圳市宝安区西乡街道共乐社区铁仔路60号奋成智谷大厦B座1902A",
  addressEn:
    "1902A, 19th Floor, Tower B, Fencheng Zhigu Mansion, No. 60 Tiezai Road, Gongle Community, Xixiang Sub-district, Bao'an District, Shenzhen, Guangdong, 518102, People's Republic of China",
};

export const getNavItems = (lang: Locale) => {
  const { nav } = getDictionary(lang);
  return [
    { href: "/", label: nav.home },
    { href: "/solutions", label: nav.solutions },
    { href: "/products", label: nav.products },
    { href: "/download", label: nav.download },
    { href: "/about", label: nav.about },
  ];
};
