import * as SelectPrimitive from "@radix-ui/react-select";
import * as React from "react";
declare function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>): React.JSX.Element;
declare function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>): React.JSX.Element;
declare function SelectTrigger({ className, children, id, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>): React.JSX.Element;
declare function SelectContent({ className, children, position, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>): React.JSX.Element;
declare function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>): React.JSX.Element;
export { Select, SelectValue, SelectTrigger, SelectContent, SelectItem };
