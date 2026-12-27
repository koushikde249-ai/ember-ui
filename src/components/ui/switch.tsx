import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as React from "react";
import { cn, focusRing } from "@/lib/utils";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-muted shadow-border",
        "transition-colors duration-150",
        "data-[state=checked]:bg-ember",
        "disabled:cursor-not-allowed disabled:opacity-45",
        focusRing,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-5 translate-x-0.5 rounded-full bg-surface shadow-border",
          "transition-transform duration-150 ease-out",
          "data-[state=checked]:translate-x-5 data-[state=checked]:bg-ember-foreground",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
