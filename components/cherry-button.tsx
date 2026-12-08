import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type CherryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
};

export function CherryButton({
  className,
  type = "button",
  fullWidth = true,
  ...props
}: CherryButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full bg-cherry px-6 py-3.5 text-base font-semibold text-white shadow-[0_16px_32px_-14px_rgba(210,56,96,0.95)] transition hover:bg-wine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine",
        fullWidth && "w-full",
        className,
      )}
      {...props}
    />
  );
}
