import * as e from "@radix-ui/react-select";
import { Check as t, ChevronDown as n } from "lucide-react";
import "react";
import { cn as r, focusRing as i, popMotion as a } from "../../lib/utils.js";
import { useFieldControl as o } from "./field.js";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/ui/select.tsx
function l(t) {
	return /* @__PURE__ */ s(e.Root, { ...t });
}
function u(t) {
	return /* @__PURE__ */ s(e.Value, { ...t });
}
function d({ className: t, children: a, id: l, ...u }) {
	let d = o();
	return /* @__PURE__ */ c(e.Trigger, {
		id: l ?? d?.id,
		"aria-invalid": u["aria-invalid"] || d?.invalid || void 0,
		"aria-describedby": u["aria-describedby"] ?? d?.describedBy,
		className: r("flex h-11 w-full items-center justify-between gap-2 rounded-md bg-surface px-3 text-sm text-foreground shadow-border", "data-placeholder:text-muted-foreground", "disabled:cursor-not-allowed disabled:opacity-45", "[&_svg]:size-4", i, t),
		...u,
		children: [a, /* @__PURE__ */ s(e.Icon, {
			asChild: !0,
			children: /* @__PURE__ */ s(n, { className: "text-muted-foreground" })
		})]
	});
}
function f({ className: t, children: n, position: i = "popper", ...o }) {
	return /* @__PURE__ */ s(e.Portal, { children: /* @__PURE__ */ s(e.Content, {
		position: i,
		className: r(a, "ember-select overflow-hidden p-1", t),
		...o,
		children: /* @__PURE__ */ s(e.Viewport, {
			className: "p-0",
			children: n
		})
	}) });
}
function p({ className: n, children: i, ...a }) {
	return /* @__PURE__ */ c(e.Item, {
		className: r("relative flex h-10 cursor-pointer items-center rounded-md pr-8 pl-8 text-sm outline-none select-none", "data-disabled:pointer-events-none data-disabled:opacity-45", "data-highlighted:bg-muted", n),
		...a,
		children: [/* @__PURE__ */ s("span", {
			className: "absolute left-2 flex size-4 items-center justify-center",
			children: /* @__PURE__ */ s(e.ItemIndicator, { children: /* @__PURE__ */ s(t, { className: "size-4" }) })
		}), /* @__PURE__ */ s(e.ItemText, { children: i })]
	});
}
export { l as Select, f as SelectContent, p as SelectItem, d as SelectTrigger, u as SelectValue };
