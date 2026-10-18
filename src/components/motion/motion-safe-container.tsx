"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

interface MotionSafeContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  as?: "div" | "section" | "article" | "aside" | "header" | "footer";
  disableMotion?: boolean;
}

export function MotionSafeContainer({
  children,
  as: Component = "div",
  className = "",
  disableMotion = false,
  style,
  ...props
}: MotionSafeContainerProps) {
  const prefersReduced = useReducedMotion();
  const shouldDisable = disableMotion || prefersReduced;

  return (
    <Component
      className={`motion-container ${shouldDisable ? "motion-reduced" : ""} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}

