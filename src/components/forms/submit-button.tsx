"use client";

import { useFormStatus } from "react-dom";

/** `tone="action"` is the theme's one action colour (src/app/theme.css), for the forms visitors fill in; the default keeps the cream
 *  brand button the agents' pages use. */
export function SubmitButton({
  children,
  disabled = false,
  tone = "brand",
}: {
  children: React.ReactNode;
  disabled?: boolean;
  tone?: "brand" | "action";
}) {
  const { pending } = useFormStatus();

  return (
    <button
      className={
        tone === "action"
          ? "btn-action w-full"
          : "gold-gradient-button h-12 w-full rounded-xl px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
      }
      type="submit"
      disabled={pending || disabled}
    >
      {pending ? "Submitting..." : children}
    </button>
  );
}
