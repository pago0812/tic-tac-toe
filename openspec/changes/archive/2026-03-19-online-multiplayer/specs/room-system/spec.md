## ADDED Requirements

### Requirement: Room creation
The server SHALL create a new room when a player requests to join and no open rooms exist.

#### Scenario: No open rooms available
- **WHEN** a player sends a join request and there are no rooms with only one player
- **THEN** the server SHALL create a new room and add the player to it

### Requirement: Room joining
The server SHALL add a player to an existing open room when one is available.

#### Scenario: Open room exists
- **WHEN** a player sends a join request and a room with one player exists
- **THEN** the server SHALL add the player to that room

### Requirement: Game start on full room
The server SHALL start the game when a room has exactly two players.

#### Scenario: Second player joins
- **WHEN** a second player joins a room
- **THEN** the server SHALL assign marks (X to first player, O to second), and emit a game-start event to both players with player info and who goes first

### Requirement: Room cleanup
The server SHALL remove a room from memory when both players have left or disconnected.

#### Scenario: Both players leave
- **WHEN** both players have disconnected or exited the room
- **THEN** the server SHALL delete the room from the in-memory store

### Requirement: Room isolation
Each room SHALL maintain independent game state.

#### Scenario: Multiple concurrent rooms
- **WHEN** multiple rooms are active simultaneously
- **THEN** moves and events in one room SHALL NOT affect any other room

### Requirement: Room cleanup on resign/exit
The server SHALL clean up rooms when a player resigns and subsequently exits.

#### Scenario: Player resigns and exits
- **WHEN** a player resigns and then exits (or the opponent exits after a resign)
- **THEN** the server SHALL clean up the room following the same cleanup logic as disconnect
