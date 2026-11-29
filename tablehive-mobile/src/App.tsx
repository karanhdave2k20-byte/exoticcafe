import React, { useState, useEffect, useRef } from 'react';
import { TabType, BottomNav } from './components/BottomNav';
import { MenuScreen } from './components/MenuScreen';
import { CartScreen } from './components/CartScreen';
import { TrackScreen } from './components/TrackScreen';
import { FunHubScreen } from './components/FunHubScreen';
import { AiMitraScreen } from './components/AiMitraScreen';
import { PayScreen } from './components/PayScreen';
import { FeedbackScreen } from './components/FeedbackScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { TableSelectorModal } from './components/TableSelectorModal';
import { CallWaiterModal } from './components/CallWaiterModal';
import { LoginOnboardingScreen } from './components/LoginOnboardingScreen';
import { MenuItem, CartItem, RadioStation, TrendingSong, CafeOrder, UserProfile } from './types';
import { CAFE_RADIO_STATIONS } from './data/musicData';
import { Bell, Sparkles, Coffee, User, Clock, CheckCircle2 } from 'lucide-react';

const DEFAULT_MENU_ITEMS: MenuItem[] = [
  { id: '1', name: 'Crispy Peri-Peri Fries', category: 'Sides', price: 160, isVeg: true, image: '/fries.jpg', desc: 'Crispy golden potato fries tossed in spicy African peri-peri herb blend.' },
  { id: '2', name: 'Wood-fired Margherita Pizza', category: 'Pizza', price: 299, isVeg: true, image: '/margherita_pizza.jpg', desc: 'San Marzano tomato sauce, fresh mozzarella & sweet basil.' },
  { id: '3', name: 'Creamy Penne Alfredo', category: 'Pasta', price: 280, isVeg: true, image: '/penne_alfredo.jpg', desc: 'Al dente penne in rich parmesan garlic cream sauce.' },
  { id: '4', name: 'Artisan Cappuccino', category: 'Coffee', price: 180, isVeg: true, image: '/cappuccino.png', desc: 'Freshly pulled espresso with velvety foam and cocoa dusting.' },
  { id: '5', name: 'Toasted Hazelnut Latte', category: 'Coffee', price: 220, isVeg: true, image: '/hazelnut_latte.jpg', desc: 'Single-origin Arabica espresso with warm roasted hazelnut notes.' },
  { id: '6', name: 'Chipotle Veggie Burger', category: 'Burgers', price: 220, isVeg: true, image: '/burger.jpg', desc: 'Crispy spiced vegetable patty, chipotle aioli, lettuce & tomato.' },
  { id: '7', name: 'Paneer Tikka Crostini', category: 'Starters', price: 240, isVeg: true, image: '/crostini.jpg', desc: 'Smokey tandoori marinated cottage cheese on crusty herb toasted baguette.' },
  { id: '8', name: 'Dark Chocolate Fudge Brownie', category: 'Dessert', price: 210, isVeg: true, image: '/brownie.jpg', desc: 'Warm gooey Belgian chocolate brownie with ganache drizzle.' },
  { id: '9', name: 'Iced Salted Caramel Frappé', category: 'Beverages', price: 250, isVeg: true, image: '/frappe.jpg', desc: 'Blended espresso, creamy milk, Himalayan salted caramel & whipped cream.' },
  { id: '10', name: 'Vanilla Bean Cheesecake', category: 'Dessert', price: 260, isVeg: true, image: '/cheesecake.png', desc: 'Silky smooth New York cheesecake with Madagascar vanilla beans.' },
  { id: '11', name: 'ConnectIQ Fiesta Combo', category: 'Combos', price: 499, isVeg: true, image: '/combo.jpg', desc: 'Signature pizza, peri-peri fries & two artisan coffee beverages.' }
];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('menu');

  // Login & Onboarding State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ciq_logged_in') === 'true';
    } catch {
      return false;
    }
  });

  // Table & Diner Profile State (Persisted in localStorage)
  const [tableNumber, setTableNumber] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('ciq_table_no');
      return saved ? parseInt(saved, 10) : 7;
    } catch {
      return 7;
    }
  });

  const [userName, setUserName] = useState<string>(() => {
    try {
      return localStorage.getItem('ciq_user_name') || 'Karan';
    } catch {
      return 'Karan';
    }
  });

  const [tableGuests, setTableGuests] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ciq_table_guests');
      return saved ? JSON.parse(saved) : ['Karan', 'Rahul', 'Jay'];
    } catch {
      return ['Karan', 'Rahul', 'Jay'];
    }
  });

  // User Profile
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('ciq_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      name: 'Karan',
      avatar: '☕',
      loyaltyPoints: 240,
      coffeeStamps: 4,
      pureVegOnly: false,
      spicePreference: 'Medium',
      favorites: ['1', '4', '8'],
    };
  });

  // Order State
  const [activeOrder, setActiveOrder] = useState<CafeOrder | null>(() => {
    try {
      const saved = localStorage.getItem('ciq_active_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [ordersHistory, setOrdersHistory] = useState<CafeOrder[]>(() => {
    try {
      const saved = localStorage.getItem('ciq_orders_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals & Notifications
  const [isTableModalOpen, setIsTableModalOpen] = useState<boolean>(false);
  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Menu & Cart State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Audio Radio State
  const [currentStation, setCurrentStation] = useState<RadioStation>(CAFE_RADIO_STATIONS[0]);
  const [isPlayingRadio, setIsPlayingRadio] = useState<boolean>(false);
  const [isRadioMuted, setIsRadioMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Persist State Changes
  useEffect(() => {
    try {
      if (tableNumber) {
        localStorage.setItem('ciq_table_no', tableNumber.toString());
      } else {
        localStorage.removeItem('ciq_table_no');
      }
      localStorage.setItem('ciq_user_name', userName);
      localStorage.setItem('ciq_table_guests', JSON.stringify(tableGuests));
      localStorage.setItem('ciq_user_profile', JSON.stringify(profile));
      if (activeOrder) {
        localStorage.setItem('ciq_active_order', JSON.stringify(activeOrder));
      } else {
        localStorage.removeItem('ciq_active_order');
      }
      localStorage.setItem('ciq_orders_history', JSON.stringify(ordersHistory));
    } catch (e) {}
  }, [tableNumber, userName, tableGuests, profile, activeOrder, ordersHistory]);

  // Fetch real menu from server if available
  useEffect(() => {
    fetch('/api/menu')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMenuItems(data);
        }
      })
      .catch(() => {});
  }, []);

  // Initialize Audio
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audioRef.current = audio;

    audio.addEventListener('error', () => {
      setIsPlayingRadio(false);
    });

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleToggleRadioPlay = () => {
    if (!audioRef.current) return;

    if (isPlayingRadio) {
      audioRef.current.pause();
      setIsPlayingRadio(false);
    } else {
      if (audioRef.current.src !== currentStation.streamUrl) {
        audioRef.current.src = currentStation.streamUrl;
      }
      audioRef.current
        .play()
        .then(() => setIsPlayingRadio(true))
        .catch(() => setIsPlayingRadio(false));
    }
  };

  const handleSelectRadioStation = (station: RadioStation) => {
    setCurrentStation(station);
    if (audioRef.current) {
      audioRef.current.src = station.streamUrl;
      audioRef.current
        .play()
        .then(() => setIsPlayingRadio(true))
        .catch(() => setIsPlayingRadio(false));
    }
  };

  const handleToggleRadioMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isRadioMuted;
      setIsRadioMuted(!isRadioMuted);
    }
  };

  // Cart Operations
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const itemId = item.id || item._id || item.name;
      const existing = prev.find((c) => (c.item.id || c.item._id || c.item.name) === itemId);
      if (existing) {
        return prev.map((c) =>
          (c.item.id || c.item._id || c.item.name) === itemId
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { item, quantity: 1, selectedBy: userName }];
    });
    showToast(`Added ${item.name} to Cart 🍽️`);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => (c.item.id || c.item._id || c.item.name) === itemId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((c) => (c.item.id || c.item._id || c.item.name) !== itemId);
      }
      return prev.map((c) =>
        (c.item.id || c.item._id || c.item.name) === itemId
          ? { ...c, quantity: c.quantity - 1 }
          : c
      );
    });
  };

  const clearCart = () => setCart([]);

  const handleAddSnackToCart = (snackName: string) => {
    const found = menuItems.find((m) => m.name.toLowerCase().includes(snackName.toLowerCase()));
    if (found) {
      addToCart(found);
      setActiveTab('cart');
    }
  };

  const handleAskAiAboutSong = (_song: TrendingSong) => {
    setActiveTab('ai');
  };

  // Order Placement
  const handleOrderPlaced = (orderId: string, placedOrderData?: any) => {
    const newOrder: CafeOrder = placedOrderData || {
      id: orderId,
      tableId: tableNumber,
      customer: userName,
      items: cart.map((c) => ({
        itemId: c.item.id || c.item._id || 'item',
        name: c.item.name,
        price: c.item.price,
        qty: c.quantity,
        isVeg: c.item.isVeg,
        selectedBy: userName,
      })),
      subtotal: cart.reduce((s, c) => s + c.item.price * c.quantity, 0),
      tax: Math.round(cart.reduce((s, c) => s + c.item.price * c.quantity, 0) * 0.05),
      total: Math.round(cart.reduce((s, c) => s + c.item.price * c.quantity, 0) * 1.05),
      stage: 'placed',
      createdAt: new Date().toISOString(),
    };

    setActiveOrder(newOrder);
    setOrdersHistory((prev) => [newOrder, ...prev]);

    // Reward stamp & points
    setProfile((prev) => ({
      ...prev,
      coffeeStamps: Math.min(5, prev.coffeeStamps + 1),
      loyaltyPoints: prev.loyaltyPoints + 50,
    }));

    showToast(`Order #${orderId} sent to kitchen! 👨‍🍳`);
  };

  // Payment Settlement
  const handlePaymentComplete = (method: string, amount: number) => {
    if (activeOrder) {
      const updatedOrder: CafeOrder = {
        ...activeOrder,
        isPaid: true,
        paymentMethod: method,
        stage: 'completed',
      };
      setActiveOrder(updatedOrder);
      setOrdersHistory((prev) =>
        prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
      );
    }
    showToast(`Payment of ₹${amount} completed via ${method.toUpperCase()}! 🧾`);
  };

  // Reorder past order
  const handleReorder = (order: CafeOrder) => {
    order.items.forEach((item) => {
      const menuItem = menuItems.find((m) => m.name === item.name) || {
        id: item.itemId,
        name: item.name,
        price: item.price,
        isVeg: item.isVeg,
        image: '/fries.jpg',
        category: 'Sides',
      };
      for (let i = 0; i < item.qty; i++) {
        addToCart(menuItem);
      }
    });
    setActiveTab('cart');
    showToast('Items added to cart for re-order!');
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updated };
      if (updated.name) setUserName(updated.name);
      return next;
    });
    showToast('Profile updated!');
  };

  // Complete Onboarding & Enter Café
  const handleOnboardingComplete = (data: {
    userName: string;
    contact: string;
    tableNumber: number;
    tableGuests: string[];
    avatar: string;
    pureVegOnly: boolean;
    vibe: string;
    selectedFeatures?: string[];
  }) => {
    setUserName(data.userName);
    setTableNumber(data.tableNumber);
    setTableGuests(data.tableGuests);
    setProfile((prev) => ({
      ...prev,
      name: data.userName,
      contact: data.contact,
      avatar: data.avatar,
      pureVegOnly: data.pureVegOnly,
    }));
    if (data.selectedFeatures) {
      try {
        localStorage.setItem('ciq_selected_features', JSON.stringify(data.selectedFeatures));
        localStorage.setItem('th_interests', JSON.stringify(data.selectedFeatures));
      } catch {}
    }
    setIsLoggedIn(true);
    try {
      localStorage.setItem('ciq_logged_in', 'true');
    } catch {}
    showToast(`Welcome to Table #${data.tableNumber}, ${data.userName}! 🎉`);
  };

  // Logout or Switch Table Session
  const handleLogoutOrSwitchTable = () => {
    setIsLoggedIn(false);
    try {
      localStorage.removeItem('ciq_logged_in');
    } catch {}
    showToast('Switched to Table Onboarding!');
  };

  // Leave Active Table (Exact Match to Webapp endTableSession)
  const handleLeaveTable = () => {
    try {
      localStorage.removeItem('ciq_table_no');
      localStorage.removeItem('ciq_table_guests');
      localStorage.removeItem('ciq_active_order');
    } catch {}
    setTableNumber(null);
    setTableGuests([]);
    setActiveOrder(null);
    setCart([]);
    setIsTableModalOpen(false); // Do NOT automatically open modal
    showToast('Table session completed. Thank you for dining with ConnectIQ! 🍽️');
  };

  const handleJoinTable = () => {
    setIsTableModalOpen(true);
  };

  const totalCartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  if (!isLoggedIn) {
    return (
      <LoginOnboardingScreen
        onComplete={handleOnboardingComplete}
        initialTable={tableNumber}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900 flex flex-col justify-between">
      {/* Top Mobile App Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-200/60 px-3.5 py-2 shadow-2xs">
        <div className="max-w-md mx-auto flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('menu')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="h-9 w-auto rounded-xl p-0.5 bg-roast-900 border border-brand-500/40 shadow-xs flex items-center justify-center overflow-hidden">
              <img
                src="/connectiq_logo.png"
                alt="ConnectIQ Logo"
                className="h-full w-auto object-contain rounded-lg"
              />
            </div>
            <div>
              <h1 className="font-black text-sm tracking-tight text-slate-900 leading-none">
                Connect<span className="text-brand-500">IQ</span>
              </h1>
              <p className="text-[9px] text-brand-600 font-extrabold uppercase tracking-wider mt-0.5">
                Café • Connect • Enjoy
              </p>
            </div>
          </div>

          {/* Quick Header Actions: Table Pill & Waiter Bell & Avatar */}
          <div className="flex items-center gap-1.5">
            {/* Call Waiter Quick Bell */}
            <button
              onClick={() => setIsWaiterModalOpen(true)}
              className="p-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 transition-colors cursor-pointer shadow-2xs"
              title="Call Waiter"
            >
              <Bell className="w-4 h-4 stroke-[2.2]" />
            </button>

            {/* Table Number Pill */}
            <button
              onClick={() => setIsTableModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs font-bold shadow-2xs hover:bg-brand-100 transition-colors cursor-pointer"
            >
              {tableNumber ? (
                <>
                  <span>Table #{tableNumber}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </>
              ) : (
                <span className="text-brand-900 font-extrabold">+ Join Table</span>
              )}
            </button>

            {/* Profile Avatar Pill */}
            <button
              onClick={() => setActiveTab('profile')}
              className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-600 to-amber-700 text-white flex items-center justify-center text-xs shadow-2xs cursor-pointer border border-white"
              title="My Profile"
            >
              {profile.avatar}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-150 max-w-xs text-center border border-white/10">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Screens Content */}
      <main className="flex-1">
        {activeTab === 'menu' && (
          <MenuScreen
            menuItems={menuItems}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            tableNumber={tableNumber || 1}
            userName={userName}
            onOpenTableModal={() => setIsTableModalOpen(true)}
            onGoToCart={() => setActiveTab('cart')}
          />
        )}

        {activeTab === 'cart' && (
          <CartScreen
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            tableNumber={tableNumber || 1}
            userName={userName}
            onOrderPlaced={handleOrderPlaced}
            onGoToTrack={() => setActiveTab('track')}
            onGoToPay={() => setActiveTab('pay')}
          />
        )}

        {activeTab === 'track' && (
          <TrackScreen
            activeOrder={activeOrder}
            tableNumber={tableNumber || 1}
            onGoToMenu={() => setActiveTab('menu')}
            onGoToPay={() => setActiveTab('pay')}
            onGoToFun={() => setActiveTab('fun')}
            onCallWaiter={(service) => {
              showToast(`${service} requested for Table #${tableNumber || 1}! Staff notified.`);
            }}
          />
        )}

        {activeTab === 'fun' && (
          <FunHubScreen
            currentStation={currentStation}
            isPlaying={isPlayingRadio}
            isMuted={isRadioMuted}
            onTogglePlay={handleToggleRadioPlay}
            onSelectStation={handleSelectRadioStation}
            onToggleMute={handleToggleRadioMute}
            onAskAiAboutSong={handleAskAiAboutSong}
            onAddSnackToCart={handleAddSnackToCart}
            tableNumber={tableNumber || 1}
          />
        )}

        {activeTab === 'ai' && (
          <AiMitraScreen
            tableNumber={tableNumber || 1}
            userName={userName}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            profile={profile}
            tableNumber={tableNumber}
            tableGuests={tableGuests}
            onUpdateProfile={handleUpdateProfile}
            ordersHistory={ordersHistory}
            menuItems={menuItems}
            onReorder={handleReorder}
            onAddToCart={addToCart}
            onLeaveTable={handleLeaveTable}
            onJoinTable={handleJoinTable}
            onGoToPay={() => setActiveTab('pay')}
            onGoToFeedback={() => setActiveTab('feedback')}
            onLogoutOrSwitchTable={handleLogoutOrSwitchTable}
          />
        )}

        {activeTab === 'pay' && (
          <PayScreen
            activeOrder={activeOrder}
            tableNumber={tableNumber || 1}
            userName={userName}
            tableGuests={tableGuests}
            onPaymentComplete={handlePaymentComplete}
            onGoToFeedback={() => setActiveTab('feedback')}
            onGoToMenu={() => setActiveTab('menu')}
          />
        )}

        {activeTab === 'feedback' && (
          <FeedbackScreen
            tableNumber={tableNumber || 1}
            userName={userName}
            onSubmitSuccess={() => {
              setProfile((prev) => ({
                ...prev,
                loyaltyPoints: prev.loyaltyPoints + 25,
              }));
              showToast('Feedback submitted! +25 bonus points earned 🎉');
            }}
            onGoToMenu={() => setActiveTab('menu')}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        hasActiveOrder={Boolean(activeOrder)}
        isPlayingMusic={isPlayingRadio}
      />

      {/* Table & Diner Companions Modal */}
      <TableSelectorModal
        isOpen={isTableModalOpen}
        onClose={() => setIsTableModalOpen(false)}
        currentTable={tableNumber}
        userName={userName}
        tableGuests={tableGuests}
        onSave={(newTable, newName, newGuests) => {
          setTableNumber(newTable);
          setUserName(newName);
          setTableGuests(newGuests);
          setProfile((prev) => ({ ...prev, name: newName }));
          showToast(`Welcome to Table #${newTable}, ${newName}!`);
        }}
      />

      {/* Quick Call Waiter & Assistance Modal */}
      <CallWaiterModal
        isOpen={isWaiterModalOpen}
        onClose={() => setIsWaiterModalOpen(false)}
        tableNumber={tableNumber || 1}
      />
    </div>
  );
};

export default App;
