import React, { useState, useEffect } from 'react';
import { 
  PackageCheck, CheckCircle2, ChefHat, UtensilsCrossed, 
  Coffee, Sparkles, Clock, Bell, Gamepad2, ArrowRight, CreditCard, ChevronRight 
} from 'lucide-react';
import { CafeOrder, OrderStageKey } from '../types';

interface TrackScreenProps {
  activeOrder: CafeOrder | null;
  tableNumber: number;
  onGoToMenu: () => void;
  onGoToPay: () => void;
  onGoToFun: () => void;
  onCallWaiter: (service: string) => void;
}

const STAGES: { key: OrderStageKey; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'placed', label: 'Order Placed', desc: 'Ticket sent directly to the kitchen', icon: PackageCheck },
  { key: 'accepted', label: 'Accepted', desc: 'Kitchen acknowledged order ticket', icon: CheckCircle2 },
  { key: 'preparing', label: 'Preparing', desc: 'Chef & barista crafting your items', icon: ChefHat },
  { key: 'ready', label: 'Ready', desc: 'Plated hot and ready at the service counter', icon: UtensilsCrossed },
  { key: 'served', label: 'Served', desc: 'Delivered hot to Table', icon: Coffee },
  { key: 'completed', label: 'Completed', desc: 'Order fulfilled & bill settled', icon: Sparkles },
];

export const TrackScreen: React.FC<TrackScreenProps> = ({
  activeOrder,
  tableNumber,
  onGoToMenu,
  onGoToPay,
  onGoToFun,
  onCallWaiter,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [simulatedStageIndex, setSimulatedStageIndex] = useState<number>(2); // Default to 'preparing'

  // Elapsed timer ticker
  useEffect(() => {
    if (!activeOrder) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeOrder]);

  // Sync stage with order
  useEffect(() => {
    if (activeOrder) {
      const idx = STAGES.findIndex((s) => s.key === activeOrder.stage);
      if (idx !== -1) {
        setSimulatedStageIndex(idx);
      }
    }
  }, [activeOrder]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = Math.min(100, Math.max(16, ((simulatedStageIndex + 1) / STAGES.length) * 100));

  if (!activeOrder) {
    return (
      <div className="pb-28 pt-12 px-4 max-w-md mx-auto text-center space-y-6 animate-in fade-in duration-200">
        <div className="w-20 h-20 bg-amber-50 text-brand-700 border-2 border-brand-200 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
          <Clock className="w-10 h-10 stroke-[2]" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
            Table #{tableNumber}
          </span>
          <h2 className="text-xl font-black text-slate-900">No Active Order Right Now</h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            There is currently no food being prepared for Table #{tableNumber}. Browse our chef-crafted menu and order fresh items!
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={onGoToMenu}
            className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Café Menu</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            onClick={onGoToFun}
            className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <Gamepad2 className="w-4 h-4 text-purple-600" />
            <span>Play 2048 & Lo-Fi Radio</span>
          </button>
        </div>
      </div>
    );
  }

  const currentStage = STAGES[simulatedStageIndex];
  const CurrentIcon = currentStage.icon;

  return (
    <div className="pb-28 pt-3 px-4 max-w-md mx-auto space-y-4 animate-in fade-in duration-200">
      {/* Top Tracker Header Card */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden text-center space-y-3">
        {/* Animated Top Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-brand-600 via-amber-500 to-emerald-500 transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Order Details Header */}
        <div className="flex items-center justify-between text-xs pt-1 border-b border-slate-100 pb-2">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono text-brand-800">Order #{activeOrder.id}</span>
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-800 font-extrabold text-[11px] border border-brand-200">
            Table #{activeOrder.tableId}
          </span>
        </div>

        {/* Stage Icon */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-50 to-amber-100 border border-brand-200/80 text-brand-700 flex items-center justify-center mx-auto shadow-2xs">
          <CurrentIcon className="w-8 h-8 stroke-[2.2] animate-pulse" />
        </div>

        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-brand-600">
            Live Kitchen Status
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-0.5">{currentStage.label}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{currentStage.desc}</p>
        </div>

        {/* Kitchen Active Timer */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-xs font-bold text-amber-900 font-mono">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Elapsed Time: {formatTimer(elapsedSeconds)}</span>
        </div>
      </div>

      {/* 6-Step Visual Timeline */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">
          Kitchen Progression
        </h3>

        <div className="space-y-3 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isDone = idx < simulatedStageIndex;
            const isCurrent = idx === simulatedStageIndex;

            return (
              <div key={stage.key} className="flex items-start gap-3 relative">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : isCurrent
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100 shadow-sm'
                      : 'bg-slate-100 text-slate-400 border border-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2.5]" />
                </div>

                <div className="flex-1 pt-0.5">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs font-bold leading-none ${
                        isCurrent ? 'text-brand-700' : isDone ? 'text-slate-800' : 'text-slate-400'
                      }`}
                    >
                      {stage.label}
                    </p>
                    {isCurrent && (
                      <span className="text-[9px] font-extrabold bg-brand-100 text-brand-800 px-1.5 py-0.5 rounded-full uppercase">
                        Active
                      </span>
                    )}
                    {isDone && (
                      <span className="text-[10px] text-emerald-600 font-bold">Done ✓</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Item Summary */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between pb-1 border-b border-slate-100">
          <h4 className="text-xs font-black text-slate-900">Ordered Items ({activeOrder.items.length})</h4>
          <span className="text-xs font-extrabold text-brand-700">₹{activeOrder.total}</span>
        </div>

        <div className="space-y-1.5 text-xs">
          {activeOrder.items.map((it, idx) => (
            <div key={idx} className="flex items-center justify-between text-slate-700 py-1 border-b border-slate-50 last:border-b-0">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${it.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                <span className="font-semibold">{it.qty}x {it.name}</span>
                {it.selectedBy && (
                  <span className="text-[10px] text-slate-400">({it.selectedBy})</span>
                )}
              </div>
              <span className="font-bold text-slate-900">₹{it.price * it.qty}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Waiter Call Assistance */}
      <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-200/70 text-amber-900 flex items-center justify-center flex-shrink-0">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Need Table Assistance?</p>
            <p className="text-[10px] text-slate-500">Water, Napkins or Staff assistance</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onCallWaiter('Water')}
            className="px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-slate-800 text-[11px] font-bold hover:bg-amber-100 cursor-pointer shadow-2xs"
          >
            💧 Water
          </button>
          <button
            onClick={() => onCallWaiter('Waiter')}
            className="px-2.5 py-1 rounded-xl bg-amber-600 text-white text-[11px] font-bold hover:bg-amber-700 cursor-pointer shadow-2xs"
          >
            🙋 Waiter
          </button>
        </div>
      </div>

      {/* Pay Bill / Entertainment Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          onClick={onGoToPay}
          className="py-3 rounded-2xl bg-slate-900 hover:bg-black text-white text-xs font-extrabold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <CreditCard className="w-4 h-4 text-emerald-400" />
          <span>Pay Bill (Split/UPI)</span>
        </button>

        <button
          onClick={onGoToFun}
          className="py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-extrabold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Gamepad2 className="w-4 h-4 text-amber-300" />
          <span>Fun Hub / Games</span>
        </button>
      </div>
    </div>
  );
};
