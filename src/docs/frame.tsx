import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children: React.ReactNode;
}) {
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  React.useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <article className="ember-rise min-w-0">
      <p className="text-xs font-semibold tracking-widest text-ember uppercase">{eyebrow}</p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 font-display text-4xl font-medium tracking-tight outline-none md:text-5xl"
      >
        {title}
      </h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{lede}</p>
      <div className="mt-8 grid min-w-0 gap-6">{children}</div>
    </article>
  );
}

export function Canvas({ label, children, className }: { label?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl bg-surface shadow-border">
      {label ? (
        <div className="border-b border-line px-5 py-3 text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {label}
        </div>
      ) : null}
      <div className={cn("p-5 md:p-6", className)}>{children}</div>
    </div>
  );
}

export function Snippet({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);

  return (
    <div className="relative min-w-0 max-w-full overflow-hidden rounded-lg bg-muted">
      <pre className="max-w-full min-w-0 overflow-x-auto p-4 pr-20 font-mono text-xs leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        className="absolute top-2 right-2 inline-flex h-9 items-center rounded-md px-2.5 text-xs font-medium text-muted-foreground hover:bg-background hover:text-foreground"
        onClick={() => {
          void navigator.clipboard.writeText(code);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
