import React, { useState } from 'react';
import { X, Users, Check, Sparkles, UserPlus, Trash2 } from 'lucide-react';

interface TableSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTable: number | null;
  userName: string;
  tableGuests: string[];
  onSave: (table: number, name: string, guests: string[]) => void;
}

export const TableSelectorModal: React.FC<TableSelectorModalProps> = ({
  isOpen,
  onClose,
  currentTable,
  userName,
  tableGuests,
  onSave,
}) => {
  const [selectedTable, setSelectedTable] = useState<number>(currentTable || 1);
  const [name, setName] = useState<string>(userName);
  const [guests, setGuests] = useState<string[]>(
    tableGuests.length > 0 ? tableGuests : [userName || 'Karan', 'Rahul']
  );
  const [newGuestInput, setNewGuestInput] = useState<string>('');

  if (!isOpen) return null;

  const tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const handleAddGuest = () => {
    if (newGuestInput.trim() && !guests.includes(newGuestInput.trim())) {
      setGuests([...guests, newGuestInput.trim()]);
      setNewGuestInput('');
    }
  };

  const handleRemoveGuest = (guestName: string) => {
    if (guests.length > 1) {
      setGuests(guests.filter((g) => g !== guestName));
    }
  };

  const handleConfirm = () => {
    const finalPrimary = name.trim() || 'Guest';
    const finalGuests = guests.includes(finalPrimary) ? guests : [finalPrimary, ...guests];
    onSave(selectedTable, finalPrimary, finalGuests);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4 animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-9 rounded-xl p-0.5 bg-slate-950 border border-amber-500/40 shadow-xs flex items-center justify-center overflow-hidden">
              <img src="/connectiq_logo.png" alt="ConnectIQ Logo" className="h-full w-auto object-contain rounded-lg" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 leading-none">
                Connect<span className="text-amber-600">IQ</span> Seating
              </h3>
              <p className="text-[10px] text-amber-800 font-semibold mt-0.5">Café • Connect • Enjoy</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Diner Name */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-brand-600" />
            Your Name (Primary Diner)
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Karan"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-brand-600 text-xs font-semibold text-slate-900 bg-slate-50"
          />
        </div>

        {/* Table Companions / Friends List */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
            <span>Dining Companions ({guests.length})</span>
            <span className="text-[10px] text-slate-400">For bill split & orders</span>
          </label>

          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={newGuestInput}
              onChange={(e) => setNewGuestInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddGuest()}
              placeholder="Add friend's name (e.g. Priya)"
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50"
            />
            <button
              onClick={handleAddGuest}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-black cursor-pointer"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {guests.map((g) => (
              <span
                key={g}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900"
              >
                <span>{g}</span>
                {guests.length > 1 && (
                  <button
                    onClick={() => handleRemoveGuest(g)}
                    className="text-amber-700 hover:text-rose-600 p-0.5 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Table Selector Grid */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
            <span>Select Table Number</span>
            <span className="text-[10px] font-extrabold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
              Table #{selectedTable} Selected
            </span>
          </label>
          <div className="grid grid-cols-5 gap-2">
            {tables.map((t) => {
              const isSel = selectedTable === t;
              return (
                <button
                  key={t}
                  onClick={() => setSelectedTable(t)}
                  className={`py-2 rounded-xl flex flex-col items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                    isSel
                      ? 'bg-gradient-to-br from-brand-600 to-amber-700 text-white shadow-sm scale-105'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span className="text-xs">{t === 7 ? '🌟' : '🪑'}</span>
                  <span className="text-[11px]">#{t}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 hover:from-brand-700 hover:to-amber-800 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>Confirm & Enter Table #{selectedTable}</span>
        </button>
      </div>
    </div>
  );
};
