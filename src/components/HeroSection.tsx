import { FormEvent } from 'react';
import { HERO_IMAGE_URL } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalItemsCount: number;
  lowestDailyRate: number;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  totalItemsCount,
  lowestDailyRate,
}: HeroSectionProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const exploreEl = document.getElementById('explore');
    if (exploreEl) {
      exploreEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-page-margin-mobile md:px-page-margin pt-gutter-lg md:py-section-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        {/* Left Copy & Search */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="hidden md:inline-flex items-center gap-gutter-sm self-start rounded-full bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-xs">
            <span className="material-symbols-outlined text-body-md text-light-on-surface" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-label-md text-light-on-surface">
              Peer-to-peer neighborhood gear sharing
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Access More. Own Less.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            <span className="md:hidden">
              Rent cameras, drones, consoles, and DIY tools from verified neighbors.
            </span>
            <span className="hidden md:inline">
              Rent cameras, drones, gaming consoles, power tools, and camping gear from verified neighbors. Save money on occasional needs while idle items earn for their owners.
            </span>
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            className="flex items-center w-full max-w-xl rounded-full bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xs pl-gutter-md focus-within:border-light-primary transition-colors duration-state-change"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search rentals"
              placeholder="Search Canon EOS 1500D, DJI Mini, PS5, or cordless drill..."
              className="w-full border-0 bg-transparent text-light-on-surface placeholder-light-on-surface-variant font-body text-body-md focus:ring-0 focus:outline-none p-0"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="inline-flex items-center justify-center rounded-full bg-electric-lime text-on-electric-lime w-9 h-9 md:w-10 md:h-10 shrink-0 hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
            </button>
          </form>

          <div className="hidden md:flex flex-wrap items-center gap-gutter-md">
            <a
              href="#explore"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-electric-lime text-on-electric-lime px-gutter-lg py-gutter-sm border border-electric-lime font-label hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Explore Rentals</span>
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm border border-light-primary font-label hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Calculate Savings</span>
            </a>
          </div>
        </div>

        {/* Right Visual Card */}
        <div className="lg:col-span-6">
          <div className="rounded-lg md:rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <div className="aspect-[16/9] md:aspect-[16/10] w-full overflow-hidden">
              <ResilientImage
                src={HERO_IMAGE_URL}
                alt="Overhead studio arrangement of DSLR camera, folding drone, cordless drill, and wireless microphone"
                className="w-full h-full object-cover"
                fallbackIcon="devices"
              />
            </div>
            <div className="hidden md:flex px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant items-center justify-between gap-gutter-md">
              <div>
                <p className="font-label text-label-md text-light-on-surface">
                  6 Core Categories • Local Pickup
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Illustrative demo catalog starting at ₹{lowestDailyRate}/day
                </p>
              </div>
              <span className="font-label text-label-md bg-electric-lime text-on-electric-lime px-gutter-md py-gutter-xs rounded-full tabular-nums whitespace-nowrap">
                {totalItemsCount} Demo Items
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
