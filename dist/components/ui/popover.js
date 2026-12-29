import * as e from "@radix-ui/react-popover";
import "react";
import { cn as t, popMotion as n } from "../../lib/utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/popover.tsx
function i(t) {
	return /* @__PURE__ */ r(e.Root, { ...t });
}
function a(t) {
	return /* @__PURE__ */ r(e.Trigger, { ...t });
}
function o({ className: i, align: a = "start", sideOffset: o = 8, ...s }) {
	return /* @__PURE__ */ r(e.Portal, { children: /* @__PURE__ */ r(e.Content, {
		align: a,
		sideOffset: o,
		className: t(n, "p-3", i),
		...s
	}) });
}
export { i as Popover, o as PopoverContent, a as PopoverTrigger };
