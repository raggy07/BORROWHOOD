import { useState } from 'react';
import { DemoUser } from '../types';

interface HeaderProps {
  currentUser: DemoUser | null;
  activeBookingCount: number;
  onOpenDashboard: () => void;
  onOpenListModal: () => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export function Header({
  currentUser,
  activeBookingCount,
  onOpenDashboard,
  onOpenListModal,
  onOpenAuthModal,
  onLogout,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Demonstration Inventory Notice */}
      <div className="bg-dark-charcoal text-on-dark-charcoal px-page-margin-mobile md:px-page-margin py-gutter-xs md:py-gutter-sm border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="hidden md:inline-block w-2 h-2 rounded-full bg-electric-lime shrink-0"
              aria-hidden="true"
            />
            <p className="font-body text-body-sm text-dark-on-surface-variant text-center md:text-left">
              <span className="md:hidden">
                DEMO MODE – No real authentication · Illustrative inventory.
              </span>
              <span className="hidden md:inline">
                Demonstration preview: All listings, prices (₹/day), TrustScores, and accounts are simulated for demonstration.
              </span>
            </p>
          </div>
          <span className="hidden md:inline font-label text-label-sm text-electric-lime shrink-0 whitespace-nowrap">
            DEMO MODE – No real authentication
          </span>
        </div>
      </div>

      {/* Global Header Shell */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
          <a
            href="#top"
            className="flex items-center gap-gutter-xs md:gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-charcoal rounded-sm"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-DEFAULT bg-dark-charcoal text-electric-lime font-headline text-title-md">
              B
            </span>
            <span className="font-headline text-title-md md:text-title-lg tracking-tight text-light-on-surface whitespace-nowrap">
              BORROWHOOD
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            <a
              href="#top"
              className="font-label text-label-lg text-light-on-surface border-b-2 border-light-primary py-gutter-xs whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#explore"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Explore Rentals
            </a>
            <a
              href="#calculator"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Buy vs Borrow
            </a>
            <a
              href="#trust"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Trust &amp; Safety
            </a>
            <a
              href="#impact"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenDashboard}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface px-gutter-md py-gutter-xs border border-light-outline-variant font-label hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-md">Dashboard</span>
              {currentUser && activeBookingCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-dark-charcoal text-electric-lime font-label text-label-sm tabular-nums">
                  {activeBookingCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenListModal}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-electric-lime text-on-electric-lime px-gutter-md py-gutter-xs border border-electric-lime font-label hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_circle
              </span>
              <span className="font-label text-label-md">List an Item</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-gutter-xs pl-gutter-xs border-l border-light-outline-variant">
                <span
                  title={currentUser.email}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface max-w-[130px] truncate"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    account_circle
                  </span>
                  <span className="truncate">{currentUser.name}</span>
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center justify-center rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-xs border border-dark-charcoal font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  login
                </span>
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-gutter-xs shrink-0">
            {!currentUser && (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center justify-center rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-xs font-label text-label-md whitespace-nowrap cursor-pointer"
              >
                Login
              </button>
            )}
            <button
              type="button"
              onClick={onOpenListModal}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-electric-lime text-on-electric-lime px-gutter-md py-gutter-xs border border-electric-lime font-label whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                add_circle
              </span>
              <span className="font-label text-label-md">List Item</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile / Tablet Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden px-page-margin-mobile py-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-gutter-sm"
          >
            {currentUser ? (
              <div className="flex items-center justify-between gap-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm mb-gutter-xs">
                <div className="flex items-center gap-gutter-xs min-w-0">
                  <span className="material-symbols-outlined text-title-md text-light-on-surface shrink-0" aria-hidden="true">
                    account_circle
                  </span>
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-light-on-surface truncate">
                      {currentUser.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {currentUser.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-xs font-label text-label-sm shrink-0 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuthModal();
                }}
                className="flex items-center justify-center gap-gutter-xs w-full rounded-full bg-dark-charcoal text-on-dark-charcoal px-gutter-md py-gutter-sm font-label text-label-md cursor-pointer mb-gutter-xs"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  login
                </span>
                <span>Login / Sign Up (Demo)</span>
              </button>
            )}

            <a
              href="#explore"
              onClick={handleMobileNavClick}
              className="font-label text-label-lg text-light-on-surface py-gutter-xs"
            >
              Explore Rentals
            </a>
            <a
              href="#calculator"
              onClick={handleMobileNavClick}
              className="font-label text-label-lg text-light-on-surface-variant py-gutter-xs"
            >
              Buy vs Borrow
            </a>
            <a
              href="#trust"
              onClick={handleMobileNavClick}
              className="font-label text-label-lg text-light-on-surface-variant py-gutter-xs"
            >
              Trust &amp; Safety
            </a>
            <a
              href="#impact"
              onClick={handleMobileNavClick}
              className="font-label text-label-lg text-light-on-surface-variant py-gutter-xs"
            >
              Impact &amp; About
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="mt-gutter-xs flex items-center justify-between w-full rounded-full bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface cursor-pointer"
            >
              <span>Open Dashboard</span>
              <span className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full bg-dark-charcoal text-electric-lime font-label text-label-sm tabular-nums">
                {currentUser ? activeBookingCount : '—'}
              </span>
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
