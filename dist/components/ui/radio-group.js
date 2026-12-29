import * as e from "@radix-ui/react-radio-group";
import "react";
import { cn as t, focusRing as n } from "../../lib/utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/radio-group.tsx
function i({ className: n, ...i }) {
	return /* @__PURE__ */ r(e.Root, {
		className: t("grid gap-2", n),
		...i
	});
}
function a({ className: i, ...a }) {
	return /* @__PURE__ */ r(e.Item, {
		className: t("relative size-5 shrink-0 rounded-full bg-surface shadow-border", "after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2", "disabled:cursor-not-allowed disabled:opacity-45", n, i),
		...a,
		children: /* @__PURE__ */ r(e.Indicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ r("span", { className: "size-2.5 rounded-full bg-ember" })
		})
	});
}
export { i as RadioGroup, a as RadioGroupItem };
