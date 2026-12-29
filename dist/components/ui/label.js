import * as e from "@radix-ui/react-label";
import "react";
import { cn as t } from "../../lib/utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/ui/label.tsx
function r({ className: r, ...i }) {
	return /* @__PURE__ */ n(e.Root, {
		className: t("text-sm font-medium text-foreground", r),
		...i
	});
}
export { r as Label };
