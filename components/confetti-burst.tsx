"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useMemo } from "react";

const COLORS = ["#d23860", "#ee9aaf", "#f7c6d4", "#e7b56a", "#fffaf7", "#7d2442"];

type Piece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotate: number;
  color: string;
  size: number;
  drift: number;
  heart: boolean;
};

function createPieces(): Piece[] {
  return Array.from({ length: 52 }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 0.35,
    duration: 2.1 + Math.random() * 1.7,
    rotate: Math.random() * 280 - 140,
    color: COLORS[id % COLORS.length] ?? "#d23860",
    size: 7 + Math.random() * 9,
    drift: -90 + Math.random() * 180,
    heart: id % 4 === 0,
  }));
}

export function ConfettiBurst() {
  const pieces = useMemo(() => createPieces(), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="absolute top-0 block"
          style={{ left: `${piece.left}%`, color: piece.color }}
          initial={{ y: -24, opacity: 1, rotate: 0, x: 0 }}
          animate={{
            y: "108vh",
            x: piece.drift,
            rotate: piece.rotate,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: "easeIn" }}
        >
          {piece.heart ? (
            <Heart fill="currentColor" size={piece.size + 4} />
          ) : (
            <span
              className="block rounded-[2px]"
              style={{
                width: piece.size,
                height: piece.size * 0.55,
                background: piece.color,
              }}
            />
          )}
        </motion.span>
      ))}
    </div>
  );
}
