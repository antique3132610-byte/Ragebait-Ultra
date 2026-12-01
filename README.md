# Ragebait-Ultra

A deliberately mischievous browser mini-game collection. Ten levels, ten different flavours of chaos.

## Play locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Choose **ENTER THE CHAOS**, then select any level.

No build step, package installation, account, or server is required.

## The ten levels

1. **The Shy Button** — chase the real button while decoys multiply.
2. **The Flag That Hates You** — drag a slippery flag into a goal that occasionally gets a decoy.
3. **Loading Bar from Hell** — maintain a click rhythm while the progress bar invents new delays.
4. **Liar Signs** — choose doors using signs that are usually lying.
5. **Control Chaos Runner** — dodge falling blocks, collect shields, and survive control reversals.
6. **Gaslight Quiz** — answer familiar questions while the feedback occasionally messes with you.
7. **Do Not Click** — follow rapidly changing instructions at your own risk.
8. **The Pixel Gauntlet** — guide a tiny player through moving gates.
9. **Autocorrect Apocalypse** — type target words while autocorrect interferes.
10. **The Rage Throne** — a five-phase boss encounter inspired by the earlier levels.

## Controls

- Mouse or touch: interact with buttons, drag the flag, and steer canvas levels.
- Keyboard: arrow keys or A/D for movement in supported levels; Enter/Space for the Liar Signs level.
- The runner and Pixel Gauntlet support touch/pointer movement.

## Records and privacy

Best survival times are stored in the browser's local storage on the device. The game does not need an account or send gameplay records to a server.

## Intentional ragebait

The fake **Start the game** button and misleading lobby button are deliberate jokes. They are not broken links or accidental UI bugs. The 71-second exit delay is also part of the original challenge design.

## Files

- `index.html` — landing page
- `levels.html` — level selection
- `level.html` — game engine and level implementations
- `common.js` — level metadata and local record helpers
- `style.css` — shared theme and button styles
