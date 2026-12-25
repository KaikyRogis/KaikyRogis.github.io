"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const REPETITIONS = ["a", "b", "c"];

/** Moves only while the page scrolls, so nothing loops on its own. */
export function ScrollStrip({ words }: { words: string[] }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const isMotionReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", isMotionReduced ? "0%" : "-30%"],
  );

  return (
    <div className="strip" ref={stripRef}>
      <motion.div className="strip__track" style={{ x }}>
        {REPETITIONS.map((repetition, index) => (
          <ul key={repetition} aria-hidden={index > 0}>
            {words.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
