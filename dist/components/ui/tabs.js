import * as e from "@radix-ui/react-tabs";
import "react";
import { cn as t, focusRing as n } from "../../lib/utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/tabs.tsx
function i({ className: n, ...i }) {
	return /* @__PURE__ */ r(e.Root, {
		className: t("grid gap-4", n),
		...i
	});
}
function a({ className: n, ...i }) {
	return /* @__PURE__ */ r(e.List, {
		className: t("inline-flex h-12 items-center gap-1 rounded-md bg-muted p-1", n),
		...i
	});
}
function o({ className: i, ...a }) {
	return /* @__PURE__ */ r(e.Trigger, {
		className: t("inline-flex h-10 items-center justify-center rounded-sm px-3 text-sm font-medium text-muted-foreground", "transition duration-150", "data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-border", "disabled:pointer-events-none disabled:opacity-45", n, i),
		...a
	});
}
function s({ className: i, ...a }) {
	return /* @__PURE__ */ r(e.Content, {
		className: t("outline-none", n, i),
		...a
	});
}
export { i as Tabs, s as TabsContent, a as TabsList, o as TabsTrigger };
