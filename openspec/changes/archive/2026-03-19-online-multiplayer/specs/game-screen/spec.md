## ADDED Requirements

### Requirement: Branding header
The game screen SHALL display "The Neon Kinetic" branding in the top-left corner, consistent with the home screen.

### Requirement: Game grid display
The game screen SHALL display a large 3x3 tic-tac-toe grid composed of individually rounded cells separated by spacing (pod cluster layout, not a lined table).

#### Scenario: Grid renders on game start
- **WHEN** the game screen is shown
- **THEN** an empty 3x3 grid is displayed with clickable cells, each cell using `surface-container-highest` background with fully rounded corners

### Requirement: Player scores display
The game screen SHALL display both players' handles, marks (X/O icons), and scores at the top in a score panel.

#### Scenario: Scores shown at game start
- **WHEN** the game screen loads
- **THEN** both player handles with their mark icon (X or O) and current scores (starting at 0) are displayed, separated by a "VS" divider

#### Scenario: Score updates after a win
- **WHEN** a player wins a round
- **THEN** the winning player's score SHALL increment by 1

### Requirement: Turn indicator
The game screen SHALL indicate whose turn it is with explicit text labels under each player's score panel.

#### Scenario: Current player's turn
- **WHEN** it is a player's turn
- **THEN** the label "YOUR TURN" SHALL appear under that player's score, and "WAITING" under the opponent's score

#### Scenario: Active turn badge
- **WHEN** it is a player's turn
- **THEN** an "ACTIVE TURN" badge SHALL be visually associated with the active player

### Requirement: Make a move
Players SHALL be able to place their mark by clicking an empty cell during their turn.

#### Scenario: Valid move
- **WHEN** the current player clicks an empty cell
- **THEN** the cell SHALL display their mark (X or O) with a spring/elastic entrance animation and the turn passes to the opponent

#### Scenario: Invalid move — not your turn
- **WHEN** a player clicks a cell but it is not their turn
- **THEN** the click SHALL be ignored

#### Scenario: Invalid move — cell occupied
- **WHEN** a player clicks a cell that already has a mark
- **THEN** the click SHALL be ignored

### Requirement: Token styling
X and O marks SHALL have distinct visual styling with glow effects.

#### Scenario: X token placed
- **WHEN** an X mark is placed on the grid
- **THEN** it SHALL render in the `primary` color (`#97a9ff`) with a subtle outer glow

#### Scenario: O token placed
- **WHEN** an O mark is placed on the grid
- **THEN** it SHALL render in the `secondary` color (`#cc7aff`) with a subtle outer glow

### Requirement: Real-time move sync
Moves from the opponent SHALL appear on the grid in real-time.

#### Scenario: Opponent makes a move
- **WHEN** the opponent places a mark
- **THEN** the mark SHALL appear on this player's grid immediately via WebSocket with the same spring animation

### Requirement: Resign match
The game screen SHALL display a "Resign Match" button during gameplay, allowing a player to forfeit the current round.

#### Scenario: Player resigns
- **WHEN** a player clicks "Resign Match" during an active game
- **THEN** the opponent SHALL be awarded the win for the current round, scores update, and the end-game state is triggered

### Requirement: Restart round
The game screen SHALL display a "Restart" button during gameplay, allowing a player to request resetting the current round.

#### Scenario: Player requests restart
- **WHEN** a player clicks "Restart" during an active game
- **THEN** a restart request is sent to the server; the round resets only when both players agree (or the server confirms the reset)

### Requirement: Winning line animation
When a player wins, the game screen SHALL display a glowing line through the three winning cells.

#### Scenario: Win with line highlight
- **WHEN** a player completes a row, column, or diagonal
- **THEN** a glowing `tertiary` (`#a1faff`) line SHALL animate through the three winning cells with a sweep/draw effect

### Requirement: Match-over state in score panel
When the game ends, the score panel SHALL display a "WIN!" label with a trophy icon and "MATCH OVER" text between the two player scores.

#### Scenario: Win announced in score area
- **WHEN** a player wins a round
- **THEN** the area between the two score panels SHALL show a trophy icon, "WIN!" text, and "MATCH OVER" label

### Requirement: Victory dialog
After a win, the game screen SHALL show a glassmorphic modal dialog celebrating the victory.

#### Scenario: Victory modal appears
- **WHEN** a player wins and the winning line animation completes
- **THEN** a modal SHALL appear with: a trophy icon, "VICTORY!" heading, flavor text (e.g., "Player 1 has conquered the electric grid. Would you like to challenge them again?"), a "Play Another Match" primary button, and an "Exit to Home" secondary button

### Requirement: Draw dialog
After a draw, the game screen SHALL show a modal dialog announcing the draw.

#### Scenario: Draw modal appears
- **WHEN** all 9 cells are filled with no winner
- **THEN** a modal SHALL appear announcing the draw with "Play Another Match" and "Exit to Home" buttons

### Requirement: Play Another Match
The end-game dialog SHALL offer a "Play Another Match" button to start a new round in the same room.

#### Scenario: Both players choose to play again
- **WHEN** both players click "Play Another Match"
- **THEN** the grid SHALL reset and a new round begins with scores preserved

### Requirement: Exit to Home
The end-game dialog SHALL offer an "Exit to Home" button to leave the room and return to the home screen.

#### Scenario: Player exits
- **WHEN** a player clicks "Exit to Home"
- **THEN** the player SHALL be disconnected from the room and returned to the home screen

### Requirement: Back to Home on board
After a game ends, a "Back to Home" button SHALL appear below the grid (separate from the victory dialog) as an alternative way to return to the home screen.

#### Scenario: Player clicks Back to Home
- **WHEN** a player clicks "Back to Home" on the board view after a game ends
- **THEN** the player SHALL be disconnected from the room and returned to the home screen

### Requirement: Opponent disconnect notification
The game screen SHALL notify the player if the opponent disconnects.

#### Scenario: Opponent disconnects mid-game
- **WHEN** the opponent's WebSocket connection drops during a game
- **THEN** a message SHALL be displayed informing the player, and they are returned to the home screen
