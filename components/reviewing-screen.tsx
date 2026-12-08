"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { REVIEW_LINES } from "@/lib/messages";

export function ReviewingScreen() {
  const reduceMotion = useReducedMotion() ?? false;
  const [line, setLine] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLine((current) => (current + 1) % REVIEW_LINES.length);
    }, 900);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-[24rem] flex-col items-center justify-center px-2 text-center">
      <motion.div
        animate={reduceMotion ? { scale: [1, 1.06, 1] } : { rotate: 360 }}
        transition={
          reduceMotion
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 1.8, repeat: Infinity, ease: "linear" }
        }
        className="flex size-16 items-center justify-center rounded-full bg-blush text-cherry"
      >
        <Heart className="fill-cherry" size={28} aria-hidden />
      </motion.div>
      <h2 className="mt-6 font-display text-[2rem] leading-tight text-wine">
        Reviewing your application...
      </h2>
      <p className="mt-3 min-h-6 text-sm text-wine/70">{REVIEW_LINES[line]}</p>
    </div>
  );
}
