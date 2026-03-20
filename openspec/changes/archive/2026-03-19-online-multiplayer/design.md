## Context

The tic-tac-toe project is currently an empty workspace. We are building a real-time online multiplayer tic-tac-toe game from scratch. The game needs two screens (Home and Game) and a WebSocket backend to coordinate matches between two players.

## Goals / Non-Goals

**Goals:**
- Real-time two-player tic-tac-toe over WebSockets
- Simple room-based matchmaking (join an open room or create one)
- Persistent score tracking within a game session (best-of series)
- Clean, responsive UI with a large game grid

**Non-Goals:**
- User accounts, authentication, or persistent profiles
- Spectator mode
- Chat functionality
- Database or persistent storage — all state is in-memory
- AI/bot opponents
- Mobile native apps (web-only)

## Decisions

### 1. Socket.IO for WebSocket communication
**Choice**: Socket.IO (client + server)
**Rationale**: Provides automatic reconnection, room abstractions, and fallback transports out of the box. Simpler than raw `ws` for room-based multiplayer.
**Alternatives considered**: Raw `ws` library — lighter but requires manual room management and reconnection logic.

### 2. Express + Socket.IO server serving static frontend
**Choice**: Single Node.js server using Express for static files and Socket.IO for real-time communication.
**Rationale**: Simplest deployment model — one process, one port. No CORS issues. The frontend is vanilla HTML/CSS/JS served as static assets.
**Alternatives considered**: Separate frontend dev server (e.g., Vite) — adds complexity for a small project.

### 3. Vanilla HTML/CSS/JS frontend (no framework)
**Choice**: Plain HTML, CSS, and JavaScript with Socket.IO client.
**Rationale**: The UI is simple (two screens, one grid, one dialog). A framework would be overkill. Keeps dependencies minimal.
**Alternatives considered**: React/Vue — unnecessary overhead for two screens.

### 4. In-memory game state on the server
**Choice**: Store rooms and game state in a JavaScript Map on the server.
**Rationale**: No persistence needed — games are ephemeral. Simplest approach. State resets on server restart, which is acceptable.
**Alternatives considered**: Redis — only needed at scale with multiple server instances.

### 5. Screen routing via DOM manipulation
**Choice**: Show/hide screen containers in a single HTML page rather than separate pages or a router.
**Rationale**: Two screens don't justify a router. Simple `display: none/block` toggling is sufficient.

### 6. Mid-game resign
**Choice**: Allow players to resign (forfeit) during gameplay, not only after game-over.
**Rationale**: The Stitch UI includes a "Resign Match" button visible during play. This gives players an escape without waiting for the game to finish or closing the browser.

## Risks / Trade-offs

- **Server restart loses all games** → Acceptable for this scope. Players can simply start a new game.
- **No reconnection recovery** → If a player disconnects mid-game, the other player is notified and the room is cleaned up. The disconnected player must start fresh.
- **Single server instance only** → In-memory state doesn't scale horizontally. Acceptable for this project's scope.
- **No input validation beyond basic checks** → Server validates moves (correct turn, valid cell, game not over) but doesn't guard against malicious clients beyond that.

---

## Design System — "The Neon Kinetic"

The visual identity is called **"The Neon Kinetic"** — a dark, electric, kinetic aesthetic. The game should feel like a premium digital arena, not a static board game.

### Creative North Star: "The Electric Playground"

Every interaction should feel like a pulse of electricity. The board is a layered holographic projection — vibrant, tactile, and pulsing with life.

### Color Palette

Built on a deep obsidian foundation. All colors are designed for maximum luminosity on dark surfaces.

| Token | Hex | Usage |
|-------|-----|-------|
| `surface` | `#0a082f` | Base background |
| `surface-container-low` | `#0f0d38` | Primary layout blocks |
| `surface-container` | `#151341` | Default containers |
| `surface-container-high` | `#1a194b` | Active game elements, cards |
| `surface-container-highest` | `#201e55` | Grid cells |
| `surface-bright` | `#26245f` | Modals, pop-overs |
| `surface-container-lowest` | `#000000` | Behind grid ("pit" effect) |
| `primary` | `#97a9ff` | X token, primary accents |
| `primary-dim` | `#3e65ff` | Gradient endpoint for primary CTAs |
| `on-primary` | `#002283` | Text on primary surfaces |
| `secondary` | `#cc7aff` | O token, opponent accents |
| `secondary-dim` | `#af25fe` | Gradient endpoint for secondary |
| `tertiary` | `#a1faff` | Success states, winning line |
| `on-background` | `#e5e2ff` | Primary text (never use pure white) |
| `on-surface-variant` | `#a8a7d5` | Secondary/metadata text |
| `outline` | `#72719c` | Subtle outlines |
| `outline-variant` | `#45446c` | Ghost borders (max 15% opacity) |
| `error` | `#ff6e84` | Error states |

### Typography

| Role | Font | Usage |
|------|------|-------|
| Display & Headlines | **Spline Sans** | Game title, game-over states, player scores |
| Body & Labels | **Plus Jakarta Sans** | Settings, scores, timer, metadata |

- `display-lg`: Game-over states
- `headline-md`: Player turns
- `title-lg`: Active player names
- `title-md`: Button text
- `label-md` in `on-surface-variant`: Secondary info / metadata

### Surface & Depth Rules

1. **No-Line Rule**: Traditional 1px solid borders are prohibited. Boundaries are defined through background color shifts or tonal transitions only.
2. **Tonal Layering**: Depth comes from stacking frosted glass sheets using `surface-container` tiers, not structural lines.
3. **Ghost Border Fallback**: If a container needs more definition, use `outline-variant` at **15% opacity max**. Never 100% opaque strokes.
4. **Ambient Shadows**: Shadows tinted with `secondary-fixed-dim` (`#e3b1ff`) at 8% opacity, blur radius >= 24px (neon glow, not physical shadow).

### Gradients & Glass

- **Primary CTA surfaces**: Linear gradient from `primary` → `primary-dim`
- **Secondary surfaces**: Linear gradient from `secondary` → `secondary-dim`
- **Glassmorphism** on floating HUD elements: `surface-variant` at 60% opacity + `20px` backdrop-blur

### Components

#### Game Grid
- 9 individual `surface-container-highest` cells with fully rounded corners (`1.5rem`)
- Separated by `1rem` spacing — creates a cluster of pods, NOT a rigid table
- Backed by `surface-container-lowest` (black) for a "floating pit" effect

#### Game Tokens
- **X (primary)**: `primary` color with subtle outer glow
- **O (secondary)**: `secondary` color with subtle outer glow
- **Motion**: Tokens spring into place using an elastic easing curve

#### Winning Line
- Glowing `tertiary` (`#a1faff`) line drawn through the 3 winning cells
- Animated appearance with a sweep/draw effect

#### Buttons
- **Primary**: Fully rounded (`border-radius: 9999px`), gradient fill (primary → primary-dim), text in `on-primary` using `title-md`
- **Tertiary/Ghost**: No container, `primary` text, `surface-container-high` hover state

#### Input Fields
- `surface-container-low` background, no borders
- Focus state: soft 2px outer glow of `surface-tint` (`#97a9ff`). No standard focus ring.

#### Victory Dialog (Modal)
- Glassmorphic overlay with backdrop blur
- Trophy icon in `tertiary` color
- "VICTORY!" heading in `display-lg`
- Flavor text in `on-surface-variant`
- Two actions: "Play Another Match" (primary gradient button), "Exit to Home" (ghost/tertiary button)

### Spacing & Corners

- Use generous outer margins (`spacing-10`, `spacing-12`) — whitespace makes vibrant colors feel premium
- Large container corners: `3rem` radius (playful DNA)
- Every corner has at least `0.5rem` radius

### Icons

- **Icon set**: Material Symbols Outlined
- Icons used: `close` (X mark), `circle` (O mark), `emoji_events` (trophy), `bolt` (join room)

### Do's and Don'ts

**Do:**
- Use `tertiary` (`#a1faff`) for success / winning states
- Use generous spacing to avoid cluttered feel
- Apply fully rounded corners to large containers

**Don't:**
- Use 1px solid dividers (use spacing gaps or background shifts)
- Use pure white `#ffffff` (always use `on-background` `#e5e2ff`)
- Use hard-edged components (minimum `0.5rem` radius everywhere)
