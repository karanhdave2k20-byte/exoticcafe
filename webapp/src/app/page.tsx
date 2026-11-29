'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { 
  User, Mail, ArrowRight, Sparkles, 
  Shield, CheckCircle2, Check, Camera, 
  Upload, Image as ImageIcon, Flame, Heart, 
  Coffee, Smile, Zap, Ban, Utensils
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import OnboardingStepper from '../components/OnboardingStepper';

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '485418282341-8e8s1kau42rnkch9aohq3cek56v4hiji.apps.googleusercontent.com';

// 🌟 Curated Illustrated Character Personas
const CHARACTER_AVATARS = [
  {
    id: 'char_alex',
    name: 'Alex',
    role: 'Urban Barista',
    gradient: 'from-amber-600 via-amber-700 to-stone-900',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#FDE68A" />
        <circle cx="50" cy="52" r="32" fill="#F59E0B" opacity="0.3" />
        <circle cx="50" cy="52" r="26" fill="#FCD34D" />
        <path d="M26 44 C26 24 74 24 74 44 Z" fill="#78350F" />
        <rect x="24" y="42" width="52" height="6" rx="3" fill="#92400E" />
        <circle cx="41" cy="52" r="3" fill="#451A03" />
        <circle cx="59" cy="52" r="3" fill="#451A03" />
        <path d="M42 62 Q50 68 58 62" stroke="#451A03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M38 58 Q50 72 62 58" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="34" y="48" width="13" height="10" rx="3" fill="none" stroke="#1F2937" strokeWidth="2" />
        <rect x="53" y="48" width="13" height="10" rx="3" fill="none" stroke="#1F2937" strokeWidth="2" />
        <line x1="47" y1="52" x2="53" y2="52" stroke="#1F2937" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'char_sophie',
    name: 'Sophie',
    role: 'Café Chic',
    gradient: 'from-rose-500 via-pink-600 to-purple-700',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#FCE7F3" />
        <circle cx="50" cy="55" r="34" fill="#831843" />
        <circle cx="50" cy="52" r="25" fill="#FED7AA" />
        <path d="M26 45 C30 25 70 25 74 45 C65 32 35 32 26 45 Z" fill="#831843" />
        <rect x="33" y="47" width="14" height="10" rx="4" fill="#18181B" />
        <rect x="53" y="47" width="14" height="10" rx="4" fill="#18181B" />
        <line x1="47" y1="51" x2="53" y2="51" stroke="#18181B" strokeWidth="2.5" />
        <path d="M44 64 Q50 68 56 64" stroke="#E11D48" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="25" cy="55" r="3" fill="#F59E0B" />
        <circle cx="75" cy="55" r="3" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: 'char_rohan',
    name: 'Rohan',
    role: 'Tech Foodie',
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#CFFAFE" />
        <path d="M28 46 C28 26 72 26 72 46 Z" fill="#1E293B" />
        <circle cx="50" cy="53" r="25" fill="#FDBA74" />
        <path d="M22 55 C20 20 80 20 78 55" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
        <rect x="18" y="48" width="8" height="16" rx="4" fill="#0369A1" />
        <rect x="74" y="48" width="8" height="16" rx="4" fill="#0369A1" />
        <circle cx="42" cy="53" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="53" r="2.5" fill="#0F172A" />
        <path d="M43 62 Q50 67 57 62" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'char_maya',
    name: 'Maya',
    role: 'Artisan Chef',
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#FEF3C7" />
        <circle cx="50" cy="52" r="32" fill="#7C2D12" />
        <circle cx="50" cy="54" r="24" fill="#FFEDD5" />
        <path d="M30 38 Q25 22 40 18 Q50 14 60 18 Q75 22 70 38 Z" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
        <rect x="32" y="34" width="36" height="7" rx="2" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
        <circle cx="43" cy="53" r="2.5" fill="#451A03" />
        <circle cx="57" cy="53" r="2.5" fill="#451A03" />
        <circle cx="37" cy="58" r="3" fill="#FCA5A5" opacity="0.6" />
        <circle cx="63" cy="58" r="3" fill="#FCA5A5" opacity="0.6" />
        <path d="M44 61 Q50 66 56 61" stroke="#451A03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'char_vikram',
    name: 'Vikram',
    role: 'VIP Diner',
    gradient: 'from-slate-700 via-slate-800 to-black',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#E2E8F0" />
        <path d="M26 44 C26 22 74 22 74 44 Z" fill="#0F172A" />
        <circle cx="50" cy="53" r="25" fill="#FDBA74" />
        <path d="M40 59 Q46 56 50 59 Q54 56 60 59 Q50 63 40 59 Z" fill="#0F172A" />
        <circle cx="42" cy="50" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="50" r="2.5" fill="#0F172A" />
        <polygon points="50,75 44,88 50,96 56,88" fill="#DC2626" />
        <polygon points="36,78 50,75 44,88" fill="#FFFFFF" />
        <polygon points="64,78 50,75 56,88" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'char_ananya',
    name: 'Ananya',
    role: 'Creative Soul',
    gradient: 'from-purple-500 via-fuchsia-600 to-pink-600',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#F3E8FF" />
        <circle cx="50" cy="55" r="32" fill="#581C87" />
        <circle cx="50" cy="54" r="24" fill="#FED7AA" />
        <ellipse cx="50" cy="34" rx="28" ry="14" fill="#A855F7" transform="rotate(-8 50 34)" />
        <circle cx="56" cy="20" r="2.5" fill="#7E22CE" />
        <path d="M38 52 Q43 49 46 53" stroke="#3B0764" strokeWidth="2.5" fill="none" />
        <path d="M54 53 Q57 49 62 52" stroke="#3B0764" strokeWidth="2.5" fill="none" />
        <path d="M43 62 Q50 68 57 62" stroke="#3B0764" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'char_kabir',
    name: 'Kabir',
    role: 'Chai Lover',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#CCFBF1" />
        <circle cx="34" cy="36" r="10" fill="#1E293B" />
        <circle cx="46" cy="32" r="11" fill="#1E293B" />
        <circle cx="58" cy="32" r="11" fill="#1E293B" />
        <circle cx="68" cy="36" r="10" fill="#1E293B" />
        <circle cx="50" cy="53" r="25" fill="#FDBA74" />
        <circle cx="42" cy="52" r="2.5" fill="#0F172A" />
        <circle cx="58" cy="52" r="2.5" fill="#0F172A" />
        <path d="M41 60 Q50 68 59 60" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'char_zara',
    name: 'Zara',
    role: 'Royal VIP',
    gradient: 'from-amber-400 via-yellow-500 to-orange-500',
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#FEF9C3" />
        <circle cx="50" cy="55" r="32" fill="#713F12" />
        <circle cx="50" cy="54" r="24" fill="#FED7AA" />
        <polygon points="32,36 38,22 45,30 50,18 55,30 62,22 68,36" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="50" cy="22" r="2" fill="#EF4444" />
        <circle cx="43" cy="52" r="2.5" fill="#451A03" />
        <circle cx="57" cy="52" r="2.5" fill="#451A03" />
        <path d="M43 62 Q50 67 57 62" stroke="#451A03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
];

// ☕ Café 3D Food Badges
const FOOD_BADGES = [
  { id: 'badge_coffee', emoji: '☕', name: 'Artisan Brew', desc: 'Coffee Connoisseur' },
  { id: 'badge_pizza', emoji: '🍕', name: 'Stone Pizza', desc: 'Pizza Craver' },
  { id: 'badge_burger', emoji: '🍔', name: 'Brioche Burger', desc: 'Burger Buff' },
  { id: 'badge_croissant', emoji: '🥐', name: 'Warm Bakery', desc: 'Butter Flaky' },
  { id: 'badge_green', emoji: '🥗', name: 'Pure Green', desc: '100% Vegetarian' },
  { id: 'badge_dessert', emoji: '🍰', name: 'Sweet Tooth', desc: 'Fudge Brownie' },
  { id: 'badge_frappe', emoji: '🍹', name: 'Cool Sips', desc: 'Himalayan Frappé' },
  { id: 'badge_crown', emoji: '👑', name: 'Royal VIP', desc: 'Elite Dining' },
];

// 🌈 Vibe Options
const VIBE_OPTIONS = [
  { id: 'Cozy & Chill', label: 'Cozy & Chill', emoji: '☕', desc: 'Warm sips, comfortable talk & calm atmosphere' },
  { id: 'Fun & Lively', label: 'Fun & Lively', emoji: '🎉', desc: 'High energy, laughter, banter & café games' },
  { id: 'Romantic Date', label: 'Romantic Date', emoji: '💖', desc: 'Candlelit mood, sweet sips & intimate dining' },
  { id: 'Work & Focus', label: 'Work & Focus', emoji: '💼', desc: 'Quiet table, laptop friendly & strong pour-overs' },
  { id: 'Celebration', label: 'Celebration', emoji: '🎂', desc: 'Party feast, celebration cakes & group cheer' },
  { id: 'Peaceful & Solo', label: 'Peaceful & Solo', emoji: '📖', desc: 'Mindful reading, slow coffee & solitude' },
];

// 🎯 Table Entertainment & AI Features
const FEATURE_OPTIONS = [
  { 
    id: 'Cricket', 
    label: 'Live Cricket', 
    emoji: '🏏', 
    badge: 'Live Scores',
    desc: 'Live match scores, ball-by-ball updates & death-over equations' 
  },
  { 
    id: 'News', 
    label: 'News & Trends', 
    emoji: '📰', 
    badge: 'Trending Feed',
    desc: 'Trending headlines, world, technology & culinary culture' 
  },
  { 
    id: 'Short Videos', 
    label: 'Short Films & Reels', 
    emoji: '📱', 
    badge: 'Viral Clips',
    desc: 'Artisan barista clips, ASMR sourdough & mini comedy shorts' 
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
    badge: 'Table Quizzes',
    desc: 'Interactive table trivia, group quizzes & 60-second brain teasers' 
  },
  { 
    id: 'AI Barista', 
    label: 'AI Barista & Specials', 
    emoji: '☕', 
    badge: 'Chef Match',
    desc: 'Personalized food pairings, secret mocktail hacks & chef specials' 
  },
];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const targetTableFromUrl = searchParams ? searchParams.get('table') : null;

  const { 
    user, setUser, showToast, tableInfo, setTableInfo, 
    isPureVeg, togglePureVeg, setSessionInterests 
  } = useStore();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('char_alex');
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [isGooglePhoto, setIsGooglePhoto] = useState(false);
  const [avatarTab, setAvatarTab] = useState<'characters' | 'food' | 'custom'>('characters');
  const [isVegOnly, setIsVegOnly] = useState(isPureVeg);
  
  // Vibe State
  const [selectedVibe, setSelectedVibe] = useState('Cozy & Chill');

  // Entertainment & AI Features State (Default: empty - customer selects what they want)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const [hasExistingProfile, setHasExistingProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [gisLoaded, setGisLoaded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const tokenClientRef = useRef<any>(null);

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures(prev => 
      prev.includes(featureId) 
        ? prev.filter(f => f !== featureId) 
        : [...prev, featureId]
    );
  };

  const handleSelectAllFeatures = () => {
    setSelectedFeatures(FEATURE_OPTIONS.map(f => f.id));
    showToast('All features selected! 🌟', 'info');
  };

  const handleDeselectAllFeatures = () => {
    setSelectedFeatures([]);
  };

  // Scroll to top on page mount & load existing user from store or localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }

    let existingName = user?.n || user?.name || '';
    let existingContact = user?.c || user?.contact || user?.email || '';
    let existingAvatar = user?.profileImage || (user as any)?.picture || '';

    if (!existingName && typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('th_user');
        if (stored) {
          const parsed = JSON.parse(stored);
          existingName = parsed.n || parsed.name || '';
          existingContact = parsed.c || parsed.contact || parsed.email || '';
          if (parsed.profileImage || parsed.picture) {
            existingAvatar = parsed.profileImage || parsed.picture;
          }
          if (parsed.preferences?.pureVeg !== undefined) {
            setIsVegOnly(parsed.preferences.pureVeg);
          }
          if (parsed.preferences?.vibe) {
            setSelectedVibe(parsed.preferences.vibe);
          }
          if (Array.isArray(parsed.preferences?.interests) && parsed.preferences.interests.length > 0) {
            setSelectedFeatures(parsed.preferences.interests);
          }
        }
        const storedInterests = localStorage.getItem('th_interests');
        if (storedInterests) {
          const parsedInterests = JSON.parse(storedInterests);
          if (Array.isArray(parsedInterests) && parsedInterests.length > 0) {
            setSelectedFeatures(parsedInterests);
          }
        }
      } catch (e) {}
    }

    if (existingName) {
      setName(existingName);
      setHasExistingProfile(true);
    }
    if (existingContact) setContact(existingContact);

    if (existingAvatar) {
      if (existingAvatar.startsWith('http') || existingAvatar.startsWith('data:')) {
        setCustomPhoto(existingAvatar);
        setSelectedAvatar(existingAvatar);
        setIsGooglePhoto(existingAvatar.includes('googleusercontent.com'));
      } else {
        setSelectedAvatar(existingAvatar);
      }
    }
  }, [user]);

  // Sync pure veg state
  useEffect(() => {
    setIsVegOnly(isPureVeg);
  }, [isPureVeg]);

  // Handle image upload from disk
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image too large. Please select a photo under 5MB.', 'warning');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setCustomPhoto(base64);
        setSelectedAvatar(base64);
        setIsGooglePhoto(false);
        showToast('Photo uploaded successfully! 📸', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  // Google Credential Response
  const handleGoogleCredentialResponse = async (response: any) => {
    if (!response || !response.credential) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: response.credential }),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        const googleName = data.user.name || '';
        const googleEmail = data.user.email || '';
        const googlePicture = data.user.picture || null;

        setName(googleName);
        setContact(googleEmail);
        if (googlePicture) {
          setCustomPhoto(googlePicture);
          setSelectedAvatar(googlePicture);
          setIsGooglePhoto(true);
        }

        showToast(`Google connected! Hello, ${googleName}. Select your features & proceed below. 🎉`, 'success');
      } else {
        showToast(data.error || 'Google verification failed.', 'error');
      }
    } catch (err) {
      console.error('Google Auth Error:', err);
      showToast('Could not verify Google account.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize Google Identity Services
  const initializeGoogleGsi = () => {
    if (typeof window === 'undefined' || !(window as any).google?.accounts) return;

    try {
      (window as any).google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse,
        auto_select: false,
        cancel_on_tap_outside: true,
      });

      const btnElement = document.getElementById('googleSignInBtn');
      if (btnElement) {
        btnElement.innerHTML = '';
        (window as any).google.accounts.id.renderButton(btnElement, {
          theme: 'outline',
          size: 'large',
          width: 320,
          text: 'continue_with',
          shape: 'pill',
          logo_alignment: 'center',
        });
      }

      if ((window as any).google.accounts.oauth2) {
        tokenClientRef.current = (window as any).google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'email profile openid',
          callback: async (tokenResponse: any) => {
            if (tokenResponse?.access_token) {
              setIsLoading(true);
              try {
                const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                  headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
                });
                const userProfile = await userRes.json();
                if (userProfile?.email) {
                  const googleName = userProfile.name || userProfile.email.split('@')[0];
                  const googlePicture = userProfile.picture || null;
                  
                  setName(googleName);
                  setContact(userProfile.email);
                  if (googlePicture) {
                    setCustomPhoto(googlePicture);
                    setSelectedAvatar(googlePicture);
                    setIsGooglePhoto(true);
                  }

                  // Sync to database
                  try {
                    await fetch('/api/auth/google', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        email: userProfile.email,
                        name: googleName,
                        picture: googlePicture,
                        googleId: userProfile.sub,
                      }),
                    });
                  } catch (e) {}

                  showToast(`Google profile connected! Photo loaded. Select your features & proceed below. 🎉`, 'success');
                }
              } catch (err) {
                console.error('Google profile fetch error:', err);
                showToast('Failed to retrieve Google profile.', 'error');
              } finally {
                setIsLoading(false);
              }
            }
          },
        });
      }

      setGisLoaded(true);
    } catch (e) {
      console.error('GIS Init Error:', e);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
      initializeGoogleGsi();
    } else {
      const interval = setInterval(() => {
        if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
          initializeGoogleGsi();
          clearInterval(interval);
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, []);

  const handleGoogleCustomClick = () => {
    if (tokenClientRef.current) {
      tokenClientRef.current.requestAccessToken({ prompt: 'select_account' });
    } else if ((window as any).google?.accounts?.id) {
      (window as any).google.accounts.id.prompt();
    } else {
      showToast('Connecting to Google...', 'info');
      initializeGoogleGsi();
    }
  };

  // Main Save Handler
  const handleSaveProfile = async (
    customName?: string, 
    customContact?: string, 
    customAvatar?: string
  ) => {
    const finalName = (customName || name).trim();
    if (!finalName) {
      showToast('Please enter your full name.', 'warning');
      return;
    }

    const finalContact = (customContact || contact).trim() || 'guest@connectiq.cafe';
    const finalAvatar = customAvatar || selectedAvatar;

    // Apply Veg Preference if toggled
    if (isVegOnly !== isPureVeg && togglePureVeg) {
      togglePureVeg();
    }

    const finalFeatures = selectedFeatures;

    const userProfile = {
      n: finalName,
      c: finalContact,
      email: finalContact.includes('@') ? finalContact : undefined,
      contact: finalContact,
      name: finalName,
      profileImage: finalAvatar,
      picture: finalAvatar.startsWith('http') || finalAvatar.startsWith('data:') ? finalAvatar : undefined,
      isAuthenticated: true,
      preferences: {
        pureVeg: isVegOnly,
        vibe: selectedVibe,
        interests: finalFeatures,
      },
    };

    setUser(userProfile);
    await setSessionInterests(finalFeatures);

    // 🚀 Sync Customer Profile to MongoDB Database for Admin Management
    try {
      await fetch('/api/database/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          n: finalName,
          name: finalName,
          c: finalContact,
          contact: finalContact,
          email: finalContact.includes('@') ? finalContact : undefined,
          avatar: finalAvatar,
          profileImage: finalAvatar,
          vibe: selectedVibe,
          isVegOnly,
          isPureVeg: isVegOnly,
          interests: finalFeatures,
          meetingPurpose: typeof window !== 'undefined' ? localStorage.getItem('th_meeting_purpose') : null,
          likes: typeof window !== 'undefined' && localStorage.getItem('th_likes') ? JSON.parse(localStorage.getItem('th_likes')!) : [],
          dislikes: typeof window !== 'undefined' && localStorage.getItem('th_dislikes') ? JSON.parse(localStorage.getItem('th_dislikes')!) : [],
        }),
      });
    } catch (e) {
      console.warn('Customer profile DB sync error:', e);
    }

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('th_user', JSON.stringify(userProfile));
        localStorage.setItem('th_points', '150');
        localStorage.setItem('th_vibe', selectedVibe);
        localStorage.setItem('th_interests', JSON.stringify(finalFeatures));
        sessionStorage.setItem('th_pending_interests', JSON.stringify(finalFeatures));
      } catch (err) {}
    }

    showToast(`Welcome, ${finalName}! Profile & ${finalFeatures.length} features saved. 🎉`, 'success');

    // Route to Step 2: Scan Table QR
    const tableTarget = targetTableFromUrl || tableInfo?.tableNo || (typeof window !== 'undefined' ? localStorage.getItem('th_table_no') : null);

    if (tableTarget) {
      router.push(`/table/${tableTarget}`);
    } else {
      router.push('/table-select');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSaveProfile();
  };

  const isImageAvatar = selectedAvatar.startsWith('http') || selectedAvatar.startsWith('data:');
  const activeChar = CHARACTER_AVATARS.find(c => c.id === selectedAvatar);
  const activeBadge = FOOD_BADGES.find(b => b.id === selectedAvatar);

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 flex flex-col gap-6 animate-fade-in pb-16 px-3">
      {/* Hidden file input for custom photo upload */}
      <input 
        ref={fileInputRef}
        type="file" 
        accept="image/*" 
        className="hidden" 
        onChange={handleFileUpload}
      />

      {/* Stepper with Step 1 Active */}
      <OnboardingStepper currentStep={1} />


      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Live Profile Badge Preview */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="glass-card p-6 rounded-3xl border border-warm-border bg-gradient-to-b from-white via-warm-subtle to-white shadow-glass flex flex-col items-center text-center gap-4 relative overflow-hidden">
            <div className="absolute top-3.5 right-3.5">
              <span className="px-3 py-1 rounded-full bg-caramel-50 border border-caramel-200 text-caramel-800 text-[10px] font-bold uppercase tracking-wider">
                Step 1 of 5
              </span>
            </div>

            {/* Avatar Preview Frame */}
            <div className="relative mt-2">
              <div className={`w-28 h-28 rounded-3xl p-1 shadow-gold flex items-center justify-center transition-transform hover:scale-105 bg-gradient-to-tr ${
                isImageAvatar 
                  ? 'from-purple-500 to-indigo-600' 
                  : activeChar 
                  ? activeChar.gradient 
                  : 'from-caramel-500 to-amber-700'
              }`}>
                <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center overflow-hidden">
                  {isImageAvatar ? (
                    <img 
                      src={selectedAvatar} 
                      alt={name || 'Avatar'} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  ) : activeChar ? (
                    <div className="w-full h-full p-1.5 flex items-center justify-center">
                      {activeChar.svg}
                    </div>
                  ) : activeBadge ? (
                    <span className="text-5xl select-none">{activeBadge.emoji}</span>
                  ) : (
                    <span className="text-4xl font-serif font-black text-caramel-700">
                      {name ? name.charAt(0).toUpperCase() : 'C'}
                    </span>
                  )}
                </div>
              </div>

              {/* Verified badge or Google badge */}
              <span className={`absolute -bottom-1 -right-1 p-1 rounded-full border-2 border-white text-white ${
                isGooglePhoto ? 'bg-blue-600' : 'bg-emerald-500'
              }`}>
                {isGooglePhoto ? (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  </svg>
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
              </span>
            </div>

            {/* Profile Info */}
            <div>
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-caramel-700 block mb-0.5">
                Diner Profile
              </span>
              <h3 className="text-2xl font-serif font-black text-roast-900">
                {name.trim() || 'Your Full Name'}
              </h3>
              <p className="text-xs text-muted mt-0.5">
                {contact.trim() || 'your-contact@connectiq.cafe'}
              </p>
            </div>

            {/* Vibe & Preferences Preview Badges */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200 text-[11px] font-bold flex items-center gap-1">
                <span>{VIBE_OPTIONS.find(v => v.id === selectedVibe)?.emoji}</span>
                <span>{selectedVibe}</span>
              </span>
              {isVegOnly && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                  🌱 Pure Veg
                </span>
              )}
            </div>

            {/* Selected Features Pill in Live Preview */}
            {selectedFeatures.length > 0 && (
              <div className="text-left w-full p-3 rounded-2xl bg-purple-50/70 border border-purple-200/80 text-xs text-muted flex flex-col gap-1.5 shadow-xs">
                <span className="text-[10px] font-bold text-purple-950 uppercase tracking-wider flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    Table Features ({selectedFeatures.length}):
                  </span>
                  <span className="text-purple-600 font-extrabold text-[9px] bg-white px-2 py-0.5 rounded-full border border-purple-200">
                    Active
                  </span>
                </span>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {selectedFeatures.map(fId => {
                    const feat = FEATURE_OPTIONS.find(f => f.id === fId);
                    return (
                      <span key={fId} className="px-2 py-0.5 rounded-lg bg-white border border-purple-200 text-purple-900 text-[10px] font-bold flex items-center gap-1 shadow-2xs">
                        <span>{feat?.emoji || '✨'}</span>
                        <span>{feat?.label || fId}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Loyalty points pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-caramel-50 border border-caramel-200 text-caramel-800 text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-caramel-600" />
              <span>+150 ConnectIQ Welcome Points</span>
            </div>

            {hasExistingProfile && (
              <div className="w-full pt-3 border-t border-warm-border/60">
                <button
                  type="button"
                  onClick={() => router.push('/table-select')}
                  className="w-full py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-purple-200"
                >
                  <span>Already set? Jump to Scan Table QR</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Perks card */}
          <div className="glass-card p-5 rounded-3xl border border-warm-border bg-white shadow-glass flex flex-col gap-2.5 text-xs text-muted">
            <h4 className="font-serif font-bold text-roast-900 text-sm">
              How AI Mitra Uses Your Profile
            </h4>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span>Suggests dishes matching your Vibe and loved flavors</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-caramel-500 flex-shrink-0" />
              <span>Filters out all your disliked ingredients</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />
              <span>Generates tailor-made questions for your table</span>
            </div>
          </div>
        </div>

        {/* Right Column: Profile & Vibes Setup Form */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-warm-border bg-white shadow-glass flex flex-col gap-6">
          <div className="pb-3 border-b border-warm-border">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-purple-900 text-[11px] font-bold tracking-wider uppercase mb-1 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Step 1 of 5 • Profile, Mood & Taste</span>
            </div>
            <h1 className="text-3xl font-serif font-black text-roast-900">
              Create Your Diner Profile & Vibes
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
              Set up your profile, mood, and taste preferences so AI Mitra can personalize recommendations and questions for you!
            </p>
          </div>

          {/* ⚡ Prominent Google 1-Click Fast Connect */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/80 via-indigo-50/60 to-purple-50/80 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-xs border border-blue-200 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {isGooglePhoto ? 'Google Account Connected' : 'Auto-fill with Google Photo'}
                </p>
                <p className="text-[11px] text-muted">
                  {isGooglePhoto 
                    ? 'Your Google profile photo and name are synced!' 
                    : 'Pulls your real Google picture and full name instantly.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleGoogleCustomClick}
                disabled={isLoading}
                className="btn-primary w-full sm:w-auto py-2.5 px-4 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm rounded-xl cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{isGooglePhoto ? 'Switch Google Account' : 'Connect with Google'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* 1. Avatar Picker Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block">
                  1. Choose Your Table Avatar
                </label>

                {/* Sub-tabs */}
                <div className="inline-flex p-1 bg-warm-subtle rounded-xl border border-warm-border text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setAvatarTab('characters')}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      avatarTab === 'characters' 
                        ? 'bg-purple-600 text-white shadow-xs' 
                        : 'text-muted hover:text-roast-900'
                    }`}
                  >
                    Personas
                  </button>
                  <button
                    type="button"
                    onClick={() => setAvatarTab('food')}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      avatarTab === 'food' 
                        ? 'bg-purple-600 text-white shadow-xs' 
                        : 'text-muted hover:text-roast-900'
                    }`}
                  >
                    Food Badges
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1 rounded-lg text-muted hover:text-purple-700 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload Photo</span>
                  </button>
                </div>
              </div>

              {/* Uploaded / Google Photo Tile */}
              {customPhoto && (
                <div className="mb-3 p-3 rounded-2xl bg-purple-50/70 border-2 border-purple-300 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-purple-500 shadow-sm flex-shrink-0">
                      <img 
                        src={customPhoto} 
                        alt="Custom Photo" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer" 
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-purple-950 flex items-center gap-1.5">
                        <span>{isGooglePhoto ? 'Google Profile Photo' : 'Your Uploaded Photo'}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                      </p>
                      <p className="text-[11px] text-purple-700">
                        {selectedAvatar === customPhoto 
                          ? 'Currently active as your table avatar.' 
                          : 'Click to select this as your avatar.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedAvatar !== customPhoto && (
                      <button
                        type="button"
                        onClick={() => setSelectedAvatar(customPhoto)}
                        className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold shadow-xs hover:bg-purple-700 cursor-pointer"
                      >
                        Use This Photo
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-2.5 py-1.5 rounded-xl bg-white border border-purple-200 text-purple-900 text-xs font-bold hover:bg-purple-50 cursor-pointer"
                      title="Upload a different photo"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Tab Content A: Personas */}
              {avatarTab === 'characters' && (
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {CHARACTER_AVATARS.map(char => {
                    const isSelected = selectedAvatar === char.id;
                    return (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => setSelectedAvatar(char.id)}
                        className={`p-2 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative group ${
                          isSelected
                            ? 'bg-purple-600 text-white ring-4 ring-purple-300 shadow-md scale-105'
                            : 'bg-warm-subtle hover:bg-purple-50/80 border border-warm-border text-roast-900 hover:border-purple-300'
                        }`}
                        title={`${char.name} - ${char.role}`}
                      >
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden p-0.5">
                          {char.svg}
                        </div>
                        <span className={`text-[10px] font-extrabold truncate max-w-full ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                          {char.name}
                        </span>
                        <span className={`text-[8px] font-medium truncate max-w-full -mt-1 ${isSelected ? 'text-purple-200' : 'text-muted'}`}>
                          {char.role}
                        </span>

                        {isSelected && (
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-purple-600 flex items-center justify-center shadow-xs">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tab Content B: Food Badges */}
              {avatarTab === 'food' && (
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {FOOD_BADGES.map(badge => {
                    const isSelected = selectedAvatar === badge.id;
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        onClick={() => setSelectedAvatar(badge.id)}
                        className={`p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative ${
                          isSelected
                            ? 'bg-purple-600 text-white ring-4 ring-purple-300 shadow-md scale-105'
                            : 'bg-warm-subtle hover:bg-purple-50/80 border border-warm-border text-roast-900 hover:border-purple-300'
                        }`}
                        title={badge.name}
                      >
                        <span className="text-3xl select-none">{badge.emoji}</span>
                        <span className={`text-[9px] font-extrabold truncate max-w-full ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                          {badge.name.split(' ')[0]}
                        </span>

                        {isSelected && (
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-purple-600 flex items-center justify-center shadow-xs">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Full Name Input */}
            <div>
              <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block mb-1.5">
                2. Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-caramel-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. Karan Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full glass-input pl-10 pr-4 py-3 rounded-2xl text-sm font-semibold border border-warm-border focus:border-purple-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* 3. Mobile Number or Email */}
            <div>
              <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block mb-1.5">
                3. Mobile Number or Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-caramel-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. 9876543210 or karan@example.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full glass-input pl-10 pr-4 py-3 rounded-2xl text-sm font-semibold border border-warm-border focus:border-purple-500 outline-none"
                />
              </div>
              <span className="text-[10px] text-muted mt-1 block">
                Used for your digital receipt, shared table cart attribution, and rewards.
              </span>
            </div>

            {/* 4. Dining Preference */}
            <div>
              <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block mb-2">
                4. Dining Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsVegOnly(true)}
                  className={`py-2.5 px-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isVegOnly
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                      : 'bg-warm-subtle border-warm-border text-muted hover:text-roast-900'
                  }`}
                >
                  <span>🌱 100% Pure Veg Menu</span>
                  {isVegOnly && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsVegOnly(false)}
                  className={`py-2.5 px-3 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    !isVegOnly
                      ? 'bg-purple-50 border-purple-500 text-purple-900 shadow-sm'
                      : 'bg-warm-subtle border-warm-border text-muted hover:text-roast-900'
                  }`}
                >
                  <span>🍽️ All Café Items</span>
                  {!isVegOnly && <Check className="w-3.5 h-3.5 text-purple-600" />}
                </button>
              </div>
            </div>

            {/* 5. Vibe & Mood Selection */}
            <div>
              <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block mb-1">
                5. What&apos;s Your Café Vibe & Mood?
              </label>
              <p className="text-[11px] text-muted mb-2.5">
                AI Mitra uses this vibe to tailor music, conversation starters, and drink pairings!
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {VIBE_OPTIONS.map(vibe => {
                  const isSelected = selectedVibe === vibe.id;
                  return (
                    <button
                      key={vibe.id}
                      type="button"
                      onClick={() => setSelectedVibe(vibe.id)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                        isSelected
                          ? 'border-purple-500 bg-purple-50/80 ring-2 ring-purple-300 shadow-xs'
                          : 'border-warm-border bg-warm-subtle/60 hover:bg-white hover:border-purple-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{vibe.emoji}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-purple-600" />}
                      </div>
                      <span className="text-xs font-bold text-slate-900 mt-1">{vibe.label}</span>
                      <span className="text-[10px] text-muted leading-tight">{vibe.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. Table Entertainment & AI Mitra Features */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs uppercase tracking-wider font-extrabold text-caramel-700 block">
                  6. Table Entertainment &amp; AI Mitra Features
                </label>
                <button
                  type="button"
                  onClick={selectedFeatures.length === FEATURE_OPTIONS.length ? handleDeselectAllFeatures : handleSelectAllFeatures}
                  className="text-[11px] font-bold text-purple-700 hover:text-purple-900 px-3 py-1 rounded-xl bg-purple-50 hover:bg-purple-100 transition-all border border-purple-200 cursor-pointer shadow-xs"
                >
                  {selectedFeatures.length === FEATURE_OPTIONS.length ? 'Deselect All' : '✓ Select All Features'}
                </button>
              </div>
              <p className="text-[11px] text-muted mb-3">
                Select features for your table (Live Cricket, Trending News, Short Films, Movies, Music Radio, Games &amp; AI Barista):
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {FEATURE_OPTIONS.map(feature => {
                  const isSelected = selectedFeatures.includes(feature.id);
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => toggleFeature(feature.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        isSelected
                          ? 'border-purple-500 bg-purple-50/80 ring-2 ring-purple-300 shadow-xs'
                          : 'border-warm-border bg-warm-subtle/60 hover:bg-white hover:border-purple-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl select-none">{feature.emoji}</span>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block leading-tight">
                              {feature.label}
                            </span>
                            <span className="text-[10px] text-purple-700 font-semibold">
                              {feature.badge}
                            </span>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                          isSelected ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                      <span className="text-[10px] text-muted leading-tight">
                        {feature.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-4 text-sm font-bold shadow-gold mt-2 flex items-center justify-center gap-2 cursor-pointer group bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-700 text-white"
            >
              <span>Save Profile & Scan Table QR</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Quick Guest Bypass */}
            <button
              type="button"
              onClick={() => handleSaveProfile('Guest Diner', 'guest@connectiq.cafe', 'char_alex')}
              className="text-xs text-muted hover:text-purple-700 font-semibold text-center underline cursor-pointer"
            >
              Skip and continue as Guest
            </button>
          </form>

          {/* Footnote */}
          <div className="pt-2 border-t border-warm-border flex items-center justify-center gap-2 text-[11px] text-muted">
            <Shield className="w-3.5 h-3.5 text-purple-600" />
            <span>Encrypted Session • Single-Table Isolation</span>
          </div>
        </div>
      </div>

      {/* Google Identity Services SDK */}
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={initializeGoogleGsi}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen flex items-center justify-center font-bold text-xs text-caramel-700">Loading ConnectIQ...</div>}>
      <HomeContent />
    </React.Suspense>
  );
}
