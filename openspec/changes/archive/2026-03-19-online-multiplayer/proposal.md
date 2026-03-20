## Why

The tic-tac-toe project currently has no multiplayer functionality. Players should be able to play against each other in real-time over the internet, making the game social and competitive. WebSocket-based multiplayer enables instant gameplay without page refreshes.

## What Changes

- Add a **Home Screen** where players enter their name and join an open room to start a match
- Add a **Game Screen** with a large interactive grid, live player scores at the top, and a final dialog to restart or exit
- Implement a **WebSocket server** to manage rooms, relay moves in real-time, and track game state
- Implement a **room system** that auto-matches two players into a game session

## Capabilities

### New Capabilities
- `home-screen`: Home screen UI where players enter their name and join an available room
- `game-screen`: Game screen UI with large grid, player scores, and end-game dialog (restart/exit)
- `websocket-server`: WebSocket server managing rooms, player connections, move relay, and game state
- `room-system`: Room matching logic — creating rooms, joining open rooms, handling disconnections

### Modified Capabilities
_(none — this is a greenfield addition)_

## Impact

- **New dependencies**: WebSocket library (e.g., `socket.io` or `ws`) for both client and server
- **New server**: A Node.js backend to host the WebSocket server
- **Frontend**: Two new screens (home, game) with real-time state updates
- **Deployment**: Requires a running server process in addition to serving static frontend assets
