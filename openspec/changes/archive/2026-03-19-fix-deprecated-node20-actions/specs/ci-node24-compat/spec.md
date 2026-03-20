## ADDED Requirements

### Requirement: CI workflow uses Node.js 24-compatible actions
The CI workflow SHALL use GitHub Action versions that natively support the Node.js 24 runtime, eliminating deprecation warnings.

#### Scenario: Checkout action is Node.js 24 compatible
- **WHEN** the CI workflow runs
- **THEN** `actions/checkout` SHALL be at version `v5` or later

#### Scenario: Setup-node action is Node.js 24 compatible
- **WHEN** the CI workflow runs
- **THEN** `actions/setup-node` SHALL be at version `v5` or later

### Requirement: CI workflow uses current LTS Node.js version
The CI workflow SHALL run tests against a current Node.js LTS version.

#### Scenario: Node.js version is LTS 22
- **WHEN** the CI workflow configures the Node.js environment
- **THEN** the `node-version` SHALL be set to `22`
