## ADDED Requirements

### Requirement: Branding header
The home screen SHALL display "The Neon Kinetic" branding in the top-left corner.

### Requirement: Game title
The home screen SHALL display the game title "TIC TAC TOE" prominently centered, with a tagline: "Enter the digital arena. Claim your legacy in the world's most kinetic game."

### Requirement: Player handle input
The home screen SHALL display a "PLAYER IDENTITY" section with a text input labeled "Enter your handle..." where the player enters their display handle.

#### Scenario: Player enters a handle
- **WHEN** the player types a handle into the input field
- **THEN** the handle is stored locally for use when joining a room

#### Scenario: Empty handle rejected
- **WHEN** the player attempts to join without entering a handle
- **THEN** the system SHALL prevent joining and display a validation message

### Requirement: Join room button
The home screen SHALL display a "JOIN OPEN ROOM" button with a bolt/lightning icon that connects the player to an available room.

#### Scenario: Player clicks Join Open Room
- **WHEN** the player clicks the "JOIN OPEN ROOM" button with a valid handle entered
- **THEN** the system SHALL send the player's handle to the server and request to join an open room

### Requirement: Waiting state
The home screen SHALL show a waiting indicator after the player clicks Join Open Room and before a match is found.

#### Scenario: Player is waiting for opponent
- **WHEN** the player has joined a room but no opponent has joined yet
- **THEN** the system SHALL display a waiting message (e.g., "Waiting for opponent...")

### Requirement: Navigation to game screen
The home screen SHALL transition to the game screen when a match begins.

#### Scenario: Match starts
- **WHEN** two players are in the same room and the server signals the game to start
- **THEN** the home screen is hidden and the game screen is displayed
