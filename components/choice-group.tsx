"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cx } from "@/lib/cx";

type Option<T extends string> = {
  id: T;
  label: string;
};

type ChoiceGroupProps<T extends string> = {
  name: string;
  options: readonly Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
};

export function ChoiceGroup<T extends string>({
  name,
  options,
  value,
  onChange,
}: ChoiceGroupProps<T>) {
  return (
    <div className="mt-5 flex flex-col gap-2.5" role="radiogroup" aria-label={name}>
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            className={cx(
              "flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] leading-snug transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry",
              selected
                ? "border-cherry bg-blush/80 font-semibold text-wine shadow-[0_14px_28px_-18px_rgba(210,56,96,1)]"
                : "border-white/90 bg-white/75 text-ink hover:border-rose hover:bg-white",
            )}
          >
            <span>{option.label}</span>
            <motion.span
              initial={false}
              animate={{ scale: selected ? 1 : 0.4, opacity: selected ? 1 : 0 }}
              className="shrink-0 text-cherry"
            >
              <Heart className="fill-cherry" size={16} aria-hidden />
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}
