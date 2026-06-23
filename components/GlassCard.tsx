"use client";

import React, { useRef, useState } from "react";
import { cn } from "../lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string; // e.g. "rgba(99, 102, 241, 0.15)"
  glowSize?: number; // px
}

export default function GlassCard({
  children,
  className,
  glowColor = "rgba(0, 102, 255, 0.12)",
  glowSize = 350,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative rounded-2xl border border-black/5 dark:border-white/5 bg-white/[0.02] dark:bg-black/[0.15] backdrop-blur-md overflow-hidden transition-all duration-300 shadow-sm",
        className
      )}
      {...props}
    >
      {/* Glow spotlight background */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(${glowSize}px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
        }}
      />
      {/* Subtle border shine (card border highlights) */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          border: `1px solid rgba(0, 102, 255, 0.25)`,
          maskImage: `radial-gradient(${glowSize / 1.5}px circle at ${coords.x}px ${coords.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(${glowSize / 1.5}px circle at ${coords.x}px ${coords.y}px, black, transparent)`,
        }}
      />
      {/* Content wrapper */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
