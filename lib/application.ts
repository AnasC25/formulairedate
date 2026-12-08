export const RELATIONSHIP_OPTIONS = [
  { id: "waiting", label: "Waiting for a date" },
  { id: "secretly", label: "Secretly waiting for someone" },
  { id: "already", label: "Already thinking about someone ❤️" },
] as const;

export const INTEREST_OPTIONS = [
  { id: "absolutely", label: "Absolutely YES" },
  { id: "obviously", label: "Obviously YES" },
  { id: "question", label: "Is that even a question?" },
] as const;

export const DATE_TYPES = [
  { id: "dinner", label: "Romantic dinner 🍷" },
  { id: "movie", label: "Movie night 🍿" },
  { id: "sunset", label: "Sunset walk 🌅" },
  { id: "surprise", label: "Surprise date 🎁" },
] as const;

export const FORM_STEPS = [
  "status",
  "interest",
  "plan",
  "excitement",
  "when",
  "requests",
] as const;

export const STEPS = [
  "intro",
  ...FORM_STEPS,
  "review",
  "approved",
  "accepted",
] as const;

export const REQUEST_LIMIT = 240;

export type RelationshipStatus = (typeof RELATIONSHIP_OPTIONS)[number]["id"];
export type InterestAnswer = (typeof INTEREST_OPTIONS)[number]["id"];
export type DateType = (typeof DATE_TYPES)[number]["id"];
export type FormStep = (typeof FORM_STEPS)[number];
export type Step = (typeof STEPS)[number];

export type ApplicationAnswers = {
  relationshipStatus: RelationshipStatus | null;
  interest: InterestAnswer | null;
  dateType: DateType | null;
  excitement: number;
  preferredDate: string | null;
  specialRequests: string;
};

export type SubmittableAnswers = ApplicationAnswers & {
  relationshipStatus: RelationshipStatus;
  interest: InterestAnswer;
  dateType: DateType;
  preferredDate: string;
};

export type ShareableApplication = {
  relationshipStatus: string;
  interest: string;
  dateType: string;
  excitement: number;
  preferredDate: string;
  specialRequests: string;
};

export const EMPTY_ANSWERS: ApplicationAnswers = {
  relationshipStatus: null,
  interest: null,
  dateType: null,
  excitement: 8,
  preferredDate: null,
  specialRequests: "",
};

type Option<T extends string> = { id: T; label: string };

export function isFormStep(step: Step): step is FormStep {
  return (FORM_STEPS as readonly string[]).includes(step);
}

export function isStep(value: unknown): value is Step {
  return typeof value === "string" && (STEPS as readonly string[]).includes(value);
}

export function optionLabel<T extends string>(
  options: readonly Option<T>[],
  id: T,
): string {
  return options.find((option) => option.id === id)?.label ?? id;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function isTodayOrFuture(iso: string): boolean {
  if (!isIsoDate(iso)) return false;
  const [year, month, day] = iso.split("-").map(Number);
  const selected = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected >= today;
}

export function formatPreferredDate(iso: string): string {
  if (!isIsoDate(iso)) return iso;
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function displayNote(value: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "No special requests — surprise me.";
}

export function isSubmittable(
  answers: ApplicationAnswers,
): answers is SubmittableAnswers {
  return (
    answers.relationshipStatus !== null &&
    answers.interest !== null &&
    answers.dateType !== null &&
    answers.preferredDate !== null &&
    isIsoDate(answers.preferredDate) &&
    answers.excitement >= 1 &&
    answers.excitement <= 10 &&
    answers.specialRequests.length <= REQUEST_LIMIT
  );
}

export function toShareableApplication(
  answers: SubmittableAnswers,
): ShareableApplication {
  return {
    relationshipStatus: optionLabel(
      RELATIONSHIP_OPTIONS,
      answers.relationshipStatus,
    ),
    interest: optionLabel(INTEREST_OPTIONS, answers.interest),
    dateType: optionLabel(DATE_TYPES, answers.dateType),
    excitement: answers.excitement,
    preferredDate: formatPreferredDate(answers.preferredDate),
    specialRequests: answers.specialRequests.trim(),
  };
}

function isOneOf<T extends string>(
  value: unknown,
  options: readonly Option<T>[],
): value is T {
  return (
    typeof value === "string" && options.some((option) => option.id === value)
  );
}

export function sanitizeAnswers(value: unknown): ApplicationAnswers {
  if (typeof value !== "object" || value === null) return EMPTY_ANSWERS;
  const record = value as Record<string, unknown>;
  const excitement = Number(record.excitement);
  const note =
    typeof record.specialRequests === "string" ? record.specialRequests : "";
  const preferredDate =
    typeof record.preferredDate === "string" && isIsoDate(record.preferredDate)
      ? record.preferredDate
      : null;

  return {
    relationshipStatus: isOneOf(record.relationshipStatus, RELATIONSHIP_OPTIONS)
      ? record.relationshipStatus
      : null,
    interest: isOneOf(record.interest, INTEREST_OPTIONS) ? record.interest : null,
    dateType: isOneOf(record.dateType, DATE_TYPES) ? record.dateType : null,
    excitement:
      Number.isFinite(excitement) && excitement >= 1 && excitement <= 10
        ? Math.round(excitement)
        : EMPTY_ANSWERS.excitement,
    preferredDate,
    specialRequests: note.slice(0, REQUEST_LIMIT),
  };
}
