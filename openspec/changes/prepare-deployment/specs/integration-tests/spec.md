## ADDED Requirements

### Requirement: Room system tests
Integration tests SHALL verify all room-system spec scenarios.

#### Scenario: Room creation when no open rooms
- **WHEN** a player joins and no open rooms exist
- **THEN** the server SHALL emit a `waiting` event to that player

#### Scenario: Room joining when open room exists
- **WHEN** a second player joins while an open room exists
- **THEN** the server SHALL emit `game-start` to both players with correct marks (X for first, O for second)

#### Scenario: Room cleanup on disconnect
- **WHEN** a player disconnects mid-game
- **THEN** the opponent SHALL receive an `opponent-left` event

#### Scenario: Room cleanup on exit
- **WHEN** a player emits `exit`
- **THEN** the opponent SHALL receive an `opponent-left` event

### Requirement: Game logic tests
Integration tests SHALL verify all websocket-server spec scenarios.

#### Scenario: Valid move relay
- **WHEN** the current player emits a `move` event with a valid cell index
- **THEN** both players SHALL receive the `move` event with the cell index and correct mark

#### Scenario: Invalid move — wrong turn
- **WHEN** a player emits a `move` event but it is not their turn
- **THEN** the move SHALL be ignored (no move event broadcast)

#### Scenario: Invalid move — occupied cell
- **WHEN** a player emits a `move` for an already-occupied cell
- **THEN** the move SHALL be ignored

#### Scenario: Win detection
- **WHEN** a player completes a row, column, or diagonal
- **THEN** both players SHALL receive a `game-over` event with `result: 'win'`, the winner's mark, and the winning cells

#### Scenario: Draw detection
- **WHEN** all 9 cells are filled with no winner
- **THEN** both players SHALL receive a `game-over` event with `result: 'draw'`

#### Scenario: Resign
- **WHEN** a player emits `resign` during an active game
- **THEN** both players SHALL receive a `game-over` event with `result: 'resignation'` and the opponent as winner

#### Scenario: Resign when no active game
- **WHEN** a player emits `resign` but no game is active
- **THEN** no `game-over` event SHALL be emitted

#### Scenario: Play again — both agree
- **WHEN** both players emit `play-again` after a game ends
- **THEN** both players SHALL receive a `new-round` event with preserved scores

#### Scenario: Play again — one waiting
- **WHEN** only one player emits `play-again`
- **THEN** that player SHALL receive a `waiting-rematch` event

#### Scenario: Score tracking
- **WHEN** a player wins multiple rounds
- **THEN** the scores in `game-over` and `new-round` events SHALL reflect cumulative wins

### Requirement: Test infrastructure
The test setup SHALL start and stop the server automatically.

#### Scenario: Server lifecycle
- **WHEN** a test suite runs
- **THEN** the server SHALL start before tests and stop after tests, using a random available port
