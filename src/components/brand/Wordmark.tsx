import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
}

/**
 * Rosepoint Capital logo (gold mark + wordmark) from /public/logo.svg.
 */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo.svg`}
      alt="Rosepoint Capital"
      className={cn("h-9 w-auto shrink-0", className)}
    />
  );
}
