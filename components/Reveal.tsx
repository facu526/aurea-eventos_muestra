"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";

type RevealDirection = "up" | "left" | "right" | "fade" | "scale";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  threshold?: number;
};

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
};

export function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  threshold = 0.08,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = elementRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!element || reduceMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top > window.innerHeight * 1.05) {
      setVisible(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px 8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  const style: RevealStyle = { "--reveal-delay": `${Math.min(delay, 180)}ms` };

  return (
    <div
      ref={elementRef}
      className={`reveal reveal--${direction} ${visible ? "is-visible" : "is-hidden"} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
