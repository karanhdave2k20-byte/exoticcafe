import React, { useState } from 'react';
import { 
  CreditCard, CheckCircle2, Split, ShieldCheck, Smartphone, 
  ArrowRight, Users, QrCode, Receipt, Sparkles, Heart 
} from 'lucide-react';
import { CafeOrder } from '../types';

interface PayScreenProps {
  activeOrder: CafeOrder | null;
  tableNumber: number;
  userName: string;
  tableGuests: string[];
  onPaymentComplete: (method: string, amount: number) => void;
  onGoToFeedback: () => void;
  onGoToMenu: () => void;
}

export const PayScreen: React.FC<PayScreenProps> = ({
  activeOrder,
  tableNumber,
  userName,
  tableGuests,
  onPaymentComplete,
  onGoToFeedback,
  onGoToMenu,
}) => {
  const [splitMode, setSplitMode] = useState<'full' | 'equal' | 'itemized'>('full');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cash'>('upi');
  const [selectedGuest, setSelectedGuest] = useState<string>(userName || tableGuests[0] || 'Karan');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [paidGuests, setPaidGuests] = useState<Record<string, boolean>>({});
  const [isPaidSuccess, setIsPaidSuccess] = useState<boolean>(activeOrder?.isPaid || false);

  const guests = tableGuests.length > 0 ? tableGuests : [userName || 'Karan', 'Rahul', 'Jay'];

  // Calculate totals
  const subtotal = activeOrder ? activeOrder.subtotal : 480;
  const tax = activeOrder ? activeOrder.tax : Math.round(subtotal * 0.05);
  const total = activeOrder ? activeOrder.total : subtotal + tax;

  const equalSplitAmount = Math.round(total / Math.max(1, guests.length));

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaidSuccess(true);
      const paidAmount = splitMode === 'equal' ? equalSplitAmount : total;
      onPaymentComplete(paymentMethod, paidAmount);
    }, 1500);
  };

  const toggleGuestPaid = (guest: string) => {
    setPaidGuests((prev) => ({
      ...prev,
      [guest]: !prev[guest],
    }));
  };

  if (isPaidSuccess) {
    return (
      <div className="pb-28 pt-8 px-4 max-w-md mx-auto text-center space-y-5 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Payment Settled
          </span>
          <h2 className="text-xl font-black text-slate-900">Receipt Generated! 🧾</h2>
          <p className="text-xs text-slate-600">
            Bill of <span className="font-bold text-slate-900">₹{total}</span> for Table #{tableNumber} has been successfully settled via {paymentMethod.toUpperCase()}.
          </p>
        </div>

        {/* Digital Stamp Reward Card Earned */}
        <div className="p-4 rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 text-left space-y-2 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">☕</span>
              <div>
                <h4 className="text-xs font-black text-amber-950">Coffee Stamp Earned!</h4>
                <p className="text-[10px] text-amber-800">+1 stamp credited to {userName}</p>
              </div>
            </div>
            <span className="text-xs font-black text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full">
              +50 Pts
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={onGoToFeedback}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 hover:from-brand-700 hover:to-amber-800 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Rate Food & Ambience</span>
          </button>

          <button
            onClick={onGoToMenu}
            className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
          >
            Order More from Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 pt-2 px-4 max-w-md mx-auto space-y-4 animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h2 className="font-black text-base text-slate-900">Table #{tableNumber} Bill & Settlement</h2>
        <p className="text-[11px] text-slate-500">Pay individual share or settle the full table tab</p>
      </div>

      {/* Bill Amount Card */}
      <div className="p-4 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-md space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>Table #{tableNumber} Grand Total</span>
          <span className="font-mono bg-white/10 px-2 py-0.5 rounded-full text-[10px]">
            {activeOrder ? `Order #${activeOrder.id}` : 'Current Tab'}
          </span>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-black tracking-tight">₹{total}</span>
          <span className="text-xs text-slate-400">incl. 5% GST</span>
        </div>

        <div className="flex justify-between text-[11px] text-slate-300 pt-2 border-t border-white/10">
          <span>Subtotal: ₹{subtotal}</span>
          <span>Taxes: ₹{tax}</span>
        </div>
      </div>

      {/* Split Mode Selector */}
      <div className="p-1 rounded-2xl bg-slate-100 border border-slate-200 flex">
        <button
          onClick={() => setSplitMode('full')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            splitMode === 'full' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
          }`}
        >
          Full Bill
        </button>

        <button
          onClick={() => setSplitMode('equal')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            splitMode === 'equal' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
          }`}
        >
          Equal Split
        </button>

        <button
          onClick={() => setSplitMode('itemized')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            splitMode === 'itemized' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
          }`}
        >
          Itemized
        </button>
      </div>

      {/* Equal Split Breakdown */}
      {splitMode === 'equal' && (
        <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Split className="w-4 h-4 text-amber-800" />
              <h4 className="text-xs font-black text-slate-900">Equal Share per Guest</h4>
            </div>
            <span className="text-xs font-black text-amber-900 bg-amber-200/60 px-2.5 py-0.5 rounded-full">
              ₹{equalSplitAmount} / person
            </span>
          </div>

          <div className="space-y-1.5">
            {guests.map((guest) => (
              <div
                key={guest}
                onClick={() => setSelectedGuest(guest)}
                className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedGuest === guest
                    ? 'bg-white border-amber-400 shadow-xs'
                    : 'bg-white/70 border-amber-200/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] flex items-center justify-center">
                    {guest.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-slate-800">{guest}</span>
                  {guest === userName && (
                    <span className="text-[9px] bg-brand-100 text-brand-800 font-bold px-1.5 py-0.2 rounded-full">
                      You
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">₹{equalSplitAmount}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleGuestPaid(guest);
                    }}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border cursor-pointer ${
                      paidGuests[guest]
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                        : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                  >
                    {paidGuests[guest] ? 'Paid ✓' : 'Mark Paid'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Itemized Split breakdown */}
      {splitMode === 'itemized' && (
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
          <h4 className="text-xs font-black text-slate-900">Individual Order Attribution</h4>
          <div className="space-y-2 text-xs">
            {activeOrder?.items.map((it, idx) => (
              <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-100 last:border-b-0">
                <div>
                  <p className="font-bold text-slate-800">{it.qty}x {it.name}</p>
                  <p className="text-[10px] text-slate-400">Ordered by: {it.selectedBy || userName}</p>
                </div>
                <span className="font-extrabold text-slate-900">₹{it.price * it.qty}</span>
              </div>
            )) || (
              <p className="text-xs text-slate-400">Items mapped to diner profile</p>
            )}
          </div>
        </div>
      )}

      {/* Payment Gateway Options */}
      <div className="space-y-2">
        <label className="text-xs font-black text-slate-900 uppercase tracking-wide block">
          Select Payment Method
        </label>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setPaymentMethod('upi')}
            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
              paymentMethod === 'upi'
                ? 'bg-purple-50 border-purple-400 text-purple-900 font-bold shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Smartphone className="w-5 h-5 mx-auto mb-1 text-purple-600" />
            <span className="text-[11px] block leading-tight">Instant UPI</span>
            <span className="text-[9px] text-slate-400">GPay/PhonePe</span>
          </button>

          <button
            onClick={() => setPaymentMethod('card')}
            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
              paymentMethod === 'card'
                ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CreditCard className="w-5 h-5 mx-auto mb-1 text-blue-600" />
            <span className="text-[11px] block leading-tight">Card Swipe</span>
            <span className="text-[9px] text-slate-400">POS Machine</span>
          </button>

          <button
            onClick={() => setPaymentMethod('cash')}
            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
              paymentMethod === 'cash'
                ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Receipt className="w-5 h-5 mx-auto mb-1 text-emerald-600" />
            <span className="text-[11px] block leading-tight">Cash</span>
            <span className="text-[9px] text-slate-400">At Counter</span>
          </button>
        </div>
      </div>

      {/* Pay CTA */}
      <button
        onClick={handleProcessPayment}
        disabled={isProcessing}
        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 hover:from-brand-700 hover:to-amber-800 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 disabled:opacity-50"
      >
        {isProcessing ? (
          <span>Connecting to Payment Gateway...</span>
        ) : (
          <>
            <span>
              Pay {splitMode === 'equal' ? `₹${equalSplitAmount} (${selectedGuest})` : `₹${total}`}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-semibold pt-0.5">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>256-bit Encrypted Dining Payment Gateway</span>
      </div>
    </div>
  );
};
