"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import * as React from "react";
import { cn } from "@/lib/utils";

type Tilt3DProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees */
  max?: number;
  /** Scale-up on hover */
  lift?: boolean;
};

const spring = { stiffness: 350, damping: 25, mass: 0.5 };

/**
 * Mouse-tracking 3D tilt wrapper. The card rotates towards the cursor with a
 * springy, fast response. Falls back to a static element for reduced-motion.
 */
export function Tilt3D({ children, className, max = 10, lift = true }: Tilt3DProps) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const scale = useSpring(1, spring);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("[transform-style:preserve-3d] will-change-transform", className)}
      style={{ rotateX, rotateY, scale, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rotateX.set((0.5 - py) * 2 * max);
        rotateY.set((px - 0.5) * 2 * max);
        if (lift) scale.set(1.03);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
      }}
    >
      {children}
    </motion.div>
  );
}
