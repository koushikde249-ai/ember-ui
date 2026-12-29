import assert from "node:assert/strict";
import test from "node:test";
import { badgeVariants } from "../dist/components/ui/badge.js";
import { buttonVariants } from "../dist/components/ui/button.js";

test("button variants stay on the ember and danger tokens", () => {
  assert.match(buttonVariants({ variant: "primary" }), /bg-ember/);
  assert.match(buttonVariants({ variant: "outline" }), /shadow-border/);
  assert.match(buttonVariants({ variant: "destructive" }), /bg-danger/);
  assert.match(buttonVariants({ variant: "danger" }), /bg-danger/);
  assert.match(buttonVariants({ size: "sm" }), /h-9/);
  assert.match(buttonVariants({ variant: "link", size: "lg" }), /h-auto/);
});

test("badge destructive matches danger", () => {
  assert.equal(badgeVariants({ variant: "destructive" }), badgeVariants({ variant: "danger" }));
  assert.match(badgeVariants({ variant: "destructive" }), /text-danger/);
});
