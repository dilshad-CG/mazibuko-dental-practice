"use client";

import { motion, type Variants } from "framer-motion";
import * as React from "react";

const easing = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, rotateX: 8, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 0.38, ease: easing },
  },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.02 } },
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Render as a stagger container for child <RevealItem> elements */
  as?: "div" | "section" | "ul" | "li";
};

/**
 * Scroll-reveal wrapper. Animates once when it enters the viewport.
 * Fast, springy entrance with a subtle 3D flip-up.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      style={{ transformPerspective: 1000 }}
      variants={{
        hidden: { opacity: 0, y: 28, rotateX: 8, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          transition: { duration: 0.38, ease: easing, delay },
        },
      }}
    >
      {children}
    </MotionTag>
  );
}

/** Stagger container — wrap a list of <RevealItem> children. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: Omit<RevealProps, "delay">) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={stagger}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: Omit<RevealProps, "delay">) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      style={{ transformPerspective: 1000 }}
      variants={fadeUp}
    >
      {children}
    </MotionTag>
  );
}
