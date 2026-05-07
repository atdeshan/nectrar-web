"use client";

import { motion, type Variants } from "framer-motion";
import { EASE } from "@/lib/data";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span" | "p";
};

const variants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const VIEWPORT = { once: true, margin: "-15% 0px" } as const;

/**
 * Fades up + clears blur when scrolled into view. Used for body text,
 * eyebrows, and supporting copy.
 */
export function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const common = {
    className,
    initial: "hidden",
    whileInView: "visible",
    viewport: VIEWPORT,
    variants,
    transition: { duration: 1.1, ease: EASE, delay },
  };

  if (as === "p") return <motion.p {...common}>{children}</motion.p>;
  if (as === "span") return <motion.span {...common}>{children}</motion.span>;
  return <motion.div {...common}>{children}</motion.div>;
}
