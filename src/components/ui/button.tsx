import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-navy-900 text-paper hover:bg-navy-800 shadow-[0_1px_2px_rgba(7,17,30,0.18)] hover:shadow-[0_10px_30px_-12px_rgba(7,17,30,0.55)] hover:-translate-y-0.5",
        gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[0_1px_2px_rgba(154,122,71,0.25)] hover:shadow-[0_12px_30px_-12px_rgba(201,168,106,0.7)] hover:-translate-y-0.5",
        outline:
          "border border-navy-200 bg-transparent text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-paper",
        "outline-light":
          "border border-white/25 bg-transparent text-paper hover:border-gold-500 hover:text-gold-400",
        ghost:
          "bg-transparent text-navy-900 hover:bg-navy-50 hover:text-navy-950",
        link: "text-navy-900 underline-offset-4 hover:text-gold-600 hover:underline rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        default: "h-11 px-6",
        lg: "h-13 px-8 text-[15px] py-3.5",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
