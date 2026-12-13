import { useState } from 'react';
import { GearItem } from '../types';

interface BuyVsBorrowCalculatorProps {
  items: GearItem[];
  onCheckDatesForItem: (item: GearItem) => void;
}

export function BuyVsBorrowCalculator({
  items,
  onCheckDatesForItem,
}: BuyVsBorrowCalculatorProps) {
  const [selectedItemId, setSelectedItemId] = useState<string>(items[0]?.id ?? '');
  const [days, setDays] = useState<number>(3);

  const selectedItem = items.find((i) => i.id === selectedItemId) ?? items[0];

  if (!selectedItem) return null;

  const borrowTotal = selectedItem.dailyRate * days;
  const savings = Math.max(0, selectedItem.retailPrice - borrowTotal);

  return (
    <section
      id="calculator"
      className="bg-dark-charcoal text-on-dark-charcoal px-page-margin-mobile md:px-0 py-gutter-xl md:py-section"
    >
      <div className="max-w-7xl mx-auto md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        {/* Left Copy */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm md:gap-gutter-md">
          <span className="font-label text-label-md text-electric-lime">
            BUY VS BORROW CALCULATOR
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-dark-charcoal text-balance">
            <span className="md:hidden">Calculate your rental savings.</span>
            <span className="hidden md:inline">See what borrowing saves before you buy.</span>
          </h2>
          <p className="hidden md:block font-body text-body-lg text-dark-on-surface-variant text-pretty">
            Most specialty gear is used fewer than 10 days a year. Compare illustrative retail prices against short-term peer rentals.
          </p>
        </div>

        {/* Right Interactive Calculator Card */}
        <div className="lg:col-span-7 rounded-lg md:rounded-xl bg-dark-surface-container-lowest border border-dark-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="calc-item"
                className="font-label text-label-md text-dark-on-surface-variant"
              >
                <span className="md:hidden">Item</span>
                <span className="hidden md:inline">Select illustrative item</span>
              </label>
              <select
                id="calc-item"
                value={selectedItem.id}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-electric-lime focus:ring-0 focus:outline-none cursor-pointer"
              >
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} (₹{item.dailyRate}/day)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-days"
                  className="font-label text-label-md text-dark-on-surface-variant"
                >
                  <span className="md:hidden">Duration</span>
                  <span className="hidden md:inline">Rental duration</span>
                </label>
                <span className="font-label text-label-lg text-electric-lime tabular-nums">
                  {days} {days === 1 ? 'day' : 'days'}
                </span>
              </div>
              <input
                id="calc-days"
                type="range"
                min={1}
                max={14}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-electric-lime cursor-pointer md:mt-gutter-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md pt-gutter-sm md:pt-gutter-md border-t border-dark-outline-variant">
            <div className="hidden md:flex rounded-md bg-dark-surface-container-low p-gutter-md flex-col gap-gutter-xs">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Est. Retail Price
              </span>
              <span className="font-headline text-headline-md text-dark-on-surface tabular-nums">
                ₹{selectedItem.retailPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="rounded-md bg-dark-surface-container-low p-gutter-sm md:p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                <span className="md:hidden">Borrow Cost</span>
                <span className="hidden md:inline">Borrow Total</span>
              </span>
              <span className="font-headline text-headline-sm md:text-headline-md text-dark-on-surface tabular-nums">
                ₹{borrowTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="rounded-md bg-electric-lime text-on-electric-lime p-gutter-sm md:p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-electric-lime">
                You Save
              </span>
              <span className="font-headline text-headline-sm md:text-headline-md text-on-electric-lime tabular-nums">
                ₹{savings.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Est. Retail: ₹{selectedItem.retailPrice.toLocaleString('en-IN')} • Offsets ~{selectedItem.co2Kg} kg CO₂e
            </p>
            <button
              type="button"
              onClick={() => onCheckDatesForItem(selectedItem)}
              className="rounded-full bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant hover:border-electric-lime px-gutter-md py-gutter-xs font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book {selectedItem.title}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
