import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        solid: "bg-ember text-ember-foreground",
        soft: "bg-ember-soft text-ember",
        neutral: "bg-muted text-foreground",
        danger: "bg-danger-soft text-danger",
        destructive: "bg-danger-soft text-danger",
      },
    },
    defaultVariants: { variant: "soft" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
