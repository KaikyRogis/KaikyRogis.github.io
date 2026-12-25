import type { SiteCopy } from "../content";
import { Sticker } from "./Sticker";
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
  return (
    <div className="stickers">
      <p className="stickers__hint">{hint}</p>
      {stickerLayout.map(({ name, Art, tilt }) => (
        <Sticker
          key={name}
          name={name}
          title={stickers[name].name}
          detail={stickers[name].detail}
          tilt={tilt}
        >
          <Art />
        </Sticker>
      ))}
    </div>
  );
}
