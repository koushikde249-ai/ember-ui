import { clsx as e } from "clsx";
import { twMerge as t } from "tailwind-merge";
// src/lib/utils.ts
function n(...n) {
	return t(e(n));
}
var r = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", i = "ember-motion z-50 rounded-lg bg-surface text-foreground shadow-pop outline-none animate-in fade-in-0 zoom-in-95 animation-duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2";
export { n as cn, r as focusRing, i as popMotion };
