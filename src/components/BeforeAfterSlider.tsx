"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  beforeImage = "/images/land-plot.jpg",
  afterImage = "/images/hero-home.jpg",
  beforeLabel = "Day 01 · Bare Surveyed Plot",
  afterLabel = "Handover · Finished Property",
}: {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(6, Math.min(94, pct)));
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden select-none touch-none cursor-ew-resize bg-navy-950 border border-slate-900/15"
      >
        {/* After Image (Full Background) */}
        <Image
          src={afterImage}
          alt={afterLabel}
          fill
          className="object-cover pointer-events-none"
        />

        {/* Before Image (Clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeLabel}
            fill
            className="object-cover"
          />
        </div>

        {/* Crisp Labels */}
        <span className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-navy-950/85 text-white text-[10px] font-semibold uppercase tracking-[0.18em] pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-white/95 text-navy-950 text-[10px] font-semibold uppercase tracking-[0.18em] pointer-events-none">
          {afterLabel}
        </span>

        {/* Divider Line & Architectural Drag Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_20px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 bg-white text-navy-950 border border-navy-950/20 shadow-xl flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Accessible Range Control & Caption */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <span>Drag left or right to compare plot to finished handover</span>
        <input
          type="range"
          min={6}
          max={94}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare bare plot and finished building"
          className="w-full sm:w-48 accent-crimson-600 cursor-pointer"
        />
      </div>
    </div>
  );
}
