"use client";

import { useRef, useState } from "react";
import type { RefObject } from "react";
import { Palette, PenLine } from "lucide-react";

import type { SiteCopy } from "../content";
import { useSketchReveal } from "../hooks/useSketchReveal";

type Props = { copy: SiteCopy; areaRef: RefObject<HTMLElement | null> };

const PORTRAIT_WIDTH = 1400;
const PORTRAIT_HEIGHT = 1123;

export function HeroPortrait({ copy, areaRef }: Props) {
  const sketchRef = useRef<HTMLImageElement>(null);
  const [isSketchPinned, setIsSketchPinned] = useState(false);
  useSketchReveal({ areaRef, sketchRef, isPinned: isSketchPinned });

  return (
    <div className="hero__figure">
      <div className="hero__portrait">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/desenho/kaiky-colorido.webp"
          alt={copy.hero.portraitAlt}
          width={PORTRAIT_WIDTH}
          height={PORTRAIT_HEIGHT}
          fetchPriority="high"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={sketchRef}
          className="hero__sketch"
          src="/desenho/kaiky-rascunho.webp"
          alt=""
          width={PORTRAIT_WIDTH}
          height={PORTRAIT_HEIGHT}
        />
      </div>
      <button
        className="hero__toggle"
        type="button"
        aria-pressed={isSketchPinned}
        onClick={() => setIsSketchPinned((isPinned) => !isPinned)}
      >
        {isSketchPinned ? (
          <Palette aria-hidden="true" />
        ) : (
          <PenLine aria-hidden="true" />
        )}
        {isSketchPinned ? copy.hero.showColor : copy.hero.showSketch}
      </button>
    </div>
  );
}
