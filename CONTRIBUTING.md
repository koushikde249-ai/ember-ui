# Contributing to Ember UI

Thanks for helping. Ember UI is a typed React kit with a warm editorial look: paper, ink, and one terracotta accent. Small, careful changes are welcome.

## Before you start

- Open an issue before a large change. A typo, a story, or a small accessibility fix can go straight to a pull request.
- One pull request should do one thing.
- Match the existing palette and spacing. Do not add a second accent color or a new font.

## Set up

You need Node.js 22 or newer.

```bash
git clone https://github.com/koushikde249-ai/ember-ui.git
cd ember-ui
npm install
npm run dev
```

The studio opens on port 8080. The sidebar is the playground. Press `/` to search components.

`npm run build:lib` writes the installable package to `dist`. Do that if you change a component's public types.

## Where things live

| Path | What it is |
|---|---|
| `src/components/ui/` | The components |
| `src/components/ui/index.ts` | Public exports for the kit |
| `src/index.ts` | Re-exports the kit |
| `src/docs/sections/` | Studio pages for each component |
| `src/styles.css` | Color, type, radius, and shadow tokens |
| `src/lib/utils.ts` | `cn()` and the focus ring |

A new component needs three things: the component file, an export from `src/components/ui/index.ts`, and a section in the studio so people can try it.

## How to build a component

- Use `cva` for variants.
- Use Radix primitives for dialogs, menus, and other widgets that need a focus trap or a keyboard model.
- Accept `className` and merge it with `cn()`.
- Forward a ref on inputs, textareas, and buttons.
- Support light and dark through the CSS variables in `src/styles.css`. Do not hard-code hex colors in a component.
- Every control needs a visible focus ring and a real accessible name.

Look at `src/components/ui/button.tsx` before adding a new variant style.

## Checks

Run these before you open a pull request:

```bash
npm run typecheck
npm run lint
npm test
```

If the change is visual, check the studio in light and dark, and at a narrow width (about 390px). There should be no horizontal page scroll.

## Pull requests

- Use a sentence for the title, for example `Add outline size to Badge`.
- Say what changed and why.
- Add a screenshot or a short clip for visual changes.
- Link the issue if there is one.

A maintainer may ask for a smaller diff or a naming change. That is normal.

## Good first contributions

- A missing studio example for a component that already exists.
- A keyboard or label bug.
- A README example that does not match the component.
- Reduced-motion or contrast fixes.

## Reporting bugs

Use the bug report template. Include what you clicked, what you expected, and whether it was light or dark.

## License

By contributing, you agree that your work is licensed under the [MIT License](LICENSE).
