import { Feather, Moon, Sun } from "lucide-react";
import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  EmptyState,
  ErrorState,
  Field,
  LoadingState,
  Progress,
  Segments,
  Toggle,
} from "../components";
import demo from "../data/demo.json";
import { useTheme, type ThemeChoice } from "./theme";

/** Demo page proving every primitive. Replace with your app. */
export function App() {
  const { theme, setTheme } = useTheme();
  const [alerts, setAlerts] = useState(true);
  const [name, setName] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [progress, setProgress] = useState(40);

  return (
    <>
      <header className="chrome">
        <div className="chrome-inner">
          <span className="brand">
            <Feather size={18} aria-hidden /> Corvi Stack
          </span>
          <Segments<ThemeChoice>
            label="Theme"
            value={theme}
            onChange={setTheme}
            options={[
              { value: "system", label: "Auto" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
          />
        </div>
      </header>

      <main className="shell">
        <Badge>Starter template</Badge>
        <h1>{demo.title}</h1>
        <p className="lede">{demo.tagline}</p>
        <div className="row">
          <Button variant="accent" onClick={() => setDialogOpen(true)}>
            <Sun size={18} aria-hidden /> Open dialog
          </Button>
          <Button variant="ghost">
            <Moon size={18} aria-hidden /> Ghost button
          </Button>
          <Button disabled>Disabled</Button>
        </div>

        <div className="row" style={{ marginTop: 16 }}>
          {demo.stats.map((stat) => (
            <Badge key={stat.label}>
              {stat.label}: {stat.value}
            </Badge>
          ))}
        </div>

        <div className="stack">
          {demo.features.map((feature) => (
            <Card key={feature.name}>
              <h2>{feature.name}</h2>
              <p className="muted">{feature.detail}</p>
            </Card>
          ))}

          <Card>
            <h2>Controls</h2>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span>Alerts</span>
              <Toggle label="Alerts" checked={alerts} onChange={setAlerts} />
            </div>
            <p className="muted">Alerts are {alerts ? "on" : "off"}.</p>
            <Field
              label="Your name"
              value={name}
              onChange={setName}
              placeholder="Fictional demo only"
            />
            {name ? <p className="muted">Hello, {name}.</p> : null}
          </Card>

          <Card>
            <h2>Progress</h2>
            <Progress label="Demo progress" value={progress} />
            <div className="row" style={{ marginTop: 12 }}>
              <Button
                variant="ghost"
                onClick={() => setProgress((p) => Math.max(0, p - 20))}
              >
                Less
              </Button>
              <Button
                variant="ghost"
                onClick={() => setProgress((p) => Math.min(100, p + 20))}
              >
                More
              </Button>
              <Badge>{progress}%</Badge>
            </div>
          </Card>

          <Card>
            <EmptyState title="Nothing here yet">
              Empty states explain what will appear and how to add it.
            </EmptyState>
          </Card>
          <Card>
            <LoadingState label="Loading demo" />
          </Card>
          <Card>
            <ErrorState title="Something went wrong" onRetry={() => setProgress(40)}>
              Errors say what happened and offer a way back.
            </ErrorState>
          </Card>
        </div>
      </main>

      {dialogOpen ? (
        <Dialog title="A calm dialog" onClose={() => setDialogOpen(false)}>
          Bottom sheet on phones, centred card on wider screens. Escape closes it.
        </Dialog>
      ) : null}
    </>
  );
}
