import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { DayPicker, type ChevronProps } from "react-day-picker";
import { cn, focusRing } from "@/lib/utils";

function CalendarChevron({ orientation, className }: ChevronProps) {
  const Icon = orientation === "left" ? ChevronLeft : orientation === "right" ? ChevronRight : ChevronDown;
  return <Icon className={cn("size-4", className)} />;
}

function Calendar({ className, classNames, showOutsideDays = true, ...props }: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      weekStartsOn={1}
      className={cn("w-fit", className)}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col",
        month: "flex w-full flex-col gap-3",
        month_caption: "flex h-11 items-center justify-center",
        caption_label: "text-sm font-medium",
        nav: "absolute inset-x-0 top-0 flex h-11 items-center justify-between",
        button_previous: cn(
          "inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted",
          focusRing,
        ),
        button_next: cn(
          "inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted",
          focusRing,
        ),
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "flex w-11 items-center justify-center text-xs font-medium text-muted-foreground",
        weeks: "flex flex-col",
        week: "mt-1 flex w-full",
        day: "flex size-11 items-center justify-center p-0 text-center text-sm",
        day_button: cn(
          "inline-flex size-10 items-center justify-center rounded-md text-sm hover:bg-muted",
          focusRing,
        ),
        selected: "[&>button]:bg-ember [&>button]:text-ember-foreground [&>button]:hover:bg-ember",
        today: "[&>button]:ring-1 [&>button]:ring-ember",
        outside: "text-muted-foreground opacity-50",
        disabled: "text-muted-foreground opacity-40",
        hidden: "invisible",
        ...classNames,
      }}
      components={{ Chevron: CalendarChevron }}
      {...props}
    />
  );
}

export { Calendar };
