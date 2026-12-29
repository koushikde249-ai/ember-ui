import * as e from "@radix-ui/react-accordion";
import { ChevronDown as t } from "lucide-react";
import "react";
import { cn as n, focusRing as r } from "../../lib/utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ui/accordion.tsx
function o(t) {
	return /* @__PURE__ */ i(e.Root, { ...t });
}
function s({ className: t, ...r }) {
	return /* @__PURE__ */ i(e.Item, {
		className: n("border-b border-line", t),
		...r
	});
}
function c({ className: o, children: s, ...c }) {
	return /* @__PURE__ */ i(e.Header, {
		className: "flex",
		children: /* @__PURE__ */ a(e.Trigger, {
			className: n("flex min-h-12 flex-1 items-center justify-between gap-3 py-3 text-left text-sm font-medium", "transition-colors hover:text-ember", "[&[data-state=open]>svg]:rotate-180", r, o),
			...c,
			children: [s, /* @__PURE__ */ i(t, { className: "size-4 shrink-0 text-muted-foreground transition-transform duration-150" })]
		})
	});
}
function l({ className: t, children: r, ...a }) {
	return /* @__PURE__ */ i(e.Content, {
		className: "ember-acc overflow-hidden text-sm",
		...a,
		children: /* @__PURE__ */ i("div", {
			className: n("pb-4 leading-relaxed text-muted-foreground", t),
			children: r
		})
	});
}
export { o as Accordion, l as AccordionContent, s as AccordionItem, c as AccordionTrigger };
