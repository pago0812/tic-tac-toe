## 1. Git Setup

- [x] 1.1 Create `.gitignore` with Node.js defaults (node_modules, .env, etc.)

## 2. Server Refactor for Testability

- [x] 2.1 Refactor `server/index.js` to export a `createServer()` function and only auto-listen when run directly (`require.main === module`)

## 3. Integration Tests

- [x] 3.1 Add `jest` and `socket.io-client` as devDependencies, add `"test": "jest"` script to `package.json`
- [x] 3.2 Create `tests/helpers.js` with helper functions to start server, create connected Socket.IO clients, and clean up after tests
- [x] 3.3 Create `tests/room-system.test.js` — test room creation (waiting event), room joining (game-start with correct marks), room cleanup on disconnect, room cleanup on exit
- [x] 3.4 Create `tests/game-logic.test.js` — test valid move relay, invalid move (wrong turn), invalid move (occupied cell), win detection (with cells), draw detection, turn alternation
- [x] 3.5 Create `tests/resign-rematch.test.js` — test resign (game-over with resignation result), resign when no active game (ignored), play-again (both agree → new-round), play-again (one waiting → waiting-rematch), score tracking across rounds
- [x] 3.6 Run tests locally and verify all pass

## 4. Docker

- [x] 4.1 Create `Dockerfile` using `node:20-alpine`, copy package files, install production deps, copy source, expose port 3000, run `node server/index.js`
- [x] 4.2 Add `.dockerignore` to exclude node_modules, tests, .git, openspec

## 5. GitHub Actions CI

- [x] 5.1 Create `.github/workflows/test.yml` — trigger on push to main, install Node.js 20, run `npm ci`, run `npm test`
