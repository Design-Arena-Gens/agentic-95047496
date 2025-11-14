"use client";

import { useEffect, useMemo, useRef } from "react";

type Star = {
  id: number;
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
};

const createStars = (count: number): Star[] =>
  Array.from({ length: count }, (_, id) => ({
    id,
    x: Math.random() * 100,
    y: Math.random() * 60,
    size: 1 + Math.random() * 2,
    baseOpacity: 0.2 + Math.random() * 0.4,
  }));

export const SparklingStars = ({ count = 140 }: { count?: number }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stars = useMemo(() => createStars(count), [count]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const starNodes = Array.from(
      node.querySelectorAll<HTMLDivElement>("[data-star]"),
    );

    const twinkle = () => {
      const pick = starNodes[Math.floor(Math.random() * starNodes.length)];
      if (!pick) return;
      pick.classList.add("twinkle");
      const duration = 800 + Math.random() * 1200;
      setTimeout(() => {
        pick.classList.remove("twinkle");
      }, duration);
    };

    const intervals: number[] = [];
    for (let i = 0; i < 8; i++) {
      const delay = 600 + Math.random() * 400;
      intervals.push(window.setInterval(twinkle, delay));
    }

    return () => {
      intervals.forEach((timer) => window.clearInterval(timer));
    };
  }, [stars]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      {stars.map((star) => (
        <div
          key={star.id}
          data-star
          style={{
            left: `${star.x}vw`,
            top: `${star.y}vh`,
            width: star.size,
            height: star.size,
            opacity: star.baseOpacity,
          }}
          className="absolute rounded-full bg-white/80 transition-all duration-500 ease-in-out"
        />
      ))}
    </div>
  );
};

export default SparklingStars;
