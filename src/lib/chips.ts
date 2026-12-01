import { getDictionary, type Dictionary, type Locale } from "@/i18n";

type ChipId = keyof Dictionary["chips"];
type ChipText = Dictionary["chips"][ChipId];

export type Chip = ChipText & {
  id: ChipId;
  name: string;
  image?: string;
};

/**
 * 芯片资料整理自杰理官方 SDK 文档及公开资料，仅保留多方一致的信息；
 * 各来源存在出入的参数（如部分型号的蓝牙版本、存储容量）未列出。
 * 具体规格以杰理官方规格书为准。文案见 src/i18n/dictionaries。
 */
const base: { id: ChipId; name: string; image?: string }[] = [
  { id: "aw33n", name: "AW33N", image: "/images/chips/aw33n.png" },
  { id: "aw31n", name: "AW31N", image: "/images/chips/aw31n.png" },
  { id: "ac791n", name: "AC791N", image: "/images/chips/ac791n.png" },
  { id: "jl701n", name: "JL701N", image: "/images/chips/mcu.png" },
];

export const getChips = (lang: Locale): Chip[] => {
  const text = getDictionary(lang).chips;
  return base.map((c) => ({ ...c, ...text[c.id] }));
};
