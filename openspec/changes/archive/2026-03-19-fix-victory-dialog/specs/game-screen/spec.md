## MODIFIED Requirements

### Requirement: Victory dialog
After a win, the game screen SHALL show a glassmorphic modal dialog with content appropriate to whether the player won or lost.

#### Scenario: Winner sees victory modal
- **WHEN** a player wins a round (by completing a line or opponent resigning)
- **THEN** a modal SHALL appear with: a trophy icon in `tertiary` color, "VICTORY!" heading, congratulatory flavor text, a "Play Another Match" primary button, and an "Exit to Home" secondary button

#### Scenario: Loser sees defeat modal
- **WHEN** a player loses a round (opponent completes a line or this player resigned)
- **THEN** a modal SHALL appear with: a defeat icon in `error` color, "DEFEAT" heading, encouraging flavor text (e.g., "Would you like to challenge them again?"), a "Play Another Match" primary button, and an "Exit to Home" secondary button

#### Scenario: Resignation defeat
- **WHEN** a player resigns during an active game
- **THEN** the resigning player SHALL see the defeat dialog and the opponent SHALL see the victory dialog
