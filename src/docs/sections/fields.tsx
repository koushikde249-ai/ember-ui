import * as React from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel, FieldMessage } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Canvas, Section, Snippet } from "@/docs/frame";

export function Fields() {
  const [name, setName] = React.useState("");
  const [touched, setTouched] = React.useState(false);
  const error = touched && name.trim().length < 2 ? "Use at least two letters." : undefined;

  return (
    <Section
      eyebrow="Inputs"
      title="Fields that explain themselves."
      lede="Label, control, and message share an id. Invalid state sets aria-invalid and a brick ring without you wiring it by hand."
    >
      <Canvas>
        <div className="grid gap-4 md:grid-cols-2">
          <Field error={error}>
            <FieldLabel>Guest name</FieldLabel>
            <Input
              value={name}
              placeholder="Mira Sen"
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            <FieldMessage>{error ?? "As it should appear on the card."}</FieldMessage>
          </Field>
          <Field>
            <FieldLabel>Allergies</FieldLabel>
            <Textarea placeholder="Shellfish, very politely." />
            <FieldMessage>The pass reads this before the course fires.</FieldMessage>
          </Field>
        </div>
      </Canvas>
      <Snippet
        code={`<Field error={error}>
  <FieldLabel>Guest name</FieldLabel>
  <Input />
  <FieldMessage>{error ?? "As it should appear."}</FieldMessage>
</Field>`}
      />
    </Section>
  );
}

export function Selects() {
  const [room, setRoom] = React.useState("window");
  return (
    <Section
      eyebrow="Inputs"
      title="A menu, not a native popup."
      lede="Select is a Radix listbox. Keyboard, typeahead, and a check on the active row come with it."
    >
      <Canvas>
        <Field className="max-w-sm">
          <FieldLabel>Room</FieldLabel>
          <Select value={room} onValueChange={setRoom}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a room" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="window">Window</SelectItem>
              <SelectItem value="hearth">Hearth</SelectItem>
              <SelectItem value="garden">Garden, if the weather holds</SelectItem>
            </SelectContent>
          </Select>
          <FieldMessage>Garden closes when the terrace lamps go out.</FieldMessage>
        </Field>
      </Canvas>
    </Section>
  );
}

export function Choices() {
  const [course, setCourse] = React.useState("tasting");
  const [wine, setWine] = React.useState(true);
  const [quiet, setQuiet] = React.useState(false);

  return (
    <Section
      eyebrow="Inputs"
      title="Choices with a real hit area."
      lede="Checks and radios are visually small and padded out to a 44px target so a thumb does not have to hunt."
    >
      <Canvas>
        <div className="grid gap-6 md:grid-cols-2">
          <fieldset className="grid gap-3">
            <legend className="text-sm font-medium">Menu</legend>
            <RadioGroup value={course} onValueChange={setCourse}>
              {[
                ["tasting", "Tasting"],
                ["hearth", "From the hearth"],
                ["green", "Greens only"],
              ].map(([value, label]) => (
                <label key={value} className="flex min-h-11 items-center gap-3 text-sm">
                  <RadioGroupItem value={value} />
                  {label}
                </label>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="grid content-start gap-3">
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <Checkbox checked={wine} onCheckedChange={(value) => setWine(value === true)} />
              Pair the wine
            </label>
            <label className="flex min-h-11 items-center justify-between gap-3 text-sm">
              Quiet table
              <Switch checked={quiet} onCheckedChange={setQuiet} />
            </label>
          </div>
        </div>
      </Canvas>
    </Section>
  );
}

export function Sliders() {
  const [covers, setCovers] = React.useState([18]);
  return (
    <Section
      eyebrow="Inputs"
      title="A number you can drag."
      lede="The value sits in tabular figures so the line does not jump as it climbs."
    >
      <Canvas>
        <div className="max-w-md">
          <div className="flex items-baseline justify-between">
            <Label htmlFor="covers">Covers tonight</Label>
            <span className="font-display text-3xl tabular-nums">{covers[0]}</span>
          </div>
          <Slider id="covers" value={covers} min={4} max={40} step={1} onValueChange={setCovers} />
        </div>
      </Canvas>
    </Section>
  );
}

export function Dates() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <Section
      eyebrow="Inputs"
      title="A date, on paper."
      lede="The calendar sits in a popover. Weeks begin Monday. Today wears a ring; the chosen day takes ember."
    >
      <Canvas>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">{date ? format(date, "d MMMM yyyy") : "Pick a date"}</Button>
          </PopoverTrigger>
          <PopoverContent>
            <Calendar mode="single" selected={date} onSelect={setDate} />
          </PopoverContent>
        </Popover>
      </Canvas>
      <Snippet code={`<Calendar mode="single" selected={date} onSelect={setDate} />`} />
    </Section>
  );
}
