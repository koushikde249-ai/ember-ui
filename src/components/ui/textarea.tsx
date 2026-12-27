import * as React from "react";
import { cn, focusRing } from "@/lib/utils";
import { useFieldControl } from "@/components/ui/field";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(function Textarea(
  { className, id, ...props },
  ref,
) {
  const field = useFieldControl();
  return (
    <textarea
      ref={ref}
      id={id ?? field?.id}
      aria-invalid={props["aria-invalid"] || field?.invalid || undefined}
      aria-describedby={props["aria-describedby"] ?? field?.describedBy}
      className={cn(
        "flex min-h-28 w-full resize-y rounded-md bg-surface px-3 py-3 text-sm text-foreground shadow-border",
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

export { Textarea };
