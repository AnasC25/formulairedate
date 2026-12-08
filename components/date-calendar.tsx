"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cx } from "@/lib/cx";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIso(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function monthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

type DateCalendarProps = {
  value: string | null;
  onChange: (iso: string) => void;
};

export function DateCalendar({ value, onChange }: DateCalendarProps) {
  const [today, setToday] = useState<Date | null>(null);
  const [visibleMonth, setVisibleMonth] = useState<Date | null>(null);

  useEffect(() => {
    const now = new Date();
    const localToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setToday(localToday);
    setVisibleMonth(
      (current) => current ?? monthStart(value ? parseIso(value) : localToday),
    );
  }, [value]);

  const cells = useMemo(() => {
    if (!visibleMonth) return [];
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const leading = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: leading }, () => null);
    const days = Array.from(
      { length: daysInMonth },
      (_, index) => new Date(year, month, index + 1),
    );
    return [...blanks, ...days];
  }, [visibleMonth]);

  if (!today || !visibleMonth) {
    return (
      <div className="mt-5 h-72 animate-pulse rounded-[1.4rem] bg-white/60" aria-hidden />
    );
  }

  const monthLabel = visibleMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const atStart =
    visibleMonth.getFullYear() === today.getFullYear() &&
    visibleMonth.getMonth() === today.getMonth();
  const maxMonth = new Date(today.getFullYear(), today.getMonth() + 18, 1);
  const atEnd =
    visibleMonth.getFullYear() > maxMonth.getFullYear() ||
    (visibleMonth.getFullYear() === maxMonth.getFullYear() &&
      visibleMonth.getMonth() >= maxMonth.getMonth());

  return (
    <div className="mt-5 rounded-[1.4rem] bg-white/75 p-3 ring-1 ring-rose/35">
      <div className="mb-3 flex items-center justify-between px-1">
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-full text-wine transition hover:bg-blush disabled:opacity-30"
          onClick={() =>
            setVisibleMonth(
              new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1),
            )
          }
          disabled={atStart}
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <p className="font-display text-lg text-wine">{monthLabel}</p>
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-full text-wine transition hover:bg-blush disabled:opacity-30"
          onClick={() =>
            setVisibleMonth(
              new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1),
            )
          }
          disabled={atEnd}
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold tracking-wider text-wine/45">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1">
            {day}
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, index) => {
          if (!day) return <span key={`blank-${index}`} />;
          const iso = toIso(day);
          const isPast = day < today;
          const isSelected = value === iso;
          const isToday = iso === toIso(today);
          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              aria-pressed={isSelected}
              aria-current={isToday ? "date" : undefined}
              aria-label={day.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
              onClick={() => onChange(iso)}
              className={cx(
                "flex h-10 items-center justify-center rounded-full text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cherry",
                isSelected && "bg-cherry font-semibold text-white",
                !isSelected && isToday && "text-cherry ring-1 ring-cherry",
                !isSelected && !isPast && !isToday && "text-ink hover:bg-blush",
                isPast && "cursor-not-allowed text-wine/25",
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
