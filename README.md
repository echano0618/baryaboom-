# Barya Boom!

A Filipino community-inspired idle business tycoon spanning **Luzon**, **Visayas**, **Mindanao**, and rotating **Fiestas**.

## Project Structure
- `index.html` — Main game shell, HUD, modals, and Guided Tour overlay
- `styles.css` — Theme styles, responsive grid layouts, and island theming
- `game.js` — Simulation loop, economy, prestige tree, stickers, Diskarte Rank, audio engine, and save system
- `assets/` — Extracted portrait island backgrounds (`bg_luzon.jpg`, `bg_visayas.jpg`, `bg_mindanao.jpg`) and player avatar (`maleavatar.jpg`)
- `manifest.json` — Starter PWA manifest for mobile installation
- `docs/barya-boom-design-report.html` — Game design report

## Run Locally
Because the game uses modular files and local assets, serve the folder over HTTP (or open `index.html` directly):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Core Systems Included
- **Multi-Island Progression:** Luzon (starter), Visayas (₱5M Luzon Lifetime + Diskarte Lv 5), Mindanao (₱50M Visayas Lifetime + 10 Total Shares + Diskarte Lv 15), and rotating Festivals (Diskarte Lv 5)
- **Diskarte Rank (Lv 1–100):** Global XP bar with title upgrades every 10 levels (+5% global profit per level)
- **Kultura Sticker Album:** 100 unique stickers across 10 Filipino sets with weighted Balikbayan Boxes and a single-row icon filter bar
- **Puhunan Tree:** Rebalanced long-term prestige divisors, business milestones up to 5,000, All-Business multipliers, and 10 permanent Share-spending upgrades
- **Global Trade Hub:** Mindanao export shipments (250+ units, 5–30 min trips), credit speed bonus, 1-hour cash warps, instant boxes, and permanent +25% Global Export Charters
- **Interactive Guided Tour:** 9-step spotlight tutorial with ₱500 Starter Bonus (replayable from Settings)
- **Synthesized Web Audio:** Island-themed procedural background music and SFX (zero external audio files)
