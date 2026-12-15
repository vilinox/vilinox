export type AppId = "vtag" | "vink";

type AppDownload = {
  id: AppId;
  name: string;
  /** 页面锚点，如 #vtag */
  anchor: string;
  ios: { href: string; qr: string };
  android: { href: string; qr: string };
  /** 可选隐私政策（静态页） */
  privacyHref?: string;
};

/** 官网可下载的配套 App */
export const appDownloads: Record<AppId, AppDownload> = {
  vtag: {
    id: "vtag",
    name: "VTag",
    anchor: "vtag",
    ios: {
      href: "https://apps.apple.com/app/v-tag-fast-efficient/id6843204564",
      qr: "/images/app/vtag-ios-qr.png",
    },
    android: {
      href: "https://www.pgyer.com/vtag-android",
      qr: "/images/app/vtag-android-qr.png",
    },
  },
  vink: {
    id: "vink",
    name: "V Ink",
    anchor: "vink",
    ios: {
      href: "https://apps.apple.com/app/v-ink-make-eink-smart/id6846625056",
      qr: "/images/app/vink-ios-qr.png",
    },
    android: {
      href: "https://www.pgyer.com/vink-android",
      qr: "/images/app/vink-android-qr.png",
    },
    privacyHref: "/privacy-v-ink.html",
  },
};

export const appDownloadList = Object.values(appDownloads);

/** @deprecated 保留别名，避免旧引用断裂 */
export const vtagDownloads = appDownloads.vtag;
