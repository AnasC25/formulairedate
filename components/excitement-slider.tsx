"use client";

import { Heart } from "lucide-react";

type ExcitementSliderProps = {
  value: number;
  onChange: (value: number) => void;
  onCommit: (value: number) => void;
};

export function ExcitementSlider({
  value,
  onChange,
  onCommit,
}: ExcitementSliderProps) {
  const scale = 0.85 + value * 0.055;

  return (
    <div className="mt-6">
      <div className="flex items-end justify-between">
        <p className="font-display text-6xl leading-none text-cherry">{value}</p>
        <Heart
          aria-hidden
          className="mb-1 fill-cherry text-cherry transition-transform"
          style={{ transform: `scale(${scale})` }}
          size={28}
        />
      </div>
      <input
        className="excitement-range mt-5"
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        aria-label="How excited are you about this date?"
        onChange={(event) => onChange(Number(event.target.value))}
        onPointerUp={(event) => onCommit(Number(event.currentTarget.value))}
        onKeyUp={(event) => onCommit(Number(event.currentTarget.value))}
      />
      <div className="mt-3 flex justify-between text-xs text-wine/60">
        <span>A little flutter</span>
        <span>Already choosing an outfit</span>
      </div>
    </div>
  );
}
