import * as e from "@radix-ui/react-tooltip";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/tooltip.tsx
function r(t) {
	return /* @__PURE__ */ n(e.Provider, { ...t });
}
function i(t) {
	return /* @__PURE__ */ n(e.Root, { ...t });
}
function a(t) {
	return /* @__PURE__ */ n(e.Trigger, { ...t });
}
function o({ className: r, sideOffset: i = 8, ...a }) {
	return /* @__PURE__ */ n(e.Portal, { children: /* @__PURE__ */ n(e.Content, {
		sideOffset: i,
		className: t("ember-motion z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background shadow-pop", "animate-in fade-in-0 zoom-in-95 animation-duration-150", r),
		...a
	}) });
}
export { i as Tooltip, o as TooltipContent, r as TooltipProvider, a as TooltipTrigger };
