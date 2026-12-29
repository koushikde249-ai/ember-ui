import "react";
import { cn as e } from "../../lib/utils.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/ui/card.tsx
function n({ className: n, ...r }) {
	return /* @__PURE__ */ t("div", {
		className: e("rounded-xl bg-surface text-foreground shadow-border", n),
		...r
	});
}
function r({ className: n, ...r }) {
	return /* @__PURE__ */ t("div", {
		className: e("flex flex-col gap-1 p-5 pb-0", n),
		...r
	});
}
function i({ className: n, ...r }) {
	return /* @__PURE__ */ t("h3", {
		className: e("font-display text-xl font-medium tracking-tight", n),
		...r
	});
}
function a({ className: n, ...r }) {
	return /* @__PURE__ */ t("p", {
		className: e("text-sm text-muted-foreground", n),
		...r
	});
}
function o({ className: n, ...r }) {
	return /* @__PURE__ */ t("div", {
		className: e("p-5", n),
		...r
	});
}
function s({ className: n, ...r }) {
	return /* @__PURE__ */ t("div", {
		className: e("flex items-center gap-2 p-5 pt-0", n),
		...r
	});
}
export { n as Card, o as CardContent, a as CardDescription, s as CardFooter, r as CardHeader, i as CardTitle };
