import React, { useState } from 'react';
import { RotateCcw, Trophy, User, Ghost } from 'lucide-react';

export const TicTacToeView: React.FC = () => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [scores, setScores] = useState<{ X: number; O: number; draws: number }>({ X: 0, O: 0, draws: 0 });

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  const handleClick = (i: number) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);

    const win = calculateWinner(newBoard);
    if (win) {
      setScores((prev) => ({ ...prev, [win]: prev[win as 'X' | 'O'] + 1 }));
    } else if (newBoard.every((s) => s !== null)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }

    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header & Scoreboard */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-black text-slate-900">Tabletop Tic-Tac-Toe</h3>
          <p className="text-[11px] text-slate-500">Play with your friends to settle who treats!</p>
        </div>

        <button
          onClick={resetGame}
          className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-black cursor-pointer shadow-xs"
          title="Restart round"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Score counters */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-2xl text-center">
          <span className="text-[10px] font-bold text-amber-800 uppercase block">Player X</span>
          <span className="text-base font-black text-amber-950">{scores.X} Wins</span>
        </div>
        <div className="bg-slate-100 border border-slate-200 p-2.5 rounded-2xl text-center">
          <span className="text-[10px] font-bold text-slate-600 uppercase block">Draws</span>
          <span className="text-base font-black text-slate-800">{scores.draws}</span>
        </div>
        <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-2xl text-center">
          <span className="text-[10px] font-bold text-blue-800 uppercase block">Player O</span>
          <span className="text-base font-black text-blue-950">{scores.O} Wins</span>
        </div>
      </div>

      {/* Status banner */}
      <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs text-center">
        {winner ? (
          <div className="flex items-center justify-center gap-2 text-emerald-600 font-black text-sm">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Player {winner} Won this round! 🎉</span>
          </div>
        ) : isDraw ? (
          <div className="flex items-center justify-center gap-1.5 text-slate-600 font-bold text-sm">
            <Ghost className="w-4 h-4" />
            <span>It's a Tie! Play again</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-slate-700">
            <User className="w-4 h-4 text-slate-400" />
            <span>
              Next Turn:{' '}
              <span className={`font-black text-sm ${xIsNext ? 'text-amber-700' : 'text-blue-600'}`}>
                Player {xIsNext ? 'X' : 'O'}
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="bg-slate-100 p-3 rounded-3xl border border-slate-200 max-w-[280px] mx-auto shadow-inner">
        <div className="grid grid-cols-3 gap-2.5 aspect-square">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className={`rounded-2xl flex items-center justify-center text-3xl font-black transition-all cursor-pointer ${
                cell === 'X'
                  ? 'bg-amber-100 text-amber-800 border-2 border-amber-300 shadow-xs'
                  : cell === 'O'
                  ? 'bg-blue-100 text-blue-800 border-2 border-blue-300 shadow-xs'
                  : 'bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs active:scale-95'
              }`}
            >
              {cell}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
