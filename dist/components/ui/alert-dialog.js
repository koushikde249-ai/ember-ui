import * as e from "@radix-ui/react-alert-dialog";
import "react";
import { cn as t } from "../../lib/utils.js";
import { buttonVariants as n } from "./button.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ui/alert-dialog.tsx
function a(t) {
	return /* @__PURE__ */ r(e.Root, { ...t });
}
function o(t) {
	return /* @__PURE__ */ r(e.Trigger, { ...t });
}
function s({ className: n, ...a }) {
	return /* @__PURE__ */ i(e.Portal, { children: [/* @__PURE__ */ r(e.Overlay, { className: t("ember-motion fixed inset-0 z-50 bg-overlay", "animate-in fade-in-0 animation-duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0") }), /* @__PURE__ */ r(e.Content, {
		className: t("ember-motion fixed top-1/2 right-4 left-4 z-50 mx-auto max-w-md -translate-y-1/2", "rounded-xl bg-surface p-6 text-foreground shadow-pop", "animate-in fade-in-0 zoom-in-95 animation-duration-200", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", "sm:right-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2", n),
		...a
	})] });
}
function c({ className: e, ...n }) {
	return /* @__PURE__ */ r("div", {
		className: t("grid gap-1", e),
		...n
	});
}
function l({ className: n, ...i }) {
	return /* @__PURE__ */ r(e.Title, {
		className: t("font-display text-2xl font-medium tracking-tight", n),
		...i
	});
}
function u({ className: n, ...i }) {
	return /* @__PURE__ */ r(e.Description, {
		className: t("text-sm leading-relaxed text-muted-foreground", n),
		...i
	});
}
function d({ className: e, ...n }) {
	return /* @__PURE__ */ r("div", {
		className: t("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", e),
		...n
	});
}
function f({ className: i, ...a }) {
	return /* @__PURE__ */ r(e.Cancel, {
		className: t(n({ variant: "secondary" }), i),
		...a
	});
}
function p({ className: i, variant: a = "primary", ...o }) {
	return /* @__PURE__ */ r(e.Action, {
		className: t(n({ variant: a }), i),
		...o
	});
}
export { a as AlertDialog, p as AlertDialogAction, f as AlertDialogCancel, s as AlertDialogContent, u as AlertDialogDescription, d as AlertDialogFooter, c as AlertDialogHeader, l as AlertDialogTitle, o as AlertDialogTrigger };
