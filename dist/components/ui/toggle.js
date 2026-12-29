import * as e from "@radix-ui/react-toggle";
import * as t from "@radix-ui/react-toggle-group";
import { cva as n } from "class-variance-authority";
import "react";
import { cn as r, focusRing as i } from "../../lib/utils.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/ui/toggle.tsx
var o = n([
	"inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap",
	"transition duration-150 ember-press",
	"disabled:pointer-events-none disabled:opacity-45",
	"[&_svg]:size-4",
	i
].join(" "), {
	variants: {
		variant: {
			ghost: "text-foreground hover:bg-muted data-[state=on]:bg-ember data-[state=on]:text-ember-foreground",
			segment: "h-10 flex-1 rounded-sm px-3 text-muted-foreground data-[state=on]:bg-surface data-[state=on]:text-foreground data-[state=on]:shadow-border"
		},
		size: {
			sm: "h-9 px-2.5",
			md: "h-11 px-3"
		}
	},
	defaultVariants: {
		variant: "ghost",
		size: "md"
	}
});
function s({ className: t, variant: n, size: i, ...s }) {
	return /* @__PURE__ */ a(e.Root, {
		className: r(o({
			variant: n,
			size: i
		}), t),
		...s
	});
}
function c({ className: e, ...n }) {
	return /* @__PURE__ */ a(t.Root, {
		className: r("inline-flex items-center gap-1 rounded-md bg-muted p-1", e),
		...n
	});
}
function l({ className: e, ...n }) {
	return /* @__PURE__ */ a(t.Item, {
		className: r(o({
			variant: "segment",
			size: "sm"
		}), e),
		...n
	});
}
export { s as Toggle, c as ToggleGroup, l as ToggleGroupItem, o as toggleVariants };
