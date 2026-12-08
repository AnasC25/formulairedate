import {
  type ApplicationAnswers,
  type Step,
  isStep,
  sanitizeAnswers,
} from "@/lib/application";

const STORAGE_KEY = "date-application-draft";

export type ApplicationDraft = {
  step: Step;
  answers: ApplicationAnswers;
};

export function loadDraft(): ApplicationDraft | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (!isStep(record.step)) return null;
    return {
      step: record.step,
      answers: sanitizeAnswers(record.answers),
    };
  } catch {
    return null;
  }
}

export function saveDraft(draft: ApplicationDraft): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Private browsing can block storage. The in-memory answers still survive the steps.
  }
}

export function clearDraft(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures and keep the reset in memory.
  }
}
