## Context

Both screens display a `<div class="branding">The Neon Kinetic</div>` element in the top-left. The page title also includes " — The Neon Kinetic". The design system itself (colors, typography, spacing rules) remains unchanged — only the visible branding text is removed.

## Goals / Non-Goals

**Goals:**
- Remove all visible "The Neon Kinetic" branding text from the UI
- Clean up the now-unused `.branding` CSS class

**Non-Goals:**
- Changing the design system colors, typography, or visual style
- Removing code comments that reference the design system name

## Decisions

### 1. Remove markup and CSS entirely rather than hiding
**Choice**: Delete the branding divs and the `.branding` CSS rule.
**Rationale**: No reason to keep dead markup or unused styles.

## Risks / Trade-offs

- **Minimal risk** — removing static text elements with no functional dependencies.
