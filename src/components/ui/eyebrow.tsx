import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Small uppercase label with a leading gold tick — used to introduce sections.
 */
export function Eyebrow({ children, className, tone = "dark" }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em]",
        tone === "dark" ? "text-navy-500" : "text-paper/60",
        className
      )}
    >
      <span className="h-px w-6 bg-gold-500" aria-hidden="true" />
      {children}
    </span>
  );
}
