/**
 * Recipes — whole-screen compositions.
 *
 * Login, checkout and dashboard-style screens assembled from primitives.
 * Recipes prove the parts compose; they are demos with fictional data,
 * never wired to real accounts or payments.
 */
import { useState } from "react";
import { Avatar, SearchField, Toast } from "./Extra";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Field } from "./Field";
import { Progress } from "./Progress";
import { Toggle } from "./Toggle";
import { RecipeFrame } from "./Wave2Developer";
import { KeyValue, ListRow, Stat } from "./Wave2Data";
import { FormSummary } from "./Wave2Forms";

/**
 * Demo sign-in pattern. No auth, no credential leaves the device.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function LoginRecipe() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const errors = sent && !email.includes("@") ? ["Email needs an @ sign"] : [];
  return (
    <RecipeFrame title="Login (demo pattern)">
      <FormSummary errors={errors} />
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={setEmail}
      />
      <Button variant="accent" onClick={() => setSent(true)}>
        Continue
      </Button>
      {sent && !errors.length ? (
        <Toast tone="success">Demo only — nothing was sent.</Toast>
      ) : null}
    </RecipeFrame>
  );
}

/**
 * Full settings page pattern, composed from live primitives.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function SettingsPageRecipe() {
  const [alerts, setAlerts] = useState(true);
  const [digest, setDigest] = useState(false);
  return (
    <RecipeFrame title="Settings page">
      <ListRow
        title="Alerts"
        detail="Saved on this device"
        trailing={<Toggle label="Alerts" checked={alerts} onChange={setAlerts} />}
      />
      <ListRow
        title="Weekly digest"
        detail="One quiet summary"
        trailing={
          <Toggle label="Weekly digest" checked={digest} onChange={setDigest} />
        }
      />
    </RecipeFrame>
  );
}

/**
 * Dashboard pattern: stats first, then the rows that explain them.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function DashboardRecipe() {
  return (
    <RecipeFrame title="Dashboard">
      <div className="cs-grid">
        <Stat label="Open" value="12" change="Down 3 this week" />
        <Stat label="Done" value="48" change="Up 6 this week" />
      </div>
      <ListRow
        title="Latest activity"
        detail="Fictional demo data"
        trailing={<Badge>Live</Badge>}
      />
    </RecipeFrame>
  );
}

/**
 * Search results with an honest empty state.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function SearchResultsRecipe() {
  const [query, setQuery] = useState("");
  const all = ["Alpha notes", "Beta board", "Gamma guide"];
  const hits = all.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
  return (
    <RecipeFrame title="Search results">
      <SearchField label="Search demo items" value={query} onChange={setQuery} />
      {hits.length ? (
        hits.map((hit) => <ListRow key={hit} title={hit} detail="Demo result" />)
      ) : (
        <p className="muted">No results for “{query}”. Try a shorter word.</p>
      )}
    </RecipeFrame>
  );
}

/**
 * Detail page: title, key facts, one primary action.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function DetailPageRecipe() {
  const [saved, setSaved] = useState(false);
  return (
    <RecipeFrame title="Detail page">
      <KeyValue
        items={[
          { label: "Status", value: saved ? "Saved" : "Not saved" },
          { label: "Updated", value: "Today" },
        ]}
      />
      <Button variant="accent" onClick={() => setSaved(!saved)}>
        {saved ? "Saved" : "Save"}
      </Button>
    </RecipeFrame>
  );
}

/**
 * Multi-step onboarding with progress and a skip path.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function OnboardingRecipe() {
  const [step, setStep] = useState(0);
  const steps = ["Welcome", "Pick a theme", "You are set"];
  return (
    <RecipeFrame title="Onboarding">
      <Progress value={((step + 1) / steps.length) * 100} label="Onboarding progress" />
      <p aria-live="polite">
        Step {step + 1} of {steps.length}: {steps[step]}
      </p>
      <div className="cs-cluster">
        <Button variant="ghost" onClick={() => setStep(steps.length - 1)}>
          Skip
        </Button>
        <Button
          variant="accent"
          disabled={step === steps.length - 1}
          onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
        >
          Next
        </Button>
      </div>
    </RecipeFrame>
  );
}

/**
 * Demo checkout pattern. No payment is taken or stored.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function CheckoutRecipe() {
  const [placed, setPlaced] = useState(false);
  return (
    <RecipeFrame title="Checkout (demo pattern)">
      <KeyValue
        items={[
          { label: "Item", value: "Demo notebook" },
          { label: "Total", value: "£0.00 demo" },
        ]}
      />
      <Button variant="accent" onClick={() => setPlaced(true)}>
        Place demo order
      </Button>
      {placed ? (
        <Toast tone="success">Demo order placed. No payment taken.</Toast>
      ) : null}
    </RecipeFrame>
  );
}

/**
 * Profile pattern with editable display name.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ProfileRecipe() {
  const [name, setName] = useState("Demo Person");
  return (
    <RecipeFrame title="Profile">
      <div className="cs-cluster">
        <Avatar name={name || "Demo Person"} />
        <strong>{name || "Demo Person"}</strong>
      </div>
      <Field label="Display name" value={name} onChange={setName} />
    </RecipeFrame>
  );
}

/**
 * Notifications inbox pattern; never requests real permission.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function NotificationsRecipe() {
  const [read, setRead] = useState<string[]>([]);
  const items = ["Build finished", "Review requested", "Weekly digest ready"];
  return (
    <RecipeFrame title="Notifications">
      {items.map((item) => (
        <ListRow
          key={item}
          title={item}
          detail={read.includes(item) ? "Read" : "Unread"}
          trailing={read.includes(item) ? null : <Badge>New</Badge>}
          onClick={() => setRead([...read, item])}
        />
      ))}
    </RecipeFrame>
  );
}

/**
 * First-run setup checklist, distinct from the onboarding tour.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function FirstRunRecipe() {
  const [done, setDone] = useState<string[]>([]);
  const tasks = ["Name the project", "Pick an accent", "Add the first page"];
  return (
    <RecipeFrame title="First run">
      <Progress value={(done.length / tasks.length) * 100} label="Setup progress" />
      {tasks.map((task) => (
        <ListRow
          key={task}
          title={task}
          detail={done.includes(task) ? "Done" : "Tap to mark done"}
          onClick={() =>
            setDone(
              done.includes(task) ? done.filter((t) => t !== task) : [...done, task],
            )
          }
        />
      ))}
    </RecipeFrame>
  );
}
