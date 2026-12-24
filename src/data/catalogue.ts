/**
 * Catalogue data — the 105-entry component map.
 *
 * Data, not markup: the catalogue page, search, filters and favourites all
 * read this list. Adding a component means adding one entry here plus its
 * live example, and counts elsewhere update from the same source.
 */
/**
 * Component catalogue.
 * Count rule: primitives, named variants, and composed patterns each
 * count once, labelled by kind so the arithmetic is transparent.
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

/** Every mapped entry is live, with an example on its grouped page. */
const live = new Set(Object.values(groups).flat());

const patterns = new Set([
  ...groups.Recipes,
  ...groups.Layout,
  ...groups.Media,
  "Settings sheet",
  "Command palette",
  "Playground",
  "Variant matrix",
  "Shortcut overlay",
  "Floating action",
  "Key value",
  "Stat",
  "Board card",
]);
const variants = new Set([
  "Button solid",
  "Button accent",
  "Button ghost",
  "Button disabled",
  "Inline notice",
  "Field error",
  "Field hint",
  "Confirm dialog",
  "Banner",
  "Back button",
  "Link button",
  "Tag list",
  "Sparkline",
]);

/**
 * catalogue — catalogue.
 * Props: catalogue. Optional props fall back to the calm default,
 * so the common case stays a one-line usage.
 */
/** One-line purpose per category, shown in catalogue rows and search. */
const categoryPurpose: Record<string, string> = {
  Actions: "Triggering things: buttons, menus and floating actions.",
  Forms: "Collecting input with labels, hints and designed errors.",
  Navigation: "Moving between pages and views without getting lost.",
  Feedback: "Telling the user what just happened, calmly.",
  Data: "Showing rows, numbers and charts with values in words.",
  Layout: "Spacing and structure primitives for whole pages.",
  Media: "Images, video, audio and files with fixed ratios.",
  Recipes: "Whole-screen patterns composed from live primitives.",
  Developer: "Docs and tooling helpers: code, tokens, checklists.",
};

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
        ? (categoryPurpose[category] ?? "Live example in the demo.")
        : "Planned; not built yet.",
    })),
);

/**
 * catalogueCounts — catalogue counts.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export const catalogueCounts = {
  total: catalogue.length,
  live: catalogue.filter((entry) => entry.status === "live").length,
  planned: catalogue.filter((entry) => entry.status === "planned").length,
};
