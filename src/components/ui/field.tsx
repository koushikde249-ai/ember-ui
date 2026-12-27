import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

type FieldContextValue = {
  id: string;
  describedBy?: string;
  invalid: boolean;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

export function useFieldControl() {
  return React.useContext(FieldContext);
}

function Field({
  className,
  id,
  error,
  children,
}: {
  className?: string;
  id?: string;
  error?: string;
  children: React.ReactNode;
}) {
  const uid = React.useId();
  const fieldId = id ?? uid;
  const describedBy = error ? `${fieldId}-message` : undefined;
  const value = React.useMemo(
    () => ({ id: fieldId, describedBy, invalid: Boolean(error) }),
    [fieldId, describedBy, error],
  );

  return (
    <FieldContext.Provider value={value}>
      <div className={cn("grid gap-1.5", className)}>{children}</div>
    </FieldContext.Provider>
  );
}

function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  const field = useFieldControl();
  return <Label className={className} htmlFor={props.htmlFor ?? field?.id} {...props} />;
}

function FieldMessage({
  className,
  children,
  error,
}: {
  className?: string;
  children?: React.ReactNode;
  error?: boolean;
}) {
  const field = useFieldControl();
  if (!children) return null;
  return (
    <p
      id={field?.describedBy}
      className={cn("text-sm", error || field?.invalid ? "text-danger" : "text-muted-foreground", className)}
    >
      {children}
    </p>
  );
}

export { Field, FieldLabel, FieldMessage };
