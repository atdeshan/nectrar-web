"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { MaskedText } from "./masked-text";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-bg"
    >
      <div className="absolute inset-0 grain opacity-[0.05] mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 hero-radial pointer-events-none" />

      <motion.div style={{ scale, opacity, willChange: "transform, opacity" }}>
        <h1
          className="text-center px-6 font-extralight leading-[0.96] tracking-[-0.045em]"
          style={{ fontSize: "clamp(3.5rem, 12vw, 12rem)" }}
        >
          <MaskedText
            text="Wear the Night."
            trigger="load"
            stagger={0.14}
            delay={0.3}
          />
        </h1>
      </motion.div>

      <motion.div
        style={{ opacity: arrowOpacity }}
        className="absolute bottom-12 inset-x-0 flex justify-center"
      >
        <ArrowDown className="w-3.5 h-3.5 opacity-40" strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}
