import { Slot as e } from "@radix-ui/react-slot";
import { cva as t } from "class-variance-authority";
import { LoaderCircle as n } from "lucide-react";
import * as r from "react";
import { cn as i, focusRing as a } from "../../lib/utils.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/components/ui/button.tsx
var l = t([
	"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium",
	"transition duration-150 ease-out",
	"disabled:pointer-events-none disabled:opacity-45",
	a,
	"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4"
].join(" "), {
	variants: {
		variant: {
			primary: "bg-ember text-ember-foreground shadow-border hover:bg-ember/90",
			secondary: "bg-surface text-foreground shadow-border hover:shadow-border-hover",
			outline: "bg-transparent text-foreground shadow-border hover:bg-muted",
			ghost: "bg-transparent text-foreground hover:bg-muted",
			destructive: "bg-danger text-danger-foreground shadow-border hover:bg-danger/90",
			danger: "bg-danger text-danger-foreground shadow-border hover:bg-danger/90",
			link: "text-ember underline-offset-4 hover:underline"
		},
		size: {
			sm: "h-9 px-3 text-sm",
			md: "h-11 px-4 text-sm",
			lg: "h-12 px-5 text-base",
			icon: "size-11",
			"icon-sm": "size-9"
		}
	},
	compoundVariants: [{
		variant: "link",
		class: "h-auto min-h-0 px-0 py-0"
	}],
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
}), u = r.forwardRef(function({ className: t, variant: r, size: a, asChild: u = !1, loading: d = !1, still: f = !1, disabled: p, children: m, ...h }, g) {
	return /* @__PURE__ */ s(u ? e : "button", {
		ref: g,
		"data-loading": d ? "" : void 0,
		"aria-busy": d || void 0,
		disabled: p || d,
		className: i(l({
			variant: r,
			size: a
		}), !f && "ember-press", t),
		...h,
		children: u ? m : /* @__PURE__ */ c(o, { children: [d ? /* @__PURE__ */ s(n, {
			className: "animate-spin",
			"aria-hidden": !0
		}) : null, m] })
	});
});
export { u as Button, l as buttonVariants };
