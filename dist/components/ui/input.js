import * as e from "react";
import { cn as t, focusRing as n } from "../../lib/utils.js";
import { useFieldControl as r } from "./field.js";
import { jsx as i } from "react/jsx-runtime";
// src/components/ui/input.tsx
var a = e.forwardRef(function({ className: e, id: a, ...o }, s) {
	let c = r(), l = o["aria-invalid"] || c?.invalid || void 0;
	return /* @__PURE__ */ i("input", {
		ref: s,
		id: a ?? c?.id,
		"aria-invalid": l,
		"aria-describedby": o["aria-describedby"] ?? c?.describedBy,
		className: t("flex h-11 w-full rounded-md bg-surface px-3 text-sm text-foreground shadow-border", "placeholder:text-muted-foreground", "transition-[box-shadow] duration-150", "disabled:cursor-not-allowed disabled:opacity-45", "aria-invalid:ring-2 aria-invalid:ring-danger", n, e),
		...o
	});
});
export { a as Input };
