import { Flower2, Heart, Sparkles } from "lucide-react";

type Floater = {
  kind: "heart" | "flower" | "spark";
  left: string;
  size: number;
  delay: string;
  duration: string;
};

const CALM_FLOATERS: Floater[] = [
  { kind: "heart", left: "6%", size: 16, delay: "0s", duration: "14s" },
  { kind: "flower", left: "18%", size: 18, delay: "2s", duration: "17s" },
  { kind: "spark", left: "30%", size: 14, delay: "4.5s", duration: "13s" },
  { kind: "heart", left: "46%", size: 20, delay: "1.2s", duration: "16s" },
  { kind: "flower", left: "62%", size: 16, delay: "3.4s", duration: "15s" },
  { kind: "heart", left: "76%", size: 14, delay: "0.6s", duration: "18s" },
  { kind: "spark", left: "88%", size: 15, delay: "2.8s", duration: "12s" },
];

const CELEBRATION_FLOATERS: Floater[] = [
  { kind: "heart", left: "12%", size: 22, delay: "0.2s", duration: "9s" },
  { kind: "heart", left: "24%", size: 18, delay: "1.1s", duration: "11s" },
  { kind: "flower", left: "38%", size: 20, delay: "0.4s", duration: "10s" },
  { kind: "heart", left: "52%", size: 26, delay: "1.6s", duration: "12s" },
  { kind: "spark", left: "66%", size: 16, delay: "0.8s", duration: "9s" },
  { kind: "heart", left: "80%", size: 20, delay: "0.1s", duration: "10s" },
  { kind: "flower", left: "92%", size: 18, delay: "1.4s", duration: "11s" },
];

function FloaterIcon({ floater }: { floater: Floater }) {
  const className = "text-cherry/55";
  if (floater.kind === "flower") {
    return <Flower2 className="text-rose" size={floater.size} aria-hidden />;
  }
  if (floater.kind === "spark") {
    return <Sparkles className="text-gold" size={floater.size} aria-hidden />;
  }
  return (
    <Heart className={`${className} fill-cherry/40`} size={floater.size} aria-hidden />
  );
}

export function Scene({ celebrating = false }: { celebrating?: boolean }) {
  const floaters = celebrating
    ? [...CALM_FLOATERS, ...CELEBRATION_FLOATERS]
    : CALM_FLOATERS;

  return (
    <div className="scene-wash pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {floaters.map((floater) => (
        <span
          key={`${floater.kind}-${floater.left}-${floater.delay}`}
          className="drifter absolute bottom-0"
          style={{
            left: floater.left,
            animationDelay: floater.delay,
            animationDuration: floater.duration,
          }}
        >
          <FloaterIcon floater={floater} />
        </span>
      ))}
    </div>
  );
}
