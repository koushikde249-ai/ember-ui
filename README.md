# Ember UI

Warm editorial React components. Paper, ink, and one terracotta accent.

[![check](https://github.com/koushikde249-ai/ember-ui/actions/workflows/check.yml/badge.svg)](https://github.com/koushikde249-ai/ember-ui/actions/workflows/check.yml)
[![MIT](https://img.shields.io/badge/license-MIT-a33e22)](LICENSE)
[![React 19](https://img.shields.io/badge/react-19-1c1916)](https://react.dev)
[![Tailwind v4](https://img.shields.io/badge/tailwind-v4-1c1916)](https://tailwindcss.com)

![Ember UI studio, light](docs/studio-light.png)

![Ember UI studio, dark](docs/studio-dark.png)

Ember UI is a typed React 19 kit for interfaces that should feel like paper. Radix handles focus, keyboard, and dialogs. Variants are `cva`. Light and dark come from CSS variables. The studio in this repo is the live catalog. It opens on a cover with a booking ticket and a visual index of every component. Clone it, run `npm run dev`, then use the sidebar or press `/` to search.

## Why Ember

- One accent, warm neutrals, and two typefaces. No theme config file.
- Accessible primitives underneath the styled parts.
- Light and dark from the same tokens. Override a few CSS variables to reskin an app.
- MIT licensed. No account, no fee, and no usage limit.

If the kit is useful in your app, a star on GitHub helps other people find it.

## Install

The kit needs Tailwind CSS v4. Open and close motion also uses the free `tw-animate-css` package. Figtree and Fraunces load from Google Fonts through `ember-ui/theme.css`.

```bash
npm install github:koushikde249-ai/ember-ui tw-animate-css
```

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "ember-ui/theme.css";
```

```tsx
import { Button } from "ember-ui";

export function Hold() {
  return <Button>Hold the table</Button>;
}
```

Inside this repository the same components are imported from `@/components/ui`.

## Components

| Group | In the kit |
| --- | --- |
| Actions | Button, Badge, Toggle |
| Inputs | Field, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, Calendar |
| Overlays | Dialog, Alert dialog, Sheet, Menu, Popover, Tooltip, Command |
| Display | Card, Avatar, Tabs, Accordion, Alert, Progress, Skeleton, Separator, Scroll area, Keyboard, Toast |

## Button

Variants: `primary`, `secondary`, `outline`, `ghost`, `destructive`, `link`.
Sizes: `sm`, `md`, `lg`, `icon`.

```tsx
<Button>Hold the table</Button>
<Button variant="outline" size="sm">
  Modify
</Button>
<Button variant="destructive" loading>
  Release
</Button>
```

`asChild` merges onto the child. `still` turns off the press scale. `loading` disables the control and shows a spinner.

## Field, input, textarea

```tsx
<Field error={error}>
  <FieldLabel>Guest name</FieldLabel>
  <Input placeholder="Mira Sen" />
  <FieldMessage>{error ?? "As it should appear."}</FieldMessage>
</Field>
```

`Input` and `Textarea` take a ref and pick up `id`, `aria-invalid`, and `aria-describedby` from `Field`.

## Avatar

```tsx
<Avatar>
  <AvatarImage src="/portraits/mira.svg" alt="Mira Sen" />
  <AvatarFallback>MS</AvatarFallback>
</Avatar>
```

If the image fails, the initials stay. Override `className` for a smaller or larger circle.

## Keyboard

```tsx
<Kbd>/</Kbd>
```

## Card and badge

```tsx
<Card>
  <CardHeader>
    <CardTitle>The late book</CardTitle>
    <CardDescription>Walk-ins after nine.</CardDescription>
  </CardHeader>
  <CardContent>Twelve covers still open.</CardContent>
</Card>

<Badge>Confirmed</Badge>
<Badge variant="danger">No-show</Badge>
```

## Dialog

Use `Dialog` for a note or a form. Use `AlertDialog` when the action needs a confirm. `AlertDialogAction` is primary by default; pass `variant="destructive"` when the confirm cannot be undone.

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Note to the pass</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Before the first course</DialogTitle>
      <DialogDescription>This stays on the ticket.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

## Toast

Mount `Toaster` once (the studio shell already does). Then:

```tsx
toast("Table held", { description: "Window seat reserved for 10 minutes." });
```

## Theme

Tokens live in `src/styles.css` as CSS variables. Override them to reskin a consumer app:

```css
:root {
  --ember: #a33e22;
  --background: #f6f1e8;
  --foreground: #1c1916;
}
.dark {
  --ember: #e39a78;
  --background: #141210;
  --foreground: #f3eee6;
}
```

`ThemeProvider` in `src/lib/theme.tsx` toggles the `dark` class and remembers the choice.

Tailwind v4 reads those variables through `@theme inline` in the same file, so utilities like `bg-ember` and `shadow-border` follow the active theme. Extend the kit by adding variables.

## Studio

```bash
git clone https://github.com/koushikde249-ai/ember-ui.git
cd ember-ui
npm install
npm run dev
```

The catalog opens on port 8080. The first screen is the cover. Each component page is a live example, with a snippet you can copy.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Bugs and ideas use the issue templates. Changes are listed in [CHANGELOG.md](CHANGELOG.md). The project is [MIT](LICENSE) licensed.
