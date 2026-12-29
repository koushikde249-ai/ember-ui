import "react";
import { cn as e } from "../../lib/utils.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/ui/kbd.tsx
function n({ className: n, ...r }) {
	return /* @__PURE__ */ t("kbd", {
		className: e("inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-muted px-1.5 font-mono text-xs text-muted-foreground", n),
		...r
	});
}
export { n as Kbd };
