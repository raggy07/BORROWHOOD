import { useEffect, useState } from 'react';
import { DEMO_ACCOUNT } from '../data/demoAuth';
import { Booking, DemoUser, GearItem, HandoverChecklistState } from '../types';
import { ResilientImage } from './ResilientImage';

interface DashboardDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: DemoUser | null;
  onOpenAuthModal: () => void;
  onContinueAsDemo: () => void;
  onLogout: () => void;
  bookings: Booking[];
  userListedItems: GearItem[];
  onToggleHandoverStep: (bookingId: string, step: keyof HandoverChecklistState) => void;
  onCompleteBooking: (bookingId: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onRemoveListedItem: (itemId: string) => void;
  onOpenListModal: () => void;
  onResetDemo: () => void;
}

type DashboardTab = 'rentals' | 'listed' | 'summary';

export function DashboardDrawer({
  isOpen,
  onClose,
  currentUser,
  onOpenAuthModal,
  onContinueAsDemo,
  onLogout,
  bookings,
  userListedItems,
  onToggleHandoverStep,
  onCompleteBooking,
  onCancelBooking,
  onRemoveListedItem,
  onOpenListModal,
  onResetDemo,
}: DashboardDrawerProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('rentals');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSaved = bookings.reduce((sum, b) => sum + b.savings, 0);
  const totalCo2 = bookings.reduce((sum, b) => sum + b.co2Kg, 0);
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  const handoverSteps: { key: keyof HandoverChecklistState; label: string }[] = [
    { key: 'verifiedId', label: '1. Verified ID & TrustScore' },
    { key: 'timestampedPhotos', label: '2. 4-Angle Pickup Photos' },
    { key: 'accessoryCount', label: '3. Accessory Count Verified' },
    { key: 'digitalSignOff', label: '4. Digital Sign-off' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-charcoal/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dashboard-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl h-full bg-light-surface border-l border-light-outline-variant flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="min-w-0">
            <p className="font-label text-label-sm text-light-on-surface-variant">
              DEMO MODE – NO REAL AUTHENTICATION
            </p>
            <h2
              id="dashboard-drawer-title"
              className="font-headline text-headline-md text-light-on-surface truncate"
            >
              {currentUser ? `${currentUser.name}'s Dashboard` : 'Neighbor Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            {currentUser && (
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-xs font-label text-label-sm hover:opacity-90 cursor-pointer"
              >
                Logout
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dashboard"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {!currentUser ? (
          <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col justify-center gap-gutter-lg">
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-dark-charcoal text-electric-lime">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  lock
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  DEMO SESSION REQUIRED
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Sign in to access your Neighbor Dashboard
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Please log in with the sample demo account or create a temporary demo session to manage your active rentals, 4-step handover checklists, and listed items.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuthModal();
                  }}
                  className="flex-1 rounded-full bg-light-primary text-light-on-primary py-gutter-sm px-gutter-lg font-label text-label-md hover:opacity-90 cursor-pointer"
                >
                  Login / Sign Up
                </button>
                <button
                  type="button"
                  onClick={onContinueAsDemo}
                  className="flex-1 rounded-full bg-electric-lime text-on-electric-lime py-gutter-sm px-gutter-lg font-label text-label-md hover:opacity-90 cursor-pointer"
                >
                  Continue as Demo User
                </button>
              </div>

              <div className="rounded-lg bg-dark-charcoal text-on-dark-charcoal p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-electric-lime">
                  DEMO CREDENTIALS
                </span>
                <p className="font-body text-body-sm text-dark-on-surface">
                  Email: <strong className="text-electric-lime">{DEMO_ACCOUNT.email}</strong> · Password:{' '}
                  <strong className="text-electric-lime">{DEMO_ACCOUNT.password}</strong>
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Segmented Tabs */}
            <div className="px-gutter-lg py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center gap-gutter-xs overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('rentals')}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'rentals'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                My Rentals ({bookings.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('listed')}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'listed'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                Listed Gear ({userListedItems.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('summary')}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'summary'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                Impact &amp; Stats
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              {activeTab === 'rentals' && (
                <>
                  {bookings.length === 0 ? (
                    <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-3xl text-light-on-surface-variant" aria-hidden="true">
                        calendar_today
                      </span>
                      <p className="font-title text-title-md text-light-on-surface">
                        No active or past demo rentals
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Click &ldquo;Check Dates&rdquo; on any item in the catalog to test the booking and handover checklist flow.
                      </p>
                    </div>
                  ) : (
                    bookings.map((booking) => {
                      const stepsDone = Object.values(booking.handover).filter(Boolean).length;
                      return (
                        <article
                          key={booking.id}
                          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md"
                        >
                          <div className="flex items-start gap-gutter-md">
                            <div className="w-20 h-16 rounded-md overflow-hidden border border-light-outline-variant shrink-0 bg-light-surface-container-low">
                              <ResilientImage src={booking.itemImageUrl} alt={booking.itemTitle} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-gutter-sm">
                                <h3 className="font-title text-title-md text-light-on-surface truncate">
                                  {booking.itemTitle}
                                </h3>
                                <span
                                  className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
                                    booking.status === 'Completed'
                                      ? 'bg-success-container text-on-success-container'
                                      : booking.status === 'Active'
                                      ? 'bg-electric-lime text-on-electric-lime'
                                      : 'bg-light-surface-container-low text-light-on-surface'
                                  }`}
                                >
                                  {booking.status}
                                </span>
                              </div>
                              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                                {booking.startDate} → {booking.endDate} ({booking.days}d) · ₹
                                {booking.totalCost.toLocaleString('en-IN')}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                                {booking.pickupNote}
                              </p>
                            </div>
                          </div>

                          {/* Interactive 4-Step Handover Checklist */}
                          <div className="rounded-md bg-light-surface-container-low p-gutter-sm flex flex-col gap-gutter-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-label text-label-sm text-light-on-surface">
                                4-Step Handover Checklist
                              </span>
                              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                                {stepsDone}/4 Complete
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                              {handoverSteps.map((step) => {
                                const checked = booking.handover[step.key];
                                return (
                                  <label
                                    key={step.key}
                                    className="flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      disabled={booking.status === 'Completed'}
                                      onChange={() => onToggleHandoverStep(booking.id, step.key)}
                                      className="rounded border-light-outline text-dark-charcoal focus:ring-0"
                                    />
                                    <span
                                      className={`font-body text-body-sm ${
                                        checked
                                          ? 'line-through text-light-on-surface-variant'
                                          : 'text-light-on-surface'
                                      }`}
                                    >
                                      {step.label}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          {booking.status !== 'Completed' && (
                            <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-surface-container-low">
                              <button
                                type="button"
                                onClick={() => onCancelBooking(booking.id)}
                                className="font-label text-label-md text-error hover:underline cursor-pointer"
                              >
                                Cancel Booking
                              </button>
                              <button
                                type="button"
                                onClick={() => onCompleteBooking(booking.id)}
                                className="rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-md hover:opacity-90 cursor-pointer"
                              >
                                Complete Return
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })
                  )}
                </>
              )}

              {activeTab === 'listed' && (
                <>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Items published to the neighborhood catalog.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenListModal();
                      }}
                      className="rounded-full bg-electric-lime text-on-electric-lime px-gutter-md py-gutter-xs font-label text-label-md whitespace-nowrap cursor-pointer"
                    >
                      + List New Item
                    </button>
                  </div>

                  {userListedItems.length === 0 ? (
                    <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-3xl text-light-on-surface-variant" aria-hidden="true">
                        inventory_2
                      </span>
                      <p className="font-title text-title-md text-light-on-surface">
                        No gear listed yet
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Share cameras, tools, or camping gear with neighbors and see it appear in the live catalog.
                      </p>
                    </div>
                  ) : (
                    userListedItems.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md"
                      >
                        <div className="flex items-center gap-gutter-md min-w-0">
                          <div className="w-16 h-14 rounded-md overflow-hidden border border-light-outline-variant shrink-0">
                            <ResilientImage src={item.imageUrl} alt={item.imageAlt} />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-title text-title-md text-light-on-surface truncate">
                              {item.title}
                            </h3>
                            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                              {item.category} · ₹{item.dailyRate}/day
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveListedItem(item.id)}
                          className="rounded-full border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md text-error hover:border-error cursor-pointer shrink-0"
                        >
                          Remove
                        </button>
                      </article>
                    ))
                  )}
                </>
              )}

              {activeTab === 'summary' && (
                <div className="flex flex-col gap-gutter-md">
                  <div className="rounded-xl bg-dark-charcoal text-on-dark-charcoal p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div className="min-w-0">
                        <span className="font-label text-label-md text-electric-lime">
                          {currentUser.name}
                        </span>
                        <p className="font-body text-body-sm text-dark-on-surface-variant truncate">
                          {currentUser.email} {currentUser.isTemporarySignup ? '· Temporary Session' : '· Demo Account'}
                        </p>
                      </div>
                      <span className="font-label text-label-sm bg-electric-lime text-on-electric-lime px-gutter-sm py-gutter-xs rounded-full tabular-nums shrink-0">
                        97 TrustScore
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-gutter-sm">
                      <div className="rounded-md bg-dark-surface-container-low p-gutter-sm">
                        <p className="font-body text-body-sm text-dark-on-surface-variant">Saved</p>
                        <p className="font-headline text-headline-sm tabular-nums">
                          ₹{totalSaved.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="rounded-md bg-dark-surface-container-low p-gutter-sm">
                        <p className="font-body text-body-sm text-dark-on-surface-variant">Returned</p>
                        <p className="font-headline text-headline-sm tabular-nums">
                          {completedCount}
                        </p>
                      </div>
                      <div className="rounded-md bg-dark-surface-container-low p-gutter-sm">
                        <p className="font-body text-body-sm text-dark-on-surface-variant">CO₂e Offset</p>
                        <p className="font-headline text-headline-sm tabular-nums">
                          {totalCo2} kg
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">
                        Reset Demonstration Data
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Restore the original 8 illustrative catalog items and sample booking.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onResetDemo}
                      className="rounded-full border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md text-light-on-surface hover:border-light-primary cursor-pointer shrink-0"
                    >
                      Reset Demo
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
