import React, { useState } from 'react';
import { 
  Coffee, Award, Heart, Clock, Settings, Sparkles, 
  CheckCircle2, ChevronRight, ShieldCheck, CreditCard, RotateCcw, 
  Utensils, Plus, Tag, LogOut, Check, ShoppingBag, Receipt
} from 'lucide-react';
import { UserProfile, CafeOrder, MenuItem } from '../types';

interface ProfileScreenProps {
  profile: UserProfile;
  tableNumber: number | null;
  tableGuests?: string[];
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  ordersHistory: CafeOrder[];
  menuItems: MenuItem[];
  onReorder: (order: CafeOrder) => void;
  onAddToCart?: (item: MenuItem) => void;
  onLeaveTable: () => void;
  onJoinTable: () => void;
  onGoToPay: () => void;
  onGoToFeedback: () => void;
  onLogoutOrSwitchTable?: () => void;
}

const AVATARS = ['☕', '🍕', '🍔', '🥐', '🥗', '🍰', '🍹', '👑'];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  tableNumber,
  tableGuests = [],
  onUpdateProfile,
  ordersHistory,
  menuItems,
  onReorder,
  onAddToCart,
  onLeaveTable,
  onJoinTable,
  onGoToPay,
  onGoToFeedback,
  onLogoutOrSwitchTable,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'favorites' | 'payments' | 'diet' | 'rewards'>('orders');
  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(profile.name);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      onUpdateProfile({ name: nameInput.trim() });
    }
    setIsEditingName(false);
  };

  // Saved Favorite items
  const favoriteItems = menuItems.filter((item) =>
    profile.favorites?.includes(item.id || item._id || item.name)
  );

  return (
    <div className="pb-28 pt-2 px-4 max-w-md mx-auto space-y-3.5 animate-in fade-in duration-200">
      {/* 1. Profile Header Card */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-700 text-white flex items-center justify-center text-3xl shadow-sm">
              {profile.avatar}
            </div>
            <span className="absolute -bottom-1 -right-1 p-0.5 bg-emerald-500 rounded-full border-2 border-white text-white">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="flex-1 min-w-0">
            {isEditingName ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="text-xs font-bold px-2 py-1 border border-brand-400 rounded-lg w-full bg-slate-50 text-slate-900"
                />
                <button
                  onClick={handleSaveName}
                  className="px-2.5 py-1 bg-brand-600 text-white text-[10px] font-bold rounded-lg cursor-pointer"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-sm text-slate-900">{profile.name || 'Guest Diner'}</h3>
                  <p className="text-[11px] text-slate-500">{profile.contact || 'ConnectIQ Café Member'}</p>
                </div>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-[10px] font-bold text-brand-600 hover:text-brand-800 cursor-pointer"
                >
                  Edit
                </button>
              </div>
            )}

            {/* Quick Badges */}
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-[10px] font-black bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-amber-600" />
                {profile.loyaltyPoints} Hive Points
              </span>
              <span className="text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                {profile.pureVegOnly ? '100% Pure Veg' : 'All Dining'}
              </span>
            </div>
          </div>
        </div>

        {/* Avatar Picker Row */}
        <div className="pt-2 border-t border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 block mb-1">Choose Diner Avatar</span>
          <div className="flex items-center justify-between gap-1 overflow-x-auto py-0.5">
            {AVATARS.map((av) => (
              <button
                key={av}
                onClick={() => onUpdateProfile({ avatar: av })}
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-base transition-all cursor-pointer ${
                  profile.avatar === av
                    ? 'bg-brand-50 border-2 border-brand-500 scale-110 shadow-2xs'
                    : 'bg-slate-50 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Active Table Session Ribbon (Exact match to Webapp with LEAVE TABLE button) */}
      {tableNumber ? (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-amber-200/90 flex items-center justify-between gap-3 text-xs shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Coffee className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-amber-950 font-black text-xs leading-tight">
                Active at <span className="underline decoration-amber-400">Table #{tableNumber}</span>
              </p>
              <p className="text-[10px] text-amber-700 truncate mt-0.5">
                {tableGuests && tableGuests.length > 0
                  ? `${tableGuests.length} friend(s) seated: ${tableGuests.join(', ')}`
                  : 'Single diner seated'}
              </p>
            </div>
          </div>

          <button
            onClick={onLeaveTable}
            className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-[11px] shadow-sm hover:shadow transition-all cursor-pointer flex-shrink-0 active:scale-95 flex items-center gap-1"
          >
            <LogOut className="w-3 h-3" />
            <span>Leave Table</span>
          </button>
        </div>
      ) : (
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between text-xs shadow-2xs">
          <div className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-600">No active table session</span>
          </div>
          <button
            onClick={onJoinTable}
            className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1"
          >
            <span>Join a Table →</span>
          </button>
        </div>
      )}

      {/* 3. Navigation Tabs Row (Same tabs as Webapp) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'orders', label: 'Previous Orders', count: ordersHistory.length },
          { id: 'favorites', label: 'Saved Favorites', count: favoriteItems.length },
          { id: 'payments', label: 'Payments', count: ordersHistory.filter(o => o.isPaid).length },
          { id: 'diet', label: 'Preferences' },
          { id: 'rewards', label: 'Stamps & Perks' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label} {tab.count !== undefined && `(${tab.count})`}
          </button>
        ))}
      </div>

      {/* TAB 1: PREVIOUS ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-2.5">
          {ordersHistory.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-2">
              <Utensils className="w-8 h-8 text-amber-500/50" />
              <p className="font-semibold text-slate-600">No past orders recorded yet.</p>
              <p className="text-[11px]">Browse the menu to order delicious café bites!</p>
            </div>
          ) : (
            ordersHistory.map((ord) => (
              <div
                key={ord.id}
                className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-100">
                  <span className="font-bold text-slate-900">Order #{ord.id} • Table #{ord.tableId}</span>
                  <span className="font-extrabold text-brand-700">₹{ord.total}</span>
                </div>

                <div className="space-y-1 text-[11px] text-slate-600">
                  {ord.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{it.qty}x {it.name}</span>
                      <span className="font-medium">₹{it.price * it.qty}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full capitalize">
                    {ord.stage || 'Fulfilled'} ✓
                  </span>
                  <button
                    onClick={() => onReorder(ord)}
                    className="text-[11px] font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer bg-amber-50 px-2.5 py-1 rounded-lg"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Re-order</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: SAVED FAVORITES */}
      {activeTab === 'favorites' && (
        <div className="space-y-2.5">
          {favoriteItems.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-2">
              <Heart className="w-8 h-8 text-rose-400" />
              <p className="font-semibold text-slate-600">No saved favorites yet.</p>
              <p className="text-[11px]">Heart dishes on the menu to keep quick access to them here.</p>
            </div>
          ) : (
            favoriteItems.map((item) => (
              <div
                key={item.id || item._id || item.name}
                className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <h4 className="font-bold text-xs text-slate-900 truncate">{item.name}</h4>
                  </div>
                  <p className="text-[10px] text-slate-500">{item.category}</p>
                  <p className="font-black text-xs text-brand-700 mt-0.5">₹{item.price}</p>
                </div>
                {onAddToCart && (
                  <button
                    onClick={() => onAddToCart(item)}
                    className="p-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="text-[10px]">Add</span>
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: PAYMENT HISTORY */}
      {activeTab === 'payments' && (
        <div className="space-y-2.5">
          {ordersHistory.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs bg-white rounded-3xl border border-slate-200 flex flex-col items-center gap-2">
              <Receipt className="w-8 h-8 text-slate-300" />
              <p className="font-semibold text-slate-600">No payment records found.</p>
              <p className="text-[11px]">Settled café bills and invoices will appear here.</p>
            </div>
          ) : (
            ordersHistory.map((ord) => (
              <div
                key={ord.id}
                className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">Receipt #{ord.id}</p>
                  <p className="text-[10px] text-slate-500">Method: {ord.paymentMethod || 'UPI / QR'} • Table #{ord.tableId}</p>
                  <p className="text-[10px] text-slate-400">{new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div className="text-right">
                  <span className="font-black text-xs text-slate-900 block">₹{ord.total}</span>
                  <span className="text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
                    PAID ✓
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: PREFERENCES & DIET */}
      {activeTab === 'diet' && (
        <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h4 className="text-xs font-black text-slate-900">Pure Vegetarian Mode</h4>
              <p className="text-[10px] text-slate-500">Only display 100% vegetarian dishes across the café</p>
            </div>
            <button
              onClick={() => onUpdateProfile({ pureVegOnly: !profile.pureVegOnly })}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                profile.pureVegOnly ? 'bg-emerald-600' : 'bg-slate-200'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs absolute top-0.5 transition-transform ${
                  profile.pureVegOnly ? 'left-6' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-black text-slate-900">Default Spice Tolerance</h4>
            <div className="grid grid-cols-3 gap-2">
              {(['Mild', 'Medium', 'Extra Spicy'] as const).map((sp) => (
                <button
                  key={sp}
                  onClick={() => onUpdateProfile({ spicePreference: sp })}
                  className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    profile.spicePreference === sp
                      ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: REWARDS & STAMP CARD */}
      {activeTab === 'rewards' && (
        <div className="space-y-3">
          {/* Digital Coffee Stamp Card */}
          <div className="p-4 rounded-3xl bg-gradient-to-br from-amber-900 to-amber-950 text-white shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest block">
                  Loyalty Stamp Card
                </span>
                <h4 className="text-sm font-black">5 Stamps = 1 Free Artisan Brew</h4>
              </div>
              <span className="text-xl">☕</span>
            </div>

            {/* 5 Cup Stamps */}
            <div className="grid grid-cols-5 gap-2 pt-1">
              {[1, 2, 3, 4, 5].map((idx) => {
                const isStamped = idx <= profile.coffeeStamps;
                return (
                  <div
                    key={idx}
                    className={`aspect-square rounded-2xl flex flex-col items-center justify-center border transition-all ${
                      isStamped
                        ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-sm scale-102'
                        : 'bg-white/10 text-white/40 border-white/15'
                    }`}
                  >
                    <Coffee className="w-5 h-5 stroke-[2.5]" />
                    <span className="text-[9px] font-bold mt-0.5">#{idx}</span>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-amber-200/90 leading-tight pt-1">
              {profile.coffeeStamps >= 5
                ? '🎉 Congratulations! You have a free artisan beverage ready to claim.'
                : `${5 - profile.coffeeStamps} more coffee stamp needed to claim your complimentary brew!`}
            </p>
          </div>

          {/* Quick Perks */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-2.5">
            <h4 className="text-xs font-black text-slate-900">Available Member Perks</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <p className="font-bold text-slate-800">10% Off Dessert Combo</p>
                  <p className="text-[10px] text-slate-500">Redeem with 150 points</p>
                </div>
                <button className="px-3 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-bold cursor-pointer">
                  Redeem
                </button>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <p className="font-bold text-slate-800">Free Peri-Peri Upgrade</p>
                  <p className="text-[10px] text-slate-500">Redeem with 80 points</p>
                </div>
                <button className="px-3 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-bold cursor-pointer">
                  Redeem
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Service Shortcuts (Pay Tab & Leave Feedback) */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          onClick={onGoToPay}
          className="py-3 rounded-2xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <CreditCard className="w-4 h-4 text-emerald-400" />
          <span>Pay / Settle Tab</span>
        </button>

        <button
          onClick={onGoToFeedback}
          className="py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>Leave Feedback</span>
        </button>
      </div>

      {onLogoutOrSwitchTable && (
        <button
          onClick={onLogoutOrSwitchTable}
          className="w-full py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-500 hover:text-rose-600 text-[11px] font-bold transition-colors cursor-pointer shadow-2xs"
        >
          Switch Table / Re-login Onboarding
        </button>
      )}
    </div>
  );
};
