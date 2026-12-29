import * as e from "@radix-ui/react-avatar";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/avatar.tsx
function r({ className: r, ...i }) {
	return /* @__PURE__ */ n(e.Root, {
		className: t("relative flex size-10 shrink-0 overflow-hidden rounded-full bg-muted", r),
		...i
	});
}
function i({ className: r, ...i }) {
	return /* @__PURE__ */ n(e.Image, {
		className: t("size-full object-cover", r),
		...i
	});
}
function a({ className: r, ...i }) {
	return /* @__PURE__ */ n(e.Fallback, {
		className: t("flex size-full items-center justify-center bg-ember-soft font-display text-sm text-ember", r),
		...i
	});
}
export { r as Avatar, a as AvatarFallback, i as AvatarImage };
