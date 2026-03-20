## Why

The "Restart" button during gameplay is unnecessary. Players already have "Resign Match" to end a round and "Play Another Match" to start fresh after a game ends. The restart option adds confusion — it resets the board mid-game for both players without consent, which is disruptive.

## What Changes

- Remove the "Restart" button from the game screen UI
- Remove the `restart` socket event handler from the server
- Remove the client-side restart event emission and button logic

## Capabilities

### New Capabilities
_(none)_

### Modified Capabilities
- `game-screen`: Remove the "Restart round" button and its behavior
- `websocket-server`: Remove the `restart` event handler

## Impact

- `public/index.html` — Remove restart button markup
- `public/app.js` — Remove restart button references and event listener
- `server/index.js` — Remove `restart` event handler
