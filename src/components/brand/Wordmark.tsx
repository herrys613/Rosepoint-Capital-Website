import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Rosepoint Capital wordmark: a faceted mark paired with the company name.
 */
export function Wordmark({ className, tone = "dark" }: WordmarkProps) {
  const text = tone === "dark" ? "text-navy-900" : "text-paper";
  const sub = tone === "dark" ? "text-navy-400" : "text-paper/55";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 3.5 L27 10 v12 L16 28.5 L5 22 V10 Z"
          stroke="#C9A86A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M16 9 L21.5 12.2 v6.6 L16 22 L10.5 18.8 v-6.6 Z"
          stroke="#C9A86A"
          strokeWidth="1.1"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <circle cx="16" cy="15.7" r="1.9" fill="#C9A86A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[17px] font-semibold tracking-tight",
            text
          )}
        >
          Rosepoint
        </span>
        <span
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.32em]",
            sub
          )}
        >
          Capital
        </span>
      </span>
    </span>
  );
}
