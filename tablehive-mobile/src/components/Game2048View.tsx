import React, { useState, useEffect, useCallback } from 'react';
import { RotateCcw, Trophy, Sparkles, ArrowLeft, ArrowUp, ArrowDown, ArrowRight } from 'lucide-react';

type Board = number[][];

const TILE_INFO: Record<number, { name: string; bg: string; text: string }> = {
  2: { name: 'Bean 🌱', bg: 'bg-amber-100', text: 'text-amber-900' },
  4: { name: 'Light ☕', bg: 'bg-amber-200', text: 'text-amber-950' },
  8: { name: 'Espresso ⚡', bg: 'bg-orange-300', text: 'text-orange-950' },
  16: { name: 'Macchiato 🥛', bg: 'bg-orange-400', text: 'text-white' },
  32: { name: 'Cortado 🤎', bg: 'bg-amber-600', text: 'text-white' },
  64: { name: 'Cappuccino ☁️', bg: 'bg-amber-700', text: 'text-white' },
  128: { name: 'Mocha 🍫', bg: 'bg-amber-800', text: 'text-white' },
  256: { name: 'Affogato 🍨', bg: 'bg-purple-600', text: 'text-white' },
  512: { name: 'Cold Brew 🧊', bg: 'bg-indigo-600', text: 'text-white' },
  1024: { name: 'Irish Gold 🏆', bg: 'bg-yellow-500', text: 'text-white' },
  2048: { name: 'Hive Master 👑', bg: 'bg-emerald-600', text: 'text-white' },
};

export const Game2048View: React.FC = () => {
  const [board, setBoard] = useState<Board>([
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const spawnTile = (currentBoard: Board): Board => {
    const emptyCells: { r: number; c: number }[] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (currentBoard[r][c] === 0) emptyCells.push({ r, c });
      }
    }
    if (emptyCells.length === 0) return currentBoard;

    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const val = Math.random() < 0.9 ? 2 : 4;

    const newBoard = currentBoard.map((row) => [...row]);
    newBoard[randomCell.r][randomCell.c] = val;
    return newBoard;
  };

  const startNewGame = useCallback(() => {
    let fresh: Board = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    fresh = spawnTile(fresh);
    fresh = spawnTile(fresh);
    setBoard(fresh);
    setScore(0);
    setGameOver(false);
  }, []);

  useEffect(() => {
    startNewGame();
    try {
      const saved = localStorage.getItem('connectiq-2048-best');
      if (saved) setBestScore(parseInt(saved, 10));
    } catch (e) {}
  }, [startNewGame]);

  const slideRow = (row: number[]) => {
    let filtered = row.filter((x) => x !== 0);
    let points = 0;
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i] === filtered[i + 1]) {
        filtered[i] *= 2;
        points += filtered[i];
        filtered[i + 1] = 0;
      }
    }
    filtered = filtered.filter((x) => x !== 0);
    while (filtered.length < 4) {
      filtered.push(0);
    }
    return { row: filtered, points };
  };

  const move = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down') => {
      if (gameOver) return;

      let current = board.map((r) => [...r]);
      let addedScore = 0;
      let moved = false;

      if (direction === 'left') {
        for (let r = 0; r < 4; r++) {
          const res = slideRow(current[r]);
          if (res.row.join(',') !== current[r].join(',')) moved = true;
          current[r] = res.row;
          addedScore += res.points;
        }
      } else if (direction === 'right') {
        for (let r = 0; r < 4; r++) {
          const reversed = [...current[r]].reverse();
          const res = slideRow(reversed);
          const finalRow = res.row.reverse();
          if (finalRow.join(',') !== current[r].join(',')) moved = true;
          current[r] = finalRow;
          addedScore += res.points;
        }
      } else if (direction === 'up') {
        for (let c = 0; c < 4; c++) {
          const col = [current[0][c], current[1][c], current[2][c], current[3][c]];
          const res = slideRow(col);
          for (let r = 0; r < 4; r++) {
            if (current[r][c] !== res.row[r]) moved = true;
            current[r][c] = res.row[r];
          }
          addedScore += res.points;
        }
      } else if (direction === 'down') {
        for (let c = 0; c < 4; c++) {
          const col = [current[3][c], current[2][c], current[1][c], current[0][c]];
          const res = slideRow(col);
          const finalCol = res.row.reverse();
          for (let r = 0; r < 4; r++) {
            if (current[r][c] !== finalCol[r]) moved = true;
            current[r][c] = finalCol[r];
          }
          addedScore += res.points;
        }
      }

      if (moved) {
        const nextBoard = spawnTile(current);
        setBoard(nextBoard);
        const newScore = score + addedScore;
        setScore(newScore);

        if (newScore > bestScore) {
          setBestScore(newScore);
          try {
            localStorage.setItem('connectiq-2048-best', newScore.toString());
          } catch (e) {}
        }
      }
    },
    [board, gameOver, score, bestScore]
  );

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Score Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-black text-slate-900">Café 2048</h3>
          <p className="text-[11px] text-slate-500">Merge beans into the Hive Master!</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl text-center">
            <span className="text-[9px] uppercase font-bold text-amber-800 block">Score</span>
            <span className="text-sm font-black text-slate-900 leading-none">{score}</span>
          </div>

          <div className="bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl text-center">
            <span className="text-[9px] uppercase font-bold text-slate-500 block">Best</span>
            <span className="text-sm font-black text-slate-800 leading-none">{bestScore}</span>
          </div>

          <button
            onClick={startNewGame}
            className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-black cursor-pointer shadow-xs"
            title="Restart"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4x4 Grid Board */}
      <div className="bg-amber-950/10 p-2.5 rounded-3xl border border-amber-900/20 max-w-[320px] mx-auto shadow-inner">
        <div className="grid grid-cols-4 gap-2 aspect-square">
          {board.map((row, r) =>
            row.map((val, c) => {
              const info = TILE_INFO[val] || {
                name: String(val),
                bg: 'bg-emerald-700',
                text: 'text-white',
              };

              return (
                <div
                  key={`${r}-${c}`}
                  className={`rounded-2xl flex flex-col items-center justify-center transition-all duration-150 select-none ${
                    val === 0
                      ? 'bg-amber-100/40 border border-amber-200/40'
                      : `${info.bg} ${info.text} shadow-xs font-black scale-100`
                  }`}
                >
                  {val !== 0 && (
                    <>
                      <span className="text-base font-black leading-none">{val}</span>
                      <span className="text-[9px] font-bold opacity-90 leading-tight mt-0.5 truncate px-1">
                        {info.name.split(' ')[0]}
                      </span>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Direction Touch Pad for Easy Mobile Play */}
      <div className="flex flex-col items-center gap-1.5 pt-1">
        <button
          onClick={() => move('up')}
          className="w-14 h-11 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => move('left')}
            className="w-14 h-11 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          <button
            onClick={() => move('down')}
            className="w-14 h-11 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ArrowDown className="w-5 h-5 stroke-[2.5]" />
          </button>

          <button
            onClick={() => move('right')}
            className="w-14 h-11 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold mt-1">Tap buttons to slide tiles</p>
      </div>
    </div>
  );
};
