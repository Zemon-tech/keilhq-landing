"use client";

import { useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

interface SmoothScrollingProps {
  children: React.ReactNode;
}

export default function SmoothScrolling({ children }: SmoothScrollingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        lerp: 0.08,
        syncTouch: false,
        smoothWheel: reduceMotion === false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
