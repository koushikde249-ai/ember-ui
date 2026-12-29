import * as React from "react";
import { Bold } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle";
import { Canvas, Section, Snippet } from "@/docs/frame";

const variants = ["primary", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["sm", "md", "lg"] as const;

export function Buttons() {
  const [variant, setVariant] = React.useState<(typeof variants)[number]>("primary");
  const [size, setSize] = React.useState<(typeof sizes)[number]>("md");
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const props: string[] = [];
  if (variant !== "primary") props.push(`variant="${variant}"`);
  if (size !== "md") props.push(`size="${size}"`);
  if (loading) props.push("loading");
  if (disabled) props.push("disabled");
  const attr = props.length ? ` ${props.join(" ")}` : "";

  return (
    <Section
      eyebrow="Actions"
      title="Buttons with a press."
      lede="Primary is ember. Secondary is a quiet surface with a hairline shadow. Press scale is 0.96 and stays interruptible — unless you pass still."
    >
      <Canvas label="Playground">
        <div className="flex min-h-16 items-center">
          <Button variant={variant as ButtonProps["variant"]} size={size} loading={loading} disabled={disabled}>
            Hold the table
          </Button>
        </div>
        <div className="mt-6 grid gap-4">
          <div>
            <p className="mb-2 text-xs font-medium tracking-widest text-muted-foreground uppercase">Variant</p>
            <ToggleGroup
              type="single"
              value={variant}
              onValueChange={(value) => {
                if (value) setVariant(value as (typeof variants)[number]);
              }}
              className="flex w-full flex-wrap"
            >
              {variants.map((item) => (
                <ToggleGroupItem key={item} value={item} className="flex-none capitalize">
                  {item}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <p className="mb-2 text-xs font-medium tracking-widest text-muted-foreground uppercase">Size</p>
              <ToggleGroup
                type="single"
                value={size}
                onValueChange={(value) => {
                  if (value) setSize(value as (typeof sizes)[number]);
                }}
              >
                {sizes.map((item) => (
                  <ToggleGroupItem key={item} value={item} className="uppercase">
                    {item}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <Checkbox checked={loading} onCheckedChange={(value) => setLoading(value === true)} />
              Loading
            </label>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <Checkbox checked={disabled} onCheckedChange={(value) => setDisabled(value === true)} />
              Disabled
            </label>
          </div>
        </div>
      </Canvas>
      <Snippet code={`<Button${attr}>Hold the table</Button>`} />
    </Section>
  );
}

export function Badges() {
  return (
    <Section
      eyebrow="Actions"
      title="A status, not a shout."
      lede="Badges stay on the radius of a pill and use the same roles as the rest of the system."
    >
      <Canvas>
        <div className="flex flex-wrap gap-2">
          <Badge variant="solid">Seated</Badge>
          <Badge>Confirmed</Badge>
          <Badge variant="neutral">Waitlist</Badge>
          <Badge variant="danger">No-show</Badge>
          <Badge variant="destructive">Released</Badge>
        </div>
      </Canvas>
      <Snippet code={`<Badge>Confirmed</Badge>\n<Badge variant="destructive">Released</Badge>`} />
    </Section>
  );
}

export function Toggles() {
  const [bold, setBold] = React.useState(false);
  const [service, setService] = React.useState("dinner");

  return (
    <Section
      eyebrow="Actions"
      title="One choice, clearly on."
      lede="A lone toggle for a mode. A group when the options are peers — dinner service, not a dropdown of two."
    >
      <Canvas>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle pressed={bold} onPressedChange={setBold} aria-label="Bold notes">
            <Bold />
            Bold
          </Toggle>
          <ToggleGroup type="single" value={service} onValueChange={(value) => value && setService(value)}>
            <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
            <ToggleGroupItem value="dinner">Dinner</ToggleGroupItem>
            <ToggleGroupItem value="late">Late</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {service[0]?.toUpperCase()}
          {service.slice(1)} service{bold ? ", notes in bold." : "."}
        </p>
      </Canvas>
    </Section>
  );
}
