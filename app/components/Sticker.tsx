"use client";

import { useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { motion } from "motion/react";

type Props = {
  name: string;
  title: string;
  detail: string;
  tilt: number;
  children: ReactNode;
};

const NO_ROOM = { top: 0, right: 0, bottom: 0, left: 0 };

/** Quanto o adesivo pode andar para cada lado sem sair do quadro. */
function measureRoom(sticker: HTMLElement) {
  const board = sticker.offsetParent;
  if (!board) return NO_ROOM;

  const { offsetTop, offsetLeft, offsetWidth, offsetHeight } = sticker;
  return {
    top: -offsetTop,
    left: -offsetLeft,
    right: board.clientWidth - offsetLeft - offsetWidth,
    bottom: board.clientHeight - offsetTop - offsetHeight,
  };
}

export function Sticker({ name, title, detail, tilt, children }: Props) {
  // Os limites vão em pixels, e não como referência ao quadro: com a
  // referência, a biblioteca reposiciona o adesivo sempre que a janela muda de
  // tamanho, e as barras do Chrome no celular fazem isso durante a rolagem.
  const [room, setRoom] = useState(NO_ROOM);

  return (
    <motion.figure
      className={`sticker sticker--${name}`}
      drag
      dragConstraints={room}
      dragElastic={0.25}
      onPointerDownCapture={(event: PointerEvent<HTMLElement>) =>
        setRoom(measureRoom(event.currentTarget))
      }
      initial={{ rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      whileDrag={{ rotate: tilt * -1.5, scale: 1.1, zIndex: 5 }}
    >
      {children}
      <figcaption>
        <strong>{title}</strong>
        <span>{detail}</span>
      </figcaption>
    </motion.figure>
  );
}
