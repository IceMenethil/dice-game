# 🎲 Dice Game

A simple browser dice game built with **TypeScript**, **Next.js (App Router)**, and **Material UI**.

Guess whether the roll will be **Under** or **Over** a chosen threshold, hit **PLAY**, and see if you win. The last 10 rounds are kept in a history table.

## Demo

| Element                                        | Preview                                  |
| ---------------------------------------------- | ---------------------------------------- |
| Result banner, roll display, controls, history | ![Dice Game Screenshot](public/game.png) |

## Features

- Pick a threshold value (0–100) using a slider
- Choose **Under** or **Over** as your winning condition
- Click **PLAY** to roll a random number (1–100)
- Instant win/lose feedback with a colored banner
- Game history table (last 10 rounds), with color-coded results

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Material UI](https://mui.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/IceMenethil/dice-game.git
cd dice-game
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```
dice-game/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── theme.tsx
├── components/
│   ├── TopBar.tsx
│   ├── RollDisplay.tsx
│   ├── GameControls.tsx
│   ├── GameResultBanner.tsx
│   └── GameHistory.tsx
├── hooks/
│   └── useDiceGame.ts
├── types/
    └── dice.ts

```

## Game Logic

- The roll is a random integer between 1 and 100.
- **Under**: you win if the roll is less than the threshold.
- **Over**: you win if the roll is greater than the threshold.
- History keeps the last **10** results, most recent first.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm start`     | Run production build     |
| `npm run lint`  | Run ESLint               |

## Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` – new feature
- `fix:` – bug fix
- `chore:` – tooling/config changes

## License

MIT
