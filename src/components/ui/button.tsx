import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] px-4 text-[.95rem] font-semibold transition-colors disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "bg-gold text-ink hover:bg-[#e6cd96]",
        outline: "border border-[#5b6885] text-text hover:border-gold hover:text-gold",
        ghost: "text-silver hover:bg-card hover:text-text",
      },
      size: { md: "", sm: "min-h-11 px-3 text-sm sm:min-h-9", icon: "w-11 px-0" },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);
export function Button({ className, variant, size, type = "button", ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
