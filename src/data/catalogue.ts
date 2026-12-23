/**
 * Component catalogue: the honest map toward 100+.
 * Count rule: primitives, named variants, and composed patterns each
 * count once, labelled by kind so the arithmetic is transparent.
 * Planned entries are a roadmap, never claimed as built.
 */
export type CatalogueStatus = "live" | "planned";
export interface CatalogueEntry {
  name: string;
  category: string;
  kind: "primitive" | "variant" | "pattern";
  status: CatalogueStatus;
  detail: string;
}

const groups: Record<string, string[]> = {
  Actions: [
    "Button solid",
    "Button accent",
    "Button ghost",
    "Button disabled",
    "Icon button",
    "Button group",
    "Floating action",
    "Link button",
    "Copy button",
    "Menu button",
  ],
  Forms: [
    "Field",
    "Search field",
    "Textarea",
    "Select",
    "Checkbox",
    "Radio group",
    "Toggle",
    "Slider",
    "Segments",
    "Stepper",
    "Date field",
    "Time field",
    "File field",
    "One-time code",
    "Combobox",
    "Form summary",
    "Field error",
    "Field hint",
  ],
  Navigation: [
    "Tab bar",
    "Sidebar",
    "Breadcrumbs",
    "Pager",
    "Pagination",
    "Tabs",
    "Chip row",
    "Command palette",
    "Back button",
    "Skip link",
  ],
  Feedback: [
    "Badge",
    "Toast",
    "Spinner",
    "Progress",
    "Skeleton",
    "Empty state",
    "Loading state",
    "Error state",
    "Banner",
    "Tooltip",
    "Popover",
    "Dialog",
    "Bottom sheet",
    "Confirm dialog",
    "Inline notice",
  ],
  Data: [
    "Card",
    "List row",
    "Table",
    "Stat",
    "Avatar",
    "Divider",
    "Accordion",
    "Timeline",
    "Board card",
    "Bar chart",
    "Line chart",
    "Donut chart",
    "Sparkline",
    "Calendar",
    "Carousel",
    "Key value",
    "Tag list",
    "Rating",
  ],
  Layout: [
    "App shell",
    "Header",
    "Footer",
    "Stack",
    "Cluster",
    "Grid",
    "Container",
    "Section",
    "Hero",
    "Settings sheet",
  ],
  Media: [
    "Image card",
    "Video card",
    "Gallery",
    "Map card",
    "Audio player",
    "File row",
  ],
  Recipes: [
    "Login",
    "Settings page",
    "Dashboard",
    "Search results",
    "Detail page",
    "Onboarding",
    "Checkout",
    "Profile",
    "Notifications",
    "First run",
  ],
  Developer: [
    "Code block",
    "Copy for AI",
    "Playground",
    "Variant matrix",
    "Token swatch",
    "Glossary card",
    "Checklist",
    "Shortcut overlay",
  ],
};

/** Entries that exist in this tree today, as code or a live pattern. */
const live = new Set([
  "Button solid",
  "Button accent",
  "Button ghost",
  "Button disabled",
  "Icon button",
  "Copy button",
  "Field",
  "Search field",
  "Textarea",
  "Select",
  "Checkbox",
  "Radio group",
  "Toggle",
  "Slider",
  "Segments",
  "Tab bar",
  "Sidebar",
  "Pager",
  "Chip row",
  "Command palette",
  "Badge",
  "Toast",
  "Spinner",
  "Progress",
  "Skeleton",
  "Empty state",
  "Loading state",
  "Error state",
  "Dialog",
  "Bottom sheet",
  "Inline notice",
  "Card",
  "Avatar",
  "Divider",
  "Accordion",
  "App shell",
  "Header",
  "Stack",
  "Settings sheet",
  "Code block",
  "Copy for AI",
  "Playground",
  "Token swatch",
  "Glossary card",
  "Checklist",
]);

const patterns = new Set([
  ...groups.Recipes,
  "Settings sheet",
  "Command palette",
  "Playground",
  "Variant matrix",
  "App shell",
]);
const variants = new Set([
  "Button solid",
  "Button accent",
  "Button ghost",
  "Button disabled",
  "Inline notice",
]);

export const catalogue: CatalogueEntry[] = Object.entries(groups).flatMap(
  ([category, names]) =>
    names.map((name) => ({
      name,
      category,
      kind: patterns.has(name)
        ? "pattern"
        : variants.has(name)
          ? "variant"
          : "primitive",
      status: live.has(name) ? "live" : "planned",
      detail: live.has(name)
        ? "Live in this stack today."
        : "Planned for a later wave; not built yet.",
    })),
);

export const catalogueCounts = {
  total: catalogue.length,
  live: catalogue.filter((entry) => entry.status === "live").length,
  planned: catalogue.filter((entry) => entry.status === "planned").length,
};
