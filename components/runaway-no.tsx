"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type RunawayNoProps = {
  scale: number;
  onDodge: () => void;
  /** Click counts a refusal. Hover flees before the click can land. */
  trigger?: "click" | "hover";
  className?: string;
};

export function RunawayNo({
  scale,
  onDodge,
  trigger = "hover",
  className = "h-32",
}: RunawayNoProps) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lastFlee = useRef(0);
  const [pos, setPos] = useState({ x: 12, y: 8 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const field = fieldRef.current;
    const button = buttonRef.current;
    if (!field || !button) return;
    const maxX = Math.max(0, field.clientWidth - button.offsetWidth);
    setPos({
      x: trigger === "click" ? maxX / 2 : maxX,
      y: 8,
    });
    setReady(true);
  }, [trigger]);

  useEffect(() => {
    const field = fieldRef.current;
    const button = buttonRef.current;
    if (!field || !button || !ready) return;
    const maxX = Math.max(0, field.clientWidth - button.offsetWidth);
    const maxY = Math.max(0, field.clientHeight - button.offsetHeight);
    setPos((current) => ({
      x: Math.min(Math.max(0, current.x), maxX),
      y: Math.min(Math.max(0, current.y), maxY),
    }));
  }, [scale, ready]);

  function flee() {
    const now = Date.now();
    if (now - lastFlee.current < 160) return;
    const field = fieldRef.current;
    const button = buttonRef.current;
    if (!field || !button) return;
    lastFlee.current = now;

    const maxX = Math.max(0, field.clientWidth - button.offsetWidth);
    const maxY = Math.max(0, field.clientHeight - button.offsetHeight);
    setPos((current) => {
      let next = {
        x: Math.random() * maxX,
        y: Math.random() * maxY,
      };
      let guard = 0;
      while (Math.hypot(next.x - current.x, next.y - current.y) < 56 && guard < 8) {
        next = { x: Math.random() * maxX, y: Math.random() * maxY };
        guard += 1;
      }
      return next;
    });
    onDodge();
  }

  return (
    <div ref={fieldRef} className={cx("relative w-full", className)}>
      <button
        ref={buttonRef}
        type="button"
        className="absolute rounded-full border border-rose/80 bg-white font-semibold text-wine/75 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry"
        style={{
          left: pos.x,
          top: pos.y,
          fontSize: `${Math.max(8, 15 * scale)}px`,
          padding: `${Math.max(2, 9 * scale)}px ${Math.max(6, 20 * scale)}px`,
          opacity: ready ? 1 : 0,
          touchAction: "manipulation",
          transition:
            "left 240ms cubic-bezier(0.2, 0.8, 0.2, 1), top 240ms cubic-bezier(0.2, 0.8, 0.2, 1), font-size 200ms ease, padding 200ms ease, opacity 200ms ease",
        }}
        onClick={
          trigger === "click"
            ? (event) => {
                event.preventDefault();
                flee();
              }
            : undefined
        }
        onPointerEnter={trigger === "hover" ? flee : undefined}
        onPointerDown={
          trigger === "hover"
            ? (event) => {
                event.preventDefault();
                flee();
              }
            : undefined
        }
        onFocus={trigger === "hover" ? flee : undefined}
        aria-label="No"
      >
        No
      </button>
    </div>
  );
}
