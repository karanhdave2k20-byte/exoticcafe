'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Briefcase, Users, Heart, Cake, Home, 
  BookOpen, Zap, Sparkles, ArrowRight, 
  ArrowLeft, Check, CheckCircle2, Music, 
  Trophy, Film, Gamepad2, Copy, Coffee, PenLine,
  Newspaper, Video
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import OnboardingStepper from '../../components/OnboardingStepper';
import BackButton from '../../components/BackButton';

// 🎯 Purpose of Meeting Options
const PURPOSE_OPTIONS = [
  {
    id: 'Business & Work Meeting',
    label: 'Business / Work Meeting',
    badge: 'Focus & Work',
    icon: Briefcase,
    emoji: '💼',
    color: 'border-blue-400 bg-blue-50/70 text-blue-900',
    iconBg: 'bg-blue-600 text-white',
    desc: 'Quiet zone, laptop focus, pour-over coffees & clean mess-free snacks.',
  },
  {
    id: 'Catching up with Friends',
    label: 'Catching up with Friends',
    badge: 'Social & Fun',
    icon: Users,
    emoji: '🥂',
    color: 'border-purple-400 bg-purple-50/70 text-purple-900',
    iconBg: 'bg-purple-600 text-white',
    desc: 'Sharing platters, loaded fries, artisan pizza, laughter & table games.',
  },
  {
    id: 'Romantic Date / Anniversary',
    label: 'Romantic Date / Anniversary',
    badge: 'Intimate Dining',
    icon: Heart,
    emoji: '💖',
    color: 'border-rose-400 bg-rose-50/70 text-rose-900',
    iconBg: 'bg-rose-600 text-white',
    desc: 'Candlelit mood, dessert pairings, artisan coolers & sweet conversation topics.',
  },
  {
    id: 'Birthday / Celebration',
    label: 'Birthday / Celebration',
    badge: 'Party & Festive',
    icon: Cake,
    emoji: '🎂',
    color: 'border-amber-400 bg-amber-50/70 text-amber-900',
    iconBg: 'bg-amber-600 text-white',
    desc: 'Festive combos, celebration brownies, upbeat café music & group cheer.',
  },
  {
    id: 'Family Gathering',
    label: 'Family Gathering / Dinner',
    badge: 'Family Feast',
    icon: Home,
    emoji: '👨‍👩‍👧‍👦',
    color: 'border-emerald-400 bg-emerald-50/70 text-emerald-900',
    iconBg: 'bg-emerald-600 text-white',
    desc: 'Hearty comfort dishes, 100% pure veg favorites & meals for all ages.',
  },
  {
    id: 'Solo Chill & Reading',
    label: 'Solo Chill / Reading / Peace',
    badge: 'Mindful Quiet',
    icon: BookOpen,
    emoji: '📖',
    color: 'border-teal-400 bg-teal-50/70 text-teal-900',
    iconBg: 'bg-teal-600 text-white',
    desc: 'Quiet corner, comforting hot brew, fresh bakery croissant & peace of mind.',
  },
  {
    id: 'Quick Coffee & Food Break',
    label: 'Quick Coffee & Food Break',
    badge: 'Fast & Energizing',
    icon: Zap,
    emoji: '⚡',
    color: 'border-orange-400 bg-orange-50/70 text-orange-900',
    iconBg: 'bg-orange-600 text-white',
    desc: 'In a rush, quick energizing beverage, light bites & fast kitchen priority.',
  },
];

export default function MeetingPurposePage() {
  const router = useRouter();
  const { 
    tableInfo, 
    currentSession, 
    setMeetingPurpose, 
    setSessionInterests, 
    showToast, 
    setIsLeftAiChatOpen,
    user 
  } = useStore();

  const [selectedPurpose, setSelectedPurpose] = useState<string>('Catching up with Friends');
  const [customPurpose, setCustomPurpose] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const tableNo = tableInfo?.tableNo || (typeof window !== 'undefined' ? localStorage.getItem('th_table_no') : '1') || '1';

  // Scroll to top on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  // Restore previous interests from tableInfo or localStorage
  useEffect(() => {
    if (tableInfo?.interests && tableInfo.interests.length > 0) {
      setSelectedTopics(tableInfo.interests);
    } else if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('th_interests');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSelectedTopics(parsed);
          }
        }
      } catch (e) {}
    }
  }, [tableInfo?.interests]);

  // Restore previous purpose if available
  useEffect(() => {
    const savedPurpose = tableInfo?.meetingPurpose || (typeof window !== 'undefined' ? localStorage.getItem('th_meeting_purpose') : null);
    if (savedPurpose) {
      const match = PURPOSE_OPTIONS.find(p => p.id === savedPurpose);
      if (match) {
        setSelectedPurpose(match.id);
        setIsCustom(false);
      } else {
        setIsCustom(true);
        setCustomPurpose(savedPurpose);
      }
    }
  }, [tableInfo?.meetingPurpose]);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev => 
      prev.includes(topicId) 
        ? prev.filter(t => t !== topicId) 
        : [...prev, topicId]
    );
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/table/${tableNo}?session=${currentSession?.sessionId || ''}&invite=true`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      showToast('Table invite link copied! Send to friends. 📋', 'success');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleProceed = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalPurpose = isCustom ? (customPurpose.trim() || 'Casual Café Meet') : selectedPurpose;

    // Save to context & localStorage
    setMeetingPurpose(finalPurpose);
    await setSessionInterests(selectedTopics);

    // 🚀 Sync updated Meeting Purpose to Customer Profile in MongoDB
    try {
      const contact = user?.c || user?.contact || (typeof window !== 'undefined' ? (localStorage.getItem('th_contact') || JSON.parse(localStorage.getItem('th_user') || '{}')?.c) : null);
      if (contact) {
        await fetch('/api/database/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            c: contact,
            contact,
            name: user?.n || user?.name || 'Guest',
            n: user?.n || user?.name || 'Guest',
            meetingPurpose: finalPurpose,
            interests: selectedTopics,
          }),
        });
      }
    } catch (e) {}

    if (typeof window !== 'undefined') {
      sessionStorage.setItem('th_pending_interests', JSON.stringify(selectedTopics));
      localStorage.setItem('th_meeting_purpose', finalPurpose);
      sessionStorage.setItem('th_fresh_onboarding_mitra', 'true');
    }

    showToast(`AI Mitra configured for: ${finalPurpose}! 🍽️`, 'success');

    // Auto open AI Mitra on menu with tailored recommendations
    setIsLeftAiChatOpen(true);
    router.push('/menu');
  };

  const userName = user?.n || user?.name || 'Friend';

  return (
    <div className="max-w-5xl mx-auto w-full py-4 sm:py-6 flex flex-col gap-6 animate-fade-in pb-16 px-3">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <BackButton href="/people" label="Back to Party Size" />
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Table #{tableNo} • {userName}</span>
        </div>
      </div>

      {/* Stepper with Step 4 Active */}
      <OnboardingStepper currentStep={4} />

      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-warm-border bg-white shadow-glass flex flex-col gap-6">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-[11px] font-bold tracking-wider uppercase mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Step 4 of 5 • Purpose & Table Mood</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-black text-roast-900 leading-tight">
            Why are you meeting today?
          </h1>
          <p className="text-sm font-bold text-purple-800 mt-1">
            Choose your dining occasion to personalize AI Mitra recommendations
          </p>
          <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
            Tell AI Mitra the reason for your table gathering so it can curate the best food pairings, chef specials, and conversation topics for your table!
          </p>
        </div>

        <form onSubmit={handleProceed} className="flex flex-col gap-6">
          {/* 1. Purpose Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PURPOSE_OPTIONS.map(option => {
              const isSelected = !isCustom && selectedPurpose === option.id;
              const Icon = option.icon;

              return (
                <div
                  key={option.id}
                  onClick={() => {
                    setSelectedPurpose(option.id);
                    setIsCustom(false);
                  }}
                  className={`p-4 rounded-2xl cursor-pointer border-2 transition-all flex flex-col justify-between gap-2.5 relative group ${
                    isSelected
                      ? `${option.color} ring-4 ring-purple-200 shadow-md scale-[1.02]`
                      : 'border-warm-border bg-warm-subtle/50 hover:bg-white hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{option.emoji}</span>
                      <div>
                        <h4 className="text-sm font-black text-slate-900 leading-tight">
                          {option.label}
                        </h4>
                        <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                          {option.badge}
                        </span>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                      isSelected ? 'bg-purple-600 text-white' : 'border border-slate-300 bg-white'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  <p className="text-[11px] text-muted leading-relaxed">
                    {option.desc}
                  </p>
                </div>
              );
            })}

            {/* Custom Purpose Card */}
            <div
              onClick={() => setIsCustom(true)}
              className={`p-4 rounded-2xl cursor-pointer border-2 transition-all flex flex-col justify-between gap-2.5 ${
                isCustom
                  ? 'border-purple-500 bg-purple-50/70 ring-4 ring-purple-200 shadow-md scale-[1.02]'
                  : 'border-warm-border bg-warm-subtle/50 hover:bg-white hover:border-purple-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">✍️</span>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 leading-tight">
                      Custom Purpose / Other
                    </h4>
                    <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">
                      Custom occasion
                    </span>
                  </div>
                </div>

                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  isCustom ? 'bg-purple-600 text-white' : 'border border-slate-300 bg-white'
                }`}>
                  {isCustom && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              {isCustom ? (
                <input
                  type="text"
                  placeholder="e.g. Pitching our startup / School reunion..."
                  value={customPurpose}
                  onChange={(e) => setCustomPurpose(e.target.value)}
                  className="w-full glass-input px-3 py-2 text-xs rounded-xl border border-purple-300 focus:outline-none"
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <p className="text-[11px] text-muted">
                  Type your custom reason for meeting today.
                </p>
              )}
            </div>
          </div>

          {/* Quick Table Invite Link */}
          <div className="p-3.5 rounded-2xl bg-warm-subtle/80 border border-warm-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-slate-900 block text-xs">
                Invite Seated Friends to Table #{tableNo}
              </span>
              <span className="text-[11px] text-muted">
                Share this link so friends sitting with you can open the shared cart and order together!
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="py-2 px-3.5 rounded-xl bg-white border border-purple-200 hover:border-purple-400 text-purple-900 font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer flex-shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-purple-600" />}
              <span>{copied ? 'Link Copied!' : 'Copy Table Link'}</span>
            </button>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="btn-primary w-full py-4 text-sm font-bold shadow-gold mt-1 flex items-center justify-center gap-2 cursor-pointer group bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-700 text-white"
          >
            <span>Enter Menu & AI Mitra</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}
