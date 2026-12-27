import * as React from "react";
import { cn, focusRing } from "@/lib/utils";
import { useFieldControl } from "@/components/ui/field";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(function Input(
  { className, id, ...props },
  ref,
) {
  const field = useFieldControl();
  const invalid = props["aria-invalid"] || field?.invalid || undefined;
  return (
    <input
      ref={ref}
      id={id ?? field?.id}
      aria-invalid={invalid}
      aria-describedby={props["aria-describedby"] ?? field?.describedBy}
      className={cn(
        "flex h-11 w-full rounded-md bg-surface px-3 text-sm text-foreground shadow-border",
        "placeholder:text-muted-foreground",
        "transition-[box-shadow] duration-150",
        "disabled:cursor-not-allowed disabled:opacity-45",
        "aria-invalid:ring-2 aria-invalid:ring-danger",
        focusRing,
        className,
      )}
      {...props}
    />
  );
});

export { Input };
