import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import * as React from "react";
import { cn, focusRing } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium",
    "transition duration-150 ease-out",
    "disabled:pointer-events-none disabled:opacity-45",
    focusRing,
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "bg-ember text-ember-foreground shadow-border hover:bg-ember/90",
        secondary: "bg-surface text-foreground shadow-border hover:shadow-border-hover",
        outline: "bg-transparent text-foreground shadow-border hover:bg-muted",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        destructive: "bg-danger text-danger-foreground shadow-border hover:bg-danger/90",
        danger: "bg-danger text-danger-foreground shadow-border hover:bg-danger/90",
        link: "text-ember underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        class: "h-auto min-h-0 px-0 py-0",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
    /** Disables the press-scale so motion stays out of the way. */
    still?: boolean;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    still = false,
    disabled,
    children,
    onClick,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  const unavailable = Boolean(disabled || loading);
  const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
    if (unavailable) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event as React.MouseEvent<HTMLButtonElement>);
  };

  return (
    <Comp
      ref={ref}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      aria-disabled={unavailable || undefined}
      disabled={asChild ? undefined : unavailable}
      onClick={handleClick}
      className={cn(
        buttonVariants({ variant, size }),
        !still && "ember-press",
        asChild && loading && "before:mr-2 before:inline-block before:size-4 before:animate-spin before:rounded-full before:border-2 before:border-current before:border-r-transparent before:content-['']",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <LoaderCircle className="animate-spin" aria-hidden /> : null}
          {children}
        </>
      )}
    </Comp>
  );
});

export { Button, buttonVariants };
export type { ButtonProps };
