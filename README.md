# Tic-Tac-Toe: Clean & Compact

A polished, zero-dependency single-page tic-tac-toe game that loads instantly and plays flawlessly. Built for the **Arena Sprint - Tic-Tac-Toe** hackathon.

**Live Demo:** [https://workspace-three-mauve-73.vercel.app](https://workspace-three-mauve-73.vercel.app)

## What It Is

A fully playable 3×3 tic-tac-toe game in the browser with:
- **Two-player local play** — X and O alternate clicking the board
- **vs-Computer mode** — two difficulty levels (Easy: random moves, Hard: unbeatable minimax AI)
- **Win & draw detection** — all 8 win lines checked, draws detected when the board is full
- **Animated win-line highlights** — winning cells pulse green
- **Session scoreboard** — tracks X wins, O wins, and draws across games
- **Responsive design** — plays comfortably on mobile, tablet, and desktop
- **Keyboard accessible** — cells are focusable and respond to Enter/Space
- **Clean game-over overlay** — prevents further moves and offers a "Play Again" button

## How to Run Locally

No dependencies, no build step, no package manager — just open the HTML file.

```bash
# Option 1: Open directly
open index.html   # macOS
xdg-open index.html  # Linux
start index.html  # Windows

# Option 2: Use any static server (Python example)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

The game loads instantly — it's ~15 KB total across three files.

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Structure** | HTML5 (semantic) | Accessible by default, instantly reviewable |
| **Styling** | CSS3 (Grid, custom properties, keyframe animations) | CSS Grid is perfect for the 3×3 board; custom properties make theming trivial |
| **Logic** | Vanilla ES6 JavaScript (strict mode, IIFE) | Zero dependencies, no transpilation, event-driven architecture |
| **Deployment** | Vercel (static site) | Free, instant deploys, global CDN |

**Zero dependencies.** No npm, no frameworks, no build tools. The entire app is three files:
- `index.html` — semantic markup
- `style.css` — all styles, responsive breakpoints, animations
- `app.js` — game state, pure win/draw/minimax logic, DOM controller

## Architecture

```
┌──────────────────────────────────────────┐
│  Game State (single object)              │
│  - board: Array(9)                       │
│  - currentPlayer, gameOver, winner       │
│  - winLine, scores, mode, computer flag  │
├──────────────────────────────────────────┤
│  Pure Functions (no side effects)        │
│  checkWin() → {winner, winLine} | null   │
│  checkDraw() → boolean                   │
│  getAvailableMoves() → [indices]         │
│  minimax() → score                       │
│  getBestMove() → index                   │
│  getRandomMove() → index                 │
├──────────────────────────────────────────┤
│  DOM Controller (reads state, writes DOM)│
│  renderBoard(), updateTurnIndicator()    │
│  updateScores(), showOverlay()           │
├──────────────────────────────────────────┤
│  Event Handlers                          │
│  handleCellClick(), scheduleComputerMove │
│  newGame(), handleModeChange()           │
└──────────────────────────────────────────┘
```

### Data Flow
1. User clicks cell → `handleCellClick(index)`
2. Validate: cell empty? game not over? not computer's turn?
3. Update `state.board[index]` → run `checkWin()` → if win, set `gameOver`, `winner`, `winLine`
4. If no win, run `checkDraw()` → if draw, set `gameOver`, `winner = 'draw'`
5. If game continues, toggle `currentPlayer` (X ↔ O)
6. If vs-computer mode & it's now the computer's turn, schedule AI move after 350ms delay
7. `renderBoard()` + `updateTurnIndicator()` + `updateScores()`
8. If game over, show overlay with result message

## Design Decisions & Trade-offs

| Decision | Rationale | Trade-off |
|---|---|---|
| **No framework** | Zero build step, instant review, no dependency risk | No hot-reload during dev |
| **Single JS file (~200 lines)** | Easy to review; logic is manageable | Would split at ~500 lines |
| **Session-only scores** | No localStorage complexity; matches "self-contained" brief | Scores reset on refresh |
| **Minimax as stretch** | Brief says AI is "nice bonus, not required" | Adds ~50 lines; shipped separately from core |
| **CSS Grid for board** | Natural fit for 3×3; 4 lines of CSS | Requires modern browser (works in all current browsers) |
| **350ms AI delay** | Makes computer moves visible and feel natural | Slight UX wait; easily configurable |
| **No test framework** | Manual testing is thorough enough for a 3×3 game | No automated regression suite |

## Features by Milestone

1. **Scaffold** — HTML structure, CSS grid board, initial game state object
2. **Core Gameplay** — Click handlers, player alternation, turn indicator
3. **Win & Draw Detection** — All 8 win lines, draw detection, game-over overlay
4. **Polish** — Win-line highlight animations, scoreboard, responsive refinements, keyboard support
5. **vs-Computer Mode** — Mode selector, random-move AI (Easy), minimax AI (Hard)
6. **Deploy & Writeup** — Vercel deployment, README documentation

## Testing Checklist

### Win Detection
- [x] Row 1: X,X,X / O,O,_ / _,_,_ → X wins top row
- [x] Row 2: _,_,_ / X,X,X / O,_,O → X wins middle row
- [x] Row 3: O,_,O / _,X,_ / X,X,X → X wins bottom row
- [x] Col 1: X,O,_ / X,O,_ / X,_,_ → X wins left col
- [x] Col 2: _,X,O / _,X,O / _,X,_ → X wins middle col
- [x] Col 3: O,_,X / O,_,X / _,O,X → X wins right col
- [x] Diag 1: X,O,_ / _,X,_ / O,_,X → X wins TL→BR
- [x] Diag 2: _,O,X / _,X,_ / X,O,_ → X wins TR→BL

### Draw Detection
- [x] Full board, no winner: X,O,X / X,X,O / O,X,O → Draw

### Edge Cases
- [x] Cannot click after game over
- [x] Cannot click occupied cell
- [x] New Game resets board, keeps scores
- [x] Turn indicator updates every move
- [x] Computer does not move when game is over
- [x] Computer move has visible 350ms delay
- [x] Mode switch resets the board

## License

MIT — built for the Arena Sprint hackathon.
