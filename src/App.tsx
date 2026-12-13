/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AuthModal, AuthModalMode } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { BuyVsBorrowCalculator } from './components/BuyVsBorrowCalculator';
import { DashboardDrawer } from './components/DashboardDrawer';
import { ExploreSection } from './components/ExploreSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ListItemModal } from './components/ListItemModal';
import { TrustAndImpactSection } from './components/TrustAndImpactSection';
import { INITIAL_BOOKINGS, INITIAL_ITEMS } from './data/catalog';
import { DEMO_ACCOUNT, loadDemoSession, saveDemoSession } from './data/demoAuth';
import { Booking, DemoUser, GearCategory, GearItem, HandoverChecklistState } from './types';

const STORAGE_ITEMS_KEY = 'borrowhood_items_v1';
const STORAGE_BOOKINGS_KEY = 'borrowhood_bookings_v1';

const INITIAL_IMAGE_MAP = new Map(INITIAL_ITEMS.map((item) => [item.id, item.imageUrl]));

function normalizeItemImage(item: GearItem): GearItem {
  const localUrl = INITIAL_IMAGE_MAP.get(item.id);
  if (localUrl && (!item.imageUrl || item.imageUrl.includes('lh3.googleusercontent.com'))) {
    return { ...item, imageUrl: localUrl };
  }
  return item;
}

function loadStoredItems(): GearItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (!raw) return INITIAL_ITEMS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_ITEMS;
    return parsed.map(normalizeItemImage);
  } catch {
    return INITIAL_ITEMS;
  }
}

function loadStoredBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    if (!raw) return INITIAL_BOOKINGS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_BOOKINGS;
    return parsed.map((booking: Booking) => {
      const localUrl = INITIAL_IMAGE_MAP.get(booking.itemId);
      if (localUrl && (!booking.itemImageUrl || booking.itemImageUrl.includes('lh3.googleusercontent.com'))) {
        return { ...booking, itemImageUrl: localUrl };
      }
      return booking;
    });
  } catch {
    return INITIAL_BOOKINGS;
  }
}

interface TempRegisteredAccount {
  name: string;
  email: string;
  password: string;
}

export default function App() {
  const [items, setItems] = useState<GearItem[]>(loadStoredItems);
  const [bookings, setBookings] = useState<Booking[]>(loadStoredBookings);

  // Simulated frontend-only demo auth state (never stores passwords in localStorage/sessionStorage)
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(loadDemoSession);
  const [tempAccounts, setTempAccounts] = useState<TempRegisteredAccount[]>([]);

  const [activeCategory, setActiveCategory] = useState<'All' | GearCategory>('All');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedItemForBooking, setSelectedItemForBooking] = useState<GearItem | null>(null);
  const [isListModalOpen, setIsListModalOpen] = useState<boolean>(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');

  useEffect(() => {
    saveDemoSession(currentUser);
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const matchPrice = item.dailyRate <= maxPrice;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchPrice && matchSearch;
    });
  }, [items, activeCategory, maxPrice, searchQuery]);

  const lowestDailyRate = useMemo(() => {
    if (items.length === 0) return 150;
    return Math.min(...items.map((i) => i.dailyRate));
  }, [items]);

  const activeBookingCount = useMemo(
    () => bookings.filter((b) => b.status !== 'Completed').length,
    [bookings]
  );

  const completedBookings = useMemo(
    () => bookings.filter((b) => b.status === 'Completed'),
    [bookings]
  );

  const extraSavingsRupees = useMemo(
    () => completedBookings.reduce((sum, b) => sum + b.savings, 0),
    [completedBookings]
  );

  const extraCo2Kg = useMemo(
    () => completedBookings.reduce((sum, b) => sum + b.co2Kg, 0),
    [completedBookings]
  );

  const userListedItems = useMemo(
    () => items.filter((i) => i.isUserListed),
    [items]
  );

  const handleVerifyLogin = (email: string, password: string): DemoUser | null => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_ACCOUNT.email.toLowerCase() &&
      password === DEMO_ACCOUNT.password
    ) {
      return {
        name: DEMO_ACCOUNT.name,
        email: DEMO_ACCOUNT.email,
        isTemporarySignup: false,
      };
    }

    const tempMatch = tempAccounts.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    );
    if (tempMatch) {
      return {
        name: tempMatch.name,
        email: tempMatch.email,
        isTemporarySignup: true,
      };
    }

    return null;
  };

  const handleRegisterTempUser = (name: string, email: string, password: string): DemoUser => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    setTempAccounts((prev) => [
      ...prev.filter((a) => a.email.toLowerCase() !== trimmedEmail.toLowerCase()),
      { name: trimmedName, email: trimmedEmail, password },
    ]);
    return {
      name: trimmedName,
      email: trimmedEmail,
      isTemporarySignup: true,
    };
  };

  const handleContinueAsDemo = () => {
    setCurrentUser({
      name: DEMO_ACCOUNT.name,
      email: DEMO_ACCOUNT.email,
      isTemporarySignup: false,
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleOpenAuthModal = (mode: AuthModalMode = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setMaxPrice(10000);
    setSearchQuery('');
  };

  const handleConfirmBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);

    const start = new Date(booking.startDate);
    const end = new Date(booking.endDate);
    const newlyBooked: string[] = [];
    const cursor = new Date(start);
    while (cursor <= end) {
      newlyBooked.push(cursor.toISOString().split('T')[0]);
      cursor.setDate(cursor.getDate() + 1);
    }

    setItems((prev) =>
      prev.map((item) =>
        item.id === booking.itemId
          ? {
              ...item,
              bookedDates: Array.from(new Set([...item.bookedDates, ...newlyBooked])),
            }
          : item
      )
    );
  };

  const handleCreateItem = (newItem: GearItem) => {
    const itemWithOwner: GearItem = currentUser
      ? { ...newItem, ownerName: `${currentUser.name} (Demo)` }
      : newItem;
    setItems((prev) => [itemWithOwner, ...prev]);
    setActiveCategory('All');
    setMaxPrice(10000);
    setSearchQuery('');
    const exploreEl = document.getElementById('explore');
    if (exploreEl) {
      exploreEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleHandoverStep = (
    bookingId: string,
    step: keyof HandoverChecklistState
  ) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const updatedHandover = { ...b.handover, [step]: !b.handover[step] };
        const anyChecked = Object.values(updatedHandover).some(Boolean);
        return {
          ...b,
          status: b.status === 'Upcoming' && anyChecked ? 'Active' : b.status,
          handover: updatedHandover,
        };
      })
    );
  };

  const handleCompleteBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: 'Completed',
              handover: {
                verifiedId: true,
                timestampedPhotos: true,
                accessoryCount: true,
                digitalSignOff: true,
              },
            }
          : b
      )
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const handleRemoveListedItem = (itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleResetDemo = () => {
    setItems(INITIAL_ITEMS);
    setBookings(INITIAL_BOOKINGS);
    handleResetFilters();
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentUser={currentUser}
        activeBookingCount={activeBookingCount}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onOpenListModal={() => setIsListModalOpen(true)}
        onOpenAuthModal={() => handleOpenAuthModal('login')}
        onLogout={handleLogout}
      />

      <main id="top" className="flex-1 flex flex-col gap-gutter-xl md:gap-0 pb-section-sm md:pb-0">
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalItemsCount={items.length}
          lowestDailyRate={lowestDailyRate}
        />

        <ExploreSection
          items={filteredItems}
          totalCatalogCount={items.length}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onCheckDates={(item) => setSelectedItemForBooking(item)}
        />

        <BuyVsBorrowCalculator
          items={items}
          onCheckDatesForItem={(item) => setSelectedItemForBooking(item)}
        />

        <TrustAndImpactSection
          completedBookingsCount={completedBookings.length}
          extraSavingsRupees={extraSavingsRupees}
          extraCo2Kg={extraCo2Kg}
        />
      </main>

      <Footer />

      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
        onVerifyLogin={handleVerifyLogin}
        onRegisterTempUser={handleRegisterTempUser}
      />

      <BookingModal
        item={selectedItemForBooking}
        onClose={() => setSelectedItemForBooking(null)}
        onConfirmBooking={handleConfirmBooking}
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />

      <ListItemModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onCreateItem={handleCreateItem}
      />

      <DashboardDrawer
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        currentUser={currentUser}
        onOpenAuthModal={() => handleOpenAuthModal('login')}
        onContinueAsDemo={handleContinueAsDemo}
        onLogout={handleLogout}
        bookings={bookings}
        userListedItems={userListedItems}
        onToggleHandoverStep={handleToggleHandoverStep}
        onCompleteBooking={handleCompleteBooking}
        onCancelBooking={handleCancelBooking}
        onRemoveListedItem={handleRemoveListedItem}
        onOpenListModal={() => setIsListModalOpen(true)}
        onResetDemo={handleResetDemo}
      />
    </div>
  );
}
