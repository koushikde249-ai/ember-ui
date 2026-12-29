import * as e from "@radix-ui/react-slider";
import "react";
import { cn as t, focusRing as n } from "../../lib/utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/components/ui/slider.tsx
function a({ className: a, ...o }) {
	return /* @__PURE__ */ i(e.Root, {
		className: t("relative flex w-full touch-none items-center py-3 select-none", a),
		...o,
		children: [/* @__PURE__ */ r(e.Track, {
			className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted",
			children: /* @__PURE__ */ r(e.Range, { className: "absolute h-full bg-ember" })
		}), /* @__PURE__ */ r(e.Thumb, { className: t("block size-5 rounded-full bg-surface shadow-border", "disabled:pointer-events-none disabled:opacity-45", n) })]
	});
}
export { a as Slider };
