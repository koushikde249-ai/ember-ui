import * as e from "@radix-ui/react-scroll-area";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/components/ui/scroll-area.tsx
function i({ className: i, children: a, ...o }) {
	return /* @__PURE__ */ r(e.Root, {
		className: t("relative overflow-hidden", i),
		...o,
		children: [/* @__PURE__ */ n(e.Viewport, {
			className: "size-full rounded-[inherit]",
			children: a
		}), /* @__PURE__ */ n(e.Scrollbar, {
			orientation: "vertical",
			className: "flex w-2.5 touch-none p-0.5 select-none",
			children: /* @__PURE__ */ n(e.Thumb, { className: "relative flex-1 rounded-full bg-line" })
		})]
	});
}
export { i as ScrollArea };
