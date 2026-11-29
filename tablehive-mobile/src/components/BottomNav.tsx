import React from 'react';
import { Utensils, ShoppingBag, Clock, Gamepad2, Sparkles, User } from 'lucide-react';

export type TabType = 'menu' | 'cart' | 'track' | 'fun' | 'ai' | 'profile' | 'pay' | 'feedback';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  cartCount: number;
  hasActiveOrder: boolean;
  isPlayingMusic: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  hasActiveOrder,
  isPlayingMusic,
}) => {
  const navItems: {
    id: TabType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    hasLiveDot?: boolean;
    isAudioPlaying?: boolean;
    highlight?: boolean;
  }[] = [
    { id: 'menu', label: 'Menu', icon: Utensils },
    { id: 'cart', label: 'Cart', icon: ShoppingBag, badge: cartCount },
    { id: 'track', label: 'Track', icon: Clock, hasLiveDot: hasActiveOrder },
    { id: 'fun', label: 'Fun Hub', icon: Gamepad2, isAudioPlaying: isPlayingMusic },
    { id: 'ai', label: 'AI Mitra', icon: Sparkles, highlight: true },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 z-50 px-2 py-1.5 pb-safe shadow-lg">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeTab === item.id ||
            (item.id === 'cart' && activeTab === 'pay') ||
            (item.id === 'profile' && activeTab === 'feedback');

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-2xl transition-all duration-200 cursor-pointer min-w-[50px] ${
                isActive
                  ? 'text-brand-600 scale-105 font-bold'
                  : 'text-slate-500 hover:text-slate-800 font-medium'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'
                  } ${item.highlight && isActive ? 'text-purple-600' : ''}`}
                />

                {/* Cart Quantity Badge */}
                {Boolean(item.badge && item.badge > 0) && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs animate-bounce">
                    {item.badge}
                  </span>
                )}

                {/* Live Order Pulsing Dot */}
                {item.hasLiveDot && !isActive && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
                )}

                {/* Live Audio Streaming Mini Equalizer */}
                {item.isAudioPlaying && (
                  <span className="absolute -top-1 -right-2 flex items-end gap-0.5 h-2.5">
                    <span className="w-0.5 bg-amber-500 animate-pulse h-2" />
                    <span className="w-0.5 bg-amber-500 animate-pulse h-3" />
                    <span className="w-0.5 bg-amber-500 animate-pulse h-1.5" />
                  </span>
                )}
              </div>

              <span
                className={`text-[9px] mt-1 tracking-tight truncate max-w-[56px] ${
                  isActive ? 'font-bold' : 'font-medium text-slate-500'
                }`}
              >
                {item.label}
              </span>

              {isActive && (
                <span className="absolute bottom-0 w-5 h-0.5 rounded-full bg-brand-600" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
