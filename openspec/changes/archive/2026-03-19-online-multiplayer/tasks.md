## 1. Project Setup

- [x] 1.1 Initialize Node.js project with `package.json` (add `express` and `socket.io` dependencies)
- [x] 1.2 Create project directory structure: `server/`, `public/` (for static frontend assets)
- [x] 1.3 Create Express server entry point (`server/index.js`) that serves static files from `public/` and initializes Socket.IO

## 2. Room System (Server)

- [x] 2.1 Implement in-memory room store (Map of roomId → room state)
- [x] 2.2 Implement room creation logic — create a new room when no open rooms exist
- [x] 2.3 Implement room joining logic — add player to an open room when one exists
- [x] 2.4 Implement room cleanup — remove room when both players leave or disconnect

## 3. WebSocket Server — Game Logic

- [x] 3.1 Handle `join` event — receive player handle, assign to room, emit waiting or game-start
- [x] 3.2 Handle `move` event — validate move (correct turn, empty cell), update board state, broadcast to opponent
- [x] 3.3 Implement win detection (rows, columns, diagonals) and draw detection (all cells filled)
- [x] 3.4 Emit `game-over` event with result (winner, draw, or resignation) to both players, including winning cells for line animation
- [x] 3.5 Handle `play-again` event — track rematch requests, reset board when both agree
- [x] 3.6 Handle `resign` event — award win to opponent, update scores, emit game-over with resignation result
- [x] 3.7 Handle `restart` event — reset board state, emit new-round to both players (scores preserved)
- [x] 3.8 Handle `exit` event — notify opponent, clean up room
- [x] 3.9 Handle `disconnect` event — notify opponent, clean up room

## 4. Home Screen (Frontend)

- [x] 4.1 Create `public/index.html` with home screen layout ("The Neon Kinetic" branding, game title, handle input under "PLAYER IDENTITY", "JOIN OPEN ROOM" button with bolt icon, waiting message area)
- [x] 4.2 Create `public/styles.css` with Neon Kinetic design system (color tokens, typography, surface tiers, glassmorphism, no-border rules)
- [x] 4.3 Create `public/app.js` — connect to Socket.IO, handle handle input validation, emit `join` event
- [x] 4.4 Implement waiting state UI — show "Waiting for opponent..." after joining

## 5. Game Screen (Frontend)

- [x] 5.1 Add game screen layout to `index.html` (branding header, score panel with X/O icons + "VS" divider, 3x3 pod-cluster grid, turn indicator labels, "Resign Match" and "Restart" buttons)
- [x] 5.2 Style the game screen — Neon Kinetic grid cells (rounded pods on black pit), token glow effects, score panel, "YOUR TURN"/"WAITING" labels, "ACTIVE TURN" badge
- [x] 5.3 Implement screen transition — hide home screen, show game screen on `game-start` event
- [x] 5.4 Implement click handler on grid cells — emit `move` event for valid clicks, spring/elastic token entrance animation
- [x] 5.5 Listen for opponent moves — update grid in real-time on `move` event with spring animation
- [x] 5.6 Update turn indicator — toggle "YOUR TURN"/"WAITING" labels and "ACTIVE TURN" badge based on whose turn it is
- [x] 5.7 Update score display when a player wins
- [x] 5.8 Implement "Resign Match" button — emit `resign` event, trigger end-game state
- [x] 5.9 Implement "Restart" button — emit `restart` event, reset grid on confirmation

## 6. End-Game UI (Frontend)

- [x] 6.1 Implement winning line animation — draw a glowing `tertiary` line through the 3 winning cells with a sweep effect (using winning cells data from server)
- [x] 6.2 Implement match-over state in score panel — show trophy icon, "WIN!" text, and "MATCH OVER" between player scores
- [x] 6.3 Add "Back to Home" button below the grid (visible after game ends, separate from dialog)
- [x] 6.4 Add victory dialog markup to `index.html` — glassmorphic modal with trophy icon, "VICTORY!" heading, flavor text, "Play Another Match" primary button, "Exit to Home" secondary button
- [x] 6.5 Add draw dialog markup — modal with draw announcement, same two action buttons
- [x] 6.6 Style dialogs — glassmorphism overlay (surface-variant 60% opacity, 20px backdrop-blur), gradient primary button, ghost secondary button
- [x] 6.7 Show dialog on `game-over` event — victory dialog for wins (including resignation wins), draw dialog for draws
- [x] 6.8 Implement "Play Another Match" — emit `play-again` event, show waiting state until opponent agrees
- [x] 6.9 Implement "Exit to Home" — emit `exit` event, return to home screen
- [x] 6.10 Handle opponent disconnect — show notification, return to home screen
