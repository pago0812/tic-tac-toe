## Why

When a player wins a round, both players see the "VICTORY!" dialog with a trophy icon. The losing player should see a "DEFEAT" message instead. This creates a confusing experience where both sides appear to have won.

## What Changes

- Fix the game-over dialog to show different content based on whether the player won or lost
- The **winner** sees: trophy icon, "VICTORY!" heading, congratulatory flavor text
- The **loser** sees: a defeat icon, "DEFEAT" heading, encouraging flavor text
- Resignation losses should also show the defeat dialog for the resigning player

## Capabilities

### New Capabilities
_(none)_

### Modified Capabilities
- `game-screen`: The game-over dialog behavior changes — the loser now sees a "DEFEAT" variant instead of the same "VICTORY!" dialog

## Impact

- `public/index.html` — Add defeat dialog markup (or adapt victory dialog to be dynamic)
- `public/styles.css` — Style the defeat state if needed
- `public/app.js` — Show correct dialog variant based on win/loss status
