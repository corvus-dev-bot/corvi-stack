/**
 * Catalogue demo pages and the finished project tree.
 *
 * Each exported page is a short, tappable proof of one catalogue family.
 * Pages compose primitives only — if a demo needs new behaviour, the behaviour
 * belongs in a component first so the catalogue stays reusable, not page-bound.
 */
import { ChevronDown, ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import { useState } from "react";
import {
  AudioPlayer,
  BackButton,
  Badge,
  Banner,
  BarChart,
  BoardCard,
  Breadcrumbs,
  ButtonGroup,
  Calendar,
  Carousel,
  Card,
  CheckoutRecipe,
  Cluster,
  Combobox,
  ConfirmDialog,
  Container,
  DashboardRecipe,
  DataTable,
  DateField,
  DetailPageRecipe,
  DonutChart,
  FieldError,
  FieldHint,
  FileField,
  FileRow,
  FirstRunRecipe,
  FloatingAction,
  Footer,
  FormSummary,
  Gallery,
  Grid,
  Hero,
  ImageCard,
  KeyValue,
  LineChart,
  LinkButton,
  ListRow,
  LoginRecipe,
  MapCard,
  MenuButton,
  NotificationsRecipe,
  OnboardingRecipe,
  OneTimeCode,
  Pagination,
  Popover,
  ProfileRecipe,
  Rating,
  SearchResultsRecipe,
  Section,
  SettingsPageRecipe,
  ShortcutOverlay,
  SkipLink,
  Sparkline,
  Stat,
  Stepper,
  Tabs,
  TagList,
  TimeField,
  Timeline,
  Tooltip,
  VariantMatrix,
  VideoCard,
} from "../components";
import { Button } from "../components/Button";

/** Grouped demo pages: every catalogue entry, live and tappable. */

export function ActionsPage() {
  const [group, setGroup] = useState("Day");
  const [picked, setPicked] = useState("Nothing picked yet");
  return (
    <>
      <h1>Actions</h1>
      <p className="lede">Grouped, floating, link, and menu actions — 44px targets.</p>
      <div className="stack stagger">
        <Card>
          <h2>Button group</h2>
          <ButtonGroup
            label="Range"
            options={["Day", "Week", "Month"]}
            value={group}
            onChange={setGroup}
          />
          <p className="muted">Showing: {group}</p>
        </Card>
        <Card>
          <h2>Floating action + link button</h2>
          <div className="cs-cluster">
            <FloatingAction
              label="New note"
              onClick={() => setPicked("New note tapped")}
            />
            <LinkButton href="#/catalogue">Browse catalogue</LinkButton>
          </div>
          <p className="muted" aria-live="polite">
            {picked}
          </p>
        </Card>
        <Card>
          <h2>Menu button</h2>
          <MenuButton
            label="More actions"
            items={["Rename", "Duplicate", "Archive"]}
            onSelect={setPicked}
          />
          <p className="muted">Esc or tap away closes. Last pick: {picked}</p>
        </Card>
        <Card>
          <h2>Variant matrix</h2>
          <VariantMatrix />
        </Card>
      </div>
    </>
  );
}

/**
 * FormsWave2 — forms wave2.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function FormsWave2() {
  const [count, setCount] = useState(2);
  const [date, setDate] = useState("2027-01-15");
  const [time, setTime] = useState("09:30");
  const [code, setCode] = useState("");
  const [fruit, setFruit] = useState("Apple");
  return (
    <div className="stack stagger" style={{ marginTop: 16 }}>
      <Card>
        <h2>Stepper</h2>
        <Stepper label="Guests" value={count} onChange={setCount} min={1} max={8} />
      </Card>
      <Card>
        <h2>Date, time, file</h2>
        <DateField label="Date" value={date} onChange={setDate} />
        <TimeField label="Time" value={time} onChange={setTime} />
        <FileField label="Attachment" />
        <FieldHint>Native pickers; nothing uploads from this demo.</FieldHint>
      </Card>
      <Card>
        <h2>One-time code + combobox</h2>
        <OneTimeCode label="Demo code" value={code} onChange={setCode} />
        <Combobox
          label="Fruit"
          options={["Apple", "Apricot", "Banana", "Cherry"]}
          value={fruit}
          onChange={setFruit}
        />
      </Card>
      <Card>
        <h2>Summary, error, hint</h2>
        <FormSummary errors={["Email needs an @ sign"]} />
        <FieldError>Email needs an @ sign.</FieldError>
        <FieldHint>Hints arrive before errors, quietly.</FieldHint>
      </Card>
    </div>
  );
}

/**
 * NavigationPage — navigation page.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function NavigationPage() {
  const [page, setPage] = useState(2);
  const [trail, setTrail] = useState("Components");
  return (
    <>
      <SkipLink targetId="main" />
      <h1>Navigation</h1>
      <p className="lede">Breadcrumbs, pagination, tabs, back, skip link.</p>
      <div className="stack stagger">
        <Card>
          <Breadcrumbs trail={["Start", "Components", trail]} onNavigate={setTrail} />
          <BackButton label="Back to catalogue" />
        </Card>
        <Card>
          <h2>Pagination</h2>
          <Pagination page={page} pages={5} onChange={setPage} />
          <p className="muted">Page {page} of 5</p>
        </Card>
        <Card>
          <Tabs
            label="Demo tabs"
            tabs={[
              {
                label: "Overview",
                content: <p className="muted">Peer views, arrow keys move.</p>,
              },
              {
                label: "Details",
                content: <p className="muted">Second panel, same area.</p>,
              },
              { label: "History", content: <p className="muted">Third panel.</p> },
            ]}
          />
        </Card>
      </div>
    </>
  );
}

/**
 * FeedbackWave2 — feedback wave2.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function FeedbackWave2() {
  const [banner, setBanner] = useState(true);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState("Nothing deleted");
  return (
    <div className="stack stagger" style={{ marginTop: 16 }}>
      {banner ? (
        <Banner onDismiss={() => setBanner(false)}>
          A new version is ready when you are.
        </Banner>
      ) : null}
      <Card>
        <h2>Tooltip + popover</h2>
        <div className="cs-cluster">
          <Tooltip label="Saves on this device">
            <Button variant="ghost">Hover or focus me</Button>
          </Tooltip>
          <Popover label="Why local saves?">
            Settings stay on-device: versioned, exportable, resettable.
          </Popover>
        </div>
      </Card>
      <Card>
        <h2>Confirm dialog</h2>
        <Button variant="ghost" onClick={() => setConfirm(true)}>
          Delete demo item
        </Button>
        <p className="muted" aria-live="polite">
          {result}
        </p>
        <ConfirmDialog
          open={confirm}
          title="Delete demo item?"
          body="This demo item will be removed. This cannot be undone."
          onCancel={() => setConfirm(false)}
          onConfirm={() => {
            setConfirm(false);
            setResult("Demo item deleted");
          }}
        />
      </Card>
      <Card>
        <h2>Shortcut overlay</h2>
        <ShortcutOverlay
          shortcuts={[
            { keys: "Ctrl/⌘ K", action: "Command palette" },
            { keys: "?", action: "This overlay" },
            { keys: "Esc", action: "Close popup" },
          ]}
        />
      </Card>
    </div>
  );
}

/**
 * DataPage — data page.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function DataPage() {
  const [day, setDay] = useState(15);
  const [rating, setRating] = useState(4);
  const [board, setBoard] = useState("To do");
  return (
    <>
      <h1>Data</h1>
      <p className="lede">
        Rows, tables, charts with values in words, calendar, carousel.
      </p>
      <div className="stack stagger">
        <Card>
          <ListRow
            title="List row"
            detail="Title, detail, trailing value"
            trailing={<Sparkline label="Trend" values={[2, 4, 3, 6, 8]} />}
          />
          <KeyValue
            items={[
              { label: "Status", value: "Live" },
              { label: "Kind", value: "Primitive" },
            ]}
          />
          <TagList tags={["calm", "phone-first", "local"]} />
          <Rating label="Demo rating" value={rating} onChange={setRating} />
        </Card>
        <Card>
          <DataTable
            caption="Demo scores"
            columns={["Name", "Score"]}
            rows={[
              ["Alpha", "12"],
              ["Beta", "9"],
            ]}
          />
          <div className="cs-grid">
            <Stat label="Entries" value="Grouped" change="by category" />
            <Stat label="Kinds" value="3" change="primitive · variant · pattern" />
          </div>
        </Card>
        <Card>
          <h2>Charts</h2>
          <BarChart
            label="Weekly builds"
            data={[
              { label: "Mon", value: 4 },
              { label: "Tue", value: 7 },
              { label: "Wed", value: 5 },
            ]}
          />
          <LineChart label="Commits" values={[2, 5, 4, 8, 7]} />
          <DonutChart
            label="Catalogue kinds"
            data={[
              { label: "Primitives", value: 58 },
              { label: "Patterns + variants", value: 47 },
            ]}
          />
        </Card>
        <Card>
          <Timeline
            items={[
              {
                when: "Today",
                title: "Catalogue complete",
                detail: "Every entry live",
              },
              { when: "Earlier", title: "First slice", detail: "Primitives first" },
            ]}
          />
          <BoardCard
            title="Ship the slice"
            status={board}
            onMove={() => setBoard(board === "To do" ? "Doing" : "Done")}
          />
        </Card>
        <Card>
          <h2>Calendar + carousel</h2>
          <Calendar label="January" selected={day} onSelect={setDay} />
          <Carousel
            label="Demo carousel"
            slides={[
              { title: "First slide", detail: "Buttons work without swipe." },
              { title: "Second slide", detail: "No autoplay, ever." },
            ]}
          />
        </Card>
      </div>
    </>
  );
}

/**
 * LayoutPage — layout page.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function LayoutPage() {
  return (
    <>
      <h1>Layout</h1>
      <p className="lede">Container, section, cluster, grid, hero, footer.</p>
      {/*
       * Each primitive gets a full-width labelled outline, one below
       * another. Squeezing them into a two-column card mosaic made the
       * hero, container and footer look misaligned and broken.
       */}
      <div className="stack stagger">
        <section className="layout-demo">
          <h2>Hero</h2>
          <div className="layout-demo-frame">
            <Hero
              title="Build calm, ship premium"
              detail="One promise, one action, saffron amber accent."
              actionLabel="Start building"
            />
          </div>
        </section>
        <section className="layout-demo">
          <h2>Container + section + cluster + grid</h2>
          <div className="layout-demo-frame">
            <Container>
              <Section title="Section in a container">
                <Cluster>
                  <Button>Solid</Button>
                  <Button variant="ghost">Ghost</Button>
                </Cluster>
                <Grid>
                  <Stat label="Grid cell" value="1" />
                  <Stat label="Grid cell" value="2" />
                </Grid>
              </Section>
            </Container>
          </div>
        </section>
        <section className="layout-demo">
          <h2>Footer</h2>
          <div className="layout-demo-frame">
            <Footer>
              <span>
                Corvi Stack demo footer — static page-end content, not navigation.
              </span>
              <span>Local saves only. No tracking.</span>
            </Footer>
          </div>
        </section>
      </div>
    </>
  );
}

/**
 * MediaPage — media page.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function MediaPage() {
  const [opened, setOpened] = useState("No file opened");
  return (
    <>
      <h1>Media</h1>
      <p className="lede">
        Local patterns only: no external embeds, fixed aspect ratios.
      </p>
      <div className="stack stagger">
        <ImageCard
          title="Image card"
          alt="Amber gradient placeholder artwork"
          caption="Alt text required, ratio fixed."
        />
        <VideoCard
          title="Video card"
          duration="0:42"
          transcript="A calm walkthrough of the stack."
        />
        <Card>
          <Gallery
            label="Demo gallery"
            items={[
              { title: "First artwork", alt: "Amber gradient artwork one" },
              { title: "Second artwork", alt: "Zinc gradient artwork two" },
            ]}
          />
        </Card>
        <MapCard place="Demo place" detail="Drawn locally; no map tiles are fetched." />
        <AudioPlayer title="Demo audio" />
        <Card>
          <FileRow
            name="notes.md"
            meta="Markdown · 4 KB"
            onOpen={() => setOpened("notes.md opened (demo)")}
          />
          <p className="muted" aria-live="polite">
            {opened}
          </p>
        </Card>
      </div>
    </>
  );
}

/**
 * RecipesPage — recipes page.
 * Takes no props; composition and local state carry the variation,
 * which keeps call sites declarative and easy to review.
 */
export function RecipesPage() {
  return (
    <>
      <h1>Recipes</h1>
      <p className="lede">
        Whole-screen patterns composed from live primitives. Demo data only.
      </p>
      <div className="stack stagger">
        <LoginRecipe />
        <SettingsPageRecipe />
        <DashboardRecipe />
        <SearchResultsRecipe />
        <DetailPageRecipe />
        <OnboardingRecipe />
        <CheckoutRecipe />
        <ProfileRecipe />
        <NotificationsRecipe />
        <FirstRunRecipe />
      </div>
    </>
  );
}

interface TreeNode {
  name: string;
  note: string;
  children?: TreeNode[];
}

const projectTree: TreeNode[] = [
  {
    name: "my-repo/",
    note: "Finished repo root. README first, licence only if chosen.",
    children: [
      { name: "README.md", note: "What it is, how to run, live link. Committed." },
      {
        name: "CHANGELOG.md",
        note: "Human release notes, Unreleased section. Committed.",
      },
      {
        name: ".gitignore",
        note: "Before first commit: deps, build output, secrets. Committed.",
      },
      {
        name: ".env.example",
        note: "Placeholder names only. Real .env never belongs.",
      },
      {
        name: "src/",
        note: "Source you wrote. Committed.",
        children: [
          { name: "app/", note: "Shell, pages, settings, local saves." },
          {
            name: "components/",
            note: "Primitives, one job each, exported from index.ts.",
          },
          { name: "data/", note: "JSON demo/content data. Fictional in public repos." },
          { name: "styles/", note: "Tokens (incl. motion), base, components." },
          { name: "main.tsx", note: "Entry point only; keep it thin." },
        ],
      },
      {
        name: "tests/",
        note: "Role-based tests beside the behaviour they prove. Committed.",
        children: [{ name: "app.test.tsx", note: "Smoke + interaction tests." }],
      },
      {
        name: "docs/",
        note: "Catalogue, guides, glossary source. Committed.",
        children: [
          { name: "catalogue.md", note: "Catalogue entries by kind. Committed." },
        ],
      },
      {
        name: "scripts/",
        note: "Budget, privacy sweep, checks. Committed.",
        children: [
          { name: "bundle-budget.mjs", note: "Fails when JS/CSS outgrows budget." },
          { name: "privacy-sweep.mjs", note: "Scans tracked files before push." },
        ],
      },
      {
        name: ".github/",
        note: "Automation and templates. Committed.",
        children: [
          { name: "workflows/checks.yml", note: "Cheap-first CI on every PR." },
          { name: "workflows/pages.yml", note: "Deploy from main after checks." },
          { name: "dependabot.yml", note: "Grouped updates, majors alone." },
          { name: "pull_request_template.md", note: "What/why/how-tested + evidence." },
        ],
      },
      { name: "index.html", note: "Entry document. Committed." },
      {
        name: "vite.config.ts",
        note: "Build config incl. Pages base path. Committed.",
      },
      {
        name: "tsconfig.json",
        note: "TypeScript config; tsc actually runs. Committed.",
      },
      { name: "eslint.config.js", note: "Lint rules. Committed." },
      { name: ".prettierrc.json", note: "Formatter config. Committed." },
      { name: ".editorconfig", note: "Editor basics. Committed." },
      { name: ".nvmrc", note: "Node version pin. Committed." },
      {
        name: "package.json",
        note: "Scripts contract: dev/build/lint/typecheck/test. Committed.",
      },
      {
        name: "package-lock.json",
        note: "One lockfile = one package manager. Committed.",
      },
      {
        name: "node_modules/",
        note: "Generated. Never committed; recreated by install.",
      },
      { name: "dist/", note: "Generated build output. Never committed; CI builds it." },
      { name: ".env", note: "Secrets. Never committed, never shared." },
    ],
  },
];

/**
 * Which badge a tree line earns, derived from its note so the data stays
 * one list: secrets/never first, then generated output, else committed.
 */
function treeBadge(note: string): string {
  if (/never/i.test(note)) return "Never";
  if (/generated/i.test(note)) return "Generated";
  return "Committed";
}

/**
 * One tree row plus its children.
 *
 * Disclosure (expand) and selection are separate controls: the chevron
 * opens a folder, tapping the name selects the row. Fixed disclosure and
 * icon columns keep labels aligned; leaves keep an empty disclosure slot.
 * Indentation comes from nested .cs-tree-children containers with guide
 * lines, applied once per depth.
 *
 * Props: node (name, note, children), depth, selected path, onSelect.
 */
function TreeBranch({
  node,
  depth,
  path,
  selected,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  path: string;
  selected: string;
  onSelect: (path: string) => void;
}) {
  const [open, setOpen] = useState(depth === 0);
  const hasChildren = Boolean(node.children?.length);
  const isSelected = selected === path;
  return (
    <div>
      <div className="cs-tree-row" data-selected={isSelected}>
        {hasChildren ? (
          <button
            type="button"
            className="cs-tree-disclosure"
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${node.name}`}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <ChevronDown size={17} aria-hidden />
            ) : (
              <ChevronRight size={17} aria-hidden />
            )}
          </button>
        ) : (
          <span aria-hidden />
        )}
        <span className="cs-tree-icon" aria-hidden>
          {hasChildren ? (
            open ? (
              <FolderOpen size={17} />
            ) : (
              <Folder size={17} />
            )
          ) : (
            <File size={17} />
          )}
        </span>
        <button
          type="button"
          className="cs-tree-name"
          aria-current={isSelected ? "true" : undefined}
          title={path}
          onClick={() => onSelect(path)}
        >
          {node.name}
        </button>
        <span className="cs-tree-badge">
          <Badge>{treeBadge(node.note)}</Badge>
        </span>
      </div>
      {open || !hasChildren ? (
        <p className="cs-tree-note">{node.note.replace(/\s+Committed\.$/, "")}</p>
      ) : null}
      {open && node.children ? (
        <div className="cs-tree-children">
          {node.children.map((child) => (
            <TreeBranch
              key={child.name}
              node={child}
              depth={depth + 1}
              path={`${path}${child.name}`}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Finished project tree, annotated; tap folders to expand on mobile.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ProjectTreePage() {
  const [selected, setSelected] = useState("my-repo/");
  return (
    <>
      <h1>Finished project tree</h1>
      <p className="lede">
        What a finished repo built from this stack looks like. Every line is badged
        Committed, Generated, or Never. Tap a name to select it; use the chevron to
        expand a folder.
      </p>
      <Card>
        <div className="cs-tree">
          {projectTree.map((node) => (
            <TreeBranch
              key={node.name}
              node={node}
              depth={0}
              path={node.name}
              selected={selected}
              onSelect={setSelected}
            />
          ))}
        </div>
      </Card>
      <Card>
        <h2>Rules of the tree</h2>
        <p className="muted">
          Commit source, tests, lockfile, docs, and config. Generate node_modules and
          dist in CI. Secrets, real .env files, memory, and personal data never belong —
          in any repo, public or private.
        </p>
      </Card>
    </>
  );
}
