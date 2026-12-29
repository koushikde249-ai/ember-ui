import * as React from "react";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn, focusRing } from "@/lib/utils";
import { useTheme } from "@/lib/theme";
import { isSectionId, NAV, SECTIONS, type SectionId } from "@/docs/nav";
import { Badges, Buttons, Toggles } from "@/docs/sections/actions";
import { Cards, Avatars, Accordions, Feedback, Keyboard, TabSection } from "@/docs/sections/display";
import { Choices, Dates, Fields, Selects, Sliders } from "@/docs/sections/fields";
import { Foundations } from "@/docs/sections/foundations";
import { Commands, Dialogs, Menus, Popovers, Sheets, Tooltips } from "@/docs/sections/overlays";
import { Overview } from "@/docs/sections/overview";

function Mark() {
  return (
    <svg viewBox="0 0 16 16" className="size-8" aria-hidden>
      <rect width="16" height="16" rx="3" className="fill-foreground" />
      <rect x="3" y="3" width="10" height="2.4" rx="0.4" className="fill-background" />
      <rect x="3" y="6.8" width="7" height="2.4" rx="0.4" className="fill-ember" />
      <rect x="3" y="10.6" width="10" height="2.4" rx="0.4" className="fill-background" />
    </svg>
  );
}

function ThemeToggle() {
  const { toggle, theme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
      className={cn(
        "relative inline-flex size-11 items-center justify-center rounded-md text-foreground hover:bg-muted",
        focusRing,
      )}
    >
      <Sun className="theme-sun size-4" />
      <Moon className="theme-moon size-4" />
    </button>
  );
}

function NavList({ current, onSelect }: { current: SectionId; onSelect: (id: SectionId) => void }) {
  return (
    <nav className="grid gap-5" aria-label="Library">
      {NAV.map((group) => (
        <div key={group.group}>
          <p className="px-3 text-xs font-medium tracking-widest text-muted-foreground uppercase">{group.group}</p>
          <ul className="mt-1 grid">
            {group.items.map((item) => {
              const active = item.id === current;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelect(item.id)}
                    className={cn(
                      "relative flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm md:min-h-9",
                      focusRing,
                      active
                        ? "bg-ember-soft font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

const REPO = "https://github.com/koushikde249-ai/ember-ui";

function SectionView({ id, onJump }: { id: SectionId; onJump: (id: SectionId) => void }) {
  switch (id) {
    case "overview":
      return <Overview onJump={onJump} />;
    case "foundations":
      return <Foundations />;
    case "button":
      return <Buttons />;
    case "badge":
      return <Badges />;
    case "toggle":
      return <Toggles />;
    case "field":
      return <Fields />;
    case "select":
      return <Selects />;
    case "choice":
      return <Choices />;
    case "slider":
      return <Sliders />;
    case "date":
      return <Dates />;
    case "dialog":
      return <Dialogs />;
    case "sheet":
      return <Sheets />;
    case "menu":
      return <Menus />;
    case "popover":
      return <Popovers />;
    case "tooltip":
      return <Tooltips />;
    case "command":
      return <Commands onJump={onJump} />;
    case "card":
      return <Cards />;
    case "avatar":
      return <Avatars />;
    case "tabs":
      return <TabSection />;
    case "accordion":
      return <Accordions />;
    case "feedback":
      return <Feedback />;
    case "keyboard":
      return <Keyboard />;
    default:
      return <Overview onJump={onJump} />;
  }
}

export function Studio() {
  const [section, setSection] = React.useState<SectionId>("overview");
  const [navOpen, setNavOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const go = React.useCallback((id: SectionId) => {
    setSection(id);
    setNavOpen(false);
    const url = new URL(window.location.href);
    if (url.hash !== `#${id}`) {
      url.hash = id;
      window.history.pushState({ section: id }, "", url);
    }
    window.scrollTo({ top: 0 });
  }, []);

  React.useEffect(() => {
    const syncFromLocation = () => {
      const fromHash = window.location.hash.replace("#", "");
      if (fromHash === "content") return;
      if (isSectionId(fromHash)) {
        setSection(fromHash);
        window.scrollTo({ top: 0 });
      } else if (!fromHash) {
        setSection("overview");
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    syncFromLocation();
    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, []);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (typing) return;
      if (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    const label = SECTIONS.find((item) => item.id === section)?.label;
    document.title = !label || section === "overview" ? "Ember UI" : `${label} · Ember UI`;
  }, [section]);

  return (
    <div className="ember-studio min-h-screen text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:shadow-pop"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b border-line bg-background/80 px-3 backdrop-blur-md md:px-6">
        <button
          type="button"
          className={cn("inline-flex size-11 items-center justify-center rounded-md hover:bg-muted md:hidden", focusRing)}
          aria-label="Open navigation"
          onClick={() => setNavOpen(true)}
        >
          <Menu className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => go("overview")}
          className={cn("flex items-center gap-2 rounded-md", focusRing)}
        >
          <Mark />
          <span className="font-display text-xl font-medium tracking-tight">Ember</span>
        </button>
        <span className="hidden text-sm text-muted-foreground sm:inline">Studio</span>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" className="hidden md:inline-flex" onClick={() => setSearchOpen(true)}>
            <Search />
            Search
            <Kbd>/</Kbd>
          </Button>
          <button
            type="button"
            className={cn("inline-flex size-11 items-center justify-center rounded-md hover:bg-muted md:hidden", focusRing)}
            aria-label="Search components"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-4" />
          </button>
          <a
            href={REPO}
            className={cn(
              "inline-flex h-11 items-center rounded-md px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
              focusRing,
            )}
          >
            GitHub
          </a>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-y-auto border-r border-line px-3 py-7 md:block">
          <NavList current={section} onSelect={go} />
        </aside>
        <main id="content" className="min-w-0 px-4 py-8 md:px-12 md:py-14">
          <SectionView id={section} onJump={go} />
        </main>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground md:px-5">
          <p>Paper, ink, one ember · MIT</p>
          <a href={REPO} className={cn("rounded-md hover:text-foreground", focusRing)}>
            Source on GitHub
          </a>
        </div>
      </footer>

      <Sheet open={navOpen} onOpenChange={setNavOpen}>
        <SheetContent side="left" className="max-w-xs">
          <SheetHeader>
            <SheetTitle>Ember UI</SheetTitle>
          </SheetHeader>
          <div className="mt-6 overflow-y-auto">
            <NavList current={section} onSelect={go} />
          </div>
        </SheetContent>
      </Sheet>

      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen} title="Search Ember" description="Jump to a component">
        <CommandInput placeholder="Search components" />
        <CommandList>
          <CommandEmpty>Nothing under that name.</CommandEmpty>
          <CommandGroup heading="Library">
            {SECTIONS.map((item) => (
              <CommandItem
                key={item.id}
                value={`${item.label} ${item.group}`}
                onSelect={() => {
                  setSearchOpen(false);
                  go(item.id);
                }}
              >
                <span>{item.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">{item.group}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
