"use client";

import { useRef } from "react";
import { motion } from "motion/react";

import type { SiteCopy } from "../content";
import { CoffeeArt, DogArt, PinArt, WrenchArt } from "./StickerArt";

type StickerName = keyof SiteCopy["about"]["stickers"];

type Props = { hint: string; stickers: SiteCopy["about"]["stickers"] };

const stickerLayout: {
  name: StickerName;
  Art: () => React.ReactNode;
  tilt: number;
}[] = [
  { name: "dog", Art: DogArt, tilt: -6 },
  { name: "coffee", Art: CoffeeArt, tilt: 7 },
  { name: "wrench", Art: WrenchArt, tilt: 5 },
  { name: "pin", Art: PinArt, tilt: -5 },
];

export function StickerBoard({ hint, stickers }: Props) {
  const boardRef = useRef<HTMLDivElement>(null);

  return (
    <div className="stickers" ref={boardRef}>
      <p className="stickers__hint">{hint}</p>
      {stickerLayout.map(({ name, Art, tilt }) => (
        <motion.figure
          key={name}
          className={`sticker sticker--${name}`}
          drag
          dragConstraints={boardRef}
          dragElastic={0.25}
          initial={{ rotate: tilt }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          whileDrag={{ rotate: tilt * -1.5, scale: 1.1, zIndex: 5 }}
        >
          <Art />
          <figcaption>
            <strong>{stickers[name].name}</strong>
            <span>{stickers[name].detail}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
