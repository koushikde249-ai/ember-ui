import * as React from "react";
export type ThemeChoice = "light" | "dark";
type ThemeContextValue = {
    theme: ThemeChoice;
    setTheme: (theme: ThemeChoice) => void;
    toggle: () => void;
};
export declare function ThemeProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useTheme(): ThemeContextValue;
export {};
