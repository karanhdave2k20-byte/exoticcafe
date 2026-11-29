'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  QrCode, RefreshCw, X, CheckCircle2, Coffee, 
  ArrowRight, Users, Scan, Sparkles, Filter, User
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Modal from '../../components/Modal';
import OnboardingStepper from '../../components/OnboardingStepper';
import BackButton from '../../components/BackButton';
import TableQrCode from '../../components/TableQrCode';

export default function TableSelectPage() {
  const router = useRouter();
  const { setTableInfo, adminTables, serverIp, user } = useStore();

  const [mode, setMode] = useState<'view' | 'scan'>('view');
  const [isScanning, setIsScanning] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);
  const [detectedTable, setDetectedTable] = useState<number | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [capacityFilter, setCapacityFilter] = useState<'all' | '2' | '4' | 'large'>('all');
  const [expandedQrTableId, setExpandedQrTableId] = useState<number | null>(null);

  // Direct table entrance handler
  const handleEnterTable = (tableNo: string | number) => {
    const cleanNo = String(tableNo).trim();
    if (!cleanNo) return;
    setTableInfo(prev => ({ ...prev, tableNo: cleanNo }));
    if (typeof window !== 'undefined') {
      localStorage.setItem('th_table_no', cleanNo);
    }
    router.push(`/table/${cleanNo}`);
  };

  // Scroll to top on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const handleScanSuccess = useCallback(() => {
    const tableId = 1;
    setDetectedTable(tableId);
    setIsScanning(false);
    setIsConfirmModalOpen(true);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mode === 'scan' && isScanning) {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            handleScanSuccess();
            return 100;
          }
          return prev + 4;
        });
      }, 40);
    }
    return () => clearInterval(interval);
  }, [mode, isScanning, handleScanSuccess]);

  const startScanning = () => {
    setScanProgress(0);
    setIsScanning(true);
    setIsConfirmModalOpen(false);
    setMode('scan');
  };

  const finalizeScan = () => {
    if (detectedTable) {
      handleEnterTable(detectedTable);
    }
  };

  // Fallback tables if admin tables empty
  const defaultTables = [
    { id: 1, seats: 4, status: 'Free', zone: 'Terrace Garden Booth' },
    { id: 2, seats: 2, status: 'Free', zone: 'Window Espresso Bar' },
    { id: 3, seats: 6, status: 'Free', zone: 'Artisan Family Table' },
    { id: 4, seats: 4, status: 'Free', zone: 'Courtyard Booth' },
    { id: 5, seats: 4, status: 'Free', zone: 'Roastery View Table' },
    { id: 6, seats: 2, status: 'Free', zone: 'Cozy Library Nook' },
    { id: 7, seats: 8, status: 'Free', zone: 'VIP Lounge Suite' },
    { id: 8, seats: 4, status: 'Free', zone: 'Garden Patio Table' },
  ];

  const sourceTables = adminTables.length > 0 ? adminTables : defaultTables;

  const displayTables = useMemo(() => {
    return sourceTables.map((t, idx) => {
      const fallback = defaultTables[idx % defaultTables.length];
      return {
        ...fallback,
        ...t,
        zone: t.zone || fallback.zone,
      };
    }).filter(t => {
      if (capacityFilter === '2') return t.seats <= 2;
      if (capacityFilter === '4') return t.seats === 3 || t.seats === 4;
      if (capacityFilter === 'large') return t.seats >= 5;
      return true;
    });
  }, [sourceTables, capacityFilter]);

  // Vibrant Theme Camera Scanner Modal
  if (mode === 'scan') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-2xl flex flex-col justify-between p-6 text-white animate-fade-in">
        <div className="flex items-center justify-between z-10 pt-4 max-w-md mx-auto w-full">
          <button
            onClick={() => setMode('view')}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md shadow-sm transition-all"
            title="Cancel"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-purple-400">
              Table QR Camera
            </span>
            <span className="text-xs font-bold text-slate-200">
              Align Table QR Code
            </span>
          </div>
          <button
            onClick={startScanning}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md shadow-sm transition-all"
            title="Rescan"
          >
            <RefreshCw className={`w-5 h-5 ${isScanning ? 'animate-spin text-purple-400' : ''}`} />
          </button>
        </div>

        {/* Viewfinder Target */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-dashed border-purple-500/40 rounded-3xl animate-pulse" />
          
          <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-purple-500 rounded-tl-xl shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-purple-500 rounded-tr-xl shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-purple-500 rounded-bl-xl shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-purple-500 rounded-br-xl shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

          <div 
            className="absolute left-4 right-4 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_15px_#A855F7] transition-all duration-75"
            style={{ top: `${scanProgress}%` }}
          />

          <div className="flex flex-col items-center gap-3">
            <QrCode className="w-20 h-20 text-purple-400/60" />
            <span className="text-xs font-bold text-slate-900 bg-white/90 px-3 py-1 rounded-full shadow-lg">
              Point camera at Table QR
            </span>
          </div>
        </div>

        <div className="max-w-md mx-auto w-full flex flex-col items-center gap-3 pb-8">
          <button
            onClick={handleScanSuccess}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-lg transition-all"
          >
            Simulate Instant QR Scan (Table #1)
          </button>
        </div>

        <Modal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          title="Table QR Detected"
        >
          <div className="flex flex-col items-center text-center gap-4 py-2">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold font-serif text-roast-900">
                Welcome to Table #{detectedTable}
              </h3>
              <p className="text-xs text-muted mt-1">
                You scanned Table #{detectedTable}. Ready to join this table session?
              </p>
            </div>

            <div className="w-full flex gap-3 mt-2">
              <button
                onClick={() => setIsConfirmModalOpen(false)}
                className="btn-secondary flex-1 py-3 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={finalizeScan}
                className="btn-primary flex-1 py-3 text-xs font-bold shadow-gold"
              >
                Join Table #{detectedTable}
              </button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  const userName = user?.n || user?.name || '';

  return (
    <div className="w-full max-w-[1920px] mx-auto py-2 sm:py-3 flex flex-col gap-5 animate-fade-in pb-16 px-1 sm:px-2">
      {/* Navigation & Stepper */}
      <div className="flex items-center justify-between">
        <BackButton href="/" label="Back to Profile" />
        {userName && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-caramel-50 border border-caramel-200 text-caramel-800 text-xs font-bold">
            <User className="w-3.5 h-3.5 text-caramel-600" />
            <span>Diner: {userName}</span>
          </div>
        )}
      </div>

      <OnboardingStepper currentStep={2} />

      {/* 🌟 Header Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between pb-4 border-b border-purple-100/80 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-purple-900 text-[11px] font-bold tracking-wider uppercase mb-1.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Step 2 of 5 • Table Selection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-roast-900 tracking-tight">
            Choose or Scan Your Table
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl leading-relaxed">
            Every café table has its own unique QR code. Point your phone camera or select your table below to begin ordering.
          </p>
        </div>

        {/* Action & Filter Row */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          {/* Capacity Filter Pills */}
          <div className="inline-flex items-center p-1 rounded-full bg-white border border-purple-200/80 shadow-xs text-xs font-bold text-roast-900">
            <button
              onClick={() => setCapacityFilter('all')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                capacityFilter === 'all' 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs' 
                  : 'text-muted hover:text-roast-900'
              }`}
            >
              All ({sourceTables.length})
            </button>
            <button
              onClick={() => setCapacityFilter('2')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                capacityFilter === '2' 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs' 
                  : 'text-muted hover:text-roast-900'
              }`}
            >
              2 Seats
            </button>
            <button
              onClick={() => setCapacityFilter('4')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                capacityFilter === '4' 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs' 
                  : 'text-muted hover:text-roast-900'
              }`}
            >
              4 Seats
            </button>
            <button
              onClick={() => setCapacityFilter('large')}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                capacityFilter === 'large' 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs' 
                  : 'text-muted hover:text-roast-900'
              }`}
            >
              6-8 Seats
            </button>
          </div>

          <button
            onClick={startScanning}
            className="btn-secondary py-2 px-4 text-xs font-bold border-purple-300 hover:border-purple-500 text-purple-900 flex items-center gap-2 shadow-xs rounded-full bg-white hover:bg-purple-50 transition-all cursor-pointer"
          >
            <Scan className="w-4 h-4 text-purple-600" />
            <span>Camera Scanner</span>
          </button>
        </div>
      </div>

      {/* 🏷️ Clean Café Table Grid (Responsive Cards without cluttering QR codes) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
        {displayTables.map(t => {
          const tableNumStr = String(t.id).padStart(2, '0');
          const isOccupied = t.status === 'Occupied';
          const isQrOpen = expandedQrTableId === t.id;

          return (
            <div
              key={t.id}
              className="table-card p-4 flex flex-col justify-between gap-3 bg-white hover:bg-white rounded-3xl border-2 border-purple-100 hover:border-purple-400 shadow-sm hover:shadow-lg transition-all duration-300 w-full"
            >
              {/* Plaque Header */}
              <div className="flex items-start justify-between w-full border-b border-purple-100/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-purple-700 flex items-center justify-center text-white font-black text-xs shadow-xs">
                    №{tableNumStr}
                  </div>
                  <div>
                    <h2 className="text-base font-bold font-serif text-roast-900 leading-tight">
                      Table {tableNumStr}
                    </h2>
                    <span className="text-[11px] text-muted font-medium block">
                      {t.zone}
                    </span>
                  </div>
                </div>

                {/* Capacity & Live Status Indicator */}
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-purple-900 bg-purple-50 border border-purple-200/80 px-2 py-0.5 rounded-full">
                    <Users className="w-3 h-3 text-purple-600" />
                    <span>{t.seats || 4} Seats</span>
                  </div>
                  {isOccupied ? (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <span>Occupied</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Ready</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Table Visual or Collapsed QR Stand */}
              {isQrOpen ? (
                <div className="relative p-3 bg-white rounded-2xl border-2 border-purple-200 shadow-inner flex flex-col items-center justify-center gap-2 animate-fade-in">
                  <TableQrCode
                    tableId={t.id}
                    serverIp={serverIp}
                    size={140}
                    className="rounded-xl shadow-xs"
                  />
                  <span className="text-[10px] text-purple-700 font-bold">
                    Scan with camera or click Select
                  </span>
                </div>
              ) : (
                <div className="py-4 px-3 rounded-2xl bg-gradient-to-b from-purple-50/50 via-warm-subtle/40 to-white border border-purple-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-purple-200 flex items-center justify-center text-purple-600 shadow-xs">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Café Booth Seating
                      </span>
                      <span className="text-[10px] text-muted">
                        Sanitized &amp; active session ready
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedQrTableId(t.id)}
                    className="p-2 rounded-xl bg-white border border-purple-200 text-purple-700 hover:text-purple-900 hover:bg-purple-50 text-[10px] font-bold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                    title="View Table QR Code"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>View QR</span>
                  </button>
                </div>
              )}

              {/* Action Area */}
              <div className="w-full flex items-center gap-2 pt-1">
                {isQrOpen && (
                  <button
                    type="button"
                    onClick={() => setExpandedQrTableId(null)}
                    className="py-2.5 px-3 rounded-xl bg-warm-subtle border border-warm-border text-muted hover:text-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    Hide
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleEnterTable(t.id)}
                  className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all rounded-xl cursor-pointer ${
                    isOccupied
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-700 text-white'
                  }`}
                >
                  <span>{isOccupied ? 'Join Active Table' : `Select Table ${tableNumStr}`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
