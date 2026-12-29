import * as e from "@radix-ui/react-switch";
import "react";
import { cn as t, focusRing as n } from "../../lib/utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/switch.tsx
function i({ className: i, ...a }) {
	return /* @__PURE__ */ r(e.Root, {
		className: t("peer inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-muted shadow-border", "transition-colors duration-150", "data-[state=checked]:bg-ember", "disabled:cursor-not-allowed disabled:opacity-45", n, i),
		...a,
		children: /* @__PURE__ */ r(e.Thumb, { className: t("pointer-events-none block size-5 translate-x-0.5 rounded-full bg-surface shadow-border", "transition-transform duration-150 ease-out", "data-[state=checked]:translate-x-5 data-[state=checked]:bg-ember-foreground") })
	});
}
export { i as Switch };
