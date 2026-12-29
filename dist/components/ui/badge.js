import { cva as e } from "class-variance-authority";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/badge.tsx
var r = e("inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap", {
	variants: { variant: {
		solid: "bg-ember text-ember-foreground",
		soft: "bg-ember-soft text-ember",
		neutral: "bg-muted text-foreground",
		danger: "bg-danger-soft text-danger",
		destructive: "bg-danger-soft text-danger"
	} },
	defaultVariants: { variant: "soft" }
});
function i({ className: e, variant: i, ...a }) {
	return /* @__PURE__ */ n("span", {
		className: t(r({ variant: i }), e),
		...a
	});
}
export { i as Badge, r as badgeVariants };
