## Why

The "The Neon Kinetic" branding text appears in the top-left corner of both the home screen and game screen. This branding is unnecessary for the game and should be removed for a cleaner UI.

## What Changes

- Remove the "The Neon Kinetic" branding text from the home screen and game screen
- Update the page title to remove the branding reference
- Remove the `.branding` CSS class (no longer used)

## Capabilities

### New Capabilities
_(none)_

### Modified Capabilities
- `home-screen`: Remove branding header requirement
- `game-screen`: Remove branding header requirement

## Impact

- `public/index.html` — Remove two branding divs and update page title
- `public/styles.css` — Remove unused `.branding` class
