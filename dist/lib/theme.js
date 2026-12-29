import * as e from "react";
import "react/jsx-runtime";
// src/lib/theme.tsx
var t = e.createContext(null);
function n() {
	let n = e.useContext(t);
	if (!n) throw Error("useTheme must be used within ThemeProvider");
	return n;
}
export { n as useTheme };
