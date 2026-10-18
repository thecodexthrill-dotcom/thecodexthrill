"use client";

import { useMemo, type ElementType, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

interface AnimatedTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
  highlightWord?: string;
  highlightClass?: string;
  children?: ReactNode;
}

export function AnimatedText({
  text,
  as: Component = "span",
  className = "",
  delayMs = 0,
  staggerMs = 35,
  highlightWord,
  highlightClass = "text-gold-gradient",
}: AnimatedTextProps) {
  const prefersReduced = useReducedMotion();

  const words = useMemo(() => text.split(" "), [text]);

  if (prefersReduced) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component className={`animated-text-wrap ${className}`}>
      {words.map((word, index) => {
        const isHighlight = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        const totalDelay = delayMs + index * staggerMs;

        return (
          <span
            key={`${word}-${index}`}
            className={`animated-word-inline ${isHighlight ? highlightClass : ""}`}
            style={{
              animationDelay: `${totalDelay}ms`,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Component>
  );
}

