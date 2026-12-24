/**
 * App shell and documentation pages.
 *
 * Owns the responsive documentation shell and its short one-topic pages.
 *
 * Navigation deliberately changes shape with the available width:
 * - Phones keep three thumb-reach destinations in a floating tab bar.
 * - Tablets and desktops use a centred, frosted pill in the masthead,
 *   modelled on Forma's navigation pattern and rebuilt from Corvi Stack's
 *   own primitives.
 * - Wide screens also get a grouped documentation index, so the many
 *   component and guide pages are visible without stretching phone layout.
 *
 * State that should survive a reload goes through local saves; everything
 * else stays in component state so pages remain easy to reason about.
 */
import {
  Blocks,
  Bookmark,
  Check,
  Copy,
  Feather,
  GitBranch,
  Home,
  Moon,
  Search,
  Settings,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Avatar,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  Divider,
  EmptyState,
  ErrorState,
  Field,
  Footer,
  Grid,
  LoadingState,
  Progress,
  RadioGroup,
  SearchField,
  Segments,
  SelectField,
  Skeleton,
  SkipLink,
  Slider,
  Spinner,
  Stat,
  TextareaField,
  Toast,
  Toggle,
} from "../components";
import { catalogue, catalogueCounts } from "../data/catalogue";
import {
  ActionsPage,
  DataPage,
  FeedbackWave2,
  FormsWave2,
  LayoutPage,
  MediaPage,
  NavigationPage,
  ProjectTreePage,
  RecipesPage,
} from "./Wave2Pages";
import demo from "../data/demo.json";
import {
  exportSaves,
  importSaves,
  loadSave,
  resetSaves,
  useSavedState,
  writeSave,
} from "./storage";
import {
  useSettings,
  type AccentChoice,
  type DensityChoice,
  type ThemeChoice,
} from "./theme";

/**
 * Docs-style demo: one short page at a time, never one long scroll.
 * Mobile tab bar stays at three destinations in the template
 * (Start, Components, GitHub); sub-pages group under their tab.
 * Settings, page, playground, bookmarks and progress save on-device.
 */
const tabs = [
  { id: "start", label: "Start", icon: Home },
  { id: "components", label: "Components", icon: Blocks },
  { id: "github", label: "GitHub", icon: GitBranch },
] as const;
const subPages = [
  { id: "catalogue", label: "Catalogue" },
  { id: "tokens", label: "Tokens" },
  { id: "buttons", label: "Buttons" },
  { id: "controls", label: "Controls" },
  { id: "forms", label: "Forms" },
  { id: "feedback", label: "Feedback" },
  { id: "motion", label: "Motion" },
  { id: "states", label: "States" },
  { id: "actions", label: "Actions" },
  { id: "navigation", label: "Navigation" },
  { id: "data", label: "Data" },
  { id: "layout", label: "Layout" },
  { id: "media", label: "Media" },
  { id: "recipes", label: "Recipes" },
] as const;
const guidePages = [
  { id: "github", label: "GitHub" },
  { id: "practice", label: "Best practice" },
  { id: "plan", label: "Build plan" },
  { id: "review", label: "Review" },
  { id: "tree", label: "Project tree" },
] as const;
const pages = [
  { id: "start", label: "Start" },
  { id: "glossary", label: "Glossary" },
  ...subPages,
  ...guidePages,
] as const;
type PageId = (typeof pages)[number]["id"];
type SubId = (typeof subPages)[number]["id"];
type GuideId = (typeof guidePages)[number]["id"];
const isSub = (id: PageId): id is SubId => subPages.some((s) => s.id === id);
const isGuide = (id: PageId): id is GuideId => guidePages.some((s) => s.id === id);

/** Hash wins for linkability; otherwise reopen where you left off. */
function usePage() {
  const read = (): PageId => {
    const id = window.location.hash.replace("#/", "");
    if (id === "components") return "catalogue";
    if (pages.some((p) => p.id === id)) return id as PageId;
    const saved = loadSave<string>("page", "start");
    return pages.some((p) => p.id === saved) ? (saved as PageId) : "start";
  };
  const [page, setPage] = useState<PageId>(read);
  useEffect(() => {
    const onHash = () => {
      setPage(read());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (id: PageId) => {
    setPage(id);
    writeSave("page", id);
    window.location.hash = `/${id}`;
    window.scrollTo({ top: 0 });
  };
  return { page, go };
}

/** One-click copy with honest feedback; clipboard can be unavailable. */
function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <Button
      variant="ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("done");
        } catch {
          setState("failed");
        }
        window.setTimeout(() => setState("idle"), 1600);
      }}
    >
      {state === "done" ? (
        <Check size={16} aria-hidden />
      ) : (
        <Copy size={16} aria-hidden />
      )}
      {state === "done" ? "Copied" : state === "failed" ? "Copy failed" : label}
    </Button>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="code-wrap">
      <pre className="code">{code}</pre>
      <CopyButton text={code} label="Copy code" />
    </div>
  );
}

const glossary: [string, string, string][] = [
  ["Repo", "Git", "A project folder with its history tracked."],
  ["Branch", "Git", "A separate line of work, merged when ready."],
  ["Commit", "Git", "One saved, named, atomic change."],
  ["Diff", "Git", "The exact lines a change adds or removes."],
  ["Pull request", "GitHub", "A proposal to merge, with review and checks."],
  ["CI", "GitHub", "Automated checks: format, lint, types, tests, build."],
  ["Lockfile", "GitHub", "Exact dependency versions; install frozen from it."],
  ["Pages", "GitHub", "Static hosting from a repo; mind the base path."],
  ["Dependabot", "GitHub", "Grouped dependency update proposals."],
  [
    "Secret scanning",
    "Privacy",
    "Watching for leaked keys; rotate first if one lands.",
  ],
  ["Component", "React", "A reusable piece of UI with a clear job."],
  ["Props", "React", "Inputs passed into a component."],
  ["State", "React", "Data a component remembers while it lives."],
  ["Hook", "React", "A reusable function for state or effects."],
  ["Effect", "React", "Syncing with something outside React; clean up."],
  ["Key", "React", "Stable identity for list items; never the index if reordering."],
  ["Token", "Design", "A named design value: colour, radius, spacing, motion."],
  ["Tab bar", "Design", "Bottom mobile nav; ideal 3–5 destinations."],
  ["Skeleton", "Design", "Shimmer placeholder shaped like incoming content."],
  ["Density", "Design", "Comfortable or compact spacing, user chosen."],
  ["Local save", "Privacy", "On-device storage; versioned, resettable, never sent."],
  ["Public-safe", "Privacy", "Built from scratch with fictional data only."],
  ["Secret", "Privacy", "A key or token; never commit one, rotate if leaked."],
  ["Bundle budget", "Quality", "A size ceiling that fails the build when crossed."],
  ["Conditional pass", "Quality", "Works with named evidence gaps; not a clean pass."],
];

const checklistItems = [
  "Summary first: what, why, how tested",
  "360px screenshots, light and dark",
  "Keyboard and focus pass",
  "Empty, loading, and error states designed",
  "Bundle and accessibility results visible",
  "New dependency justified",
  "Privacy sweep passed, fictional data only",
  "Local saves versioned with a reset",
  "Motion interruptible, reduce-motion stills it",
  "Live page verified after deploy",
];

/**
 * App — app.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function App() {
  const { settings, update, reset } = useSettings();
  const { page, go } = usePage();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [play, setPlay] = useSavedState("playground", {
    alerts: true,
    name: "",
    progress: 40,
    variant: "accent" as "solid" | "accent" | "ghost",
    disabled: false,
    width: "360" as "360" | "full",
    checked: true,
    choice: "one",
    slider: 60,
    select: "Calm",
    notes: "",
  });
  const patchPlay = (patch: Partial<typeof play>) => setPlay({ ...play, ...patch });
  const [bookmarks, setBookmarks] = useSavedState<string[]>("glossary-bookmarks", []);
  const [learned, setLearned] = useSavedState<string[]>("glossary-learned", []);
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [favourites, setFavourites] = useSavedState<string[]>(
    "catalogue-favourites",
    [],
  );
  const [catalogueQuery, setCatalogueQuery] = useSavedState("catalogue-query", "");
  const [catalogueFilter, setCatalogueFilter] = useSavedState(
    "catalogue-filter",
    "all",
  );
  const [checks, setChecks] = useSavedState<string[]>("review-checklist", []);
  const [loadingDemo, setLoadingDemo] = useState(false);

  const toggleIn = (list: string[], item: string, set: (v: string[]) => void) =>
    set(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const paletteResults = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    const pageHits = pages
      .filter((p) => !q || p.label.toLowerCase().includes(q))
      .map((p) => ({ label: p.label, hint: "Page", go: () => go(p.id) }));
    const synonyms: Record<string, string> = {
      dropdown: "Select",
      switch: "Toggle",
      popup: "Dialog",
      loading: "Skeleton",
    };
    const term = synonyms[q] ?? q;
    const componentHits = catalogue
      .filter((entry) => q && entry.name.toLowerCase().includes(term.toLowerCase()))
      .slice(0, 8)
      .map((entry) => ({
        label: entry.name,
        hint: `${entry.category} · ${entry.status}`,
        go: () => {
          setCatalogueQuery(entry.name);
          go("catalogue");
        },
      }));
    return [...pageHits, ...componentHits].slice(0, 12);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paletteQuery]);

  const visibleCatalogue = catalogue.filter((entry) => {
    const q = catalogueQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      entry.name.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q);
    const matchesFilter =
      catalogueFilter === "all" ||
      entry.status === catalogueFilter ||
      entry.category === catalogueFilter ||
      (catalogueFilter === "favourites" && favourites.includes(entry.name));
    return matchesQuery && matchesFilter;
  });

  const visibleGlossary = glossary.filter(
    ([term, group, def]) =>
      !glossaryQuery ||
      `${term} ${group} ${def}`.toLowerCase().includes(glossaryQuery.toLowerCase()),
  );

  /*
   * Navigation state is derived in one place. The phone tab bar, masthead
   * pill, documentation index, and breadcrumbs all read these values, so
   * they cannot disagree about which section owns the current page.
   */
  const activeTab = isSub(page) ? "components" : isGuide(page) ? "github" : "start";
  const currentPage = pages.find((entry) => entry.id === page);
  const currentLabel = page === "start" ? "Overview" : (currentPage?.label ?? "Start");
  const sectionLabel =
    activeTab === "components"
      ? "Components"
      : activeTab === "github"
        ? "GitHub"
        : "Start";
  const goToTab = (id: (typeof tabs)[number]["id"]) =>
    go(id === "components" ? "catalogue" : id);

  return (
    <div className="app-frame">
      <SkipLink targetId="main-content" />
      <header className="chrome">
        <div className="chrome-inner">
          {/*
           * Brand and tools sit at the edges, as in Forma's masthead. The
           * primary destinations live in their own centred frosted pill;
           * on phones that pill is replaced by the bottom tab bar below.
           */}
          <button
            type="button"
            className="brand"
            aria-label="Corvi Stack home"
            onClick={() => go("start")}
          >
            <span className="brand-mark" aria-hidden>
              <Feather size={19} />
            </span>
            <span className="brand-copy">
              <strong>Corvi Stack</strong>
              <small>{catalogueCounts.live} live components</small>
            </span>
          </button>

          <nav className="primary-nav" aria-label="Primary">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={activeTab === id ? "page" : undefined}
                onClick={() => goToTab(id)}
              >
                <Icon size={17} aria-hidden />
                {label}
              </button>
            ))}
          </nav>

          <span className="chrome-tools" role="group" aria-label="Tools">
            <Button
              variant="ghost"
              className="tool-btn search-btn"
              aria-label="Open command palette"
              onClick={() => setPaletteOpen(true)}
            >
              <Search size={19} aria-hidden />
              <span className="search-label">Search</span>
              <kbd aria-hidden>⌘K</kbd>
            </Button>
            <Button
              variant="ghost"
              className="tool-btn gear-btn"
              aria-label="Open settings"
              aria-expanded={settingsOpen}
              onClick={() => setSettingsOpen(true)}
            >
              <Settings size={20} aria-hidden />
            </Button>
          </span>
        </div>
      </header>

      <nav className="page-nav" aria-label="Pages">
        {/*
         * One navigation element, three presentations:
         * - phone: only the three primary destinations, as a tab bar;
         * - tablet: hidden, because the masthead pill plus page segments
         *   carry the same routes without a second competing bar;
         * - desktop: a grouped documentation index beside the content.
         */}
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className="primary-tab"
            aria-current={activeTab === id ? "page" : undefined}
            onClick={() => goToTab(id)}
          >
            <Icon size={20} aria-hidden />
            {label}
          </button>
        ))}

        <span className="nav-section">Start</span>
        <button
          type="button"
          className="sub-nav"
          aria-current={page === "start" ? "page" : undefined}
          onClick={() => go("start")}
        >
          Overview
        </button>
        <button
          type="button"
          className="sub-nav"
          aria-current={page === "glossary" ? "page" : undefined}
          onClick={() => go("glossary")}
        >
          Glossary
        </button>

        <span className="nav-section">Components</span>
        {subPages.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="sub-nav"
            aria-current={page === id ? "page" : undefined}
            onClick={() => go(id)}
          >
            {label}
          </button>
        ))}

        <span className="nav-section">GitHub guides</span>
        {guidePages.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="sub-nav"
            aria-current={page === id ? "page" : undefined}
            onClick={() => go(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="shell" id="main-content" key={page}>
        <div className="page-context">
          <Breadcrumbs
            trail={[sectionLabel, currentLabel]}
            onNavigate={(label) => {
              if (label === "Components") go("catalogue");
              else if (label === "GitHub") go("github");
              else go("start");
            }}
          />
          <Badge>{catalogueCounts.live} live</Badge>
        </div>
        {isSub(page) ? (
          <div className="sub-row">
            <Segments<SubId>
              label="Component pages"
              value={page}
              onChange={go}
              options={subPages.map((s) => ({ value: s.id, label: s.label }))}
            />
          </div>
        ) : null}
        {isGuide(page) ? (
          <div className="sub-row">
            <Segments<GuideId>
              label="Guide pages"
              value={page}
              onChange={go}
              options={guidePages.map((s) => ({ value: s.id, label: s.label }))}
            />
          </div>
        ) : null}

        {page === "start" ? (
          <>
            {/*
             * The opening panel dogfoods the stack it documents: Badge,
             * Button, Stat, Grid, Banner, Card, and Progress all appear in
             * the chrome or first screen rather than only in examples.
             */}
            <section className="hero-panel">
              <div className="hero-copy">
                <Badge>Starter template</Badge>
                <h1>{demo.title}</h1>
                <p className="lede">{demo.tagline}</p>
                <div className="row">
                  <Button variant="accent" onClick={() => go("catalogue")}>
                    Browse components
                  </Button>
                  <Button variant="ghost" onClick={() => setPaletteOpen(true)}>
                    Search the stack
                  </Button>
                </div>
              </div>
              <Grid>
                <Stat
                  label="Live catalogue"
                  value={String(catalogueCounts.live)}
                  change="components and patterns"
                />
                <Stat
                  label="Mapped"
                  value={String(catalogueCounts.total)}
                  change="honest count"
                />
                <Stat label="Screens" value="360→Mac" change="one responsive shell" />
              </Grid>
            </section>
            <Banner>
              Built with its own components, from the masthead pill to the cards below.
            </Banner>
            <div className="stack stack--wide stagger">
              <Card>
                <h2>
                  <Sparkles size={18} aria-hidden /> Start anywhere
                </h2>
                <p className="muted">
                  Press Ctrl/⌘ K or tap search to jump to any page or component. Try
                  “dropdown” — synonyms find Select.
                </p>
                <div className="row">
                  <Button variant="accent" onClick={() => setPaletteOpen(true)}>
                    Open palette
                  </Button>
                  <Button variant="ghost" onClick={() => go("catalogue")}>
                    Browse catalogue
                  </Button>
                </div>
              </Card>
              {demo.features.map((feature) => (
                <Card key={feature.name}>
                  <h2>{feature.name}</h2>
                  <p className="muted">{feature.detail}</p>
                </Card>
              ))}
              <Card>
                <h2>Your progress</h2>
                <Progress
                  label="Glossary learned"
                  value={(learned.length / glossary.length) * 100}
                />
                <p className="muted">
                  {learned.length} of {glossary.length} glossary terms learned ·{" "}
                  {favourites.length} favourite components · {checks.length} review
                  checks ticked. All local, resettable in settings.
                </p>
                <Button variant="ghost" onClick={() => go("glossary")}>
                  Open glossary
                </Button>
              </Card>
              <Card>
                <h2>Quick start</h2>
                <CodeBlock code={`npm install\nnpm run dev\nnpm run build`} />
                <p className="muted">
                  Three tabs on phones, a centred pill on tablets, and a grouped
                  documentation index on Mac/desktop. Appearance lives in settings.
                </p>
              </Card>
            </div>
          </>
        ) : null}

        {page === "glossary" ? (
          <>
            <h1>Glossary</h1>
            <p className="lede">
              Keywords for this stack, plain English. Bookmark and mark learned — both
              save on-device.
            </p>
            <Progress
              label="Glossary learned"
              value={(learned.length / glossary.length) * 100}
            />
            <div style={{ marginTop: 14 }}>
              <SearchField
                label="Search glossary"
                value={glossaryQuery}
                onChange={setGlossaryQuery}
                placeholder="Search terms"
              />
            </div>
            <div className="stack stack--wide stagger">
              {visibleGlossary.map(([term, group, def]) => (
                <Card key={term}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <h2>{term}</h2>
                    <Badge>{group}</Badge>
                  </div>
                  <p className="muted">{def}</p>
                  <div className="row">
                    <Chip
                      pressed={bookmarks.includes(term)}
                      onClick={() => toggleIn(bookmarks, term, setBookmarks)}
                    >
                      <Bookmark size={15} aria-hidden />{" "}
                      {bookmarks.includes(term) ? "Bookmarked" : "Bookmark"}
                    </Chip>
                    <Chip
                      pressed={learned.includes(term)}
                      onClick={() => toggleIn(learned, term, setLearned)}
                    >
                      <Check size={15} aria-hidden />{" "}
                      {learned.includes(term) ? "Learned" : "Mark learned"}
                    </Chip>
                  </div>
                </Card>
              ))}
              {visibleGlossary.length === 0 ? (
                <Card>
                  <EmptyState title="No terms match">Try a shorter search.</EmptyState>
                </Card>
              ) : null}
            </div>
          </>
        ) : null}

        {page === "catalogue" ? (
          <>
            <h1>Catalogue</h1>
            <p className="lede">
              Honest count: {catalogueCounts.live} live, {catalogueCounts.planned}{" "}
              planned, {catalogueCounts.total} mapped. Primitives, named variants, and
              patterns count once each, labelled by kind.
            </p>
            <SearchField
              label="Search catalogue"
              value={catalogueQuery}
              onChange={setCatalogueQuery}
              placeholder="Search components"
            />
            <div className="chip-row" style={{ marginTop: 12 }}>
              {[
                "all",
                "live",
                "planned",
                "favourites",
                "Actions",
                "Forms",
                "Navigation",
                "Feedback",
                "Data",
                "Layout",
                "Media",
                "Recipes",
                "Developer",
              ].map((filter) => (
                <Chip
                  key={filter}
                  pressed={catalogueFilter === filter}
                  onClick={() => setCatalogueFilter(filter)}
                >
                  {filter}
                </Chip>
              ))}
            </div>
            <p className="muted">
              {visibleCatalogue.length} shown. Star favourites; they save on-device.
            </p>
            <div className="stack stack--wide stagger">
              {visibleCatalogue.map((entry) => (
                <Card key={`${entry.category}-${entry.name}`}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <h2>{entry.name}</h2>
                    <Badge>{entry.status}</Badge>
                  </div>
                  <p className="muted">
                    {entry.category} · {entry.kind}. {entry.detail}
                  </p>
                  <div className="row">
                    <Chip
                      pressed={favourites.includes(entry.name)}
                      onClick={() => toggleIn(favourites, entry.name, setFavourites)}
                    >
                      <Star size={15} aria-hidden />{" "}
                      {favourites.includes(entry.name) ? "Favourite" : "Star"}
                    </Chip>
                    <CopyButton
                      label="Copy for AI"
                      text={`Component: ${entry.name}\nCategory: ${entry.category}\nKind: ${entry.kind}\nStatus: ${entry.status}\nUse: ${entry.detail}\nRules: 44px targets, 360px first, light+dark, designed empty/loading/error, reduce-motion safe.`}
                    />
                  </div>
                </Card>
              ))}
              {visibleCatalogue.length === 0 ? (
                <Card>
                  <EmptyState title="Nothing matches">
                    Clear search or pick another filter.
                  </EmptyState>
                </Card>
              ) : null}
            </div>
          </>
        ) : null}

        {page === "tokens" ? (
          <>
            <h1>Tokens</h1>
            <p className="lede">
              Calm zinc, black/white text, one saffron amber accent. Tap a swatch to
              copy its variable.
            </p>
            <div className="stack stack--wide stagger">
              {[
                "--cs-bg",
                "--cs-surface",
                "--cs-surface-2",
                "--cs-text",
                "--cs-muted",
                "--cs-border",
                "--cs-accent",
                "--cs-accent-soft",
                "--cs-radius",
                "--cs-ease-settle",
                "--cs-ease-spring",
              ].map((token) => (
                <Card key={token}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span className="row">
                      <span
                        aria-hidden
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          border: "1px solid var(--cs-border)",
                          background: `var(${token})`,
                        }}
                      />
                      <h2>{token}</h2>
                    </span>
                    <CopyButton text={`var(${token})`} label="Copy var" />
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : null}

        {page === "buttons" ? (
          <>
            <h1>Buttons</h1>
            <p className="lede">
              Playground: change props, preview at phone width, copy runnable code.
              State saves on-device.
            </p>
            <div className="stack">
              <Card>
                <Segments
                  label="Button variant"
                  value={play.variant}
                  onChange={(variant) => patchPlay({ variant })}
                  options={[
                    { value: "solid", label: "Solid" },
                    { value: "accent", label: "Accent" },
                    { value: "ghost", label: "Ghost" },
                  ]}
                />
                <div
                  className="row"
                  style={{ justifyContent: "space-between", marginTop: 12 }}
                >
                  <span>Disabled</span>
                  <Toggle
                    label="Disabled"
                    checked={play.disabled}
                    onChange={(disabled) => patchPlay({ disabled })}
                  />
                </div>
                <Segments
                  label="Preview width"
                  value={play.width}
                  onChange={(width) => patchPlay({ width })}
                  options={[
                    { value: "360", label: "360px" },
                    { value: "full", label: "Full" },
                  ]}
                />
                <div
                  className="preview-frame"
                  style={{ maxWidth: play.width === "360" ? 360 : undefined }}
                >
                  <Button
                    variant={play.variant}
                    disabled={play.disabled}
                    onClick={() => setDialogOpen(true)}
                  >
                    <Sun size={18} aria-hidden /> Open dialog
                  </Button>
                  <Button variant="ghost">
                    <Moon size={18} aria-hidden /> Ghost
                  </Button>
                </div>
                <CodeBlock
                  code={`import { Button } from "./components";\n\n<Button variant="${play.variant}"${play.disabled ? " disabled" : ""}>Open dialog</Button>`}
                />
              </Card>
              <Card>
                <h2>Variant matrix</h2>
                <div className="row">
                  <Button>Solid</Button>
                  <Button variant="accent">Accent</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </Card>
            </div>
          </>
        ) : null}

        {page === "controls" ? (
          <>
            <h1>Controls</h1>
            <p className="lede">
              Wide toggle, checkbox, radio, slider, segments — every state saves.
            </p>
            <div className="stack stagger">
              <Card>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <span>Alerts</span>
                  <Toggle
                    label="Alerts"
                    checked={play.alerts}
                    onChange={(alerts) => patchPlay({ alerts })}
                  />
                </div>
                <p className="muted">Alerts are {play.alerts ? "on" : "off"}.</p>
                <Checkbox
                  label="Remember this device"
                  checked={play.checked}
                  onChange={(checked) => patchPlay({ checked })}
                />
                <Divider />
                <RadioGroup
                  label="Pace"
                  value={play.choice}
                  onChange={(choice) => patchPlay({ choice })}
                  options={[
                    { value: "one", label: "Calm" },
                    { value: "two", label: "Brisk" },
                  ]}
                />
                <Slider
                  label="Intensity"
                  value={play.slider}
                  onChange={(slider) => patchPlay({ slider })}
                />
              </Card>
            </div>
          </>
        ) : null}

        {page === "forms" ? (
          <>
            <h1>Forms</h1>
            <p className="lede">
              Labelled always, 44px targets, fictional demo data, saved locally.
            </p>
            <div className="stack stagger">
              <Card>
                <Field
                  label="Your name"
                  value={play.name}
                  onChange={(name) => patchPlay({ name })}
                  placeholder="Fictional demo only"
                />
                {play.name ? <p className="muted">Hello, {play.name}.</p> : null}
                <SelectField
                  label="Mood"
                  value={play.select}
                  onChange={(select) => patchPlay({ select })}
                  options={["Calm", "Bright", "Focused"]}
                />
                <TextareaField
                  label="Notes"
                  value={play.notes}
                  onChange={(notes) => patchPlay({ notes })}
                  placeholder="Saved on this device"
                />
                <CodeBlock
                  code={`<Field label="Your name" value={name} onChange={setName} />`}
                />
              </Card>
            </div>
          </>
        ) : null}

        {page === "forms" ? <FormsWave2 /> : null}

        {page === "feedback" ? (
          <>
            <h1>Feedback</h1>
            <p className="lede">
              Notices, progress, avatar, accordion, spinner — calm, never colour-only.
            </p>
            <div className="stack stagger">
              <Card>
                <div className="row">
                  <Avatar name="Demo Crow" />
                  <Badge>Live</Badge>
                  <Spinner label="Demo spinner" />
                </div>
                <Progress label="Demo progress" value={play.progress} />
                <div className="row" style={{ marginTop: 12 }}>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      patchPlay({ progress: Math.max(0, play.progress - 20) })
                    }
                  >
                    Less
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      patchPlay({ progress: Math.min(100, play.progress + 20) })
                    }
                  >
                    More
                  </Button>
                  <Badge>{play.progress}%</Badge>
                </div>
              </Card>
              <Toast tone="success">Saved on this device.</Toast>
              <Toast tone="warning">Check the base path before deploying.</Toast>
              <Card>
                <Accordion title="Why designed states?" defaultOpen>
                  Empty, loading, and error are part of the product, not afterthoughts.
                </Accordion>
                <Accordion title="What saves locally?">
                  Settings, page, playground, bookmarks, favourites, and checklist
                  progress.
                </Accordion>
              </Card>
            </div>
          </>
        ) : null}

        {page === "feedback" ? <FeedbackWave2 /> : null}

        {page === "motion" ? (
          <>
            <h1>Motion</h1>
            <p className="lede">
              Premium feel, honest physics: transform and opacity only, interruptible,
              spring for touch, settle for arrival. Reduce motion stills everything.
            </p>
            <div className="stack stagger">
              <Card>
                <h2>Recipes</h2>
                <p className="muted">
                  Page enter: fade + 8px rise, settle 300ms. Sheet: spring up, drag to
                  dismiss. Toggle: 260ms settle thumb. Segments: sliding indicator.
                  Lists: 40ms stagger. Press: scale 0.98. Gear: quarter-turn spring.
                </p>
                <CodeBlock
                  code={`--cs-ease-settle: cubic-bezier(0.22, 1, 0.36, 1);\n--cs-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);\n--cs-motion-fast: 180ms;\n--cs-motion-settle: 300ms;`}
                />
              </Card>
              <Card>
                <h2>Skeleton to content</h2>
                {loadingDemo ? (
                  <Skeleton />
                ) : (
                  <p className="muted">
                    Content arrived without a jump: same shape, cross-faded.
                  </p>
                )}
                <Button
                  variant="ghost"
                  onClick={() => {
                    setLoadingDemo(true);
                    window.setTimeout(() => setLoadingDemo(false), 1400);
                  }}
                >
                  Replay loading
                </Button>
              </Card>
              <Card>
                <h2>Rules</h2>
                <p className="muted">
                  Animate transform/opacity only. Never block input. Every animation
                  interruptible. Honour prefers-reduced-motion and the settings switch.
                  No fake frame-rate claims — verify on a real phone.
                </p>
              </Card>
            </div>
          </>
        ) : null}

        {page === "states" ? (
          <>
            <h1>States</h1>
            <p className="lede">Empty, loading, and error are designed, not blank.</p>
            <div className="stack stagger">
              <Card>
                <EmptyState title="Nothing here yet">
                  Empty states explain what will appear and how to add it.
                </EmptyState>
              </Card>
              <Card>
                <LoadingState label="Loading demo" />
              </Card>
              <Card>
                <ErrorState
                  title="Something went wrong"
                  onRetry={() => patchPlay({ progress: 40 })}
                >
                  Errors say what happened and offer a way back.
                </ErrorState>
              </Card>
            </div>
          </>
        ) : null}

        {page === "actions" ? <ActionsPage /> : null}
        {page === "navigation" ? <NavigationPage /> : null}
        {page === "data" ? <DataPage /> : null}
        {page === "layout" ? <LayoutPage /> : null}
        {page === "media" ? <MediaPage /> : null}
        {page === "recipes" ? <RecipesPage /> : null}
        {page === "tree" ? <ProjectTreePage /> : null}

        {page === "github" ? (
          <>
            <h1>GitHub</h1>
            <p className="lede">
              How a site from this template travels from branch to live. Full detail in
              docs/github.md.
            </p>
            <div className="stack stagger">
              <Card>
                <h2>Repo structure</h2>
                <CodeBlock
                  code={`src/app        shell, pages, settings, saves\nsrc/components primitives\nsrc/data       JSON + catalogue\nsrc/styles     tokens, base, components\ndocs/ tests/ scripts/ .github/`}
                />
                <p className="muted">
                  One package manager, one lockfile, Node pinned, scripts contract in
                  package.json.
                </p>
              </Card>
              <Card>
                <h2>Branches and pull requests</h2>
                <p className="muted">
                  Short branch per change, draft PR early with what/why/how tested, one
                  logical change per PR, main stays deployable, merged branches deleted.
                </p>
              </Card>
              <Card>
                <h2>CI, cheap failures first</h2>
                <p className="muted">
                  Frozen install → format/lint/typecheck → tests by role → build +
                  bundle budget → e2e/a11y on production build → 360px light+dark
                  evidence.
                </p>
              </Card>
              <Card>
                <h2>Commits</h2>
                <CodeBlock
                  code={`Name - Imperative summary\n\nBody: what changed and why.`}
                />
                <p className="muted">
                  Atomic, staged deliberately, local checkpoints, clean history before
                  push, never secrets.
                </p>
              </Card>
              <Card>
                <h2>Deploy and release</h2>
                <p className="muted">
                  Deploy only from main after checks. Pages base path matches the repo.
                  SemVer tags immutable, human release notes, Dependabot grouped, secret
                  scanning on.
                </p>
              </Card>
            </div>
          </>
        ) : null}

        {page === "practice" ? (
          <>
            <h1>Best practice</h1>
            <p className="lede">
              The quality floor every repo from this stack inherits.
            </p>
            <div className="stack stagger">
              {[
                [
                  "Phone first",
                  "360px, light and dark, 44px targets, no horizontal scroll, tab bar 3–5.",
                ],
                [
                  "Readable code",
                  "JSON for data, const by default, Prettier, documenting comments, small files.",
                ],
                [
                  "React discipline",
                  "Detect the repo's tools, TypeScript checked by tsc, keys stable, effects cleaned up.",
                ],
                [
                  "Local saves",
                  "Versioned envelope, migration path, reset in settings, blocked storage never breaks the app.",
                ],
                [
                  "Motion",
                  "Transform/opacity, spring + settle tokens, interruptible, reduce-motion stills all.",
                ],
                [
                  "Privacy",
                  "Fictional demo data, no telemetry, no external calls, secrets never committed.",
                ],
                [
                  "Accessibility",
                  "Labels, roles, focus visible and trapped in dialogs, never colour-only meaning.",
                ],
                [
                  "Performance",
                  "Bundle budget, lazy heavy parts, images sized, budget warns before it fails.",
                ],
              ].map(([title, detail]) => (
                <Card key={title}>
                  <h2>{title}</h2>
                  <p className="muted">{detail}</p>
                </Card>
              ))}
            </div>
          </>
        ) : null}

        {page === "plan" ? (
          <>
            <h1>Build plan</h1>
            <p className="lede">
              A solid slice-by-slice plan, visible before anything ships.
            </p>
            <div className="stack stagger">
              {[
                [
                  "1 · See it first",
                  "Preview the site, tap every control at phone width, judge on a real phone.",
                ],
                [
                  "2 · Small slices",
                  "One logical change per branch and PR; commit locally at checkpoints.",
                ],
                [
                  "3 · Catalogue waves",
                  "Primitives first, then forms/navigation/data/feedback, patterns last. Count honestly.",
                ],
                [
                  "4 · Guardrails",
                  "CI cheap-first, screenshots, bundle budget, privacy sweep, accessibility scan.",
                ],
                [
                  "5 · Review",
                  "Builder never approves alone; independent check, conditional pass labelled.",
                ],
                [
                  "6 · Ship",
                  "Merge, deploy from main, verify the live page actually changed, tag the release.",
                ],
                [
                  "7 · Tend",
                  "Weekly CI, grouped updates, quarterly throwaway-site smoke test against rot.",
                ],
              ].map(([title, detail]) => (
                <Card key={title}>
                  <h2>{title}</h2>
                  <p className="muted">{detail}</p>
                </Card>
              ))}
            </div>
          </>
        ) : null}

        {page === "review" ? (
          <>
            <h1>Review</h1>
            <p className="lede">
              Tick the gate before merge. Progress saves on-device.
            </p>
            <Progress
              label="Review checklist"
              value={(checks.length / checklistItems.length) * 100}
            />
            <div className="stack stagger">
              <Card>
                {checklistItems.map((item) => (
                  <Checkbox
                    key={item}
                    label={item}
                    checked={checks.includes(item)}
                    onChange={() => toggleIn(checks, item, setChecks)}
                  />
                ))}
                <div className="row" style={{ marginTop: 12 }}>
                  <Badge>
                    {checks.length}/{checklistItems.length} done
                  </Badge>
                  <Button variant="ghost" onClick={() => setChecks([])}>
                    Clear checklist
                  </Button>
                  <CopyButton
                    label="Copy review summary"
                    text={checklistItems
                      .map((item) => `- [${checks.includes(item) ? "x" : " "}] ${item}`)
                      .join("\n")}
                  />
                </div>
              </Card>
              <Card>
                <h2>Honest labels</h2>
                <p className="muted">
                  A conditional pass names its missing evidence. Screenshots are layout
                  evidence; taps, drags, and saves must be exercised. Real-phone feel is
                  the final judge.
                </p>
              </Card>
            </div>
          </>
        ) : null}

        <nav className="pager" aria-label="Previous and next page">
          {pages.findIndex((p) => p.id === page) > 0 ? (
            <Button
              variant="ghost"
              onClick={() => go(pages[pages.findIndex((p) => p.id === page) - 1].id)}
            >
              ← {pages[pages.findIndex((p) => p.id === page) - 1].label}
            </Button>
          ) : (
            <span />
          )}
          {pages.findIndex((p) => p.id === page) < pages.length - 1 ? (
            <Button
              variant="ghost"
              onClick={() => go(pages[pages.findIndex((p) => p.id === page) + 1].id)}
            >
              {pages[pages.findIndex((p) => p.id === page) + 1].label} →
            </Button>
          ) : null}
        </nav>

        <Footer>
          <span className="footer-brand">
            <Avatar name="Corvi Stack" /> Corvi Stack
          </span>
          <span>
            Phone-first, tablet-aware, and wide-screen ready. Local saves stay on this
            device.
          </span>
          <span className="row">
            <Badge>Instrument Sans</Badge>
            <Badge>Bricolage Grotesque</Badge>
            <Badge>MIT</Badge>
          </span>
        </Footer>
      </main>

      {paletteOpen ? (
        <Dialog title="Jump to" onClose={() => setPaletteOpen(false)}>
          <SearchField
            label="Search pages and components"
            value={paletteQuery}
            onChange={setPaletteQuery}
            placeholder="Try dropdown, toggle, glossary"
          />
          <div className="stack" style={{ marginTop: 14 }}>
            {paletteResults.map((result) => (
              <button
                key={`${result.label}-${result.hint}`}
                type="button"
                className="palette-row"
                onClick={() => {
                  setPaletteOpen(false);
                  result.go();
                }}
              >
                <span>{result.label}</span>
                <Badge>{result.hint}</Badge>
              </button>
            ))}
            {paletteResults.length === 0 ? (
              <p className="muted">No matches. Try a shorter word.</p>
            ) : null}
          </div>
          <p className="muted">
            Shortcuts: Ctrl/⌘ K palette · Esc closes · drag or tap away on phones.
          </p>
        </Dialog>
      ) : null}

      {settingsOpen ? (
        <Dialog title="Settings" onClose={() => setSettingsOpen(false)}>
          <div className="stack" style={{ marginTop: 0 }}>
            <div>
              <h2>Theme</h2>
              <Segments<ThemeChoice>
                label="Theme"
                value={settings.theme}
                onChange={(theme) => update({ theme })}
                options={[
                  { value: "system", label: "Auto" },
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                ]}
              />
            </div>
            <div>
              <h2>Accent</h2>
              <div className="swatch-row">
                {(
                  [
                    ["amber", "Saffron amber", "#d98a16"],
                    ["teal", "Teal", "#0f766e"],
                    ["mono", "Mono", "#18181b"],
                  ] as [AccentChoice, string, string][]
                ).map(([value, label, color]) => (
                  <button
                    key={value}
                    className="swatch"
                    aria-pressed={settings.accent === value}
                    onClick={() => update({ accent: value })}
                  >
                    <i style={{ background: color }} aria-hidden />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2>Density</h2>
              <Segments<DensityChoice>
                label="Density"
                value={settings.density}
                onChange={(density) => update({ density })}
                options={[
                  { value: "comfortable", label: "Comfortable" },
                  { value: "compact", label: "Compact" },
                ]}
              />
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span>Reduce motion</span>
              <Toggle
                label="Reduce motion"
                checked={settings.still}
                onChange={(still) => update({ still })}
              />
            </div>
            <Divider />
            <div>
              <h2>Local saves</h2>
              <p className="muted">
                Saved only in this browser on this device. Nothing is sent anywhere.
                Theme, accent, density, motion, page, playground, bookmarks, favourites,
                and checklist.
              </p>
              <div className="row">
                <CopyButton label="Copy saves export" text={exportSaves()} />
                <Button
                  variant="ghost"
                  onClick={() => {
                    const text = window.prompt("Paste a saves export");
                    if (text && importSaves(text)) window.location.reload();
                  }}
                >
                  Import saves
                </Button>
              </div>
              <Button
                variant="ghost"
                onClick={() => {
                  resetSaves();
                  reset();
                  setBookmarks([]);
                  setLearned([]);
                  setFavourites([]);
                  setChecks([]);
                  setCatalogueQuery("");
                  setCatalogueFilter("all");
                }}
              >
                Reset all local saves
              </Button>
            </div>
          </div>
        </Dialog>
      ) : null}

      {dialogOpen ? (
        <Dialog title="A calm dialog" onClose={() => setDialogOpen(false)}>
          Bottom sheet on phones, centred card on wider screens. Drag, tap away, or
          Escape closes it.
        </Dialog>
      ) : null}
    </div>
  );
}
