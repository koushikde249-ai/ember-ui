import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as React from "react";
import { cn, focusRing } from "@/lib/utils";

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root className={cn("grid gap-4", className)} {...props} />;
}

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn("inline-flex h-12 items-center gap-1 rounded-md bg-muted p-1", className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-sm px-3 text-sm font-medium text-muted-foreground",
        "transition duration-150",
        "data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-border",
        "disabled:pointer-events-none disabled:opacity-45",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("outline-none", focusRing, className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
