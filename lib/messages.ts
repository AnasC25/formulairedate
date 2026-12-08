const CHOICE_WHISPERS: Record<string, string> = {
  waiting: "Patience looks very good on you.",
  secretly: "Secret noted. I am also extremely normal about this.",
  already: "Already thinking about someone? How wonderfully specific.",
  absolutely: "Absolutely is my favorite word now.",
  obviously: "Obviously. The minutes will reflect that.",
  question: "Correct. It was never really a question.",
  dinner: "The candles have been emotionally notified.",
  movie: "I will bravely pretend to watch the movie.",
  sunset: "The sky is already practicing.",
  surprise: "A surprise. Bold. Mission accepted.",
};

const WHISPERS = [
  "Filing this under extremely good news.",
  "The butterflies in the office just clocked in.",
  "Noted, with a tiny heart in the margin.",
  "This answer is getting framed.",
  "Chemistry levels: unreasonable, in a good way.",
  "The committee of one is already smiling.",
  "Adding extra sparkle to the file.",
  "Scientifically speaking, this is adorable.",
];

export const COMMITTEE_NUDGE = "The committee needs an answer first.";

export const DODGE_LINES = [
  "The no button has stage fright.",
  "It moved. Deeply suspicious.",
  "Your yes is getting louder.",
  "At this point the universe has voted.",
  "Resistance is cute, and also useless.",
];

export const REVIEW_LINES = [
  "Checking chemistry levels...",
  "Consulting the good kind of stars...",
  "Stamping this with extra hearts...",
];

export const DATE_WHISPER = "Locking that day in ink and glitter.";
export const REQUEST_WHISPER = "Writing this down in my best handwriting.";

export function whisperForChoice(id: string): string {
  return CHOICE_WHISPERS[id] ?? pickWhisper(null);
}

export function excitementWhisper(value: number): string {
  if (value >= 8) return "That number just made the whole room blush.";
  if (value >= 5) return "A solid flutter. The committee can work with this.";
  return "A slow burn. Mysterious. We respect it.";
}

export function pickWhisper(previous: string | null): string {
  const pool = WHISPERS.filter((line) => line !== previous);
  const source = pool.length > 0 ? pool : WHISPERS;
  const index = Math.floor(Math.random() * source.length);
  return source[index] ?? WHISPERS[0];
}

export function dodgeLine(attempts: number): string {
  if (attempts <= 0) return "There is a theoretical no. It is very shy.";
  return DODGE_LINES[(attempts - 1) % DODGE_LINES.length] ?? DODGE_LINES[0];
}
