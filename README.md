# VinylKit — Your Records, Spinning Beautifully

One calm place for the whole vinyl ritual: time a side before you press it, keep your shelf honest, check the platter speed with a phone timer, and know exactly how many hours your stylus has left.

**Live:** https://abhiramunni.github.io/vinylkit/

## What it does
- **The deck** — a spinning record with tonearm, side timer with progress, 33⅓ / 45 speed toggle, and one-tap play logging that updates play counts and stylus hours.
- **Side planner** — add track lengths (m:ss) and get a mastering-style verdict: roomy under 18 min, sweet spot 18–22, tight to 26, too long past that.
- **The shelf** — every record with artist, year, genre, condition, price paid, play count and last-cleaned date; genre filters, cleaning-due warnings after 30 days, add/remove, copyable summary.
- **Setup bench** — platter speed check from counted turns over timed seconds (100 turns in 180 s = exactly 33⅓), plus tracking-force guidance per cartridge type with matching anti-skate.
- **Care & the stylus clock** — hours used against a typical 1,000-hour diamond life, replacement-window warning from 800 hours, recent-play log, and a seven-step every-play ritual that resets daily.
- **Guides** — six plain-words explainers: side length, speeds, cleaning, grading, storage, stylus replacement.

## The maths
- Side length is the sum of track lengths; verdict bands at 18 / 22 / 26 minutes.
- True speed: `RPM = turns × 60 ÷ seconds`, deviation shown against 33⅓, 45 or 78.
- Stylus hours = starting hours you enter + every logged side; percentage of 1,000 hours, sides remaining at roughly 20 minutes a side.
- Shelf ledger: total and average price paid, oldest record, most played, cleaning due.

Worked example: tracks of 4:32 + 5:10 + 3:48 + 6:05 make a 19:35 side — right in the sweet spot. Logging it adds 20 minutes to the stylus clock.

## Tech
One self-contained `index.html` (plus two photos), no backend, no signup. State lives in `localStorage` (`vinylkit_v1`) on your device only. Cinematic spinning-disc intro with tap-to-skip (quick on return visits) and a 3-step coach. Warm editorial palette — ivory paper, espresso ink, bronze and terracotta — with Fraunces + Inter and Ken Burns photography.

## QA
68/68 headless jsdom assertions (`qa-test.js`), `node --check` clean, zero uncaught JS errors, no pictographic emoji. Seed totals, side maths, RPM and stylus figures hand-verified.

## Licence
MIT — see `LICENSE`.
