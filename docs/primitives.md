# Primitives

Import from `src/components`. Every interactive primitive has a 44px
touch target and a visible focus ring.

## Button

```tsx
<Button variant="accent" onClick={save}>
  Save
</Button>
```

Props: `variant` (`solid` | `accent` | `ghost`), plus native button
props. Defaults to `type="button"`.

## Card

```tsx
<Card>
  <h2>Title</h2>
  <p className="muted">Body</p>
</Card>
```

Props: `children`.

## Segments

```tsx
<Segments
  label="Theme"
  value={theme}
  onChange={setTheme}
  options={[
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
  ]}
/>
```

Props: `label`, `options`, `value`, `onChange`. Radiogroup semantics.

## Toggle

```tsx
<Toggle label="Alerts" checked={alerts} onChange={setAlerts} />
```

Props: `label`, `checked`, `onChange`. Switch semantics.

## Dialog

```tsx
{
  open ? (
    <Dialog title="Done?" onClose={close}>
      Body
    </Dialog>
  ) : null;
}
```

Props: `title`, `children`, `onClose`. Bottom sheet on phones, centred
on wider screens; focus trapped, Escape closes, focus returns to opener.

## Badge

```tsx
<Badge>Starter template</Badge>
```

Props: `children`.

## Field

```tsx
<Field label="Your name" value={name} onChange={setName} autoComplete="name" />
```

Props: `label`, `value`, `onChange`, `placeholder`, `type`, `name`,
`autoComplete`.

## Progress

```tsx
<Progress label="Demo progress" value={40} />
```

Props: `label`, `value` (0–100, clamped).

## States

```tsx
<EmptyState title="Nothing here yet">What will appear, and how.</EmptyState>
<LoadingState label="Loading demo" />
<ErrorState title="Something went wrong" onRetry={retry}>Way back.</ErrorState>
```

Designed empty/loading/error states — never a blank box.

## Wave 1 additions

`Checkbox`, `RadioGroup`, `Slider`, `SelectField`, `TextareaField`,
`SearchField`, `Accordion`, `Chip`, `Avatar`, `Divider`, `Spinner`, and
`Toast` join the original primitives. All have 44px targets where
interactive, labels/roles, light/dark tokens, and reduce-motion safety.
See the catalogue page for live examples and the full roadmap.
