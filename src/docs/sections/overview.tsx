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
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Canvas, Section, Snippet } from "@/docs/frame";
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

export function Overview({ onJump }: { onJump: (id: SectionId) => void }) {
  const [windowSeat, setWindowSeat] = React.useState(true);
  const [name, setName] = React.useState("Mira Sen");
  const [party, setParty] = React.useState("2");
  const [note, setNote] = React.useState("Anniversary. No candles on the table.");
  const [open, setOpen] = React.useState(false);

  return (
    <Section
      eyebrow="Component system"
      title="Warm enough to sit with."
      lede="Ember is a typed React kit for interfaces that should feel like paper, not plastic. One terracotta accent, soft elevation, and Radix underneath so the pretty parts stay accessible."
    >
      <Canvas label="Live · Friday service">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-medium tracking-tight">Table for two</p>
            <p className="mt-1 text-sm text-muted-foreground">Marlowe · Friday · 7:30</p>
          </div>
          <Badge>Confirmed</Badge>
        </div>
        <Separator className="my-5" />
        <div className="flex items-center gap-3">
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
        <label className="mt-5 flex min-h-11 items-center justify-between gap-3">
          <span className="text-sm">Window seat</span>
          <Switch checked={windowSeat} onCheckedChange={setWindowSeat} />
        </label>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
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
        <p className="mt-4 text-sm text-muted-foreground">
          {windowSeat ? "Window seat requested." : "Any table in the room."} {note}
        </p>
      </Canvas>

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

      <Canvas label="Components">
        <div className="grid gap-2 sm:grid-cols-2">
          {catalog.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJump(item.id)}
              className={cn(
                "flex min-h-11 items-center justify-between gap-3 rounded-lg bg-background px-4 text-left shadow-border hover:shadow-border-hover",
                focusRing,
              )}
            >
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-xs text-muted-foreground">{item.group}</span>
            </button>
          ))}
        </div>
      </Canvas>

      <dl className="grid min-w-0 gap-px overflow-hidden rounded-xl bg-line shadow-border sm:grid-cols-2">
        {facts.map(([term, detail]) => (
          <div key={term} className="bg-surface px-4 py-3">
            <dt className="text-xs tracking-wide text-muted-foreground uppercase">{term}</dt>
            <dd className="mt-1 text-sm font-medium">{detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
