import * as e from "@radix-ui/react-progress";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/progress.tsx
function r({ className: r, value: i, ...a }) {
	return /* @__PURE__ */ n(e.Root, {
		value: i,
		className: t("relative h-2 w-full overflow-hidden rounded-full bg-muted", r),
		...a,
		children: /* @__PURE__ */ n(e.Indicator, {
			className: "h-full w-full bg-ember transition-transform duration-300 ease-out",
			style: { transform: `translateX(-${100 - (i ?? 0)}%)` }
		})
	});
}
export { r as Progress };
