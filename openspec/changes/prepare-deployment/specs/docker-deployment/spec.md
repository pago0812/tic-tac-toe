## ADDED Requirements

### Requirement: Dockerfile
The project SHALL include a Dockerfile that builds a production-ready container image.

#### Scenario: Docker build succeeds
- **WHEN** `docker build .` is run in the project root
- **THEN** a container image SHALL be produced with all dependencies installed and the server ready to start

#### Scenario: Container runs the server
- **WHEN** the container is started
- **THEN** it SHALL run `node server/index.js` and listen on the configured PORT (default 3000)

#### Scenario: Coolify compatibility
- **WHEN** Coolify detects the Dockerfile
- **THEN** it SHALL be able to build and deploy the app without additional configuration
