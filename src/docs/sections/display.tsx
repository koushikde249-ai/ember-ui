import * as React from "react";
import { Flame } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { Canvas, Section, Snippet } from "@/docs/frame";

const courses = ["Snacks", "Greens", "Hearth", "Cheese", "Sweet"];

export function Cards() {
  return (
    <Section
      eyebrow="Display"
      title="A card is a surface."
      lede="Elevation comes from a layered shadow, not a hard grey border. Nested radius stays quieter than the shell."
    >
      <Canvas className="bg-background">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>The late book</CardTitle>
            <CardDescription>Walk-ins after nine, if the pass agrees.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ScrollArea className="h-36 pr-3">
              <ul className="grid gap-2 text-sm">
                {courses.map((course) => (
                  <li key={course} className="flex items-center justify-between border-b border-line py-2">
                    <span>{course}</span>
                    <span className="text-muted-foreground">Ready</span>
                  </li>
                ))}
                <li className="py-2 text-muted-foreground">Coffee stays on until the lamps drop.</li>
              </ul>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" size="sm">
              Open the book
            </Button>
          </CardFooter>
        </Card>
      </Canvas>
    </Section>
  );
}

export function Avatars() {
  return (
    <Section
      eyebrow="Display"
      title="A face, or the initials."
      lede="Avatar shows the image when it loads. If the source is missing, the fallback stays on the terracotta wash. Size is a class, not a new token."
    >
      <Canvas label="Fallback and a missing image">
        <div className="flex flex-wrap items-end gap-6">
          <div className="grid justify-items-center gap-2">
            <Avatar>
              <AvatarImage src="/portraits/mira.svg" alt="Mira Sen" />
              <AvatarFallback>MS</AvatarFallback>
            </Avatar>
            <p className="text-xs text-muted-foreground">Image</p>
          </div>
          <div className="grid justify-items-center gap-2">
            <Avatar>
              <AvatarFallback>MS</AvatarFallback>
            </Avatar>
            <p className="text-xs text-muted-foreground">Initials</p>
          </div>
          <div className="grid justify-items-center gap-2">
            <Avatar>
              <AvatarImage src="/portraits/missing.svg" alt="" />
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <p className="text-xs text-muted-foreground">Broken source</p>
          </div>
        </div>
      </Canvas>
      <Canvas label="Sizes">
        <div className="flex flex-wrap items-end gap-4">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs">MS</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <Avatar className="size-14">
            <AvatarFallback className="text-base">MS</AvatarFallback>
          </Avatar>
        </div>
      </Canvas>
      <Snippet
        code={`<Avatar>
  <AvatarImage src="/portraits/mira.svg" alt="Mira Sen" />
  <AvatarFallback>MS</AvatarFallback>
</Avatar>`}
      />
    </Section>
  );
}

export function TabSection() {
  return (
    <Section
      eyebrow="Display"
      title="Tabs keep one subject."
      lede="The active tab is a raised surface on a muted track. Arrow keys move between them."
    >
      <Canvas>
        <Tabs defaultValue="floor">
          <TabsList>
            <TabsTrigger value="floor">Floor</TabsTrigger>
            <TabsTrigger value="pass">Pass</TabsTrigger>
            <TabsTrigger value="bar">Bar</TabsTrigger>
          </TabsList>
          <TabsContent value="floor">Twelve seated, two waiting on the banquette.</TabsContent>
          <TabsContent value="pass">Hearth is four minutes behind the greens.</TabsContent>
          <TabsContent value="bar">The vermouth is low. Everything else is fine.</TabsContent>
        </Tabs>
      </Canvas>
    </Section>
  );
}

export function Accordions() {
  return (
    <Section
      eyebrow="Display"
      title="Disclosure, one at a time."
      lede="The panel animates its height and can be reversed mid-way. Only one item stays open."
    >
      <Canvas>
        <Accordion type="single" collapsible defaultValue="turn">
          <AccordionItem value="turn">
            <AccordionTrigger>How long is a turn?</AccordionTrigger>
            <AccordionContent>Ninety minutes for two. Add fifteen if they ordered the tasting.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="cancel">
            <AccordionTrigger>When can a table cancel?</AccordionTrigger>
            <AccordionContent>Until three in the afternoon. After that the hold fee stays with the house.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="wine">
            <AccordionTrigger>Who chooses the wine?</AccordionTrigger>
            <AccordionContent>The floor suggests one glass. The guest can refuse it without a speech.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Canvas>
    </Section>
  );
}

export function Feedback() {
  const [showSkeleton, setShowSkeleton] = React.useState(true);
  const [prep, setPrep] = React.useState(64);

  React.useEffect(() => {
    if (!showSkeleton) return;
    const id = window.setTimeout(() => setShowSkeleton(false), 1600);
    return () => window.clearTimeout(id);
  }, [showSkeleton]);

  return (
    <Section
      eyebrow="Display"
      title="Tell people what is happening."
      lede="Alerts for state, a bar for progress, a skeleton while the ticket loads, a toast when the action lands."
    >
      <Canvas>
        <div className="grid gap-4">
          <Alert variant="ember">
            <AlertTitle className="flex items-center gap-2">
              <Flame className="size-4 text-ember" />
              The hearth is ahead
            </AlertTitle>
            <AlertDescription>Fire greens now if table 12 is still on snacks.</AlertDescription>
          </Alert>
          <Alert variant="danger">
            <AlertTitle>No-show window</AlertTitle>
            <AlertDescription>Table 4 is eight minutes past the hold.</AlertDescription>
          </Alert>
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>Prep</span>
              <span className="tabular-nums">{prep}%</span>
            </div>
            <Progress value={prep} />
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setPrep((value) => Math.max(0, value - 10))}>
                Slower
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setPrep((value) => Math.min(100, value + 10))}>
                Faster
              </Button>
            </div>
          </div>
          <Separator />
          {showSkeleton ? (
            <div className="grid gap-2" aria-hidden>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-11 w-full" />
            </div>
          ) : (
            <p className="text-sm">Ticket loaded. Table 9 wants the greens without onion.</p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowSkeleton(true)}>
              Reload ticket
            </Button>
            <Button
              size="sm"
              onClick={() => toast("Course fired", { description: "Greens are on their way to table 9." })}
            >
              Fire and toast
            </Button>
          </div>
        </div>
      </Canvas>
    </Section>
  );
}

export function Keyboard() {
  return (
    <Section
      eyebrow="Display"
      title="Keys, named in the interface."
      lede="Kbd is a quiet label for a shortcut. The studio search uses it for slash. Escape leaves a dialog. Enter sends the note."
    >
      <Canvas>
        <ul className="grid gap-3 text-sm">
          <li className="flex min-h-11 items-center justify-between gap-3">
            <span>Search the library</span>
            <Kbd>/</Kbd>
          </li>
          <li className="flex min-h-11 items-center justify-between gap-3">
            <span>Leave a dialog</span>
            <Kbd>Esc</Kbd>
          </li>
          <li className="flex min-h-11 items-center justify-between gap-3">
            <span>Send the note</span>
            <Kbd>Enter</Kbd>
          </li>
        </ul>
      </Canvas>
      <Snippet code={`<Kbd>/</Kbd>`} />
    </Section>
  );
}
