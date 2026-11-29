import React, { useState } from 'react';
import { Music2, Trophy, Gamepad2, Film, Newspaper, Sparkles } from 'lucide-react';
import { MusicRadioScreen } from './MusicRadioScreen';
import { CricketScreen } from './CricketScreen';
import { Game2048View } from './Game2048View';
import { TicTacToeView } from './TicTacToeView';
import { FilmsView } from './FilmsView';
import { NewsView } from './NewsView';
import { RadioStation, TrendingSong } from '../types';

export type FunSubTab = 'music' | 'cricket' | 'game2048' | 'tictactoe' | 'films' | 'news';

interface FunHubScreenProps {
  currentStation: RadioStation;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSelectStation: (station: RadioStation) => void;
  onToggleMute: () => void;
  onAskAiAboutSong: (song: TrendingSong) => void;
  onAddSnackToCart: (snackName: string) => void;
  tableNumber: number;
  initialSubTab?: FunSubTab;
}

export const FunHubScreen: React.FC<FunHubScreenProps> = ({
  currentStation,
  isPlaying,
  isMuted,
  onTogglePlay,
  onSelectStation,
  onToggleMute,
  onAskAiAboutSong,
  onAddSnackToCart,
  tableNumber,
  initialSubTab = 'music',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<FunSubTab>(initialSubTab);

  const channels: { id: FunSubTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
    { id: 'music', label: 'Lo-Fi Radio', icon: Music2, badge: isPlaying ? 'LIVE' : undefined },
    { id: 'cricket', label: 'Cricket Live', icon: Trophy, badge: 'IPL/IND' },
    { id: 'game2048', label: '2048 Game', icon: Gamepad2 },
    { id: 'tictactoe', label: 'Tic-Tac-Toe', icon: Gamepad2 },
    { id: 'films', label: 'Café Reels', icon: Film },
    { id: 'news', label: 'Café News', icon: Newspaper },
  ];

  return (
    <div className="pb-28 pt-2 px-4 max-w-md mx-auto space-y-4 animate-in fade-in duration-200">
      {/* Fun Hub Channels Horizontal Scrollable Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        {channels.map((chan) => {
          const Icon = chan.icon;
          const isActive = activeSubTab === chan.id;

          return (
            <button
              key={chan.id}
              onClick={() => setActiveSubTab(chan.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all flex-shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm scale-102'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>{chan.label}</span>
              {chan.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                    isActive ? 'bg-amber-400 text-slate-950' : 'bg-red-500 text-white animate-pulse'
                  }`}
                >
                  {chan.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Channel Views */}
      <div className="mt-1">
        {activeSubTab === 'music' && (
          <MusicRadioScreen
            currentStation={currentStation}
            isPlaying={isPlaying}
            isMuted={isMuted}
            onTogglePlay={onTogglePlay}
            onSelectStation={onSelectStation}
            onToggleMute={onToggleMute}
            onAskAiAboutSong={onAskAiAboutSong}
          />
        )}

        {activeSubTab === 'cricket' && (
          <CricketScreen
            onAddSnackToCart={onAddSnackToCart}
            tableNumber={tableNumber}
          />
        )}

        {activeSubTab === 'game2048' && <Game2048View />}

        {activeSubTab === 'tictactoe' && <TicTacToeView />}

        {activeSubTab === 'films' && <FilmsView />}

        {activeSubTab === 'news' && <NewsView />}
      </div>
    </div>
  );
};
