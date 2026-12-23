# Contributing

VinylKit is a single self-contained `index.html` plus two photos. To work on it:

1. Open `index.html` in a browser — no build step.
2. Keep everything in the one file; state stays in localStorage under `vinylkit_v1`.
3. Run the QA suite before publishing: `node qa-test.js` (expects jsdom from the sibling sundown app in this workspace) and `node --check` on the extracted script.
4. No pictographic emoji, no lorem ipsum, escape all user text before inserting it into the DOM.
