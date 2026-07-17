import { useState, useEffect } from 'react';
import { RefreshCw, Bomb } from 'lucide-react';

interface Cell {
  x: number;
  y: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export const MinesweeperApp = () => {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [mineCount, setMineCount] = useState(10);
  const [flagCount, setFlagCount] = useState(0);

  const rows = 9;
  const cols = 9;

  useEffect(() => {
    resetBoard();
  }, []);

  const resetBoard = () => {
    // Generate empty board
    let newBoard: Cell[][] = Array.from({ length: rows }, (_, y) =>
      Array.from({ length: cols }, (_, x) => ({
        x, y, isMine: false, isRevealed: false, isFlagged: false, neighborMines: 0
      }))
    );

    // Place mines randomly
    let placed = 0;
    while (placed < mineCount) {
      const rx = Math.floor(Math.random() * cols);
      const ry = Math.floor(Math.random() * rows);
      if (!newBoard[ry][rx].isMine) {
        newBoard[ry][rx].isMine = true;
        placed++;
      }
    }

    // Calculate neighbors
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (newBoard[y][x].isMine) continue;
        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy;
            const nx = x + dx;
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && newBoard[ny][nx].isMine) {
              count++;
            }
          }
        }
        newBoard[y][x].neighborMines = count;
      }
    }

    setBoard(newBoard);
    setGameOver(false);
    setGameWon(false);
    setFlagCount(0);
  };

  const reveal = (x: number, y: number) => {
    if (gameOver || gameWon || board[y][x].isRevealed || board[y][x].isFlagged) return;

    let newBoard = [...board.map(row => [...row])];
    
    if (newBoard[y][x].isMine) {
      // Game Over: reveal all mines
      newBoard.forEach(row => row.forEach(cell => {
        if (cell.isMine) cell.isRevealed = true;
      }));
      setBoard(newBoard);
      setGameOver(true);
      return;
    }

    const revealCell = (cx: number, cy: number) => {
      if (newBoard[cy][cx].isRevealed || newBoard[cy][cx].isFlagged) return;
      newBoard[cy][cx].isRevealed = true;

      if (newBoard[cy][cx].neighborMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = cy + dy;
            const nx = cx + dx;
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
              revealCell(nx, ny);
            }
          }
        }
      }
    };

    revealCell(x, y);

    // Check Win
    let cellsLeft = 0;
    newBoard.forEach(row => row.forEach(cell => {
      if (!cell.isMine && !cell.isRevealed) cellsLeft++;
    }));

    setBoard(newBoard);
    if (cellsLeft === 0) {
      setGameWon(true);
    }
  };

  const toggleFlag = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault();
    if (gameOver || gameWon || board[y][x].isRevealed) return;

    let newBoard = [...board.map(row => [...row])];
    const cell = newBoard[y][x];
    cell.isFlagged = !cell.isFlagged;
    
    setBoard(newBoard);
    setFlagCount(p => p + (cell.isFlagged ? 1 : -1));
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-[#1e1e24] text-white">
      {/* Game Header */}
      <div className="flex justify-between items-center w-[270px] mb-4 bg-[#121214] p-3 rounded-xl border border-white/5 shadow-inner select-none">
        <div className="text-[14px] font-mono text-[#FF453A] font-bold tracking-wider">
          💣 {String(mineCount - flagCount).padStart(3, '0')}
        </div>
        <button
          onClick={resetBoard}
          className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer text-white"
        >
          {gameOver ? '😵' : gameWon ? '😎' : '🙂'}
        </button>
        <button
          onClick={resetBoard}
          className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer text-white/70 hover:text-white"
        >
          <RefreshCw size={13} />
        </button>
      </div>

      {/* Grid */}
      <div className="bg-[#121214] p-2.5 rounded-2xl border border-white/5 shadow-xl select-none">
        <div className="grid grid-cols-9 gap-1">
          {board.map((row, y) =>
            row.map((cell, x) => (
              <button
                key={`${x}-${y}`}
                onClick={() => reveal(x, y)}
                onContextMenu={e => toggleFlag(e, x, y)}
                className={`w-[27px] h-[27px] rounded-[5px] flex items-center justify-center text-[12px] font-bold transition-all cursor-pointer ${
                  cell.isRevealed
                    ? cell.isMine
                      ? 'bg-[#FF453A]'
                      : 'bg-white/5 text-white/50 border border-transparent'
                    : 'bg-white/10 hover:bg-white/15 border border-white/5 hover:scale-105 active:scale-95'
                }`}
              >
                {cell.isRevealed ? (
                  cell.isMine ? (
                    <Bomb size={12} className="text-white fill-white" />
                  ) : (
                    cell.neighborMines > 0 ? cell.neighborMines : ''
                  )
                ) : (
                  cell.isFlagged ? '🚩' : ''
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Info footer */}
      <div className="text-[10px] text-white/40 mt-3 font-semibold">
        Left-click to reveal · Right-click to flag
      </div>
    </div>
  );
};
