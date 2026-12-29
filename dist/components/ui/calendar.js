import { ChevronDown as e, ChevronLeft as t, ChevronRight as n } from "lucide-react";
import "react";
import { DayPicker as r } from "react-day-picker";
import { cn as i, focusRing as a } from "../../lib/utils.js";
import { jsx as o } from "react/jsx-runtime";
// src/components/ui/calendar.tsx
function s({ orientation: r, className: a }) {
	return /* @__PURE__ */ o(r === "left" ? t : r === "right" ? n : e, { className: i("size-4", a) });
}
function c({ className: e, classNames: t, showOutsideDays: n = !0, ...c }) {
	return /* @__PURE__ */ o(r, {
		showOutsideDays: n,
		weekStartsOn: 1,
		className: i("w-fit", e),
		classNames: {
			root: "w-fit",
			months: "relative flex flex-col",
			month: "flex w-full flex-col gap-3",
			month_caption: "flex h-11 items-center justify-center",
			caption_label: "text-sm font-medium",
			nav: "absolute inset-x-0 top-0 flex h-11 items-center justify-between",
			button_previous: i("inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted", a),
			button_next: i("inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted", a),
			month_grid: "w-full border-collapse",
			weekdays: "flex",
			weekday: "flex w-11 items-center justify-center text-xs font-medium text-muted-foreground",
			weeks: "flex flex-col",
			week: "mt-1 flex w-full",
			day: "flex size-11 items-center justify-center p-0 text-center text-sm",
			day_button: i("inline-flex size-10 items-center justify-center rounded-md text-sm hover:bg-muted", a),
			selected: "[&>button]:bg-ember [&>button]:text-ember-foreground [&>button]:hover:bg-ember",
			today: "[&>button]:ring-1 [&>button]:ring-ember",
			outside: "text-muted-foreground opacity-50",
			disabled: "text-muted-foreground opacity-40",
			hidden: "invisible",
			...t
		},
		components: { Chevron: s },
		...c
	});
}
export { c as Calendar };
