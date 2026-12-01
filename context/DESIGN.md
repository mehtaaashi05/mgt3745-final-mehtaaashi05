---
tokens:
  color:
    primary: { $type: color, $value: "#051E39" }
    ink:     { $type: color, $value: "#1A1A1A" }
    paper:   { $type: color, $value: "#FFFFFF" }
    accent:  { $type: color, $value: "#B39051" }
    warning: { $type: color, $value: "#A02020" }
  font:
    body:    { $type: fontFamily, $value: ["Arial", "sans-serif"] }
    heading: { $type: fontFamily, $value: ["Arial", "sans-serif"] }
    size-min: { $type: dimension, $value: "14px" }
  space:
    unit:    { $type: dimension, $value: "8px" }
  radius:
    card:    { $type: dimension, $value: "4px" }
---
# Design rationale

Tokens match [STYLE.md](STYLE.md) and the CSS variables in
[styles.css](../styles.css) (checked 2026-12-01): `primary` is
`--color-primary`, `ink` is `--color-text`, `paper` is `--color-background`,
`accent` is `--color-accent`, and `warning` is `--color-error`.

Near-black ink and deep-blue primary keep a data-heavy directory legible for an
intern comparing teams. Gold is only a border and selected-state background;
text on gold uses primary (5.61:1), never white (2.99:1, fails). Red is
reserved for on-page failures, not general status or decoration.
