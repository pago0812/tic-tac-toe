## 1. Update GitHub Actions versions

- [x] 1.1 Upgrade `actions/checkout` from `v4` to `v5` in `.github/workflows/test.yml`
- [x] 1.2 Upgrade `actions/setup-node` from `v4` to `v5` in `.github/workflows/test.yml`

## 2. Update Node.js version

- [x] 2.1 Change `node-version` from `20` to `22` in `.github/workflows/test.yml`

## 3. Verify

- [x] 3.1 Run tests locally to confirm nothing breaks with Node.js 22
- [x] 3.2 Push changes and verify CI pipeline passes without deprecation warnings
