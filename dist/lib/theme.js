import * as e from "react";
import { jsx as t } from "react/jsx-runtime";
// src/lib/theme.tsx
var n = e.createContext(null), r = "ember-theme";
function i() {
	return typeof window > "u" ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function a(e) {
	document.documentElement.classList.toggle("dark", e === "dark");
}
function o(e) {
	document.querySelector("meta[name=\"theme-color\"]")?.setAttribute("content", e === "dark" ? "#141210" : "#f6f1e8");
}
function s() {
	if (typeof window > "u") return "light";
	try {
		let e = window.localStorage.getItem(r);
		if (e === "light" || e === "dark") return e;
	} catch {}
	return i();
}
function c({ children: c }) {
	let [l, u] = e.useState(s);
	e.useLayoutEffect(() => {
		let e = null;
		try {
			e = window.localStorage.getItem(r);
		} catch {
			e = null;
		}
		let t = e === "light" || e === "dark" ? e : i();
		u(t), a(t), o(t);
	}, []);
	let d = e.useCallback((e) => {
		u(e), a(e), o(e);
		try {
			window.localStorage.setItem(r, e);
		} catch {}
	}, []), f = e.useCallback(() => {
		d(l === "dark" ? "light" : "dark");
	}, [d, l]), p = e.useMemo(() => ({
		theme: l,
		setTheme: d,
		toggle: f
	}), [
		l,
		d,
		f
	]);
	return /* @__PURE__ */ t(n.Provider, {
		value: p,
		children: c
	});
}
function l() {
	let t = e.useContext(n);
	if (!t) throw Error("useTheme must be used within ThemeProvider");
	return t;
}
export { c as ThemeProvider, l as useTheme };
