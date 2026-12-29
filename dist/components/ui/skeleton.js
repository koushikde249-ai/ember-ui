import "react";
import { cn as e } from "../../lib/utils.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/ui/skeleton.tsx
function n({ className: n, ...r }) {
	return /* @__PURE__ */ t("div", {
		className: e("animate-pulse rounded-md bg-muted", n),
		...r
	});
}
export { n as Skeleton };
