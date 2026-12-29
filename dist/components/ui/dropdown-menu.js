import * as e from "@radix-ui/react-dropdown-menu";
import { Check as t } from "lucide-react";
import "react";
import { cn as n, popMotion as r } from "../../lib/utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/dropdown-menu.tsx
function o(t) {
	return /* @__PURE__ */ i(e.Root, { ...t });
}
function s(t) {
	return /* @__PURE__ */ i(e.Trigger, { ...t });
}
function c({ className: t, sideOffset: a = 8, ...o }) {
	return /* @__PURE__ */ i(e.Portal, { children: /* @__PURE__ */ i(e.Content, {
		sideOffset: a,
		className: n(r, "min-w-48 p-1", t),
		...o
	}) });
}
function l({ className: t, inset: r, ...a }) {
	return /* @__PURE__ */ i(e.Item, {
		className: n("relative flex h-10 cursor-pointer items-center gap-2 rounded-md px-3 text-sm outline-none select-none", "data-disabled:pointer-events-none data-disabled:opacity-45", "data-highlighted:bg-muted", r && "pl-8", t),
		...a
	});
}
function u({ className: r, children: o, checked: s, ...c }) {
	return /* @__PURE__ */ a(e.CheckboxItem, {
		checked: s,
		className: n("relative flex h-10 cursor-pointer items-center rounded-md pr-3 pl-8 text-sm outline-none select-none", "data-highlighted:bg-muted", r),
		...c,
		children: [/* @__PURE__ */ i("span", {
			className: "absolute left-2 flex size-4 items-center justify-center",
			children: /* @__PURE__ */ i(e.ItemIndicator, { children: /* @__PURE__ */ i(t, { className: "size-4" }) })
		}), o]
	});
}
function d({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Separator, {
		className: n("-mx-1 my-1 h-px bg-line", t),
		...r
	});
}
function f({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Label, {
		className: n("px-3 py-2 text-xs font-medium tracking-wide text-muted-foreground uppercase", t),
		...r
	});
}
export { o as DropdownMenu, u as DropdownMenuCheckboxItem, c as DropdownMenuContent, l as DropdownMenuItem, f as DropdownMenuLabel, d as DropdownMenuSeparator, s as DropdownMenuTrigger };
