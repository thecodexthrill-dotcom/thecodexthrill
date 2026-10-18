"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

export type MotionVariant =
  | "fade-up"
  | "fade-in"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "stagger-children";

interface MotionSectionProps {
  children: ReactNode;
  variant?: MotionVariant;
  delayMs?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  id?: string;
  as?: "div" | "section" | "article" | "aside" | "header" | "footer";
}

export function MotionSection({
  children,
  variant = "fade-up",
  delayMs = 0,
  threshold = 0.12,
  once = true,
  className = "",
  id,
  as: Component = "section",
}: MotionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("motion-revealed");
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove("motion-revealed");
          }
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once, prefersReduced]);

  const variantClass = `motion-${variant}`;
  const isReducedClass = prefersReduced ? "motion-revealed motion-reduced" : "";

  return (
    <Component
      id={id}
      ref={ref as any}
      className={`motion-init ${variantClass} ${isReducedClass} ${className}`}
      style={delayMs > 0 && !prefersReduced ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
