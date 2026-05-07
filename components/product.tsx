"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskedText } from "./masked-text";
import { Reveal } from "./reveal";
import { SpecBeat } from "./spec-beat";
import type { Product as ProductType } from "@/lib/data";
import { asset } from "@/lib/asset";

type Props = {
  product: ProductType;
  index: number;
};

export function Product({ product, index }: Props) {
  const isLight = product.section === "light";
  const isFeature = product.section === "feature";
  const reverse = index % 2 === 1;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Sine breath: 0.96 → 1.0 → 0.96 across section traversal
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  const sectionClass = isLight
    ? "bg-bg-light text-fg-dark"
    : isFeature
      ? "bg-bg-feature text-fg"
      : "bg-bg text-fg";

  return (
    <section
      ref={sectionRef}
      id={`product-${product.slug}`}
      className={`relative ${sectionClass} ${isFeature ? "overflow-hidden" : ""}`}
    >
      {isFeature && (
        <div className="absolute inset-0 feature-radial pointer-events-none" />
      )}

      {/* HEADER */}
      <div className="relative px-6 md:px-10 pt-32 md:pt-48 pb-16 md:pb-24">
        <div className="mx-auto max-w-site">
          <Reveal className="text-[11px] tracking-[0.30em] uppercase font-medium leading-[1.4] text-fg-muted mb-10 md:mb-14">
            {product.type}
          </Reveal>

          <h2
            className={`leading-[0.92] tracking-[-0.045em] ${isFeature ? "font-extralight" : "font-light"}`}
            style={{
              fontSize: isFeature
                ? "clamp(3.5rem, 13vw, 12rem)"
                : "clamp(3rem, 10vw, 9rem)",
            }}
          >
            <MaskedText text={product.name} stagger={0.1} />
          </h2>

          <Reveal
            as="p"
            delay={0.3}
            className="mt-10 md:mt-14 text-[19px] leading-[1.45] tracking-[-0.005em] text-fg-muted max-w-[38ch]"
          >
            {product.tagline}
          </Reveal>
        </div>
      </div>

      {/* BODY */}
      <div className="relative px-6 md:px-10 pb-32 md:pb-56">
        <div className="mx-auto max-w-site">
          <div
            className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 ${reverse ? "md:grid-flow-dense" : ""}`}
          >
            {/* Sticky video column with scroll-linked breath.
                Container capped at 360px to keep the 270x440 source
                near native resolution (≈1.33x upscale). */}
            <div className={`md:col-span-6 ${reverse ? "md:col-start-7" : ""}`}>
              <div
                className="md:sticky md:top-20 flex md:justify-center"
                style={{ alignSelf: "start" }}
              >
                <motion.div
                  className="relative overflow-hidden flex items-center justify-center w-full"
                  style={{
                    background: product.stage.bg,
                    aspectRatio: "270 / 440",
                    maxWidth: 320,
                    scale,
                    willChange: "transform",
                    transform: "translateZ(0)",
                  }}
                >
                  <video
                    src={asset(`/products/${product.slug}.mp4`)}
                    poster={asset(`/products/${product.slug}.jpg`)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover crisp-media"
                  />
                </motion.div>
              </div>
            </div>

            {/* Spec beats */}
            <div className={`md:col-span-6 ${reverse ? "md:col-start-1 md:row-start-1" : ""}`}>
              {product.beats.map((b, i) => (
                <SpecBeat
                  key={i}
                  beat={b}
                  isLight={isLight}
                  last={i === product.beats.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
