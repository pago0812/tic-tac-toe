## Context

The `goHome()` function in `app.js` is called from three places: the "Exit to Home" button in the victory dialog, the "Exit to Home" button in the draw dialog, and the "Back to Home" button on the game board. It emits the `exit` socket event and switches to the home screen, but never hides the dialog overlays. The `resetGameUI()` function does hide dialogs, but it's only called at the start of a new round — not from `goHome()`.

## Goals / Non-Goals

**Goals:**
- Ensure all dialog overlays are dismissed when navigating back to the home screen

**Non-Goals:**
- Changing dialog structure or adding new UI elements

## Decisions

### 1. Add dialog hiding directly to `goHome()`
**Choice**: Add `victoryDialog.classList.add('hidden')` and `drawDialog.classList.add('hidden')` to the `goHome()` function.
**Rationale**: This is the simplest, most direct fix. The `goHome()` function is the single exit point for returning to the home screen, so closing dialogs there covers all cases.
**Alternative considered**: Calling `resetGameUI()` from `goHome()` — but `resetGameUI()` also clears the grid and resets buttons, which is unnecessary cleanup when leaving the game screen entirely.

## Risks / Trade-offs

- **Minimal risk** — adding two lines to hide overlays. No side effects.
