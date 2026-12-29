import * as e from "@radix-ui/react-dialog";
import { X as t } from "lucide-react";
import "react";
import { cn as n, focusRing as r } from "../../lib/utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/sheet.tsx
function o(t) {
	return /* @__PURE__ */ i(e.Root, { ...t });
}
function s(t) {
	return /* @__PURE__ */ i(e.Trigger, { ...t });
}
function c(t) {
	return /* @__PURE__ */ i(e.Close, { ...t });
}
var l = {
	right: "inset-y-0 right-0 h-full w-full max-w-md border-l border-line slide-in-from-right data-[state=closed]:slide-out-to-right",
	left: "inset-y-0 left-0 h-full w-full max-w-md border-r border-line slide-in-from-left data-[state=closed]:slide-out-to-left",
	bottom: "ember-sheet-bottom inset-x-0 bottom-0 h-auto w-full rounded-t-xl border-t border-line slide-in-from-bottom data-[state=closed]:slide-out-to-bottom"
};
function u({ className: o, children: s, side: c = "right", ...u }) {
	return /* @__PURE__ */ a(e.Portal, { children: [/* @__PURE__ */ i(e.Overlay, { className: n("ember-motion fixed inset-0 z-50 bg-overlay", "animate-in fade-in-0 animation-duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0") }), /* @__PURE__ */ a(e.Content, {
		className: n("ember-motion fixed z-50 flex flex-col gap-4 bg-surface p-6 text-foreground shadow-pop", "animate-in animation-duration-200 data-[state=closed]:animate-out", l[c], o),
		...u,
		children: [s, /* @__PURE__ */ i(e.Close, {
			className: n("absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-md text-muted-foreground", "hover:bg-muted hover:text-foreground", r),
			"aria-label": "Close",
			children: /* @__PURE__ */ i(t, { className: "size-4" })
		})]
	})] });
}
function d({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		className: n("grid gap-1 pr-10", e),
		...t
	});
}
function f({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Title, {
		className: n("font-display text-2xl font-medium tracking-tight", t),
		...r
	});
}
function p({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Description, {
		className: n("text-sm text-muted-foreground", t),
		...r
	});
}
export { o as Sheet, c as SheetClose, u as SheetContent, p as SheetDescription, d as SheetHeader, f as SheetTitle, s as SheetTrigger };
