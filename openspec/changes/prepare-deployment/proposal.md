## Why

The app needs deployment infrastructure before going live on the user's VPS (Coolify). There's currently no .gitignore, no tests, no Dockerfile, and no CI pipeline. All three are needed: .gitignore to keep the repo clean, integration tests to verify all game scenarios from the specs, and a Dockerfile + GitHub Actions workflow for automated testing and deployment.

## What Changes

- Add `.gitignore` for Node.js (node_modules, etc.)
- Add integration tests using Jest + Socket.IO client, covering all scenarios from the room-system, websocket-server, game-screen, and home-screen specs
- Refactor `server/index.js` to export the HTTP server so tests can programmatically start/stop it
- Add a `Dockerfile` optimized for Coolify deployment
- Add a `.github/workflows/test.yml` GitHub Actions workflow that runs integration tests on push/merge to main

## Capabilities

### New Capabilities
- `integration-tests`: Server-side integration tests covering all spec scenarios via Socket.IO client
- `docker-deployment`: Dockerfile for containerized deployment via Coolify
- `ci-pipeline`: GitHub Actions workflow running tests on merge to main

### Modified Capabilities
_(none — these are infrastructure additions)_

## Impact

- `server/index.js` — Minor refactor to export server for testability
- `.gitignore` — New file
- `Dockerfile` — New file
- `.github/workflows/test.yml` — New file
- `tests/` — New directory with integration test files
- `package.json` — Add `jest` and `socket.io-client` as devDependencies, add `test` script
