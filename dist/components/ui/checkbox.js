import * as e from "@radix-ui/react-checkbox";
import { Check as t } from "lucide-react";
import "react";
import { cn as n, focusRing as r } from "../../lib/utils.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/ui/checkbox.tsx
function a({ className: a, ...o }) {
	return /* @__PURE__ */ i(e.Root, {
		className: n("peer relative size-5 shrink-0 rounded-sm bg-surface shadow-border", "after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2", "data-[state=checked]:bg-ember data-[state=checked]:text-ember-foreground", "disabled:cursor-not-allowed disabled:opacity-45", r, a),
		...o,
		children: /* @__PURE__ */ i(e.Indicator, {
			className: "flex items-center justify-center text-current",
			children: /* @__PURE__ */ i(t, {
				className: "size-3.5",
				strokeWidth: 2.5
			})
		})
	});
}
export { a as Checkbox };
