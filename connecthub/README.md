# ConnectHub
React, Bootstrap and JavaScript frontend demonstration.

## Run
Open this folder in VS Code. In the terminal run `npm.cmd install` and `npm.cmd run dev` on Windows PowerShell (or `npm install` and `npm run dev` in Command Prompt). Open the local URL printed by Vite.

## Recommendation logic
10 points per mutual friend, 5 per common interest, 3 for matching location, 2 for matching profession. Sample users are in src/data/users.js. Scores are points, not percentages.

All data is local to one browser. Registration and login are simulations, not secure authentication; no passwords are collected. Requests do not reach other users. Sample mutual-friend relationships are fixed. Clear the connecthub-prefixed local storage entries to reset the demo.
