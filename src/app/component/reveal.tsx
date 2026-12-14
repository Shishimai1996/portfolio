"use client";

import { Box, BoxProps } from "@mui/material";
import { useEffect, useRef, useState } from "react";

interface RevealProps extends BoxProps {
  /** Delay in ms, for staggering siblings. */
  delay?: number;
}

/**
 * Fades and lifts its children into place the first time they scroll into view.
 * Users who prefer reduced motion get the content without movement.
 */
export const Reveal = ({ delay = 0, children, sx, ...rest }: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      {...rest}
      sx={[
        {
          opacity: shown ? 1 : 0,
          transform: shown ? "none" : "translateY(28px) scale(0.985)",
          filter: shown ? "none" : "blur(6px)",
          transition:
            "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: `${delay}ms`,
          willChange: shown ? "auto" : "opacity, transform",
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
            filter: "none",
            transition: "opacity 0.3s linear",
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
};
