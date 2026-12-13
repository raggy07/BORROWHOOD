export function Footer() {
  return (
    <footer className="bg-dark-charcoal text-on-dark-charcoal border-t border-dark-outline-variant px-page-margin-mobile md:px-0 py-gutter-lg md:py-section-sm">
      {/* Mobile Footer */}
      <div className="flex flex-col gap-gutter-sm md:hidden">
        <p className="font-headline text-title-md text-on-dark-charcoal">
          BORROWHOOD — Access More. Own Less.
        </p>
        <p className="font-body text-body-sm text-dark-on-surface-variant">
          Fictional demonstration inventory. All prices and availability are illustrative.
        </p>
      </div>

      {/* Desktop Footer */}
      <div className="hidden md:flex max-w-7xl mx-auto px-page-margin flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-DEFAULT bg-electric-lime text-on-electric-lime font-headline text-title-md">
              B
            </span>
            <div>
              <p className="font-headline text-title-md text-on-dark-charcoal">
                BORROWHOOD
              </p>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Access More. Own Less.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-gutter-lg">
            <a
              href="#explore"
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              Explore Rentals
            </a>
            <a
              href="#calculator"
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              Buy vs Borrow
            </a>
            <a
              href="#trust"
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              Trust &amp; Safety
            </a>
            <a
              href="#impact-desktop"
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-on-surface"
            >
              About
            </a>
          </div>
        </div>
        <div className="pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Fictional demonstration marketplace. All inventory, daily prices, and availability are illustrative.
          </p>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            BORROWHOOD Prototype
          </p>
        </div>
      </div>
    </footer>
  );
}
