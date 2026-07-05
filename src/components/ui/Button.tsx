import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-700 text-white shadow-soft hover:bg-brand-800 hover:shadow-card",
        teal: "bg-teal-500 text-white shadow-soft hover:bg-teal-600 hover:shadow-glow",
        whatsapp:
          "bg-[#25D366] text-white shadow-soft hover:bg-[#1fb855] hover:shadow-card",
        outline:
          "border-2 border-brand-200 bg-white text-brand-700 hover:border-brand-300 hover:bg-brand-50",
        ghost: "text-brand-700 hover:bg-brand-50",
        white: "bg-white text-brand-700 shadow-soft hover:bg-mist",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[15px]",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  href: string;
}

/** Anchor-based button — every CTA on the site is a link (tel:, wa.me, #anchor). */
export const Button = React.forwardRef<HTMLAnchorElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
