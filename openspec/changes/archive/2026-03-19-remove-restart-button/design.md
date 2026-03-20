## Context

The game screen currently has two action buttons during gameplay: "Resign Match" and "Restart". The restart feature sends a `restart` socket event that immediately resets the board for both players while preserving scores. This is being removed as it's redundant and disruptive.

## Goals / Non-Goals

**Goals:**
- Cleanly remove all restart-related code from client and server
- Leave "Resign Match" as the sole in-game action button

**Non-Goals:**
- Adding any replacement functionality
- Changing the resign or play-again flows

## Decisions

### 1. Full removal rather than hiding
**Choice**: Delete all restart-related code (markup, JS references, event handlers) rather than hiding the button with CSS.
**Rationale**: Dead code should be removed, not hidden. The server handler would still accept restart events from a crafted client if left in place.

## Risks / Trade-offs

- **Minimal risk** — straightforward removal of an isolated feature with no dependencies on it from other flows.
