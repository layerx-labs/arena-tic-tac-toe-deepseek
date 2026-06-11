/* ── Tic-Tac-Toe: Clean & Compact — app.js ── */
(function () {
  "use strict";

  /* ── Constants ── */
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6]              // diags
  ];

  const MARKS = Object.freeze({ X: "X", O: "O" });

  /* ── State ── */
  const state = {
    board: Array(9).fill(null),
    currentPlayer: MARKS.X,
    gameOver: false,
    winner: null,      // null | 'X' | 'O' | 'draw'
    winLine: null,     // null | [idx, idx, idx]
    scores: { X: 0, O: 0, draw: 0 },
    mode: "pvp",       // 'pvp' | 'pvc-easy' | 'pvc-hard'
    computerThinking: false
  };

  /* ── DOM refs ── */
  const R = {};
  function cacheDom() {
    R.board = document.getElementById("board");
    R.turnText = document.getElementById("turn-text");
    R.overlay = document.getElementById("overlay");
    R.overlayMessage = document.getElementById("overlay-message");
    R.scoreX = document.querySelector("#score-x .value");
    R.scoreO = document.querySelector("#score-o .value");
    R.scoreDraw = document.querySelector("#score-draw .value");
    R.btnNewGame = document.getElementById("btn-new-game");
    R.btnPlayAgain = document.getElementById("btn-play-again");
    R.modeSelect = document.getElementById("mode-select");
  }

  /* ── Pure: checkWin ── */
  function checkWin(board) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        return { winner: board[a], winLine: line };
      }
    }
    return null;
  }

  /* ── Pure: checkDraw ── */
  function checkDraw(board) {
    return board.every(function (cell) { return cell !== null; });
  }

  /* ── Pure: getAvailableMoves ── */
  function getAvailableMoves(board) {
    var moves = [];
    for (var i = 0; i < 9; i++) {
      if (board[i] === null) moves.push(i);
    }
    return moves;
  }

  /* ── Pure: minimax ── */
  function minimax(board, player, isMaximizing) {
    var winResult = checkWin(board);
    if (winResult) {
      return winResult.winner === player ? 10 : -10;
    }
    if (checkDraw(board)) return 0;

    var available = getAvailableMoves(board);
    if (isMaximizing) {
      var best = -Infinity;
      for (var i = 0; i < available.length; i++) {
        var idx = available[i];
        board[idx] = player;
        var score = minimax(board, player, false);
        board[idx] = null;
        if (score > best) best = score;
      }
      return best;
    } else {
      var other = player === MARKS.X ? MARKS.O : MARKS.X;
      var best2 = Infinity;
      for (var j = 0; j < available.length; j++) {
        var idx2 = available[j];
        board[idx2] = other;
        var score2 = minimax(board, player, true);
        board[idx2] = null;
        if (score2 < best2) best2 = score2;
      }
      return best2;
    }
  }

  /* ── Pure: getBestMove ── */
  function getBestMove(board, player) {
    var available = getAvailableMoves(board);
    var bestScore = -Infinity;
    var bestMove = available[0];

    for (var i = 0; i < available.length; i++) {
      var idx = available[i];
      board[idx] = player;
      var score = minimax(board, player, false);
      board[idx] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = idx;
      }
    }
    return bestMove;
  }

  /* ── Pure: random move ── */
  function getRandomMove(board) {
    var moves = getAvailableMoves(board);
    return moves[Math.floor(Math.random() * moves.length)];
  }

  /* ── AI move resolver ── */
  function getComputerMove() {
    var boardCopy = state.board.slice();
    if (state.mode === "pvc-hard") {
      return getBestMove(boardCopy, state.currentPlayer);
    }
    return getRandomMove(boardCopy);
  }

  /* ── Render ── */
  function renderBoard() {
    R.board.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var cell = document.createElement("div");
      cell.className = "cell";
      cell.setAttribute("role", "button");
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("aria-label", "Cell " + (i + 1));
      cell.dataset.index = i;

      if (state.board[i]) {
        cell.classList.add("taken");
        cell.dataset.player = state.board[i];
        cell.textContent = state.board[i];
      }

      if (state.winLine && state.winLine.indexOf(i) !== -1) {
        cell.classList.add("winning");
      }

      if (state.gameOver) {
        R.board.classList.add("game-over");
      } else {
        R.board.classList.remove("game-over");
      }

      cell.addEventListener("click", function () { handleCellClick(i); });
      cell.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCellClick(i);
        }
      });

      R.board.appendChild(cell);
    }
  }

  function updateTurnIndicator() {
    if (state.gameOver) {
      if (state.winner === "draw") {
        R.turnText.textContent = "It's a draw!";
      } else {
        R.turnText.innerHTML = "<span class=\"marker marker-" + state.winner.toLowerCase() + "\">" + state.winner + "</span> wins!";
      }
    } else {
      R.turnText.innerHTML = "<span class=\"marker marker-" + state.currentPlayer.toLowerCase() + "\">" + state.currentPlayer + "</span>'s turn";
    }
  }

  function updateScores() {
    R.scoreX.textContent = state.scores.X;
    R.scoreO.textContent = state.scores.O;
    R.scoreDraw.textContent = state.scores.draw;
  }

  function showOverlay(msg) {
    R.overlayMessage.textContent = msg;
    R.overlay.classList.remove("hidden");
    R.overlay.setAttribute("aria-hidden", "false");
  }

  function hideOverlay() {
    R.overlay.classList.add("hidden");
    R.overlay.setAttribute("aria-hidden", "true");
  }

  /* ── Game Flow ── */
  function applyMove(index) {
    state.board[index] = state.currentPlayer;
    var winResult = checkWin(state.board);

    if (winResult) {
      state.gameOver = true;
      state.winner = winResult.winner;
      state.winLine = winResult.winLine;
      state.scores[state.winner]++;
    } else if (checkDraw(state.board)) {
      state.gameOver = true;
      state.winner = "draw";
      state.scores.draw++;
    } else {
      state.currentPlayer = state.currentPlayer === MARKS.X ? MARKS.O : MARKS.X;
    }

    renderBoard();
    updateTurnIndicator();
    updateScores();

    if (state.gameOver) {
      var msg = state.winner === "draw" ? "It's a draw!" : state.winner + " wins!";
      showOverlay(msg);
    }
  }

  function handleCellClick(index) {
    if (state.gameOver) return;
    if (state.computerThinking) return;
    if (state.currentPlayer === MARKS.O && state.mode !== "pvp") return;

    if (state.board[index] !== null) return;

    applyMove(index);

    if (!state.gameOver && state.mode !== "pvp") {
      scheduleComputerMove();
    }
  }

  function scheduleComputerMove() {
    state.computerThinking = true;
    setTimeout(function () {
      if (state.gameOver) {
        state.computerThinking = false;
        return;
      }
      var move = getComputerMove();
      applyMove(move);
      state.computerThinking = false;
    }, 350);
  }

  /* ── Reset ── */
  function resetBoard() {
    state.board = Array(9).fill(null);
    state.currentPlayer = MARKS.X;
    state.gameOver = false;
    state.winner = null;
    state.winLine = null;
    state.computerThinking = false;
    hideOverlay();
    renderBoard();
    updateTurnIndicator();
  }

  function newGame() {
    resetBoard();
  }

  /* ── Mode Change ── */
  function handleModeChange() {
    state.mode = R.modeSelect.value;
    resetBoard();
  }

  /* ── Init ── */
  function init() {
    cacheDom();
    renderBoard();
    updateTurnIndicator();
    updateScores();

    R.btnNewGame.addEventListener("click", newGame);
    R.btnPlayAgain.addEventListener("click", newGame);
    R.modeSelect.addEventListener("change", handleModeChange);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
