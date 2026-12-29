import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";
declare function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>): React.JSX.Element;
declare function SheetTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>): React.JSX.Element;
declare function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>): React.JSX.Element;
declare const sideClass: {
    readonly right: "inset-y-0 right-0 h-full w-full max-w-md border-l border-line slide-in-from-right data-[state=closed]:slide-out-to-right";
    readonly left: "inset-y-0 left-0 h-full w-full max-w-md border-r border-line slide-in-from-left data-[state=closed]:slide-out-to-left";
    readonly bottom: "ember-sheet-bottom inset-x-0 bottom-0 h-auto w-full rounded-t-xl border-t border-line slide-in-from-bottom data-[state=closed]:slide-out-to-bottom";
};
declare function SheetContent({ className, children, side, ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & {
    side?: keyof typeof sideClass;
}): React.JSX.Element;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>): React.JSX.Element;
declare function SheetDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>): React.JSX.Element;
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetDescription };
