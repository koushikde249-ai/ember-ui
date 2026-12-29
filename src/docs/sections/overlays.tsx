import * as React from "react";
import { CalendarClock, MoreHorizontal } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";
import { Canvas, Section } from "@/docs/frame";
import { SECTIONS, type SectionId } from "@/docs/nav";

export function Dialogs() {
  const [note, setNote] = React.useState("Eighty-six the rosemary.");
  return (
    <Section
      eyebrow="Overlays"
      title="A dialog that traps focus."
      lede="Open it, tab through, and leave with Escape. The title is announced. An alert dialog asks before a hold is released."
    >
      <Canvas>
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Note to the pass</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Before the first course</DialogTitle>
                <DialogDescription>This stays on the ticket until the table is cleared.</DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel>Note</FieldLabel>
                <Textarea value={note} onChange={(event) => setNote(event.target.value)} />
              </Field>
              <DialogFooter>
                <Button onClick={() => toast("Note sent", { description: note })}>Send</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="secondary">Release the table</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Release table 12?</AlertDialogTitle>
                <AlertDialogDescription>
                  The hold ends now. The next party on the book can take the window seat.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep the hold</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={() => toast("Table released")}>
                  Release
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Canvas>
    </Section>
  );
}

export function Sheets() {
  return (
    <Section
      eyebrow="Overlays"
      title="A sheet for the longer edit."
      lede="Dialogs confirm. Sheets hold a form. On a phone the same component can rise from the bottom."
    >
      <Canvas>
        <div className="flex flex-wrap gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary">Edit from the side</Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Guest card</SheetTitle>
                <SheetDescription>Saved to this service only.</SheetDescription>
              </SheetHeader>
              <Field className="mt-4">
                <FieldLabel>Phone</FieldLabel>
                <Input placeholder="Used if the table turns late" />
              </Field>
            </SheetContent>
          </Sheet>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost">Rise from below</Button>
            </SheetTrigger>
            <SheetContent side="bottom">
              <SheetHeader>
                <SheetTitle>Covers walking in</SheetTitle>
                <SheetDescription>Four at the door, one still on the terrace.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </Canvas>
    </Section>
  );
}

export function Menus() {
  const [rush, setRush] = React.useState(true);
  return (
    <Section
      eyebrow="Overlays"
      title="A menu with a point of origin."
      lede="Items highlight as you arrow through them. A checkbox item keeps its own state."
    >
      <Canvas>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" aria-label="Table actions">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Table 12</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => toast("Course fired")}>Fire the course</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast("Check printed")}>Print the check</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={rush} onCheckedChange={(value) => setRush(value === true)}>
              Rush
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-danger" onSelect={() => toast("Table released")}>
              Release the table
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Canvas>
    </Section>
  );
}

export function Popovers() {
  return (
    <Section
      eyebrow="Overlays"
      title="A small surface, anchored."
      lede="Popovers are for a scrap of extra detail — not a second page. Focus returns to the trigger on close."
    >
      <Canvas>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">
              <CalendarClock />
              Turn time
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <p className="text-sm font-medium">Expected turn</p>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Ninety minutes for two. The hearth menu runs longer if they take the cheese.
            </p>
          </PopoverContent>
        </Popover>
      </Canvas>
    </Section>
  );
}

export function Tooltips() {
  return (
    <Section
      eyebrow="Overlays"
      title="A hint, not a label."
      lede="Tooltips never carry the only name of a control. This one adds the consequence of the icon."
    >
      <Canvas>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" aria-label="Hold the table">
              <CalendarClock />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Hold for ten minutes</TooltipContent>
        </Tooltip>
      </Canvas>
    </Section>
  );
}

export function Commands({ onJump }: { onJump: (id: SectionId) => void }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Section
      eyebrow="Overlays"
      title="Search the library."
      lede="Press slash anywhere outside a field. The same palette is in the header. It is the command component, not a fake search box."
    >
      <Canvas>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open command
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Search components" />
          <CommandList>
            <CommandEmpty>Nothing under that name.</CommandEmpty>
            <CommandGroup heading="Library">
              {SECTIONS.map((section) => (
                <CommandItem
                  key={section.id}
                  value={`${section.label} ${section.group}`}
                  onSelect={() => {
                    setOpen(false);
                    onJump(section.id);
                  }}
                >
                  <span>{section.label}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{section.group}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </Canvas>
    </Section>
  );
}
