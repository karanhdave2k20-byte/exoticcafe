'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Search, Mic, Star, Flame, Clock, Heart, Plus, Minus, 
  SlidersHorizontal, Sparkles, Filter, ChevronDown, Coffee, 
  Sparkle, Check, MessageSquare, User, Zap, Bot, Music, Headphones, ArrowRight,
  Trophy, Film, Gamepad2, Newspaper, Video, ShoppingBag
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { MenuItem, ItemCustomization } from '../../types';
import Modal from '../../components/Modal';
import BackButton from '../../components/BackButton';
import { getPurposeMeta } from '../../components/LeftAiChatDrawer';

export default function MenuPage() {
  const { 
    mockMenu, cart, addToCart, updateQuantity, 
    isPureVeg, favorites, toggleFavorite, showToast, tableInfo,
    currentSession, setIsLeftAiChatOpen, isLeftAiChatOpen, cartTotal
  } = useStore();

  const activeInterests = (tableInfo?.interests && tableInfo.interests.length > 0)
    ? tableInfo.interests
    : (currentSession?.interests && currentSession.interests.length > 0)
    ? currentSession.interests
    : [];

  const primaryInterest = activeInterests[0] || '';

  React.useEffect(() => {
    // On desktop screens, open AI Mitra by default so user gets the perfect side-by-side view (Left: AI Mitra, Right: Menu)!
    setIsLeftAiChatOpen(true);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('th_auto_open_mitra_topic');
      sessionStorage.removeItem('th_auto_open_music_mitra');
    }
  }, [setIsLeftAiChatOpen]);

  const [mounted, setMounted] = useState(false);
  const [clientPurpose, setClientPurpose] = useState<string | null>(null);

  React.useEffect(() => {
    setMounted(true);
    const savedPurpose = tableInfo?.meetingPurpose || (typeof window !== 'undefined' ? localStorage.getItem('th_meeting_purpose') : null);
    if (savedPurpose) {
      setClientPurpose(savedPurpose);
    }
  }, [tableInfo?.meetingPurpose]);

  const meetingPurpose = mounted ? (clientPurpose || tableInfo?.meetingPurpose || null) : null;
  const purposeMeta = useMemo(() => getPurposeMeta(meetingPurpose), [meetingPurpose]);

  const purposeDishes = useMemo(() => {
    if (!meetingPurpose) return [];
    const p = meetingPurpose.toLowerCase();
    if (p.includes('business') || p.includes('work')) {
      const names = ['Artisan Espresso', 'Grilled Pesto Panini Sandwich', 'Paneer Tikka Crostini', 'Golden Crema Cappuccino', 'Toasted Hazelnut Latte', 'Dark Chocolate Fudge Brownie'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('romantic') || p.includes('date') || p.includes('anniversary')) {
      const names = ['Truffle Margherita Pizza', 'Iced Salted Caramel Frappé', 'Vanilla Bean Cheesecake', 'Dark Chocolate Fudge Brownie'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('friend') || p.includes('catching') || p.includes('group')) {
      const names = ['ConnectIQ Fiesta Combo', 'Crispy Peri-Peri Fries', 'Double Brioche Crunch Burger', 'Smoked Farmhouse Pizza'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('birthday') || p.includes('celebrat') || p.includes('party')) {
      const names = ['ConnectIQ Fiesta Combo', 'Dark Chocolate Fudge Brownie', 'Vanilla Bean Cheesecake', 'Crispy Peri-Peri Fries'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('family') || p.includes('dinner')) {
      const names = ['Truffle Margherita Pizza', 'Creamy Alfredo Penne', 'Paneer Tikka Crostini', 'Golden Crema Cappuccino'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('solo') || p.includes('reading') || p.includes('peace')) {
      const names = ['Artisan Espresso', 'Toasted Hazelnut Latte', 'Grilled Pesto Panini Sandwich', 'Vanilla Bean Cheesecake'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    if (p.includes('quick') || p.includes('break') || p.includes('fast')) {
      const names = ['Artisan Espresso', 'Crispy Peri-Peri Fries', 'Grilled Pesto Panini Sandwich'];
      return mockMenu.filter(m => names.includes(m.name));
    }
    return mockMenu.filter(m => m.isPopular || m.isBestSeller).slice(0, 4);
  }, [meetingPurpose, mockMenu]);

  const purposeSummary = useMemo(() => {
    if (!meetingPurpose) return '';
    const p = meetingPurpose.toLowerCase();
    if (p.includes('business') || p.includes('work')) {
      return 'High-focus single-origin coffees, clean pour-overs, and mess-free artisan sandwiches so you can discuss and work comfortably.';
    }
    if (p.includes('romantic') || p.includes('date') || p.includes('anniversary')) {
      return 'Intimate candlelit flavors, artisan coolers, and sweet sharing desserts for two.';
    }
    if (p.includes('friend') || p.includes('catching') || p.includes('group')) {
      return 'Fiesta combos, loaded peri-peri fries, artisan pizza, and lively table sharing plates.';
    }
    if (p.includes('birthday') || p.includes('celebrat') || p.includes('party')) {
      return 'Celebration brownies, signature toast mocktails, and festive party platters.';
    }
    if (p.includes('family') || p.includes('dinner')) {
      return 'Wholesome 100% pure vegetarian comfort dishes and mild recipes suitable for all ages.';
    }
    if (p.includes('solo') || p.includes('reading') || p.includes('peace')) {
      return 'Slow-brew artisan coffees, peaceful bakery croissants, and calm mindful café moments.';
    }
    if (p.includes('quick') || p.includes('break') || p.includes('fast')) {
      return 'Fast espressos, grab-and-go pastries, and energizing dishes prepared in under 10 minutes.';
    }
    return 'Personalized chef specials and pairings curated for your table occasion.';
  }, [meetingPurpose]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [selectedTag, setSelectedTag] = useState<'all' | 'purpose' | 'bestseller' | 'new' | 'promo'>('all');
  const [maxPrice, setMaxPrice] = useState(600);
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // AI Mood Matchmaker State
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  React.useEffect(() => {
    if (!selectedMood && meetingPurpose) {
      const p = meetingPurpose.toLowerCase();
      if (p.includes('business') || p.includes('work')) setSelectedMood('Work Focus');
      else if (p.includes('romantic') || p.includes('date')) setSelectedMood('Cozy Date');
      else if (p.includes('clean') || p.includes('break')) setSelectedMood('Clean Bites');
      else if (p.includes('celebrat') || p.includes('birthday')) setSelectedMood('Decadent Sweet');
    }
  }, [meetingPurpose, selectedMood]);

  // Dish Customization Modal State
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [customMilk, setCustomMilk] = useState<any>('Standard Dairy');
  const [customSweetness, setCustomSweetness] = useState<any>('Regular (100%)');
  const [customTemp, setCustomTemp] = useState<any>('Hot');
  const [extraShot, setExtraShot] = useState(false);
  const [whippedCrema, setWhippedCrema] = useState(false);
  const [baristaNote, setBaristaNote] = useState('');
  const [forGuest, setForGuest] = useState<string>('');

  const categories = ['All', 'Starters', 'Main Course', 'Pizza', 'Burger', 'Sandwich', 'Beverages', 'Desserts', 'Combos'];

  const moodBundles: Record<string, { title: string; subtitle: string; items: string[]; price: number; desc: string }> = {
    'Work Focus': {
      title: 'Artisan Espresso + Grilled Pesto Panini',
      subtitle: '⚡ High Focus & Sustained Energy',
      items: ['Artisan Espresso', 'Grilled Pesto Panini Sandwich'],
      price: 470,
      desc: 'Double shot antioxidant caffeine burst paired with rich healthy fats on sourdough.',
    },
    'Cozy Date': {
      title: 'Golden Cappuccino + Vanilla Bean Cheesecake',
      subtitle: '🥐 Romantic & Sweet Table Indulgence',
      items: ['Golden Crema Cappuccino', 'Vanilla Bean Cheesecake'],
      price: 600,
      desc: 'Velvety micro-foam cappuccino dusted in Valrhona cocoa with creamy vanilla bean cheesecake.',
    },
    'Clean Bites': {
      title: 'Paneer Tikka Crostini + Iced Salted Caramel',
      subtitle: '🥗 Nutritious & Refreshingly Balanced',
      items: ['Paneer Tikka Crostini', 'Iced Salted Caramel Frappé'],
      price: 600,
      desc: 'Smokey tandoori marinated cottage cheese on crusty baguette paired with cold-dripped caramel frappe.',
    },
    'Decadent Sweet': {
      title: 'Toasted Hazelnut Latte + Fudge Brownie',
      subtitle: '🍫 Ultimate Belgian Chocolate Bliss',
      items: ['Toasted Hazelnut Latte', 'Dark Chocolate Fudge Brownie'],
      price: 520,
      desc: 'Roasted hazelnut infusion with molten 70% dark Belgian cocoa ganache brownie.',
    },
  };

  const handleAddMoodBundle = (moodKey: string) => {
    const bundle = moodBundles[moodKey];
    if (!bundle) return;
    const matchingDishes = mockMenu.filter(m => bundle.items.includes(m.name));
    matchingDishes.forEach(d => addToCart(d, undefined, 'Table Share'));
    showToast(`Added "${bundle.title}" combo to your order! 🎁`, 'success');
  };

  // Open customization modal
  const openDishModal = (dish: MenuItem) => {
    setSelectedDish(dish);
    setCustomMilk('Standard Dairy');
    setCustomSweetness('Regular (100%)');
    setCustomTemp(dish.type === 'cold' ? 'Over Ice (+₹15)' : 'Hot');
    setExtraShot(false);
    setWhippedCrema(false);
    setBaristaNote('');
    setForGuest(tableInfo?.guestNames?.[0] || 'Me');
  };

  const handleAddToCartWithCustomization = () => {
    if (!selectedDish) return;
    let additionalPrice = 0;
    if (customMilk.includes('+₹30')) additionalPrice += 30;
    if (customMilk.includes('+₹40')) additionalPrice += 40;
    if (customMilk.includes('+₹25')) additionalPrice += 25;
    if (customTemp.includes('+₹15')) additionalPrice += 15;
    if (extraShot) additionalPrice += 40;
    if (whippedCrema) additionalPrice += 30;

    const customization: ItemCustomization = {
      milk: customMilk,
      sweetness: customSweetness,
      temperature: customTemp,
      extraShot,
      whippedCrema,
      note: baristaNote.trim(),
      additionalPrice,
    };

    addToCart(selectedDish, customization, forGuest);
    setSelectedDish(null);
  };

  // Voice Search Handler
  const startVoiceSearch = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice search not supported in this browser.', 'error');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.onstart = () => showToast('Listening for dishes...', 'info');
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setSearchQuery(transcript);
      showToast(`Searching for "${transcript}"`, 'success');
    };
    recognition.start();
  };

  // Filtering & Sorting
  const filteredMenu = useMemo(() => {
    return mockMenu.filter(item => {
      if (isPureVeg && !item.isVeg) return false;
      if (activeCategory !== 'All' && item.category.toLowerCase() !== activeCategory.toLowerCase()) {
        return false;
      }
      if (selectedTag === 'purpose' && meetingPurpose && purposeDishes.length > 0) {
        const pIds = purposeDishes.map(d => d.id);
        if (!pIds.includes(item.id)) return false;
      }
      if (selectedTag === 'bestseller' && !item.isBestSeller) return false;
      if (selectedTag === 'new' && !item.isNew) return false;
      if (selectedTag === 'promo' && (!item.discount || item.discount <= 0)) return false;
      if (item.price > maxPrice) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.desc.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [mockMenu, isPureVeg, activeCategory, selectedTag, maxPrice, searchQuery, sortBy]);

  const getItemQuantity = (id: number) => {
    return cart.filter(c => c.id === id).reduce((sum, item) => sum + item.quantity, 0);
  };

  // Calculate modal dynamic total
  const modalComputedPrice = useMemo(() => {
    if (!selectedDish) return 0;
    let sum = selectedDish.price;
    if (customMilk.includes('+₹30')) sum += 30;
    if (customMilk.includes('+₹40')) sum += 40;
    if (customMilk.includes('+₹25')) sum += 25;
    if (customTemp.includes('+₹15')) sum += 15;
    if (extraShot) sum += 40;
    if (whippedCrema) sum += 30;
    return sum;
  }, [selectedDish, customMilk, customTemp, extraShot, whippedCrema]);

  return (
    <div className="flex flex-col gap-6 py-2 animate-fade-in">
      <div className="flex items-center justify-between">
        <BackButton href="/preference" label="Back" />
      </div>
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search artisan cappuccino, sourdough pizza, desserts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-input pl-11 pr-11 py-3 rounded-full text-sm shadow-sm"
          />
          <button
            onClick={startVoiceSearch}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-caramel-600 transition-colors"
            title="Search by Voice"
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setShowFilterDrawer(!showFilterDrawer)}
          className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold glass-card transition-all ${
            showFilterDrawer ? 'border-caramel-500 text-caramel-700' : 'text-roast-900'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-caramel-600" />
          <span>Filters & Sort</span>
        </button>
      </div>

      {/* Expanded Filter Tray */}
      {showFilterDrawer && (
        <div className="glass-card p-5 rounded-3xl border border-warm-border flex flex-col gap-4 animate-slide-down text-xs bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-muted font-bold">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="glass-input px-3 py-1.5 rounded-xl text-xs font-semibold"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-muted font-bold mr-1">Tags:</span>
              {[
                { id: 'all', label: 'All' },
                ...(mounted && meetingPurpose ? [{ id: 'purpose', label: `${purposeMeta.emoji} ${purposeMeta.label.split('/')[0].trim()} Picks` }] : []),
                { id: 'bestseller', label: '⭐ Best Sellers' },
                { id: 'new', label: '🔥 New Roasts' },
                { id: 'promo', label: '🏷️ Deals' },
              ].map(tag => (
                <button
                  key={tag.id}
                  onClick={() => setSelectedTag(tag.id as any)}
                  className={`px-3 py-1 rounded-full font-bold transition-all border ${
                    selectedTag === tag.id
                      ? 'bg-caramel-600 text-white border-caramel-600 shadow-sm'
                      : 'bg-white text-muted border-warm-border hover:border-caramel-500'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-muted font-bold">Max Price:</span>
              <span className="font-bold text-caramel-700 font-mono">₹{maxPrice}</span>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-caramel-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* 💼 🎯 Meeting Purpose Curated Recommendations Showcase */}
      {mounted && meetingPurpose && purposeDishes.length > 0 && (
        <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white border border-purple-400/40 shadow-md flex flex-col gap-3.5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-2xl shadow-inner flex-shrink-0">
                {purposeMeta.emoji}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-sm sm:text-base text-white tracking-wide">
                    AI Mitra Curated for: {purposeMeta.label}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                    Recommendations Active
                  </span>
                </div>
                <p className="text-xs text-purple-200/80 mt-0.5 max-w-xl">
                  {purposeSummary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setSelectedTag(selectedTag === 'purpose' ? 'all' : 'purpose')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                  selectedTag === 'purpose'
                    ? 'bg-purple-600 text-white border-purple-400 shadow-xs'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                }`}
              >
                <span>{selectedTag === 'purpose' ? 'Showing Curated Items' : `Filter ${purposeMeta.label.split('/')[0].trim()} (${purposeDishes.length})`}</span>
              </button>

              <button
                onClick={() => setIsLeftAiChatOpen(true)}
                className="px-3.5 py-1.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5 text-amber-300" />
                <span>Ask AI Mitra</span>
              </button>
            </div>
          </div>

          {/* Quick Add Top Dishes Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-purple-800/40">
            {purposeDishes.slice(0, 3).map((dish) => (
              <div 
                key={dish.id}
                className="flex items-center justify-between p-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-all gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0 relative border border-white/10">
                    <img src={dish.img} alt={dish.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-bold text-xs text-white truncate">{dish.name}</h5>
                    <span className="text-[11px] font-mono font-bold text-purple-300">₹{dish.price}</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(dish, undefined, 'Table Share');
                    showToast(`Added ${dish.name} to order! 🍽️`, 'success');
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors flex items-center gap-1 shadow-xs flex-shrink-0 cursor-pointer active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🏏 🎵 📰 Dynamic Entertainment & News Banner (Auto-shown when table selected an interest) */}
      {primaryInterest && (
        <div className="p-4 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white border border-indigo-500/30 shadow-md flex flex-wrap items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-amber-300 shadow-inner flex-shrink-0">
              {primaryInterest === 'Cricket' ? <Trophy className="w-5 h-5 animate-pulse text-amber-400" /> :
               primaryInterest === 'Music' ? <Music className="w-5 h-5 animate-pulse text-purple-300" /> :
               primaryInterest === 'Movies' ? <Film className="w-5 h-5 text-indigo-300" /> :
               primaryInterest === 'Games' ? <Gamepad2 className="w-5 h-5 text-emerald-300" /> :
               primaryInterest === 'Short Videos' ? <Video className="w-5 h-5 text-rose-300" /> :
               <Newspaper className="w-5 h-5 text-blue-300" />}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-sm text-white tracking-wide">
                  Table {primaryInterest} Hub Active
                </h4>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {primaryInterest === 'Cricket' ? 'Live Scores & Cricket News' :
                   primaryInterest === 'Music' ? 'Live Lo-Fi & Music News' :
                   'Live Updates & AI News'}
                </span>
              </div>
              <p className="text-xs text-indigo-200/80 mt-0.5">
                {primaryInterest === 'Cricket' 
                  ? 'AI Mitra has loaded live match scorecards, stadium feeds & cricket news for your table!'
                  : primaryInterest === 'Music'
                  ? 'AI Mitra has tuned into café beats and curated trending music headlines for your table!'
                  : `AI Mitra has curated trending ${primaryInterest.toLowerCase()} updates and news for your table!`}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLeftAiChatOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white text-xs font-bold transition-all shadow-md flex items-center gap-2 group flex-shrink-0"
          >
            <span>Open {primaryInterest} in AI Mitra</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      )}

      {/* NEW FEATURE: AI Mood Table Matchmaker */}
      <div className="glass-card p-5 rounded-3xl border border-caramel-500/30 bg-gradient-to-r from-[#FFFDF9] via-warm-subtle to-[#FFFDF9] shadow-sm flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm text-roast-900 leading-none">
                AI Table Mitra
              </h3>
              <p className="text-[11px] text-muted mt-0.5">
                Select your table mood for curated pairing recommendations
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLeftAiChatOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-xs"
            title="Chat directly with AI Mitra"
          >
            <Bot className="w-3.5 h-3.5 text-amber-300" />
            <span>Chat with AI Mitra</span>
          </button>
        </div>

        {/* Mood Pill Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {Object.entries(moodBundles).map(([key, data]) => {
            const isSelected = selectedMood === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedMood(isSelected ? null : key)}
                className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between gap-1 cursor-pointer select-none active:scale-95 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-purple-500/40 scale-[1.02]'
                    : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-purple-50/30 text-slate-900 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {key}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                  )}
                </div>
                <span className={`text-[11px] font-medium leading-tight ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {data.subtitle.split(' ')[0]} {key === 'Work Focus' ? 'Focus' : key === 'Cozy Date' ? 'Romantic' : key === 'Clean Bites' ? 'Healthy' : 'Dessert'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded Active Mood Bundle Card */}
        {selectedMood && moodBundles[selectedMood] && (
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-50/70 via-indigo-50/40 to-white border border-purple-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm animate-slide-down">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-100 border border-purple-200 text-[10px] uppercase font-extrabold tracking-wider text-purple-800 mb-1">
                <span>{moodBundles[selectedMood].subtitle}</span>
              </div>
              <h4 className="font-serif font-black text-base sm:text-lg text-roast-900">
                {moodBundles[selectedMood].title}
              </h4>
              <p className="text-xs text-muted mt-1 max-w-lg leading-relaxed">
                {moodBundles[selectedMood].desc}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-purple-100">
              <span className="font-mono text-xl font-black text-purple-900">
                ₹{moodBundles[selectedMood].price}
              </span>
              <button
                onClick={() => handleAddMoodBundle(selectedMood)}
                className="btn-primary py-2.5 px-5 text-xs font-bold shadow-gold flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <span>Add Pair</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Category Pills Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(cat => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-purple-400 hover:text-slate-900 shadow-xs'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Menu Dishes Grid */}
      {filteredMenu.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center gap-3 glass-card rounded-3xl p-8 bg-white">
          <Coffee className="w-12 h-12 text-caramel-600/40" />
          <h3 className="text-lg font-bold text-roast-900">No dishes found</h3>
          <p className="text-xs text-muted max-w-xs">
            Adjust your search query or reset filters to discover our delicious options.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
              setSelectedTag('all');
              setMaxPrice(1000);
            }}
            className="btn-secondary text-xs mt-2"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredMenu.map(dish => {
            const quantity = getItemQuantity(dish.id);
            const isFav = favorites.includes(dish.id);

            return (
              <div
                key={dish.id}
                onClick={() => openDishModal(dish)}
                className="bg-white rounded-3xl overflow-hidden flex flex-col justify-between border border-[#EADDC7] hover:border-amber-400 cursor-pointer group transition-all duration-300 hover:-translate-y-1 shadow-card relative"
              >
                {/* Image & Badges */}
                <div className="relative w-full h-44 bg-[#F6F0E6] overflow-hidden">
                  <Image
                    src={dish.img}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                  {/* Veg / Non-Veg Indicator */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span 
                      className={`w-4 h-4 rounded-md border flex items-center justify-center p-0.5 bg-white/95 backdrop-blur-md shadow-sm ${
                        dish.isVeg ? 'border-emerald-600' : 'border-rose-600'
                      }`}
                      title={dish.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
                    >
                      <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                    </span>

                    {dish.isBestSeller && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-caramel-500 text-white shadow-sm">
                        Best Seller
                      </span>
                    )}

                    {mounted && purposeDishes.some(d => d.id === dish.id) && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-700 text-white shadow-sm flex items-center gap-1">
                        <span>{purposeMeta.emoji}</span>
                        <span>{purposeMeta.label.split('/')[0].trim()} Pick</span>
                      </span>
                    )}

                    {dish.discount && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-600 text-white shadow-sm">
                        {dish.discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Favorite Toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(dish.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-muted hover:text-rose-500 transition-colors shadow-sm"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'text-rose-600 fill-rose-600' : ''}`} />
                  </button>

                  {/* Rating & Prep ribbon */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md font-bold">
                      <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
                      <span>{dish.rating}</span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md">
                      <Clock className="w-3 h-3 text-amber-300" />
                      <span>{dish.prepTime}m</span>
                      {dish.calories && <span>• {dish.calories}</span>}
                    </div>
                  </div>
                </div>

                {/* Dish Description & Price */}
                <div className="p-4 flex flex-col gap-2 flex-1 justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-base text-slate-900 group-hover:text-espresso-700 transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2 mt-1 leading-relaxed">
                      {dish.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-warm-border mt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-muted uppercase font-bold">Price</span>
                      <span className="text-lg font-black text-espresso-700 font-mono">
                        ₹{dish.price.toFixed(2)}
                      </span>
                    </div>

                    {dish.isAvailable === false ? (
                      <span className="px-3 py-1.5 rounded-xl bg-gray-100 text-gray-500 font-bold text-[11px] border border-gray-200">
                        Sold Out
                      </span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDishModal(dish);
                        }}
                        className="btn-primary py-2 px-4 text-xs font-bold shadow-gold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* NEW FEATURE: Full Dish Customization Modal */}
      <Modal
        isOpen={selectedDish !== null}
        onClose={() => setSelectedDish(null)}
        title={selectedDish?.name}
        maxWidth="max-w-lg"
      >
        {selectedDish && (
          <div className="flex flex-col gap-4 text-roast-900">
            <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-[#F6F0E6]">
              <Image
                src={selectedDish.img}
                alt={selectedDish.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                selectedDish.isVeg ? 'border-emerald-500 text-emerald-700 bg-emerald-50' : 'border-rose-500 text-rose-700 bg-rose-50'
              }`}>
                {selectedDish.isVeg ? 'Vegetarian' : 'Non-Veg'}
              </span>

              <div className="flex items-center gap-1 text-sm font-bold text-caramel-600">
                <Star className="w-4 h-4 fill-amber-500" />
                <span>{selectedDish.rating} / 5.0</span>
              </div>
            </div>

            <p className="text-xs text-muted leading-relaxed">
              {selectedDish.desc}
            </p>

            {/* Customization 1: Milk Choice (for coffees/drinks) */}
            {selectedDish.category === 'Coffee' && (
              <div className="flex flex-col gap-1.5 pt-2 border-t border-warm-border">
                <label className="text-xs font-bold text-roast-900 flex items-center justify-between">
                  <span>Choice of Milk</span>
                  <span className="text-[10px] text-muted">Specialty dairy or plant-based</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Standard Dairy', 'Oat Milk (+₹30)', 'Almond Milk (+₹40)', 'Soy Milk (+₹25)'].map(m => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setCustomMilk(m)}
                      className={`p-2 rounded-xl text-xs font-semibold border transition-all text-left ${
                        customMilk === m
                          ? 'bg-caramel-50 border-caramel-600 text-caramel-700 font-bold'
                          : 'bg-white border-warm-border text-muted'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customization 2: Sweetness */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-warm-border">
              <label className="text-xs font-bold text-roast-900">Sweetness Preference</label>
              <div className="grid grid-cols-3 gap-2">
                {['Sugar-Free', 'Mild (50%)', 'Regular (100%)'].map(sw => (
                  <button
                    key={sw}
                    type="button"
                    onClick={() => setCustomSweetness(sw)}
                    className={`p-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                      customSweetness === sw
                        ? 'bg-caramel-50 border-caramel-600 text-caramel-700 font-bold'
                        : 'bg-white border-warm-border text-muted'
                    }`}
                  >
                    {sw}
                  </button>
                ))}
              </div>
            </div>

            {/* Customization 3: Barista Add-ons */}
            {selectedDish.category === 'Coffee' && (
              <div className="flex flex-col gap-2 pt-2 border-t border-warm-border">
                <label className="text-xs font-bold text-roast-900">Crafting Add-ons</label>
                <div className="flex items-center gap-4 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={extraShot}
                      onChange={(e) => setExtraShot(e.target.checked)}
                      className="accent-caramel-600 w-4 h-4"
                    />
                    <span>Extra Espresso Shot (+₹40)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whippedCrema}
                      onChange={(e) => setWhippedCrema(e.target.checked)}
                      className="accent-caramel-600 w-4 h-4"
                    />
                    <span>Chantilly Crema (+₹30)</span>
                  </label>
                </div>
              </div>
            )}

            {/* Customization 4: Assign to Seated Companion */}
            {tableInfo?.guestNames && tableInfo.guestNames.length > 1 && (
              <div className="flex flex-col gap-1.5 pt-2 border-t border-warm-border">
                <label className="text-xs font-bold text-roast-900 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-caramel-600" />
                  <span>Tag Item for Seated Guest:</span>
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {tableInfo.guestNames.map(name => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setForGuest(name)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
                        forGuest === name
                          ? 'bg-caramel-500 text-white border-caramel-600'
                          : 'bg-white border-warm-border text-muted'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notes to Kitchen */}
            <div className="pt-2 border-t border-warm-border">
              <input
                type="text"
                placeholder="Special instruction (e.g. Less ice, extra hot, no cinnamon)..."
                value={baristaNote}
                onChange={(e) => setBaristaNote(e.target.value)}
                className="w-full glass-input px-3.5 py-2 rounded-xl text-xs"
              />
            </div>

            {/* Price and Add Button */}
            <div className="flex items-center justify-between pt-4 border-t border-warm-border mt-2">
              <div className="flex flex-col">
                <span className="text-[10px] text-muted uppercase font-bold">Total with Options</span>
                <span className="text-2xl font-black text-caramel-700 font-mono">
                  ₹{modalComputedPrice.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleAddToCartWithCustomization}
                className="btn-primary py-3 px-6 text-xs font-bold shadow-gold"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Table Order</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Floating Bottom Cart Bar (Screen 5 from ConnectIQ Design Poster) */}
      {cart.length > 0 && (
        <div 
          className={`fixed bottom-6 z-40 w-[92%] max-w-lg transition-all duration-300 ease-in-out animate-slide-up ${
            isLeftAiChatOpen
              ? 'left-1/2 -translate-x-1/2 lg:left-[calc(50%+205px)] xl:left-[calc(50%+215px)]'
              : 'left-1/2 -translate-x-1/2'
          }`}
        >
          <div className="bg-slate-900 text-white rounded-2xl p-3 px-5 shadow-2xl flex items-center justify-between border border-amber-500/30 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-extrabold text-amber-400 block tracking-wider">Table Cart</span>
                <span className="text-sm font-bold text-white font-mono">
                  {cart.reduce((s, i) => s + i.quantity, 0)} Items • ₹{cartTotal.toFixed(2)}
                </span>
              </div>
            </div>
            <Link
              href="/cart"
              className="btn-amber py-2.5 px-5 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-gold hover:scale-105 transition-transform"
            >
              <span>View Cart</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
