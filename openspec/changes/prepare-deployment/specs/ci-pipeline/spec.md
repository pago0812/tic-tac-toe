## ADDED Requirements

### Requirement: GitHub Actions CI workflow
The project SHALL include a GitHub Actions workflow that runs integration tests automatically.

#### Scenario: Tests run on merge to main
- **WHEN** code is pushed or merged to the `main` branch
- **THEN** the CI workflow SHALL install dependencies and run `npm test`

#### Scenario: CI reports test results
- **WHEN** tests complete
- **THEN** the workflow SHALL report pass/fail status on the GitHub commit/PR
