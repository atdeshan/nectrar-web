"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MaskedText } from "./masked-text";
import { Reveal } from "./reveal";
import { type Beat, EASE } from "@/lib/data";

type Props = {
  beat: Beat;
  isLight: boolean;
  last?: boolean;
};

export function SpecBeat({ beat, isLight, last }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // "Centered" when the element occupies the middle ~30% of the viewport.
  const centered = useInView(ref, { margin: "-35% 0px -35% 0px" });

  const borderClass = isLight ? "border-fg-dark/[0.14]" : "border-white/[0.08]";

  return (
    <div
      ref={ref}
      className={`flex flex-col justify-center ${last ? "" : `border-b ${borderClass}`}`}
      style={{
        minHeight: "min(80vh, 600px)",
        paddingTop: "8vh",
        paddingBottom: "8vh",
      }}
    >
      <div className="flex items-center gap-4 mb-6">
        <motion.span
          className="block bg-current opacity-50 h-px"
          initial={{ width: 0 }}
          animate={{ width: centered ? 48 : 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        <Reveal as="span" className="text-[11px] tracking-[0.30em] uppercase font-medium leading-[1.4] text-fg-muted">
          {beat.label}
        </Reveal>
      </div>

      <h3
        className="font-light leading-[1.06] tracking-[-0.03em]"
        style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
      >
        <MaskedText text={beat.head} stagger={0.07} />
      </h3>

      <Reveal
        as="p"
        delay={0.35}
        className="mt-5 text-[16px] leading-[1.65] text-fg-muted max-w-[32ch]"
      >
        {beat.sub}
      </Reveal>
    </div>
  );
}
