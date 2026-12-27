import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const alertVariants = cva("rounded-lg p-4 shadow-border", {
  variants: {
    variant: {
      neutral: "bg-surface text-foreground",
      ember: "bg-ember-soft text-foreground",
      danger: "bg-danger-soft text-foreground",
    },
  },
  defaultVariants: { variant: "neutral" },
});

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return <div role="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

function AlertTitle({ className, ...props }: React.ComponentProps<"h4">) {
  return <h4 className={cn("text-sm font-semibold", className)} {...props} />;
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-1 text-sm leading-relaxed text-muted-foreground", className)} {...props} />;
}

export { Alert, AlertTitle, AlertDescription };
