import * as SliderPrimitive from "@radix-ui/react-slider";
import * as React from "react";
import { cn, focusRing } from "@/lib/utils";

function Slider({ className, ...props }: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      className={cn("relative flex w-full touch-none items-center py-3 select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full bg-ember" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        className={cn(
          "block size-5 rounded-full bg-surface shadow-border",
          "disabled:pointer-events-none disabled:opacity-45",
          focusRing,
        )}
      />
    </SliderPrimitive.Root>
  );
}

export { Slider };
