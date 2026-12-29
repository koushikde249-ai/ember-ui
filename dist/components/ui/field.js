import * as e from "react";
import { cn as t } from "../../lib/utils.js";
import { Label as n } from "./label.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/field.tsx
var i = e.createContext(null);
function a() {
	return e.useContext(i);
}
function o({ className: n, id: a, error: o, children: s }) {
	let c = e.useId(), l = a ?? c, u = o ? `${l}-message` : void 0, d = e.useMemo(() => ({
		id: l,
		describedBy: u,
		invalid: !!o
	}), [
		l,
		u,
		o
	]);
	return /* @__PURE__ */ r(i.Provider, {
		value: d,
		children: /* @__PURE__ */ r("div", {
			className: t("grid gap-1.5", n),
			children: s
		})
	});
}
function s({ className: e, ...t }) {
	let i = a();
	return /* @__PURE__ */ r(n, {
		className: e,
		htmlFor: t.htmlFor ?? i?.id,
		...t
	});
}
function c({ className: e, children: n, error: i }) {
	let o = a();
	return n ? /* @__PURE__ */ r("p", {
		id: o?.describedBy,
		className: t("text-sm", i || o?.invalid ? "text-danger" : "text-muted-foreground", e),
		children: n
	}) : null;
}
export { o as Field, s as FieldLabel, c as FieldMessage, a as useFieldControl };
