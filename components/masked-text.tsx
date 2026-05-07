"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/data";

type Props = {
  text: string;
  /** Delay in seconds before the first word animates in. */
  delay?: number;
  /** Stagger between words in seconds. */
  stagger?: number;
  /** "scroll" triggers when the text enters the viewport. "load" triggers on mount. */
  trigger?: "scroll" | "load";
};

/**
 * Word-by-word rising-line reveal. Each word is wrapped in an
 * overflow-hidden mask; the inner span translates from 110% → 0%.
 */
export function MaskedText({ text, delay = 0, stagger = 0.08, trigger = "scroll" }: Props) {
  const words = text.split(" ");

  return (
    <span className="inline">
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.12em" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            {...(trigger === "scroll"
              ? {
                  whileInView: { y: "0%" },
                  viewport: { once: true, margin: "-10% 0px" },
                }
              : { animate: { y: "0%" } })}
            transition={{
              duration: 1.3,
              ease: EASE,
              delay: delay + i * stagger,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
