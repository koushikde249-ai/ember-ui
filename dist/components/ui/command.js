import { Command as e } from "cmdk";
import { Search as t } from "lucide-react";
import "react";
import { cn as n } from "../../lib/utils.js";
import { Dialog as r, DialogContent as i, DialogDescription as a, DialogTitle as o } from "./dialog.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/ui/command.tsx
function l({ className: t, ...r }) {
	return /* @__PURE__ */ s(e, {
		className: n("flex h-full w-full flex-col overflow-hidden text-foreground", t),
		...r
	});
}
function u({ children: e, title: t = "Search", description: n = "Search the Ember library", ...u }) {
	return /* @__PURE__ */ s(r, {
		...u,
		children: /* @__PURE__ */ c(i, {
			className: "overflow-hidden p-0",
			children: [
				/* @__PURE__ */ s(o, {
					className: "sr-only",
					children: t
				}),
				/* @__PURE__ */ s(a, {
					className: "sr-only",
					children: n
				}),
				/* @__PURE__ */ s(l, {
					className: "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:uppercase",
					children: e
				})
			]
		})
	});
}
function d({ className: r, ...i }) {
	return /* @__PURE__ */ c("div", {
		className: "flex h-12 items-center gap-2 border-b border-line px-3",
		children: [/* @__PURE__ */ s(t, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ s(e.Input, {
			className: n("flex h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground", r),
			...i
		})]
	});
}
function f({ className: t, ...r }) {
	return /* @__PURE__ */ s(e.List, {
		className: n("max-h-72 overflow-y-auto p-1", t),
		...r
	});
}
function p(t) {
	return /* @__PURE__ */ s(e.Empty, {
		className: "py-8 text-center text-sm text-muted-foreground",
		...t
	});
}
function m(t) {
	return /* @__PURE__ */ s(e.Group, { ...t });
}
function h({ className: t, ...r }) {
	return /* @__PURE__ */ s(e.Item, {
		className: n("flex h-10 cursor-pointer items-center gap-2 rounded-md px-3 text-sm outline-none select-none", "data-[selected=true]:bg-muted", t),
		...r
	});
}
export { l as Command, u as CommandDialog, p as CommandEmpty, m as CommandGroup, d as CommandInput, h as CommandItem, f as CommandList };
