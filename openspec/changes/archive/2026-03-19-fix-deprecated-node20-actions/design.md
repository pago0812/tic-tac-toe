## Context

The project uses GitHub Actions for CI (`.github/workflows/test.yml`). The workflow currently uses `actions/checkout@v4` and `actions/setup-node@v4`, both of which run on Node.js 20. GitHub has announced Node.js 20 deprecation for actions, with forced migration to Node.js 24 starting June 2nd, 2026.

## Goals / Non-Goals

**Goals:**
- Upgrade GitHub Actions to versions that natively support Node.js 24
- Update the CI node version to current LTS (22)

**Non-Goals:**
- Changing the workflow structure or adding new CI jobs
- Updating application code for Node.js 22 compatibility (already compatible)

## Decisions

**Decision 1: Upgrade to v5 of checkout and setup-node**
- `actions/checkout@v5` and `actions/setup-node@v5` ship with Node.js 24 support
- Alternative: Set `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24=true` env var — rejected because this is a workaround, not a fix, and v4 may lose support

**Decision 2: Update node-version from 20 to 22**
- Node.js 22 is the current LTS release
- Alternative: Jump to Node.js 24 — rejected because 24 is not yet LTS

## Risks / Trade-offs

- [Low risk] `actions/checkout@v5` or `actions/setup-node@v5` may have minor behavioral differences → Mitigation: these are well-maintained actions with backward-compatible upgrades
- [Low risk] Node.js 22 may surface new deprecation warnings in dependencies → Mitigation: run tests to verify before merging
