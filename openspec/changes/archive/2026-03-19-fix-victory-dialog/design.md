## Context

The game-over flow currently shows a single "VICTORY!" dialog to both players when a round ends in a win or resignation. The dialog text varies based on `isWinner`, but the heading ("VICTORY!"), icon (trophy), and overall presentation are identical for both players. The losing player sees "VICTORY!" which is misleading.

## Goals / Non-Goals

**Goals:**
- Show the winner a "VICTORY!" dialog (trophy icon, celebration text)
- Show the loser a "DEFEAT" dialog (different icon, encouraging text)
- Handle resignation: the resigning player sees defeat, their opponent sees victory

**Non-Goals:**
- Changing the draw dialog (both players see the same draw result — correct behavior)
- Adding new animations or sounds
- Changing server-side logic (the server already sends correct win/loss data)

## Decisions

### 1. Reuse the existing victory dialog markup with dynamic content
**Choice**: Update the single victory dialog's heading, icon, and text dynamically in JS based on `isWinner`, rather than adding a separate defeat dialog element.
**Rationale**: Adding a second dialog would duplicate structure and event wiring. Since only the heading, icon, and flavor text differ, it's simpler to update these elements dynamically.
**Alternative considered**: Separate `#defeat-dialog` element — more HTML/CSS duplication for minimal gain.

### 2. Defeat visual treatment
**Choice**: Use the `error` color (`#ff6e84`) for the defeat icon and a different Material Symbol (`sentiment_dissatisfied`) to contrast with the trophy.
**Rationale**: Keeps it visually distinct within the existing Neon Kinetic palette without introducing new colors.

## Risks / Trade-offs

- **Minimal risk** — this is a small, isolated frontend change with no server modifications needed.
