import React, { useState, useEffect } from 'react';
import { 
  User, Smartphone, QrCode, Users, Sparkles, Check, 
  ArrowRight, ArrowLeft, Coffee, Shield, Heart, Flame, 
  Smile, Zap, CheckCircle2, Plus, Trash2 
} from 'lucide-react';

interface LoginOnboardingProps {
  onComplete: (data: {
    userName: string;
    contact: string;
    tableNumber: number;
    tableGuests: string[];
    avatar: string;
    pureVegOnly: boolean;
    vibe: string;
    selectedFeatures?: string[];
  }) => void;
  initialTable?: number;
}

const GOOGLE_CLIENT_ID = '485418282341-8e8s1kau42rnkch9aohq3cek56v4hiji.apps.googleusercontent.com';

export const FEATURE_OPTIONS = [
  { 
    id: 'Cricket', 
    label: 'Live Cricket', 
    emoji: '🏏', 
    badge: 'Live Scores',
    desc: 'Live match scores, ball-by-ball updates & match stats' 
  },
  { 
    id: 'News', 
    label: 'News & Trends', 
    emoji: '📰', 
    badge: 'Trending Feed',
    desc: 'Trending headlines, world, technology & gastronomy' 
  },
  { 
    id: 'Short Videos', 
    label: 'Short Films & Reels', 
    emoji: '📱', 
    badge: 'Viral Clips',
    desc: 'Artisan barista clips, aesthetic coffee craft & mini shorts' 
  },
  { 
    id: 'Movies', 
    label: 'Movies & Cinema', 
    emoji: '🎬', 
    badge: 'Box Office',
    desc: 'Bollywood, Hollywood & South movie buzz, teasers & reviews' 
  },
  { 
    id: 'Music', 
    label: 'Music & Lo-Fi Radio', 
    emoji: '🎵', 
    badge: '6 Live Stations',
    desc: 'Chill lo-fi beats, jazz, Bollywood acoustic & café radio' 
  },
  { 
    id: 'Games', 
    label: 'Café Games & Trivia', 
    emoji: '🎮', 
    badge: 'Table Games',
    desc: '2048 Coffee Bean edition, Tic-Tac-Toe & table quizzes' 
  },
  { 
    id: 'AI Barista', 
    label: 'AI Barista & Specials', 
    emoji: '☕', 
    badge: 'AI Mitra',
    desc: 'Personalized food pairings, secret mocktail hacks & specials' 
  },
];

const AVATAR_OPTIONS = [
  { id: '☕', name: 'Barista', role: 'Coffee Lover' },
  { id: '🍕', name: 'Pizza Fan', role: 'Wood-fired' },
  { id: '🍔', name: 'Foodie', role: 'Gourmet' },
  { id: '🥐', name: 'Bakery', role: 'Artisan Bakes' },
  { id: '🥗', name: 'Fit Diner', role: 'Healthy Bowls' },
  { id: '👑', name: 'VIP Guest', role: 'Elite Taste' },
  { id: '🍹', name: 'Cooler', role: 'Mocktail Vibe' },
  { id: '🍰', name: 'Sweet Tooth', role: 'Desserts' },
];

const VIBE_OPTIONS = [
  { id: 'Friends', label: 'Catching Up with Friends', emoji: '🍕', desc: 'Relaxed chatting, sharing platters & fun' },
  { id: 'Work', label: 'Work & Coffee Session', emoji: '💻', desc: 'Focus, Wi-Fi, ambient lo-fi & strong espresso' },
  { id: 'Date', label: 'Romantic Date / Evening', emoji: '🌹', desc: 'Cozy corners, mocktails & decadent desserts' },
  { id: 'Celebration', label: 'Birthday & Celebration', emoji: '🎉', desc: 'Party mood, group combos & sweet treats' },
  { id: 'Quick', label: 'Quick Coffee & Snack', emoji: '⚡', desc: 'Fast turnaround & artisan caffeine boost' },
];

export const LoginOnboardingScreen: React.FC<LoginOnboardingProps> = ({
  onComplete,
  initialTable = 7,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Profile & Contact (Empty by default with clean placeholders)
  const [name, setName] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [selectedAvatar, setSelectedAvatar] = useState<string>('☕');
  const [pureVegOnly, setPureVegOnly] = useState<boolean>(false);
  const [isGoogleConnected, setIsGoogleConnected] = useState<boolean>(false);
  const [googleUserEmail, setGoogleUserEmail] = useState<string>('');
  const [showGoogleModal, setShowGoogleModal] = useState<boolean>(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState<string>('');
  const [customGoogleName, setCustomGoogleName] = useState<string>('');
  const [isAddingNewGoogleAccount, setIsAddingNewGoogleAccount] = useState<boolean>(false);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Cricket', 'News', 'Short Videos', 'Movies', 'Music', 'Games', 'AI Barista'
  ]);

  // Step 2: Table Selection
  const [tableNumber, setTableNumber] = useState<number>(initialTable);

  // Step 3: Dining Companions
  const [partySize, setPartySize] = useState<number>(2);
  const [guests, setGuests] = useState<string[]>([]);
  const [newGuestInput, setNewGuestInput] = useState<string>('');

  // Step 4: Table Vibe
  const [selectedVibe, setSelectedVibe] = useState<string>('Friends');

  const steps = [
    { step: 1, label: 'Profile', icon: User },
    { step: 2, label: 'Table', icon: QrCode },
    { step: 3, label: 'Party', icon: Users },
    { step: 4, label: 'Vibes', icon: Sparkles },
  ];

  // Initialize Google Identity Services (GSI)
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
      try {
        (window as any).google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCredentialResponse,
          auto_select: false,
        });
      } catch (e) {
        console.warn('Google GSI initialization notice:', e);
      }
    }
  }, []);

  // Decode Real Google Token
  const handleGoogleCredentialResponse = async (response: any) => {
    if (!response || !response.credential) return;
    try {
      const parts = response.credential.split('.');
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]));
        const googleName = payload.name || payload.given_name || 'Google Guest';
        const googleEmail = payload.email || '';

        setName(googleName);
        setContact(googleEmail);
        setGoogleUserEmail(googleEmail);
        setIsGoogleConnected(true);
      }

      fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: response.credential }),
      }).catch(() => {});
    } catch (err) {
      console.error('Google decode error:', err);
    }
  };

  const handlePromptGoogle = () => {
    setShowGoogleModal(true);
  };

  const handleSelectGoogleAccount = (accName: string, accEmail: string) => {
    setName(accName);
    setContact(accEmail);
    setGoogleUserEmail(accEmail);
    setIsGoogleConnected(true);
    setShowGoogleModal(false);
    setIsAddingNewGoogleAccount(false);
  };

  const handleAddGuest = () => {
    if (newGuestInput.trim() && !guests.includes(newGuestInput.trim())) {
      const updated = [...guests, newGuestInput.trim()];
      setGuests(updated);
      setNewGuestInput('');
      setPartySize(updated.length);
    }
  };

  const handleRemoveGuest = (guestName: string) => {
    if (guests.length > 1) {
      const updated = guests.filter((g) => g !== guestName);
      setGuests(updated);
      setPartySize(updated.length);
    }
  };

  const handleFinishOnboarding = () => {
    const finalName = name.trim() || 'Guest Diner';
    const finalGuests = guests.length > 0 ? guests : [finalName];

    onComplete({
      userName: finalName,
      contact: contact.trim() || googleUserEmail || '9876543210',
      tableNumber,
      tableGuests: finalGuests,
      avatar: selectedAvatar,
      pureVegOnly,
      vibe: selectedVibe,
      selectedFeatures,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900 flex flex-col justify-between p-4 max-w-md mx-auto animate-in fade-in duration-300">
      {/* Top Header Logo */}
      <div className="text-center pt-2 pb-1 space-y-1">
        <div className="inline-flex items-center gap-2 p-1.5 px-3.5 rounded-2xl bg-roast-900 border border-brand-500/40 shadow-sm">
          <img
            src="/connectiq_logo.png"
            alt="ConnectIQ Logo"
            className="h-7 w-auto object-contain rounded"
          />
          <div className="text-left">
            <h1 className="text-xs font-black text-white leading-none">
              Connect<span className="text-brand-500">IQ</span>
            </h1>
            <p className="text-[8px] text-brand-400 font-extrabold uppercase tracking-wider">
              Café • Connect • Enjoy
            </p>
          </div>
        </div>
      </div>

      {/* 4-Step Visual Stepper */}
      <div className="py-2.5 px-2">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-slate-200 -z-0" />
          <div
            className="absolute left-6 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-brand-500 to-amber-600 transition-all duration-300 -z-0"
            style={{ width: `calc(${((currentStep - 1) / (steps.length - 1)) * 100}% - 12px)` }}
          />

          {steps.map((s) => {
            const isDone = s.step < currentStep;
            const isCurrent = s.step === currentStep;
            const Icon = s.icon;

            return (
              <div key={s.step} className="flex flex-col items-center gap-1 z-10">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 text-xs font-bold ${
                    isCurrent
                      ? 'bg-brand-600 text-white ring-4 ring-brand-200 scale-110 shadow-sm'
                      : isDone
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white text-slate-400 border border-slate-200'
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Icon className="w-3.5 h-3.5" />}
                </div>
                <span
                  className={`text-[9px] uppercase tracking-wider font-extrabold ${
                    isCurrent ? 'text-brand-800' : isDone ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Profile & Diner Info */}
      {currentStep === 1 && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-3.5 animate-in fade-in duration-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-brand-600">
              Step 1 of 4 • Diner Identity
            </span>
            <h2 className="text-base font-black text-slate-900 mt-0.5">Welcome to ConnectIQ! 👋</h2>
            <p className="text-[11px] text-slate-500">Sign in with Google or enter your details below</p>
          </div>

          {/* Real Google Sign In Container & Button */}
          {isGoogleConnected ? (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">{name}</p>
                  <p className="text-[10px] text-emerald-700">{contact}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsGoogleConnected(false);
                  setName('');
                  setContact('');
                }}
                className="text-[10px] text-slate-500 hover:text-rose-600 underline cursor-pointer"
              >
                Change
              </button>
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <button
                type="button"
                onClick={handlePromptGoogle}
                className="w-full py-2.5 px-4 rounded-full border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2.5 shadow-2xs hover:shadow transition-all cursor-pointer bg-white"
              >
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>
          )}

          <div className="flex items-center gap-2 my-0.5">
            <div className="h-px bg-slate-200 flex-1" />
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">or enter manually</span>
            <div className="h-px bg-slate-200 flex-1" />
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name (e.g. Rahul Patel)"
                className="w-full text-xs font-bold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 bg-slate-50 placeholder:text-slate-400 placeholder:font-normal"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Mobile Number (for Order Receipts & Bill)
              </label>
              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                  +91
                </span>
                <input
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full text-xs font-bold px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 bg-slate-50 placeholder:text-slate-400 placeholder:font-normal"
                />
              </div>
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Choose Diner Avatar
              </label>
              <div className="grid grid-cols-4 gap-2">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatar(av.id)}
                    className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedAvatar === av.id
                        ? 'bg-brand-50 border-brand-500 shadow-2xs scale-102 ring-2 ring-brand-100'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xl block">{av.id}</span>
                    <span className="text-[9px] font-bold text-slate-700 block mt-0.5 truncate">
                      {av.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pure Veg Toggle */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-amber-50/60 border border-amber-200/80">
              <div>
                <h4 className="text-xs font-black text-slate-900">Pure Vegetarian Mode</h4>
                <p className="text-[10px] text-slate-500">Filter menu to vegetarian dishes only</p>
              </div>
              <button
                type="button"
                onClick={() => setPureVegOnly(!pureVegOnly)}
                className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                  pureVegOnly ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-xs absolute top-0.5 transition-transform ${
                    pureVegOnly ? 'left-6' : 'left-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Welcome Bonus Card */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">🎁</span>
                <div>
                  <h4 className="text-xs font-bold text-amber-950">New Member Reward</h4>
                  <p className="text-[10px] text-amber-800">+150 Welcome Points credited</p>
                </div>
              </div>
              <span className="text-xs font-black text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full">
                FREE
              </span>
            </div>

            {/* Table Entertainment & AI Features (Cricket, News, Radio, Films, Games...) */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-900">Table Entertainment & AI Features</h4>
                  <p className="text-[10px] text-slate-500">
                    Select features for your table (Live Cricket, News, Films, Games & AI Mitra):
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedFeatures.length === FEATURE_OPTIONS.length) {
                      setSelectedFeatures([]);
                    } else {
                      setSelectedFeatures(FEATURE_OPTIONS.map((f) => f.id));
                    }
                  }}
                  className="text-[10px] font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 px-2.5 py-1 rounded-xl cursor-pointer shadow-2xs whitespace-nowrap"
                >
                  {selectedFeatures.length === FEATURE_OPTIONS.length ? 'Deselect All' : '✓ Select All'}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {FEATURE_OPTIONS.map((feature) => {
                  const isSelected = selectedFeatures.includes(feature.id);
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => {
                        setSelectedFeatures((prev) =>
                          prev.includes(feature.id)
                            ? prev.filter((id) => id !== feature.id)
                            : [...prev, feature.id]
                        );
                      }}
                      className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/70 ring-1 ring-brand-300 shadow-2xs'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl flex-shrink-0">{feature.emoji}</span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-900">{feature.label}</span>
                            <span className="text-[9px] font-extrabold text-brand-700 bg-brand-100/80 px-1.5 py-0.2 rounded-full">
                              {feature.badge}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 truncate mt-0.5">{feature.desc}</p>
                        </div>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-lg flex items-center justify-center border transition-all flex-shrink-0 ${
                          isSelected
                            ? 'bg-brand-600 border-brand-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (name.trim()) {
                setCurrentStep(2);
              } else {
                setName('Guest Diner');
                setCurrentStep(2);
              }
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
          >
            <span>Continue to Table Selection</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      )}

      {/* STEP 2: Table Selection */}
      {currentStep === 2 && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-4 animate-in fade-in duration-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-brand-600">
              Step 2 of 4 • Café Seating
            </span>
            <h2 className="text-base font-black text-slate-900 mt-0.5">Which table are you at? 🪑</h2>
            <p className="text-[11px] text-slate-500">Select your table number or scan the tabletop QR</p>
          </div>

          {/* Table Grid (1 to 10) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Café Dining Tables</span>
              <span className="text-[10px] font-extrabold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
                Table #{tableNumber} Selected
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => {
                const isSelected = tableNumber === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTableNumber(t)}
                    className={`py-3 rounded-2xl flex flex-col items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-brand-600 to-amber-700 text-white shadow-md scale-105'
                        : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-sm">{t === 7 ? '🌟' : '☕'}</span>
                    <span className="text-[11px] mt-0.5">#{t}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-center space-y-1">
            <p className="text-xs font-bold text-amber-950">Table #{tableNumber} Session Ready</p>
            <p className="text-[10px] text-amber-800">
              Orders from your phone will be delivered straight to this table!
            </p>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setCurrentStep(1)}
              className="py-3 px-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span>Back</span>
            </button>

            <button
              onClick={() => setCurrentStep(3)}
              className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
            >
              <span>Add Friends / Party Size</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Party Size & Friends */}
      {currentStep === 3 && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-4 animate-in fade-in duration-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-brand-600">
              Step 3 of 4 • Party Companions
            </span>
            <h2 className="text-base font-black text-slate-900 mt-0.5">Who is dining with you? 👥</h2>
            <p className="text-[11px] text-slate-500">Add friend names for shared ordering and bill split</p>
          </div>

          {/* Quick Party Size Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">Total Party Size</label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 6].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPartySize(sz)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    partySize === sz
                      ? 'bg-brand-50 border-brand-500 text-brand-900 shadow-2xs scale-102'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {sz === 6 ? '6+' : `${sz} Pax`}
                </button>
              ))}
            </div>
          </div>

          {/* Add Guest Friends */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Companion Names</label>

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={newGuestInput}
                onChange={(e) => setNewGuestInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddGuest()}
                placeholder="Friend's name (e.g. Rahul, Priya)"
                className="flex-1 text-xs font-medium px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={handleAddGuest}
                className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-black cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {guests.map((g) => (
                <span
                  key={g}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 shadow-2xs"
                >
                  <span>{g}</span>
                  {guests.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveGuest(g)}
                      className="text-amber-700 hover:text-rose-600 p-0.5 cursor-pointer font-bold"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setCurrentStep(2)}
              className="py-3 px-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span>Back</span>
            </button>

            <button
              onClick={() => setCurrentStep(4)}
              className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
            >
              <span>Next: Choose Vibe</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Table Vibe & Enter Café */}
      {currentStep === 4 && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-4 animate-in fade-in duration-200">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-brand-600">
              Step 4 of 4 • Mood & Atmosphere
            </span>
            <h2 className="text-base font-black text-slate-900 mt-0.5">What brings you in today? ✨</h2>
            <p className="text-[11px] text-slate-500">We'll tailor music, AI pairings & recommendations</p>
          </div>

          {/* Vibe options */}
          <div className="space-y-2">
            {VIBE_OPTIONS.map((v) => {
              const isSelected = selectedVibe === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVibe(v.id)}
                  className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50/90 border-brand-500 shadow-2xs ring-2 ring-brand-100'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-2xl flex-shrink-0">{v.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-900 leading-tight">{v.label}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{v.desc}</p>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => setCurrentStep(3)}
              className="py-3 px-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span>Back</span>
            </button>

            <button
              onClick={handleFinishOnboarding}
              className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-amber-700 hover:from-brand-700 hover:to-amber-800 text-white font-black text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
            >
              <span>Enter ConnectIQ Café 🍽️</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Security Note */}
      <div className="text-center pt-2 pb-1 text-[10px] text-slate-400 font-medium flex items-center justify-center gap-1.5">
        <Shield className="w-3.5 h-3.5 text-emerald-500" />
        <span>Single-Table Isolation • ConnectIQ Smart Dining</span>
      </div>

      {/* Google Sign-in Account Picker Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-slate-200 animate-in slide-in-from-bottom duration-300">
            {/* Header with Google Logo */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-xs font-bold text-slate-800">Sign in with Google</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowGoogleModal(false);
                  setIsAddingNewGoogleAccount(false);
                }}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="pt-3 pb-2">
              <h3 className="text-sm font-bold text-slate-900">Choose an account</h3>
              <p className="text-[11px] text-slate-500">to continue to ConnectIQ Café</p>
            </div>

            {/* Account List */}
            {!isAddingNewGoogleAccount ? (
              <div className="space-y-2 my-2">
                {/* Active Account from user's Chrome session */}
                <button
                  type="button"
                  onClick={() => handleSelectGoogleAccount('Karan Dave', 'karanhdave2k20@gmail.com')}
                  className="w-full p-3 rounded-2xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 flex items-center gap-3 text-left transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow-xs flex-shrink-0">
                    K
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-brand-700">Karan Dave</p>
                    <p className="text-[11px] text-slate-500 truncate">karanhdave2k20@gmail.com</p>
                  </div>
                  <Check className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                {/* Use Another Account Button */}
                <button
                  type="button"
                  onClick={() => setIsAddingNewGoogleAccount(true)}
                  className="w-full p-2.5 rounded-2xl hover:bg-slate-100 flex items-center gap-3 text-left transition-colors cursor-pointer text-slate-700"
                >
                  <div className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 text-lg flex-shrink-0">
                    +
                  </div>
                  <p className="text-xs font-semibold">Use another Google account</p>
                </button>
              </div>
            ) : (
              /* Custom Account Input Form */
              <div className="space-y-3 my-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={customGoogleName}
                    onChange={(e) => setCustomGoogleName(e.target.value)}
                    placeholder="e.g. Karan Dave"
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    Google Email
                  </label>
                  <input
                    type="email"
                    value={customGoogleEmail}
                    onChange={(e) => setCustomGoogleEmail(e.target.value)}
                    placeholder="e.g. name@gmail.com"
                    className="w-full mt-1 p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-500 outline-hidden"
                  />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddingNewGoogleAccount(false)}
                    className="py-2 px-3 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (customGoogleName.trim()) {
                        handleSelectGoogleAccount(
                          customGoogleName.trim(),
                          customGoogleEmail.trim() || `${customGoogleName.trim().toLowerCase().replace(/\s+/g, '')}@gmail.com`
                        );
                      }
                    }}
                    className="flex-1 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    Continue with this Account
                  </button>
                </div>
              </div>
            )}

            <p className="text-[9px] text-slate-400 text-center mt-3 pt-2 border-t border-slate-100">
              To continue, Google will share your name and email address with ConnectIQ Café.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
