import * as React from "react";
import { toast } from "@/components/ui/toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Canvas, Snippet } from "@/docs/frame";
import { SECTIONS, type SectionId } from "@/docs/nav";
import { cn, focusRing } from "@/lib/utils";

const facts = [
  ["Primitives", "Radix UI"],
  ["Variants", "cva + tailwind-merge"],
  ["Styling", "Tailwind v4 tokens"],
  ["Themes", "Light and dark"],
  ["Motion", "150ms, press scale 0.96"],
  ["License", "MIT"],
];

const catalog = SECTIONS.filter((item) => item.id !== "overview");

function Preview({ id }: { id: SectionId }) {
  switch (id) {
    case "foundations":
      return (
        <span className="flex gap-1.5">
          <span className="size-6 rounded-md bg-background shadow-border" />
          <span className="size-6 rounded-md bg-muted" />
          <span className="size-6 rounded-md bg-ember" />
        </span>
      );
    case "button":
      return <span className="rounded-md bg-ember px-3 py-1.5 text-xs font-medium text-ember-foreground">Hold</span>;
    case "badge":
      return <span className="rounded-full bg-ember-soft px-2.5 py-1 text-xs font-medium text-ember">Confirmed</span>;
    case "toggle":
      return <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium">Bold</span>;
    case "field":
      return <span className="h-8 w-28 rounded-md bg-background shadow-border" />;
    case "select":
      return <span className="flex h-8 w-28 items-center justify-between rounded-md bg-background px-2 text-xs shadow-border">Two <span aria-hidden>▾</span></span>;
    case "choice":
      return (
        <span className="flex items-center gap-2 text-xs">
          <span className="size-4 rounded-full border border-ember bg-ember" />
          Window
        </span>
      );
    case "slider":
      return (
        <span className="relative h-1.5 w-28 rounded-full bg-muted">
          <span className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-ember" />
          <span className="absolute top-1/2 left-2/3 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface shadow-border" />
        </span>
      );
    case "date":
      return <span className="font-display text-2xl font-medium">29</span>;
    case "dialog":
      return <span className="rounded-lg bg-background px-3 py-2 text-xs shadow-pop">A note</span>;
    case "sheet":
      return (
        <span className="grid h-14 w-20 overflow-hidden rounded-md bg-background shadow-border">
          <span className="border-b border-line px-2 py-1 text-[10px] text-muted-foreground">Note</span>
          <span className="m-2 rounded-sm bg-muted" />
        </span>
      );
    case "menu":
      return (
        <span className="grid w-24 gap-1 rounded-md bg-background p-1.5 shadow-pop">
          <span className="h-1.5 rounded-full bg-muted" />
          <span className="h-1.5 w-2/3 rounded-full bg-ember-soft" />
        </span>
      );
    case "popover":
      return <span className="rounded-md bg-background px-2 py-1 text-xs shadow-pop">Details</span>;
    case "tooltip":
      return <span className="rounded-md bg-foreground px-2 py-1 text-[10px] text-background">Hold</span>;
    case "command":
      return <span className="rounded-md bg-background px-2 py-1 font-mono text-xs shadow-border">/</span>;
    case "card":
      return (
        <span className="grid w-28 gap-1.5 rounded-lg bg-background p-2.5 shadow-border">
          <span className="font-display text-sm leading-none">Late book</span>
          <span className="h-1.5 rounded-full bg-muted" />
        </span>
      );
    case "avatar":
      return <span className="grid size-9 place-items-center rounded-full bg-ember-soft text-xs font-medium text-ember">MS</span>;
    case "tabs":
      return (
        <span className="flex gap-2 text-xs">
          <span className="border-b-2 border-ember pb-0.5 font-medium">Book</span>
          <span className="text-muted-foreground">Floor</span>
        </span>
      );
    case "accordion":
      return <span className="w-28 border-b border-line pb-1 text-left text-xs">Hours</span>;
    case "feedback":
      return <span className="h-1.5 w-28 overflow-hidden rounded-full bg-muted"><span className="block h-full w-2/3 bg-ember" /></span>;
    case "keyboard":
      return <Kbd>/</Kbd>;
    default:
      return null;
  }
}

export function Overview({ onJump }: { onJump: (id: SectionId) => void }) {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [windowSeat, setWindowSeat] = React.useState(true);
  const [name, setName] = React.useState("Mira Sen");
  const [party, setParty] = React.useState("2");
  const [note, setNote] = React.useState("Anniversary. No candles on the table.");
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <article className="ember-rise min-w-0">
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)]">
        <div>
          <p className="text-xs font-semibold tracking-widest text-ember uppercase">Component studio</p>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-3 max-w-lg font-display text-5xl font-medium tracking-tight outline-none md:text-7xl"
          >
            Warm enough to sit with.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            A typed React kit with the feel of paper. One terracotta accent, soft elevation, and Radix underneath.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={() => onJump("button")}>See the button</Button>
            <Button variant="secondary" onClick={() => onJump("foundations")}>
              Paper and ink
            </Button>
          </div>
        </div>

        <div className="ember-ticket rounded-2xl shadow-pop">
          <div className="flex items-center justify-between px-5 pt-5 text-xs font-medium tracking-widest text-muted-foreground uppercase">
            <span>Marlowe</span>
            <span>Table 04</span>
          </div>
          <div className="px-5 pt-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-3xl font-medium tracking-tight">Table for two</p>
                <p className="mt-1 text-sm text-muted-foreground">Friday · 7:30</p>
              </div>
              <Badge>Confirmed</Badge>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <Avatar>
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-sm text-muted-foreground">Party of {party}</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Kitchen prep</span>
                <span className="font-medium tabular-nums">72%</span>
              </div>
              <Progress value={72} />
            </div>
            <label className="mt-4 flex min-h-11 items-center justify-between gap-3">
              <span className="text-sm">Window seat</span>
              <Switch checked={windowSeat} onCheckedChange={setWindowSeat} />
            </label>
          </div>
          <div className="relative mt-2 border-t border-dashed border-line px-5 py-4">
            <span className="absolute top-0 left-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background" />
            <span className="absolute top-0 right-0 size-4 translate-x-1/2 -translate-y-1/2 rounded-full bg-background" />
            <div className="flex flex-col gap-2 sm:flex-row">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="secondary" className="flex-1">
                    Modify
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Change the booking</SheetTitle>
                    <SheetDescription>Marlowe holds the table until the note is saved.</SheetDescription>
                  </SheetHeader>
                  <form
                    className="mt-6 grid gap-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setOpen(false);
                      toast("Booking updated", { description: `${name} · party of ${party}` });
                    }}
                  >
                    <Field>
                      <FieldLabel>Guest</FieldLabel>
                      <Input value={name} onChange={(event) => setName(event.target.value)} />
                    </Field>
                    <Field>
                      <FieldLabel>Party size</FieldLabel>
                      <Select value={party} onValueChange={setParty}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["1", "2", "3", "4", "5", "6"].map((size) => (
                            <SelectItem key={size} value={size}>
                              {size} {size === "1" ? "guest" : "guests"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel>Note for the floor</FieldLabel>
                      <Textarea value={note} onChange={(event) => setNote(event.target.value)} />
                    </Field>
                    <Button type="submit">Save changes</Button>
                  </form>
                </SheetContent>
              </Sheet>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="flex-1">Hold the table</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Hold Marlowe until 7:40?</AlertDialogTitle>
                    <AlertDialogDescription>
                      The pass will keep the window seat if it is still free. After ten minutes it returns to the book.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Not now</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => toast("Table held", { description: "Window seat reserved for 10 minutes." })}
                    >
                      Hold it
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {windowSeat ? "Window seat requested." : "Any table in the room."} {note}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl bg-surface px-4 py-4 shadow-border">
        <Button size="sm" variant="outline" onClick={() => onJump("button")}>
          Modify
        </Button>
        <Badge>Confirmed</Badge>
        <Badge variant="danger">No-show</Badge>
        <Kbd>/</Kbd>
        <span className="grid size-8 place-items-center rounded-full bg-ember-soft text-xs font-medium text-ember">AR</span>
        <span className="ml-auto hidden text-sm text-muted-foreground sm:inline">Press / to search the library</span>
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-ember uppercase">Library</p>
            <h2 className="mt-1 font-display text-3xl font-medium tracking-tight">Every piece, ready to try.</h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {catalog.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJump(item.id)}
              className={cn(
                "overflow-hidden rounded-2xl bg-surface text-left shadow-border transition hover:shadow-border-hover",
                focusRing,
              )}
            >
              <span className="grid h-24 place-items-center bg-background/70 px-4" aria-hidden>
                <Preview id={item.id} />
              </span>
              <span className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.group}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6">
        <Canvas label="Install">
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            The kit needs Tailwind CSS v4. Inside this repo the same components import from{" "}
            <code className="font-mono text-foreground">@/components/ui</code>.
          </p>
          <div className="mt-4 grid gap-3">
            <Snippet code={`npm install github:koushikde249-ai/ember-ui tw-animate-css`} />
            <Snippet
              code={`@import "tailwindcss";
@import "tw-animate-css";
@import "ember-ui/theme.css";`}
            />
            <Snippet
              code={`import { Button } from "ember-ui";

export function HoldTable() {
  return <Button>Hold the table</Button>;
}`}
            />
          </div>
        </Canvas>

        <dl className="grid min-w-0 gap-px overflow-hidden rounded-2xl bg-line shadow-border sm:grid-cols-2">
          {facts.map(([term, detail]) => (
            <div key={term} className="bg-surface px-4 py-3">
              <dt className="text-xs tracking-wide text-muted-foreground uppercase">{term}</dt>
              <dd className="mt-1 text-sm font-medium">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
