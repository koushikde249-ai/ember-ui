import { cva as e } from "class-variance-authority";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/alert.tsx
var r = e("rounded-lg p-4 shadow-border", {
	variants: { variant: {
		neutral: "bg-surface text-foreground",
		ember: "bg-ember-soft text-foreground",
		danger: "bg-danger-soft text-foreground"
	} },
	defaultVariants: { variant: "neutral" }
});
function i({ className: e, variant: i, ...a }) {
	return /* @__PURE__ */ n("div", {
		role: "alert",
		className: t(r({ variant: i }), e),
		...a
	});
}
function a({ className: e, ...r }) {
	return /* @__PURE__ */ n("h4", {
		className: t("text-sm font-semibold", e),
		...r
	});
}
function o({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		className: t("mt-1 text-sm leading-relaxed text-muted-foreground", e),
		...r
	});
}
export { i as Alert, o as AlertDescription, a as AlertTitle };
