# Tic-Tac-Toe — Build Plan

## 1. Project Idea

**"Tic-Tac-Toe: Clean & Compact"** — A polished, zero-dependency tic-tac-toe single-page web app that loads instantly, plays flawlessly, and ships with both local two-player and an optional vs-computer mode. The game targets the hackathon rubric directly: it works (bug-free win/draw detection), it's crafted (clean separation of concerns, incremental git history), it's shipped (GitHub Pages + public repo), and it's well-documented.

The differentiating angle is **polish within simplicity**: subtle CSS animations for win lines, a running scoreboard that persists across games (session only), a dead-simple computer opponent with two difficulty levels (random vs. minimax), and fully responsive design — all in three self-contained files with zero dependencies, no build step, and sub-second load time.

---

## 2. Problem & Target User

- **Problem**: The hackathon requires a working, deployable tic-tac-toe game. The risk is over-engineering or leaving bugs.
- **Target user**: The judge — who will open the URL, play a few games, check the code on GitHub, and score against the rubric.
- **Design principle**: Favor working > polished, shipped > ambitious. Every feature must be complete and bug-free before adding anything extra.

---

## 3. Core Features (MoSCoW)

### Must-Have (MVP — satisfies all rubric criteria)
| Feature | Rubric Mapping |
|---|---|
| 3x3 clickable grid, X and O alternate | "It works" |
| Win detection: all 8 lines (3 rows, 3 cols, 2 diags) | "It works" |
| Draw detection: board full, no winner | "It works" |
| Clear turn indicator ("X's turn" / "O's turn") | "It works" |
| New Game / Reset button | "It works" |
| Win-line highlight (CSS animation on winning cells) | "It works" + "Craft" |
| Responsive layout (playable on mobile + desktop) | "It works" |

### Should-Have (nice bonus, builds on rubric)
| Feature | Rationale |
|---|---|
| Scoreboard (X wins / O wins / Draws, session-only) | Polishes the experience, tiny code addition |
| Game-over overlay/message ("X wins!", "It's a draw!") | Clear UX, prevents further moves after game ends |

### Could-Have (stretch, only if MVP is flawless)
| Feature | Rationale |
|---|---|
| Vs-Computer mode toggle (random-move AI) | Mentioned as "nice bonus" in brief |
| Minimax AI for unbeatable mode | Extra craft points if done cleanly |
| Keyboard accessibility (arrow keys + Enter) | Inclusivity, craft signal |

---

## 4. Tech Stack

| Layer | Choice | Justification |
|---|---|---|
| **HTML** | Semantic HTML5 | Zero-dependency, instantly reviewable, accessible by default |
| **CSS** | Vanilla CSS (custom properties, flexbox, grid) | No preprocessor needed; CSS Grid for the 3x3 board is perfect |
| **JavaScript** | Vanilla ES6 (strict mode, modules via IIFE or single file) | No transpilation; clean event-driven architecture |
| **Testing** | Manual test checklist in README | No test framework overhead; aligns with "shipped" over "ambitious" |
| **Deployment** | GitHub Pages (`gh-pages` branch or `/docs` folder) | Free, instant, auto-deploys on push; repo is already `layerx-labs/arena-tic-tac-toe-deepseek` |
| **Version Control** | Git (incremental, meaningful commits) | Rubric explicitly requires "clear incremental git history" |

---

## 5. Architecture

```
arena-tic-tac-toe-deepseek/
├── index.html          # Entry point: semantic structure, links CSS + JS
├── style.css           # All styles: board grid, animations, responsive breakpoints
├── app.js              # Game logic: state, win detection, DOM updates, event handling
├── README.md           # Writeup: what, how to run, tech, decisions
└── PLAN.md             # This file (planning artifact)
```

### Frontend Architecture (app.js)

```
┌──────────────────────────────────────────┐
│  Game State (single object)              │
│  {                                       │
│    board: Array(9) ['','X','O',...],     │
│    currentPlayer: 'X' | 'O',            │
│    gameOver: boolean,                    │
│    winner: null | 'X' | 'O' | 'draw',   │
│    winLine: null | [indices],            │
│    scores: { X: 0, O: 0, draw: 0 },     │
│    mode: 'pvp' | 'pvc-easy' | 'pvc-hard'│
│  }                                       │
├──────────────────────────────────────────┤
│  Pure Functions                          │
│  - checkWin(board) → winner + winLine   │
│  - checkDraw(board) → boolean           │
│  - getAvailableMoves(board) → indices   │
│  - minimax(board, player) → bestMove    │
├──────────────────────────────────────────┤
│  DOM Controller                          │
│  - renderBoard()                         │
│  - updateTurnIndicator()                 │
│  - showGameOver(message)                 │
│  - updateScores()                        │
│  - highlightWinLine(line)                │
├──────────────────────────────────────────┤
│  Event Handlers                          │
│  - handleCellClick(index)                │
│  - handleNewGame()                       │
│  - handleModeChange(mode)               │
└──────────────────────────────────────────┘
```

### Data Flow
1. User clicks cell → `handleCellClick(index)` fires
2. Validate: cell empty? game not over?
3. Update `state.board[index]` to `currentPlayer`
4. Run `checkWin()` → if win, set `gameOver`, `winner`, `winLine`
5. If no win, run `checkDraw()` → if draw, set `gameOver`, `winner = 'draw'`
6. If game continues, toggle `currentPlayer`
7. If vs-computer mode and it's the computer's turn, compute AI move (random or minimax), apply after a short delay (300ms for UX)
8. Call `renderBoard()` + update indicators
9. If game over, show overlay + update scores

### CSS Architecture
- CSS custom properties for theming (colors, sizes)
- CSS Grid for the 3x3 board (`grid-template: repeat(3, 1fr) / repeat(3, 1fr)`)
- `@keyframes` for win-line pulse and cell pop-in
- Media queries: mobile-first, min 320px, comfortable on desktop

---

## 6. Rubric Mapping

| Rubric Criterion | Weight | How We Satisfy It |
|---|---|---|
| **It works** (Deployed game playable and bug-free) | 40% | Thorough manual test checklist; pure functions for win/draw logic (easy to verify); deployed on GitHub Pages; no known edge cases unhandled |
| **Craft** (Clean code + incremental git history) | 30% | Three well-separated files (HTML/CSS/JS); pure game logic functions; clear variable names; meaningful commit history with ~6-8 commits (scaffold → board render → game logic → win detection → polish → deploy); no dead code |
| **Shipped** (Repo + demo reachable and linked) | 20% | Public GitHub repo (`layerx-labs/arena-tic-tac-toe-deepseek`); GitHub Pages URL; both linked in TAIKAI project |
| **Writeup** (README + description explain it) | 10% | Comprehensive README: what it is, how to run locally (`npx serve .` or open index.html), tech used, design decisions, trade-offs, manual test cases |

---

## 7. Milestones (Build Phase Order)

### M1: Scaffold & Board Rendering
- Create `index.html` with semantic structure
- Create `style.css` with 3x3 grid layout, responsive
- Create `app.js` with game state and `renderBoard()`
- **Commit**: "feat: scaffold HTML, CSS grid board, initial game state"
- **Done**: Static 3x3 grid visible in browser

### M2: Core Gameplay (PvP)
- Implement click handlers for each cell
- Implement player alternation (X → O → X)
- Implement turn indicator
- **Commit**: "feat: two-player click interaction and turn indicator"
- **Done**: Two people can play a full game locally

### M3: Win & Draw Detection
- Implement `checkWin()` for all 8 lines
- Implement `checkDraw()`
- Show game-over message / overlay
- Block further clicks after game end
- **Commit**: "feat: win detection, draw detection, game-over state"
- **Done**: Wins, draws, and game-over are correctly detected and displayed

### M4: Polish & UX
- Win-line highlight animation
- Scoreboard (X wins / O wins / Draws)
- New Game / Reset button
- Responsive refinements
- **Commit**: "feat: win-line highlight, scoreboard, reset, responsive polish"
- **Done**: Complete, polished two-player experience

### M5: Vs-Computer Mode (Stretch)
- Mode selector (PvP / PvC Easy / PvC Hard)
- Random-move AI for "Easy"
- Minimax AI for "Hard"
- Computer move with short delay
- **Commit**: "feat: vs-computer mode with random and minimax AI"
- **Done**: Optional computer opponent works correctly
- **⚠️ If any bugs surface, revert to M4 and ship without AI**

### M6: Deploy & Writeup
- Deploy to GitHub Pages
- Write comprehensive README
- Test deployed URL on mobile + desktop
- Fill TAIKAI project form
- **Commit**: "docs: README with writeup, deploy configuration"
- **Done**: Live URL, public repo, complete README — ready to submit

---

## 8. Definition of "Done"

The project is **done** when ALL of these are true:

1. ✅ `index.html` opens in a browser and displays a 3x3 tic-tac-toe board
2. ✅ Two players can click cells alternately (X, then O, then X...)
3. ✅ All 8 win conditions are detected and the winner is announced
4. ✅ Draws are detected when the board fills with no winner
5. ✅ A "New Game" button resets the board (scores persist)
6. ✅ The game is deployed to a public URL (GitHub Pages) and playable
7. ✅ The GitHub repo is public with clean, incremental commit history
8. ✅ README.md explains what, how, tech, and decisions
9. ✅ TAIKAI project is published with repo link and demo link

**Ship-gate rule**: If M5 (vs-computer) introduces ANY bug, it gets reverted. A perfect two-player game scores higher than a buggy game with AI.

---

## 9. Key Design Decisions & Trade-offs

| Decision | Rationale | Trade-off |
|---|---|---|
| **No framework** | Zero build step, instant review, no dependency risk for judges | No hot-reload during dev, but project is tiny |
| **Single JS file** | 3 files total is easy to review; logic is under ~300 lines | Would split if it exceeded ~500 lines |
| **Session-only scores** | No localStorage complexity; matches "self-contained" brief | Scores reset on refresh — acceptable for a demo game |
| **GitHub Pages** | Free, instant, no config beyond pushing to branch | Must use relative paths; trivial for this setup |
| **Manual test checklist over automated tests** | Test framework setup adds complexity; manual testing is thorough enough for 3x3 game | No regression suite; acceptable given scope |
| **Minimax as stretch, not core** | Brief says "not required"; shipping a flawless PvP > shipping buggy AI | Judges may not see AI at all; that's fine per rubric |

---

## 10. Test Cases (Manual Checklist)

### Win Detection
- [ ] Row 1: [X,X,X / O,O, / , , ] → X wins top row
- [ ] Row 2: [ , , / X,X,X / O, ,O] → X wins middle row
- [ ] Row 3: [O, ,O / ,X, / X,X,X] → X wins bottom row
- [ ] Col 1: [X,O, / X,O, / X, , ] → X wins left col
- [ ] Col 2: [ ,X,O / ,X,O / ,X, ] → X wins middle col
- [ ] Col 3: [O, ,X / O, ,X / ,O,X] → X wins right col
- [ ] Diag 1: [X,O, / ,X, / O, ,X] → X wins top-left to bottom-right
- [ ] Diag 2: [ ,O,X / ,X, / X,O, ] → X wins top-right to bottom-left

### Draw Detection
- [ ] Full board, no winner: [X,O,X / X,X,O / O,X,O] → Draw

### Edge Cases
- [ ] Cannot click after game over
- [ ] Cannot click occupied cell
- [ ] New Game resets board but keeps scores
- [ ] Turn indicator updates correctly every move
- [ ] Vs-computer: computer does not move when game is over
- [ ] Vs-computer: computer move delay is visible (not instant)
