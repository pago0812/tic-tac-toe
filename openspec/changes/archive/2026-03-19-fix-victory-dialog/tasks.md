## 1. Update Victory Dialog to Support Win/Loss States

- [x] 1.1 In `public/index.html`, add `id` attributes to the victory dialog heading and icon so they can be updated dynamically from JS
- [x] 1.2 In `public/styles.css`, add a `.defeat-icon` style using the `error` color (`#ff6e84`) for the defeat state icon
- [x] 1.3 In `public/app.js`, update the `game-over` handler to dynamically set the dialog heading to "VICTORY!" or "DEFEAT", the icon to trophy or `sentiment_dissatisfied`, and the icon color class based on `isWinner`
- [x] 1.4 Verify resignation shows defeat dialog for the resigning player and victory for the opponent
