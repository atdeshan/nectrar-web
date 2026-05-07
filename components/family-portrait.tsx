"use client";

import { motion } from "framer-motion";
import { MaskedText } from "./masked-text";
import { products, EASE } from "@/lib/data";
import { asset } from "@/lib/asset";

export function FamilyPortrait() {
  return (
    <section
      id="lookbook"
      className="bg-bg-light text-fg-dark py-32 md:py-48 px-6 md:px-10 scroll-mt-14"
    >
      <div className="mx-auto max-w-site-wider">
        <h2
          className="text-center mb-16 md:mb-24 font-light leading-none tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.4rem, 6.4vw, 5.5rem)" }}
        >
          <MaskedText text="Five pieces. One drop." stagger={0.09} />
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {products.map((p, i) => (
            <motion.a
              key={p.slug}
              href={`#product-${p.slug}`}
              className="block group"
              initial={{ opacity: 0, y: 28, scale: 0.96, filter: "blur(6px)" }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, ease: EASE, delay: i * 0.11 }}
            >
              <div
                className="relative overflow-hidden flex items-center justify-center transition-transform duration-1000 ease-expo-out group-hover:-translate-y-1.5"
                style={{ background: p.stage.bg, aspectRatio: "270 / 440" }}
              >
                <video
                  src={asset(`/products/${p.slug}.mp4`)}
                  poster={asset(`/products/${p.slug}.jpg`)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover crisp-media transition-transform ease-expo-out group-hover:scale-[1.04]"
                  style={{ transitionDuration: "1500ms" }}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-[15px] font-medium tracking-[-0.005em]">
                  {p.name}
                </h3>
                <span className="text-[13px] leading-[1.55] text-fg-muted">
                  {p.type}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
