import * as React from "react";
import { Label } from "./label.js";
type FieldContextValue = {
    id: string;
    describedBy?: string;
    invalid: boolean;
    setMessagePresent: (present: boolean) => void;
};
export declare function useFieldControl(): FieldContextValue | null;
declare function Field({ className, id, error, children, }: {
    className?: string;
    id?: string;
    error?: string;
    children: React.ReactNode;
}): React.JSX.Element;
declare function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>): React.JSX.Element;
declare function FieldMessage({ className, children, error, }: {
    className?: string;
    children?: React.ReactNode;
    error?: boolean;
}): React.JSX.Element | null;
export { Field, FieldLabel, FieldMessage };
