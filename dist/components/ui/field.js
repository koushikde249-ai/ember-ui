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
	let c = e.useId(), l = a ?? c, [u, d] = e.useState(!1), f = u ? `${l}-message` : void 0, p = e.useMemo(() => ({
		id: l,
		describedBy: f,
		invalid: !!o,
		setMessagePresent: d
	}), [
		l,
		f,
		o,
		d
	]);
	return /* @__PURE__ */ r(i.Provider, {
		value: p,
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
function c({ className: n, children: i, error: o }) {
	let s = a(), c = s?.setMessagePresent, l = !!i;
	return e.useLayoutEffect(() => {
		if (c) return c(l), () => c(!1);
	}, [l, c]), i ? /* @__PURE__ */ r("p", {
		id: s ? `${s.id}-message` : void 0,
		className: t("text-sm", o || s?.invalid ? "text-danger" : "text-muted-foreground", n),
		children: i
	}) : null;
}
export { o as Field, s as FieldLabel, c as FieldMessage, a as useFieldControl };
