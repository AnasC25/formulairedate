import { Heart } from "lucide-react";

export function ProgressHearts({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div
      className="flex items-center justify-between"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`Question ${current} of ${total}`}
    >
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, index) => {
          const filled = index < current;
          return (
            <Heart
              key={index}
              size={15}
              aria-hidden
              className={filled ? "fill-cherry text-cherry" : "text-rose"}
            />
          );
        })}
      </div>
      <p className="text-[11px] font-semibold tracking-[0.18em] text-wine/55">
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
    </div>
  );
}
