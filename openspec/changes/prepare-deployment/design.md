## Context

The tic-tac-toe app is a Node.js/Express/Socket.IO server serving a vanilla HTML/CSS/JS frontend. It runs on a single port (default 3000). The user has a VPS with Coolify configured for Docker-based deployments. There is no test infrastructure, no .gitignore, and no CI pipeline.

## Goals / Non-Goals

**Goals:**
- Make the repo deployment-ready with Docker + Coolify
- Comprehensive integration tests covering all spec scenarios
- CI pipeline that runs tests on merge to main
- Clean .gitignore

**Non-Goals:**
- E2E browser tests (Playwright/Cypress) — testing via Socket.IO client is sufficient for server logic
- Multi-stage Docker builds or production-grade optimization beyond basics
- Coolify-specific configuration files (Coolify auto-detects Dockerfiles)

## Decisions

### 1. Jest + socket.io-client for integration tests
**Choice**: Use Jest as the test runner and `socket.io-client` to simulate two players connecting to the real server.
**Rationale**: Tests exercise the actual server code through the same Socket.IO protocol the frontend uses. No mocking needed — the server runs on a random port during tests.
**Alternative considered**: Playwright for full E2E — overkill since the game logic is entirely server-driven. Socket.IO client tests cover all spec scenarios without browser overhead.

### 2. Server refactor for testability
**Choice**: Extract the server startup into a function that returns the HTTP server, and only auto-listen when run directly (not when imported).
**Rationale**: Tests need to start/stop the server per suite. The `if (require.main === module)` pattern is standard for this.

### 3. Single Dockerfile with Node.js
**Choice**: Simple single-stage Dockerfile based on `node:20-alpine`.
**Rationale**: The app is small (Express + Socket.IO + static files). No build step needed. Alpine keeps the image small. Coolify will auto-detect and build this.

### 4. GitHub Actions trigger on push to main
**Choice**: Run tests on `push` to `main` branch.
**Rationale**: User specified "when code is merged to main". Push trigger covers both direct pushes and PR merges.

## Risks / Trade-offs

- **Tests don't cover frontend rendering** — Only server-side logic is tested. Visual/UI bugs require manual testing. Acceptable for this scope.
- **Tests use real Socket.IO connections** — Slightly slower than unit tests but much higher confidence. Each test suite starts/stops the server.
