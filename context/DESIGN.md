---
tokens:
  color:
    ink:     { $type: color, $value: "#1F2933" }
    paper:   { $type: color, $value: "#FFFFFF" }
    accent:  { $type: color, $value: "#B39051" }
    warning: { $type: color, $value: "#A02020" }
  font:
    body:    { $type: fontFamily, $value: ["Arial", "system-ui"] }
  space:
    unit:    { $type: dimension, $value: "8px" }
  radius:
    card:    { $type: dimension, $value: "4px" }
---
# Design rationale
The near-black and deep-blue text keeps a data-heavy directory legible for an
intern comparing teams. Gold is only a selected-state accent because it does
not have enough contrast for body text. Red is reserved for on-page failures,
not general status or decoration.
