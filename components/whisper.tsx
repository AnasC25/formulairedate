"use client";

import { AnimatePresence, motion } from "framer-motion";

export function Whisper({ message }: { message: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={message}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.28 }}
        className="mt-4 rounded-full bg-blush/70 px-4 py-2 text-center text-sm text-wine"
        aria-live="polite"
      >
        {message}
      </motion.p>
    </AnimatePresence>
  );
}
