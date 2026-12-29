import * as e from "@radix-ui/react-dialog";
import { X as t } from "lucide-react";
import "react";
import { cn as n, focusRing as r } from "../../lib/utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/dialog.tsx
function o(t) {
	return /* @__PURE__ */ i(e.Root, { ...t });
}
function s(t) {
	return /* @__PURE__ */ i(e.Trigger, { ...t });
}
function c(t) {
	return /* @__PURE__ */ i(e.Close, { ...t });
}
function l({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Overlay, {
		className: n("ember-motion fixed inset-0 z-50 bg-overlay", "animate-in fade-in-0 animation-duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", t),
		...r
	});
}
function u({ className: o, children: s, ...c }) {
	return /* @__PURE__ */ a(e.Portal, { children: [/* @__PURE__ */ i(l, {}), /* @__PURE__ */ a(e.Content, {
		className: n("ember-motion fixed top-1/2 right-4 left-4 z-50 mx-auto max-w-md -translate-y-1/2", "rounded-xl bg-surface p-6 text-foreground shadow-pop", "animate-in fade-in-0 zoom-in-95 animation-duration-200", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", "sm:right-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2", o),
		...c,
		children: [s, /* @__PURE__ */ i(e.Close, {
			className: n("absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-md text-muted-foreground", "hover:bg-muted hover:text-foreground", r),
			"aria-label": "Close",
			children: /* @__PURE__ */ i(t, { className: "size-4" })
		})]
	})] });
}
function d({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		className: n("mb-4 grid gap-1 pr-10", e),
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
function m({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		className: n("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", e),
		...t
	});
}
export { o as Dialog, c as DialogClose, u as DialogContent, p as DialogDescription, m as DialogFooter, d as DialogHeader, f as DialogTitle, s as DialogTrigger };
