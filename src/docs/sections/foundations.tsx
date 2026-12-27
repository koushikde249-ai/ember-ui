import { Canvas, Section } from "@/docs/frame";

const swatches = [
  ["bg-background", "Paper", "Background"],
  ["bg-surface", "Cream", "Surface"],
  ["bg-muted", "Ash", "Muted"],
  ["bg-ember", "Ember", "Accent"],
  ["bg-danger", "Brick", "Danger"],
];

export function Foundations() {
  return (
    <Section
      eyebrow="Foundations"
      title="Paper, ink, one ember."
      lede="Five roles, not a rainbow. Neutrals stay warm in both themes. The accent is terracotta in the light and a lighter clay in the dark so contrast holds."
    >
      <Canvas label="Color">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {swatches.map(([tone, name, role]) => (
            <div key={name} className="grid gap-2">
              <div className={`h-16 rounded-lg shadow-border ${tone}`} />
              <div>
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs text-muted-foreground">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </Canvas>
      <Canvas label="Type">
        <p className="font-display text-4xl font-medium tracking-tight">Fraunces for the voice.</p>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
          Figtree carries the interface — labels, fields, and the small print. Two families, and nothing else.
        </p>
        <p className="mt-4 font-mono text-sm text-muted-foreground">0123456789 · tabular when numbers move</p>
      </Canvas>
      <Canvas label="Radius and elevation">
        <div className="flex flex-wrap items-end gap-4">
          <div className="grid size-16 place-items-center rounded-sm bg-muted text-xs">sm</div>
          <div className="grid size-20 place-items-center rounded-md bg-surface text-xs shadow-border">md</div>
          <div className="grid size-24 place-items-center rounded-xl bg-surface text-xs shadow-pop">xl</div>
        </div>
      </Canvas>
    </Section>
  );
}
