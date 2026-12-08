"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";
import { CherryButton } from "@/components/cherry-button";
import { RunawayNo } from "@/components/runaway-no";
import {
  type SubmittableAnswers,
  displayNote,
  formatPreferredDate,
  optionLabel,
  DATE_TYPES,
} from "@/lib/application";
import { dodgeLine } from "@/lib/messages";

type FinaleProps = {
  answers: SubmittableAnswers;
  accepted: boolean;
  whatsappUrl: string | null;
  onAccept: () => void;
  onRestart: () => void;
};

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/75 px-4 py-3 ring-1 ring-rose/30">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-cherry/80 uppercase">
        {label}
      </p>
      <p className="mt-1 font-display text-xl leading-snug text-wine">{value}</p>
    </div>
  );
}

export function Finale({
  answers,
  accepted,
  whatsappUrl,
  onAccept,
  onRestart,
}: FinaleProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [dodges, setDodges] = useState(0);
  const yesScale = 1 + Math.min(dodges, 6) * 0.045;
  const noScale = Math.max(0.72, 1 - dodges * 0.045);

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end">
        <motion.p
          initial={{ scale: 1.3, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: -8 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="rounded-full border-2 border-cherry px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-cherry uppercase"
        >
          Approved
        </motion.p>
      </div>

      {accepted ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 inline-flex items-center gap-1 rounded-full bg-blush px-3 py-1 text-sm font-semibold text-wine"
        >
          <Heart className="fill-cherry text-cherry" size={14} aria-hidden />
          It&apos;s a date
        </motion.p>
      ) : null}

      <h2 className="font-display text-[2rem] leading-[1.05] text-wine sm:text-[2.15rem]">
        APPLICATION APPROVED! 💖
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
        Congratulations! You&apos;ve officially been selected for an unforgettable date.
      </p>

      <div className="mt-5 space-y-2.5">
        <Detail label="The day" value={formatPreferredDate(answers.preferredDate)} />
        <Detail label="The plan" value={optionLabel(DATE_TYPES, answers.dateType)} />
        <Detail label="Your note" value={displayNote(answers.specialRequests)} />
      </div>

      {accepted ? (
        <div className="mt-6 space-y-3 text-center">
          <p className="font-display text-2xl text-cherry">I already can&apos;t wait.</p>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-sm font-semibold text-wine underline decoration-rose underline-offset-4"
            >
              Send these answers on WhatsApp
            </a>
          ) : null}
          <button
            type="button"
            onClick={onRestart}
            className="block w-full text-sm text-wine/60 underline-offset-4 hover:text-wine hover:underline"
          >
            Fill it again
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <div className="relative z-10 flex justify-center">
            <CherryButton
              type="button"
              fullWidth={false}
              onClick={onAccept}
              className="min-w-64 origin-center px-8"
              style={{
                transform: `scale(${yesScale})`,
                transition: reduceMotion ? undefined : "transform 220ms ease",
              }}
            >
              Accept my invitation 💌
            </CherryButton>
          </div>
          <RunawayNo scale={noScale} onDodge={() => setDodges((count) => count + 1)} />
          <p className="text-center text-sm text-wine/65" aria-live="polite">
            {dodgeLine(dodges)}
          </p>
        </div>
      )}
    </div>
  );
}
