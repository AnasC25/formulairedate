"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Flower2, Heart } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { CherryButton } from "@/components/cherry-button";
import { ChoiceGroup } from "@/components/choice-group";
import { ConfettiBurst } from "@/components/confetti-burst";
import { DateCalendar } from "@/components/date-calendar";
import { ExcitementSlider } from "@/components/excitement-slider";
import { Finale } from "@/components/finale";
import { ProgressHearts } from "@/components/progress-hearts";
import { ReviewingScreen } from "@/components/reviewing-screen";
import { RunawayNo } from "@/components/runaway-no";
import { Scene } from "@/components/scene";
import { Whisper } from "@/components/whisper";
import {
  DATE_TYPES,
  EMPTY_ANSWERS,
  FORM_STEPS,
  INTEREST_OPTIONS,
  RELATIONSHIP_OPTIONS,
  REQUEST_LIMIT,
  type ApplicationAnswers,
  type FormStep,
  type Step,
  isFormStep,
  isSubmittable,
  isTodayOrFuture,
  toShareableApplication,
} from "@/lib/application";
import { clearDraft, loadDraft, saveDraft } from "@/lib/draft";
import {
  COMMITTEE_NUDGE,
  DATE_WHISPER,
  REQUEST_WHISPER,
  dodgeLine,
  excitementWhisper,
  pickWhisper,
  whisperForChoice,
} from "@/lib/messages";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const QUESTIONS: Record<FormStep, { title: string; hint: string }> = {
  status: {
    title: "What's your current relationship status?",
    hint: "Be honest. The form can tell.",
  },
  interest: {
    title: "Would you be interested in going on a date with a very handsome guy?",
    hint: "Take your time. Or don't.",
  },
  plan: {
    title: "Choose your ideal date:",
    hint: "One perfect plan is enough.",
  },
  excitement: {
    title: "How excited are you about this date?",
    hint: "One is a polite nod. Ten is already in the car.",
  },
  when: {
    title: "Pick your preferred date!",
    hint: "Today, or any day after.",
  },
  requests: {
    title: "Any special requests for your date?",
    hint: "Optional. A song, a dessert, a very specific sunset.",
  },
};

function nextStep(step: FormStep): Step {
  const index = FORM_STEPS.indexOf(step);
  return FORM_STEPS[index + 1] ?? "review";
}

function previousStep(step: FormStep): Step {
  const index = FORM_STEPS.indexOf(step);
  if (index <= 0) return "intro";
  return FORM_STEPS[index - 1] ?? "intro";
}

function canContinue(step: FormStep, answers: ApplicationAnswers): boolean {
  switch (step) {
    case "status":
      return answers.relationshipStatus !== null;
    case "interest":
      return answers.interest !== null;
    case "plan":
      return answers.dateType !== null;
    case "excitement":
      return answers.excitement >= 1 && answers.excitement <= 10;
    case "when":
      return answers.preferredDate !== null && isTodayOrFuture(answers.preferredDate);
    case "requests":
      return answers.specialRequests.length <= REQUEST_LIMIT;
  }
}

export function DateExperience() {
  const reduceMotion = useReducedMotion() ?? false;
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<ApplicationAnswers>(EMPTY_ANSWERS);
  const [direction, setDirection] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const [whisper, setWhisper] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [notedRequest, setNotedRequest] = useState(false);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setAnswers(draft.answers);
      setStep(draft.step);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const needsSubmission =
      step === "review" || step === "approved" || step === "accepted";
    if (needsSubmission && !isSubmittable(answers)) {
      setStep("intro");
    }
  }, [hydrated, step, answers]);

  useEffect(() => {
    if (!hydrated) return;
    saveDraft({ step, answers });
  }, [hydrated, step, answers]);

  useEffect(() => {
    if (step !== "review") return;
    const timeout = window.setTimeout(() => setStep("approved"), 3400);
    return () => window.clearTimeout(timeout);
  }, [step]);

  function goTo(next: Step, dir: number) {
    setDirection(dir);
    setWhisper(null);
    setShakeKey(0);
    setStep(next);
  }

  function patch(partial: Partial<ApplicationAnswers>, nextWhisper?: string) {
    setAnswers((current) => ({ ...current, ...partial }));
    if (nextWhisper) setWhisper(nextWhisper);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isFormStep(step)) return;
    if (!canContinue(step, answers)) {
      setWhisper(COMMITTEE_NUDGE);
      setShakeKey((value) => value + 1);
      return;
    }
    goTo(nextStep(step), 1);
  }

  function handleRequests(value: string) {
    const next = value.slice(0, REQUEST_LIMIT);
    patch({ specialRequests: next });
    if (next.trim().length === 0) {
      setNotedRequest(false);
      return;
    }
    if (!notedRequest) {
      setNotedRequest(true);
      setWhisper(REQUEST_WHISPER);
    }
  }

  function restart() {
    clearDraft();
    setAnswers(EMPTY_ANSWERS);
    setNotedRequest(false);
    setWhisper(null);
    setDirection(-1);
    setStep("intro");
  }

  const variants = {
    enter: (dir: number) => ({
      x: reduceMotion ? 0 : dir * 28,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: reduceMotion ? 0 : dir * -28,
      opacity: 0,
    }),
  };

  const whatsappUrl = isSubmittable(answers)
    ? buildWhatsAppUrl(toShareableApplication(answers))
    : null;

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <Scene celebrating={step === "approved" || step === "accepted"} />
      {step === "accepted" ? <ConfettiBurst /> : null}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-4 py-8 sm:py-10">
        <section className="relative my-auto w-full rounded-[2rem] border border-white/80 bg-milk/85 px-5 py-6 shadow-[0_30px_80px_-32px_rgba(210,56,96,0.65)] backdrop-blur-md sm:px-7 sm:py-8">
          <div className="pointer-events-none absolute inset-2.5 rounded-[1.45rem] border border-cherry/10" />
          <div className="relative">
            {!hydrated ? (
              <div className="h-80 animate-pulse rounded-[1.4rem] bg-blush/40" />
            ) : (
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reduceMotion ? 0.12 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {step === "intro" ? (
                    <Intro
                      reduceMotion={reduceMotion}
                      onStart={() => goTo("status", 1)}
                    />
                  ) : null}

                  {step === "review" ? <ReviewingScreen /> : null}

                  {(step === "approved" || step === "accepted") &&
                  isSubmittable(answers) ? (
                    <Finale
                      answers={answers}
                      accepted={step === "accepted"}
                      whatsappUrl={whatsappUrl}
                      onAccept={() => goTo("accepted", 1)}
                      onRestart={restart}
                    />
                  ) : null}

                  {isFormStep(step) ? (
                    <form onSubmit={handleSubmit}>
                      <ProgressHearts
                        current={FORM_STEPS.indexOf(step) + 1}
                        total={FORM_STEPS.length}
                      />
                      <h2 className="mt-5 font-display text-[1.7rem] leading-[1.15] text-wine sm:text-[2rem]">
                        {QUESTIONS[step].title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-wine/65">
                        {QUESTIONS[step].hint}
                      </p>

                      {step === "status" ? (
                        <ChoiceGroup
                          name={QUESTIONS.status.title}
                          options={RELATIONSHIP_OPTIONS}
                          value={answers.relationshipStatus}
                          onChange={(id) =>
                            patch({ relationshipStatus: id }, whisperForChoice(id))
                          }
                        />
                      ) : null}

                      {step === "interest" ? (
                        <ChoiceGroup
                          name={QUESTIONS.interest.title}
                          options={INTEREST_OPTIONS}
                          value={answers.interest}
                          onChange={(id) =>
                            patch({ interest: id }, whisperForChoice(id))
                          }
                        />
                      ) : null}

                      {step === "plan" ? (
                        <ChoiceGroup
                          name={QUESTIONS.plan.title}
                          options={DATE_TYPES}
                          value={answers.dateType}
                          onChange={(id) =>
                            patch({ dateType: id }, whisperForChoice(id))
                          }
                        />
                      ) : null}

                      {step === "excitement" ? (
                        <ExcitementSlider
                          value={answers.excitement}
                          onChange={(excitement) => patch({ excitement })}
                          onCommit={(excitement) =>
                            patch(
                              { excitement },
                              excitementWhisper(excitement),
                            )
                          }
                        />
                      ) : null}

                      {step === "when" ? (
                        <DateCalendar
                          value={answers.preferredDate}
                          onChange={(preferredDate) =>
                            patch(
                              { preferredDate },
                              whisper === DATE_WHISPER
                                ? pickWhisper(whisper)
                                : DATE_WHISPER,
                            )
                          }
                        />
                      ) : null}

                      {step === "requests" ? (
                        <div className="mt-5">
                          <textarea
                            value={answers.specialRequests}
                            onChange={(event) => handleRequests(event.target.value)}
                            maxLength={REQUEST_LIMIT}
                            rows={4}
                            placeholder="A song, a dessert, a tiny bit of chaos..."
                            aria-label={QUESTIONS.requests.title}
                            className="w-full resize-none rounded-2xl border border-rose/40 bg-white/80 px-4 py-3 text-base leading-relaxed text-ink outline-none placeholder:text-wine/35 focus:border-cherry"
                          />
                          <p className="mt-2 text-right text-xs text-wine/50">
                            {answers.specialRequests.length}/{REQUEST_LIMIT}
                          </p>
                        </div>
                      ) : null}

                      {whisper ? <Whisper message={whisper} /> : null}

                      <div className="mt-6 grid grid-cols-[auto_1fr] items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            if (isFormStep(step)) goTo(previousStep(step), -1);
                          }}
                          className="rounded-full px-3 py-3 text-sm font-semibold text-wine/70 transition hover:text-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry"
                        >
                          Back
                        </button>
                        <motion.div
                          key={shakeKey}
                          animate={
                            shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }
                          }
                          transition={{ duration: 0.35 }}
                        >
                          <CherryButton
                            type="submit"
                            aria-disabled={!canContinue(step, answers)}
                            className={
                              canContinue(step, answers) ? undefined : "opacity-50"
                            }
                          >
                            {step === "requests" ? "Submit application" : "Continue"}
                          </CherryButton>
                        </motion.div>
                      </div>
                    </form>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function Intro({
  onStart,
  reduceMotion,
}: {
  onStart: () => void;
  reduceMotion: boolean;
}) {
  const [refusals, setRefusals] = useState(0);
  const noScale = Math.max(0.34, 1 - refusals * 0.16);

  return (
    <div className="relative flex flex-col items-center px-1 py-2 text-center">
      <Flower2 className="absolute top-0 left-0 text-rose" size={22} aria-hidden />
      <Flower2 className="absolute top-1 right-0 text-rose" size={18} aria-hidden />
      <motion.div
        className="mt-6 mb-5 flex size-[4.5rem] items-center justify-center rounded-full bg-cherry text-white shadow-[0_16px_30px_-12px_rgba(210,56,96,0.95)]"
        animate={reduceMotion ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart className="fill-white" size={28} aria-hidden />
      </motion.div>
      <p className="text-[11px] font-semibold tracking-[0.22em] text-cherry uppercase">
        A very serious invitation
      </p>
      <h1 className="mt-3 font-display text-[1.7rem] leading-[1.12] text-wine sm:text-[2rem]">
        OFFICIAL DATE APPLICATION 💌
      </h1>
      <p className="mt-4 text-lg leading-snug text-ink/85">
        Someone has a very important question for you...
      </p>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-wine/70">
        Before we proceed, please complete this very serious application.
      </p>
      <CherryButton type="button" onClick={onStart} className="mt-8">
        Start Application 💗
      </CherryButton>
      <RunawayNo
        trigger="click"
        scale={noScale}
        className="mt-2 h-36"
        onDodge={() => setRefusals((count) => count + 1)}
      />
      <p className="min-h-5 text-sm text-wine/65" aria-live="polite">
        {refusals > 0 ? dodgeLine(refusals) : ""}
      </p>
    </div>
  );
}
