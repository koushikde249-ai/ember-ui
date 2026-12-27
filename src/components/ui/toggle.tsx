import * as TogglePrimitive from "@radix-ui/react-toggle";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn, focusRing } from "@/lib/utils";

const toggleVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap",
    "transition duration-150 ember-press",
    "disabled:pointer-events-none disabled:opacity-45",
    "[&_svg]:size-4",
    focusRing,
  ].join(" "),
  {
    variants: {
      variant: {
        ghost: "text-foreground hover:bg-muted data-[state=on]:bg-ember data-[state=on]:text-ember-foreground",
        segment:
          "h-10 flex-1 rounded-sm px-3 text-muted-foreground data-[state=on]:bg-surface data-[state=on]:text-foreground data-[state=on]:shadow-border",
      },
      size: {
        sm: "h-9 px-2.5",
        md: "h-11 px-3",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return <TogglePrimitive.Root className={cn(toggleVariants({ variant, size }), className)} {...props} />;
}

function ToggleGroup({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      className={cn("inline-flex items-center gap-1 rounded-md bg-muted p-1", className)}
      {...props}
    />
  );
}

function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item className={cn(toggleVariants({ variant: "segment", size: "sm" }), className)} {...props} />
  );
}

export { Toggle, ToggleGroup, ToggleGroupItem, toggleVariants };
