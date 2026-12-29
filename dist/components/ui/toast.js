import { Toaster as e, toast as t } from "sonner";
import { useTheme as n } from "../../lib/theme.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/ui/toast.tsx
function i() {
	let { theme: t } = n();
	return /* @__PURE__ */ r(e, {
		theme: t,
		position: "top-center",
		toastOptions: { classNames: {
			toast: "font-sans rounded-lg shadow-pop bg-surface text-foreground border-0",
			title: "text-sm font-medium",
			description: "text-sm text-muted-foreground"
		} }
	});
}
export { i as Toaster, t as toast };
