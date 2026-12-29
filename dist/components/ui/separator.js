import * as e from "@radix-ui/react-separator";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/separator.tsx
function r({ className: r, orientation: i = "horizontal", decorative: a = !0, ...o }) {
	return /* @__PURE__ */ n(e.Root, {
		decorative: a,
		orientation: i,
		className: t("shrink-0 bg-line", i === "horizontal" ? "h-px w-full" : "h-full w-px", r),
		...o
	});
}
export { r as Separator };
