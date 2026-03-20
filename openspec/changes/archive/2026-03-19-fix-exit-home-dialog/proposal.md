## Why

When a player clicks "Exit to Home" on the victory/defeat dialog (or the draw dialog), the home screen loads behind the dialog but the dialog overlay is never hidden. The player is stuck seeing the dialog with no way to interact with the home screen underneath.

## What Changes

- Fix the `goHome()` function in `public/app.js` to close all open dialogs (victory and draw) before switching to the home screen

## Capabilities

### New Capabilities
_(none)_

### Modified Capabilities
- `game-screen`: The "Exit to Home" action from end-game dialogs must dismiss the dialog overlay before navigating

## Impact

- `public/app.js` — The `goHome()` function needs to hide the victory and draw dialog overlays
