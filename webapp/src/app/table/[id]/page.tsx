'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  AlertTriangle, CheckCircle, ArrowRight, 
  Clock, Users, Copy, Check, Sparkles, Scan, Zap
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import OnboardingStepper from '../../../components/OnboardingStepper';
import BackButton from '../../../components/BackButton';
import TableQrCode from '../../../components/TableQrCode';

function TableContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useParams();
  const isInvite = searchParams.get('invite') === 'true';

  const tableId = (routeParams?.id as string) || '1';
  const tableNumStr = String(tableId).padStart(2, '0');

  const { setTableInfo, user, serverIp, showToast, startTableSession } = useStore();

  const [isLoading, setIsLoading] = useState(true);
  const [isOccupied, setIsOccupied] = useState(false);
  const [bookingConflictMessage, setBookingConflictMessage] = useState('');
  const [tableData, setTableData] = useState<{ id: number; status: string; seats: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }

    const checkTable = async () => {
      try {
        const res = await fetch(`/api/database/tables/${tableId}`);
        const data = await res.json();
        setTableData(data);

        // Check active reservations within the next 60 mins
        try {
          const syncRes = await fetch('/api/database/sync');
          const syncData = await syncRes.json();
          const tableBookings = syncData.bookings?.filter(
            (b: any) => parseInt(b.tableId) === parseInt(tableId)
          ) || [];

          const now = new Date();
          const todayStr = now.toISOString().split('T')[0];
          for (const b of tableBookings) {
            if (!b.time) continue;
            if (b.date && b.date !== todayStr) continue;
            let finalHours = 0;
            let finalMinutes = 0;
            const timeStr = b.time.toLowerCase();

            if (timeStr.includes('am') || timeStr.includes('pm')) {
              const [time, modifier] = timeStr.split(' ');
              const [h, m] = time.split(':').map(Number);
              finalHours = (modifier === 'pm' && h < 12) ? h + 12 : (modifier === 'am' && h === 12) ? 0 : h;
              finalMinutes = m || 0;
            } else {
              const [h, m] = timeStr.split(':').map(Number);
              finalHours = h;
              finalMinutes = m || 0;
            }

            const bookingDate = new Date();
            bookingDate.setHours(finalHours, finalMinutes, 0, 0);
            const diffMins = Math.floor((bookingDate.getTime() - now.getTime()) / 60000);

            if (diffMins > 0 && diffMins <= 60) {
              setBookingConflictMessage(`Reserved! Guest arriving in ${diffMins} min (${b.time}).`);
              break;
            }
          }
        } catch (e) {}

        // Set table in context
        setTableInfo(prev => ({ ...prev, tableNo: tableId })); 
        if (typeof window !== 'undefined') { 
          localStorage.setItem('th_table_no', String(tableId)); 
        }

        if (!isInvite && data && (data.status === 'Occupied' || data.status === 'Reserved')) {
          setIsOccupied(true);
        }
      } catch (err) {
        setTableInfo(prev => ({ ...prev, tableNo: tableId })); 
        if (typeof window !== 'undefined') { 
          localStorage.setItem('th_table_no', String(tableId)); 
        }
      } finally {
        setIsLoading(false);
      }
    };

    checkTable();
  }, [tableId, setTableInfo, isInvite]);

  const handleCopyTableLink = () => {
    if (typeof window !== 'undefined') {
      const hostname = serverIp && serverIp !== 'localhost' ? serverIp : window.location.hostname || 'localhost';
      const port = window.location.port ? `:${window.location.port}` : '';
      const tableUrl = `${window.location.protocol}//${hostname}${port}/table/${tableId}`;
      navigator.clipboard.writeText(tableUrl);
      setCopied(true);
      showToast('Table QR link copied! Share with seated companions. 📋', 'success');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const [isStartingSession, setIsStartingSession] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [localUser, setLocalUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      try {
        const u = localStorage.getItem('th_user');
        if (u) setLocalUser(JSON.parse(u));
      } catch (e) {}
    }
  }, []);

  const hasProfile = mounted && Boolean(user?.n || user?.name || localUser?.n || localUser?.name);
  const profileName = user?.n || user?.name || localUser?.n || localUser?.name || 'Guest';
  const profileContact = user?.c || user?.contact || localUser?.c || localUser?.contact || '';

  const handleDirectToMenu = async () => {
    try {
      setIsStartingSession(true);
      setTableInfo(prev => ({ ...prev, tableNo: String(tableId) }));
      if (typeof window !== 'undefined') {
        localStorage.setItem('th_table_no', String(tableId));
      }

      await startTableSession(tableId);

      showToast(`Welcome back, ${profileName}! Table #${tableNumStr} activated. 🍽️`, 'success');
      router.push('/menu');
    } catch (e) {
      console.error('Direct to menu error:', e);
      router.push('/menu');
    } finally {
      setIsStartingSession(false);
    }
  };

  const handleProceed = () => {
    if (hasProfile) {
      router.push('/people');
    } else {
      router.push(`/?table=${tableId}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-6 flex flex-col gap-6 animate-fade-in pb-16 px-2">
      <div className="flex items-center justify-between">
        <BackButton href={`/?table=${tableId}`} label="Back to Profile" />
      </div>

      <OnboardingStepper currentStep={2} />

      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-warm-border bg-gradient-to-b from-[#FFFFFF] to-warm-subtle shadow-glass relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Authentic Table QR Code Stand Plaque */}
          <div className="lg:col-span-5 flex flex-col items-center text-center gap-4">
            <div className="w-full max-w-[300px] p-5 bg-white rounded-3xl border-2 border-purple-200 shadow-xl flex flex-col items-center gap-3 relative group">
              {/* Plaque Header Badge */}
              <div className="w-full flex items-center justify-between border-b border-purple-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-[11px] font-black shadow-xs">
                    №{tableNumStr}
                  </div>
                  <span className="font-sans font-black text-sm text-roast-900 tracking-tight">
                    Table #{tableNumStr} Stand
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Ready</span>
                </div>
              </div>

              {/* QR Stand Frame */}
              <div className="relative p-3 bg-white rounded-2xl border-2 border-purple-100 shadow-inner flex items-center justify-center w-full">
                {/* Target Corners */}
                <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-purple-600 rounded-tl-sm pointer-events-none" />
                <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-purple-600 rounded-tr-sm pointer-events-none" />
                <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-purple-600 rounded-bl-sm pointer-events-none" />
                <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-purple-600 rounded-br-sm pointer-events-none" />

                <TableQrCode 
                  tableId={tableId} 
                  serverIp={serverIp} 
                  size={210} 
                  className="shadow-xs transition-transform group-hover:scale-105 duration-200" 
                />
              </div>

              {/* QR Help label */}
              <p className="text-[11px] text-muted flex items-center justify-center gap-1 leading-tight">
                <Scan className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                <span>Scan with phone camera to join session</span>
              </p>

              {/* Copy Link Button */}
              <button
                type="button"
                onClick={handleCopyTableLink}
                className="w-full py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-purple-200 cursor-pointer shadow-2xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-purple-600" />}
                <span>{copied ? 'Link Copied!' : 'Copy Table QR Link'}</span>
              </button>
            </div>

            {/* Status Alert Box */}
            {isLoading ? (
              <div className="flex items-center gap-2 text-xs text-muted">
                <div className="w-4 h-4 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                <span>Verifying table seating status...</span>
              </div>
            ) : isOccupied || bookingConflictMessage ? (
              <div className="p-3.5 rounded-2xl bg-caramel-50 border border-caramel-200 text-caramel-900 text-xs flex items-center gap-3 text-left w-full max-w-[300px] shadow-sm">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 text-caramel-600" />
                <div>
                  <p className="font-bold">Reservation Alert</p>
                  <p className="mt-0.5 text-[11px]">{bookingConflictMessage || 'Table is marked active.'}</p>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2.5 text-left w-full max-w-[300px] shadow-xs">
                <CheckCircle className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                <div>
                  <p className="font-bold text-[11px]">Table #{tableId} Sanitized &amp; Ready</p>
                  <p className="text-[10px] text-emerald-800">Capacity: {tableData?.seats || 4} guests</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Confirmation & Session Features */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-[11px] font-bold tracking-wider uppercase mb-2 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>Step 2 of 5 • Table QR Scanned</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-black text-roast-900 leading-tight">
                Welcome to ConnectIQ
              </h1>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-purple-700 mt-1">
                You are joining Table {tableNumStr}
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed">
                {isInvite 
                  ? 'You were invited by your table companion to join this shared dining session.'
                  : 'Your dedicated table session is activated. Order together, split the bill, and track your food.'}
              </p>
            </div>

            {/* Returning Customer Welcome Banner */}
            {hasProfile && (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 border border-purple-200 flex items-center justify-between gap-3 shadow-2xs animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-xs flex-shrink-0">
                    {profileName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-purple-600" />
                      Saved Profile Recognized
                    </span>
                    <h4 className="font-bold text-sm text-slate-900 leading-tight">
                      Welcome back, {profileName}!
                    </h4>
                    <span className="text-[11px] text-slate-500 font-mono">{profileContact}</span>
                  </div>
                </div>

                <Link
                  href={`/?table=${tableId}`}
                  className="text-xs font-bold text-purple-700 hover:text-purple-900 underline whitespace-nowrap"
                >
                  Edit Profile
                </Link>
              </div>
            )}

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-purple-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 border border-purple-200">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-roast-900 block font-bold text-xs">1 Table = 1 Shared Cart</strong>
                  <span className="text-[11px]">Everyone sitting at this table can order together in real time.</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-purple-100 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 border border-blue-200">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-roast-900 block font-bold text-xs">Live Kitchen Tracker</strong>
                  <span className="text-[11px]">Watch food get accepted, prepared, and served to Table #{tableId}.</span>
                </div>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              {hasProfile ? (
                <>
                  <button
                    type="button"
                    onClick={handleDirectToMenu}
                    disabled={isStartingSession}
                    className="btn-primary w-full py-4 text-sm font-bold shadow-gold flex items-center justify-center gap-2 group cursor-pointer bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white rounded-2xl active:scale-[0.99] transition-all"
                  >
                    {isStartingSession ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Activating Table #{tableNumStr}...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                        <span>Go Directly to Menu &amp; Order (Table #{tableNumStr})</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleProceed}
                    className="w-full py-3 text-xs font-bold text-purple-900 bg-purple-50 hover:bg-purple-100 rounded-2xl border border-purple-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-purple-600" />
                    <span>Dining with friends? Select Party Size &amp; Occasion</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleProceed}
                  className="btn-primary w-full py-4 text-sm font-bold shadow-gold flex items-center justify-center gap-2 group cursor-pointer bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-700 text-white rounded-2xl"
                >
                  <span>Create Profile &amp; Join Table #{tableNumStr}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              <Link
                href="/table-select"
                className="btn-secondary w-full py-3 text-xs font-semibold text-muted hover:text-roast-900 text-center rounded-2xl border border-warm-border hover:bg-white transition-all"
              >
                <span>Choose a Different Table</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TablePage() {
  return (
    <Suspense fallback={
      <div className="max-w-md mx-auto py-16 text-center text-purple-600">
        <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin mx-auto mb-3" />
        <p className="text-xs text-muted">Checking table status...</p>
      </div>
    }>
      <TableContent />
    </Suspense>
  );
}
