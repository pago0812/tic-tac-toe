## Why

GitHub Actions CI pipeline warns that `actions/checkout@v4` and `actions/setup-node@v4` run on Node.js 20, which is deprecated. Starting June 2nd, 2026, actions will be forced to run with Node.js 24 by default. Updating now avoids CI breakage before the deadline.

## What Changes

- Upgrade `actions/checkout` from `v4` to `v5` (Node.js 24 compatible)
- Upgrade `actions/setup-node` from `v4` to `v5` (Node.js 24 compatible)
- Update `node-version` in the workflow from `20` to `22` (current LTS)

## Capabilities

### New Capabilities

- `ci-node24-compat`: Ensure CI workflow uses GitHub Actions versions compatible with Node.js 24 runtime

### Modified Capabilities

<!-- No existing spec-level requirements are changing -->

## Impact

- `.github/workflows/test.yml` — action versions and node version updated
- No application code changes required
- No breaking changes to developer workflow
