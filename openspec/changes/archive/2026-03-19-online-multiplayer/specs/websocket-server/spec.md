## ADDED Requirements

### Requirement: WebSocket connection handling
The server SHALL accept WebSocket connections from clients via Socket.IO.

#### Scenario: Client connects
- **WHEN** a client establishes a WebSocket connection
- **THEN** the server SHALL register the connection and await a join request

### Requirement: Move relay
The server SHALL receive move events from one player and broadcast them to the opponent in the same room.

#### Scenario: Player sends a move
- **WHEN** the server receives a move event with a cell position
- **THEN** the server SHALL validate the move, update game state, and emit the move to the opponent

#### Scenario: Invalid move received
- **WHEN** the server receives a move for an occupied cell or out-of-turn
- **THEN** the server SHALL reject the move and emit an error to the sender

### Requirement: Win/draw detection
The server SHALL detect win and draw conditions after each move.

#### Scenario: Win detected
- **WHEN** a move completes a row, column, or diagonal
- **THEN** the server SHALL emit a game-over event with the winner to both players

#### Scenario: Draw detected
- **WHEN** all 9 cells are filled with no winner
- **THEN** the server SHALL emit a game-over event indicating a draw

### Requirement: Disconnect handling
The server SHALL handle player disconnections gracefully.

#### Scenario: Player disconnects during a game
- **WHEN** a player's connection drops while in a room
- **THEN** the server SHALL notify the remaining player and clean up the room

### Requirement: Resign handling
The server SHALL handle mid-game resign (forfeit) events.

#### Scenario: Player resigns during active game
- **WHEN** the server receives a "resign" event from a player during an active game
- **THEN** the server SHALL award the win to the opponent, update scores, and emit a game-over event to both players with the result indicating a resignation

#### Scenario: Resign when game is not active
- **WHEN** the server receives a "resign" event but no game is active
- **THEN** the server SHALL ignore the event

### Requirement: Restart coordination
The server SHALL handle mid-game restart requests.

#### Scenario: Player requests restart
- **WHEN** the server receives a "restart" event from a player during an active game
- **THEN** the server SHALL reset the board state and emit a new-round event to both players (scores preserved)

### Requirement: Rematch coordination
The server SHALL coordinate rematch requests between players.

#### Scenario: Both players request rematch
- **WHEN** both players in a room send a "play again" event
- **THEN** the server SHALL reset the game state and emit a new-round event to both players

#### Scenario: One player exits
- **WHEN** one player sends an "exit" event
- **THEN** the server SHALL notify the opponent and clean up the room
