"use client";

import { useEffect, useState } from "react";

interface PetalValues {
  duration: number;
  delay: number;
  scale: number;
  rotate: number;
}

export default function FloatingPetal({
  className,
  style
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const [petalValues, setPetalValues] = useState<PetalValues | null>(null);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;

    const duration = isDesktop
      ? 40 + Math.random() * 30 // longer for desktop
      : 20 + Math.random() * 15;

    const delay = Math.random() * 10;

    const scale =
      Math.random() < 0.6
        ? 0.4 + Math.random() * 0.4
        : 0.9 + Math.random() * 0.6;

    const rotate = Math.random() * 360;

    const frameId = window.requestAnimationFrame(() => {
      setPetalValues({ duration, delay, scale, rotate });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  if (!petalValues) return null;

  return (
    <img
      src="/flower_petals2.webp"
      alt="petal"
      className={`floating-petal ${className}`}
      style={{
        animationDuration: `${petalValues.duration}s`,
        animationDelay: `${petalValues.delay}s`,
        "--scale": petalValues.scale,
        "--rotate": `${petalValues.rotate}deg`,
        ...style
      } as React.CSSProperties}
    />
  );
}