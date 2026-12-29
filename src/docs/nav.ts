export const NAV = [
  {
    group: "Start",
    items: [
      { id: "overview", label: "Overview" },
      { id: "foundations", label: "Foundations" },
    ],
  },
  {
    group: "Actions",
    items: [
      { id: "button", label: "Button" },
      { id: "badge", label: "Badge" },
      { id: "toggle", label: "Toggle" },
    ],
  },
  {
    group: "Inputs",
    items: [
      { id: "field", label: "Field" },
      { id: "select", label: "Select" },
      { id: "choice", label: "Choice" },
      { id: "slider", label: "Slider" },
      { id: "date", label: "Date" },
    ],
  },
  {
    group: "Overlays",
    items: [
      { id: "dialog", label: "Dialog" },
      { id: "sheet", label: "Sheet" },
      { id: "menu", label: "Menu" },
      { id: "popover", label: "Popover" },
      { id: "tooltip", label: "Tooltip" },
      { id: "command", label: "Command" },
    ],
  },
  {
    group: "Display",
    items: [
      { id: "card", label: "Card" },
      { id: "avatar", label: "Avatar" },
      { id: "tabs", label: "Tabs" },
      { id: "accordion", label: "Accordion" },
      { id: "feedback", label: "Feedback" },
      { id: "keyboard", label: "Keyboard" },
    ],
  },
] as const;

export type SectionId = (typeof NAV)[number]["items"][number]["id"];

export const SECTIONS: { id: SectionId; label: string; group: string }[] = NAV.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.group })),
);

export function isSectionId(value: string): value is SectionId {
  return SECTIONS.some((section) => section.id === value);
}
