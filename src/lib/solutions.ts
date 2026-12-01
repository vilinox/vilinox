import { getDictionary, type Dictionary, type Locale } from "@/i18n";

type SolutionId = keyof Dictionary["solutions"];

export type Solution = {
  id: SolutionId;
  title: string;
  tagline: string;
  chip: string;
  desc: string;
  points: { title: string; desc: string }[];
  images: { src: string; alt: string }[];
};

/** 结构数据；文案（含图片 alt，按顺序对应）见 src/i18n/dictionaries */
const base: { id: SolutionId; chip: string; images: string[] }[] = [
  {
    id: "bt-controller",
    chip: "AW33N",
    images: [
      "bt-controller-purple.jpg",
      "bt-controller-pink.jpg",
      "bt-controller-black.jpg",
      "bt-controller-ring.jpg",
    ],
  },
  { id: "wearable", chip: "AW33N", images: ["wearable-ring.jpg"] },
  {
    id: "ai-plush",
    chip: "AC791N",
    images: ["ai-plush-ball-2.jpg", "ai-plush-dog-1.jpg", "ai-plush-dog-2.jpg", "ai-plush-ball-1.jpg"],
  },
  { id: "automotive", chip: "JL701N", images: ["auto-knob-display-2.jpg", "auto-knob-display-1.jpg"] },
  { id: "massage", chip: "AW31N", images: ["massage-patch.jpg"] },
  { id: "bt-module", chip: "AW33N", images: ["bt-module-pcb.jpg"] },
  { id: "eink", chip: "AW33N", images: ["eink.jpg"] },
];

export const getSolutions = (lang: Locale): Solution[] => {
  const text = getDictionary(lang).solutions;
  return base.map(({ id, chip, images }) => {
    const { imageAlts, ...t } = text[id];
    return {
      id,
      chip,
      ...t,
      images: images.map((file, i) => ({ src: `/images/solutions/${file}`, alt: imageAlts[i] ?? t.title })),
    };
  });
};
