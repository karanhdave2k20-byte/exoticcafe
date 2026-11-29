import React, { useState } from 'react';
import { Bell, X, Droplets, Utensils, Receipt, CheckCircle2, Sparkles } from 'lucide-react';

interface CallWaiterModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber: number;
}

const SERVICE_OPTIONS = [
  { id: 'water', label: 'Drinking Water', icon: Droplets, desc: 'Fresh cold water carafe' },
  { id: 'waiter', label: 'Call Waiter', icon: Bell, desc: 'Assistance with order or menu' },
  { id: 'cutlery', label: 'Cutlery & Napkins', icon: Utensils, desc: 'Extra forks, spoons & tissues' },
  { id: 'bill', label: 'Request Printed Bill', icon: Receipt, desc: 'Settle payment with server' },
];

export const CallWaiterModal: React.FC<CallWaiterModalProps> = ({
  isOpen,
  onClose,
  tableNumber,
}) => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [isAlertSent, setIsAlertSent] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSendRequest = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    setIsAlertSent(true);

    // Auto dismiss after 2.5 seconds
    setTimeout(() => {
      setIsAlertSent(false);
      setSelectedService(null);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 animate-in fade-in duration-150">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-slate-100 space-y-4 animate-in slide-in-from-bottom-5 duration-200">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
              <Bell className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-black text-sm text-slate-900">Table #{tableNumber} Service</h3>
              <p className="text-[10px] text-slate-500">Tap to notify café floor staff</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isAlertSent ? (
          <div className="py-6 text-center space-y-2 animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h4 className="font-black text-sm text-slate-900">{selectedService} Requested!</h4>
            <p className="text-xs text-slate-500">
              Floor staff has been notified for Table #{tableNumber}. They will be at your table shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {SERVICE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSendRequest(opt.label)}
                  className="w-full p-3 rounded-2xl border border-slate-200/90 hover:border-amber-400 hover:bg-amber-50/50 flex items-center justify-between transition-all cursor-pointer group text-left shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-amber-200/70 text-slate-700 group-hover:text-amber-900 flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">{opt.label}</h4>
                      <p className="text-[10px] text-slate-500">{opt.desc}</p>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold text-brand-600 group-hover:translate-x-0.5 transition-transform">
                    Request →
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
