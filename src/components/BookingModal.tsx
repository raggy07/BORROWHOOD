import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Booking, GearItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface BookingModalProps {
  item: GearItem | null;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  onOpenDashboard: () => void;
}

interface CalendarDay {
  iso: string;
  label: string;
  dayNum: string;
  isBooked: boolean;
}

export function BookingModal({
  item,
  onClose,
  onConfirmBooking,
  onOpenDashboard,
}: BookingModalProps) {
  const calendarDays = useMemo<CalendarDay[]>(() => {
    const days: CalendarDay[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      const label = d.toLocaleDateString('en-IN', { weekday: 'short' });
      const dayNum = String(d.getDate());
      days.push({
        iso,
        label,
        dayNum,
        isBooked: item ? item.bookedDates.includes(iso) : false,
      });
    }
    return days;
  }, [item]);

  const firstAvailable = useMemo(
    () => calendarDays.find((d) => !d.isBooked)?.iso ?? calendarDays[0]?.iso ?? '',
    [calendarDays]
  );

  const [startDate, setStartDate] = useState<string>(firstAvailable);
  const [endDate, setEndDate] = useState<string>(firstAvailable);
  const [pickupNote, setPickupNote] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    setStartDate(firstAvailable);
    setEndDate(firstAvailable);
    setPickupNote('');
    setErrorMsg('');
    setConfirmedBooking(null);
  }, [item, firstAvailable]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const selectedDaysCount = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diff);
  }, [startDate, endDate]);

  if (!item) return null;

  const handleDayClick = (day: CalendarDay) => {
    if (day.isBooked) return;
    setErrorMsg('');

    if (!startDate || (startDate && endDate && startDate !== endDate) || day.iso < startDate) {
      setStartDate(day.iso);
      setEndDate(day.iso);
      return;
    }

    // Check if any date between startDate and day.iso is booked
    const hasBlockedInRange = calendarDays.some(
      (d) => d.iso >= startDate && d.iso <= day.iso && d.isBooked
    );
    if (hasBlockedInRange) {
      setErrorMsg('Selected range includes an unavailable date. Please choose consecutive available days.');
      setStartDate(day.iso);
      setEndDate(day.iso);
      return;
    }

    setEndDate(day.iso);
  };

  const totalCost = item.dailyRate * selectedDaysCount;
  const depositAmount = Math.round((item.retailPrice * 0.1) / 50) * 50;
  const savings = Math.max(0, item.retailPrice - totalCost);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const hasBlocked = calendarDays.some(
      (d) => d.iso >= startDate && d.iso <= endDate && d.isBooked
    );
    if (hasBlocked) {
      setErrorMsg('One or more selected dates are already booked.');
      return;
    }

    const newBooking: Booking = {
      id: `bk-${Date.now().toString().slice(-5)}`,
      itemId: item.id,
      itemTitle: item.title,
      itemCategory: item.category,
      itemImageUrl: item.imageUrl,
      dailyRate: item.dailyRate,
      retailPrice: item.retailPrice,
      co2Kg: item.co2Kg,
      startDate,
      endDate,
      days: selectedDaysCount,
      totalCost,
      savings,
      depositAmount,
      pickupNote: pickupNote.trim() || 'Flexible evening neighborhood pickup.',
      status: 'Upcoming',
      handover: {
        verifiedId: false,
        timestampedPhotos: false,
        accessoryCount: false,
        digitalSignOff: false,
      },
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-charcoal/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-xl my-auto">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {item.category} • {item.neighborhood}
            </p>
            <h2
              id="booking-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {item.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-electric-lime text-on-electric-lime">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check
                  </span>
                </span>
                <div>
                  <p className="font-headline text-headline-sm text-light-on-surface">
                    Demo Booking Reserved ({confirmedBooking.id})
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {confirmedBooking.startDate} to {confirmedBooking.endDate} ({confirmedBooking.days}{' '}
                    {confirmedBooking.days === 1 ? 'day' : 'days'})
                  </p>
                </div>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-xs">
                Your 4-step handover checklist is ready in the Dashboard. Complete ID verification, pickup photos, accessory count, and digital sign-off at pickup.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md">
                <p className="font-body text-body-sm text-light-on-surface-variant">Rental Total</p>
                <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  ₹{confirmedBooking.totalCost.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-md bg-electric-lime text-on-electric-lime p-gutter-md">
                <p className="font-label text-label-md">Saved vs Buying</p>
                <p className="font-headline text-headline-sm tabular-nums">
                  ₹{confirmedBooking.savings.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-xs font-label text-label-md hover:border-light-primary cursor-pointer"
              >
                Keep Browsing
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDashboard();
                }}
                className="rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-xs font-label text-label-md hover:opacity-90 cursor-pointer"
              >
                View in Dashboard
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-lg max-h-[82vh] overflow-y-auto">
            {/* Item Summary Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
              <div className="md:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <ResilientImage src={item.imageUrl} alt={item.imageAlt} />
              </div>
              <div className="md:col-span-7 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Owner: <strong className="text-light-on-surface">{item.ownerName}</strong>
                  </span>
                  <span className="font-label text-label-sm bg-electric-lime text-on-electric-lime px-gutter-sm py-gutter-xs rounded-full tabular-nums">
                    {item.trustScore} TrustScore
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
                <div className="pt-gutter-xs">
                  <p className="font-label text-label-sm text-light-on-surface-variant mb-1">
                    Included Accessories
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {item.accessories.map((acc) => (
                      <li
                        key={acc}
                        className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface"
                      >
                        <span className="material-symbols-outlined text-body-md text-success" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 14-Day Interactive Availability Picker */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <label className="font-label text-label-md text-light-on-surface">
                  Select Pickup &amp; Return Dates (Next 14 Days)
                </label>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {startDate === endDate ? startDate : `${startDate} → ${endDate}`}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-gutter-xs">
                {calendarDays.map((day) => {
                  const isSelected = day.iso >= startDate && day.iso <= endDate && !day.isBooked;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      disabled={day.isBooked}
                      onClick={() => handleDayClick(day)}
                      className={`rounded-md p-gutter-xs border text-center flex flex-col items-center justify-center min-h-[54px] transition-colors duration-state-change ${
                        day.isBooked
                          ? 'bg-light-surface-container border-light-outline-variant text-light-outline line-through cursor-not-allowed opacity-70'
                          : isSelected
                          ? 'bg-dark-charcoal border-dark-charcoal text-electric-lime cursor-pointer'
                          : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary cursor-pointer'
                      }`}
                    >
                      <span className="font-label text-label-sm opacity-80">{day.label}</span>
                      <span className="font-headline text-title-md tabular-nums">{day.dayNum}</span>
                      {day.isBooked && (
                        <span className="text-[10px] font-label leading-none">Booked</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {errorMsg && (
                <p role="alert" className="font-body text-body-sm text-error">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Pickup Note */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="pickup-note"
                className="font-label text-label-md text-light-on-surface"
              >
                Pickup Preference (Optional)
              </label>
              <input
                id="pickup-note"
                type="text"
                value={pickupNote}
                onChange={(e) => setPickupNote(e.target.value)}
                placeholder="e.g., Saturday 10:00 AM near metro station..."
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
              />
            </div>

            {/* Price Breakdown Strip */}
            <div className="rounded-lg bg-dark-charcoal text-on-dark-charcoal p-gutter-md grid grid-cols-3 gap-gutter-sm">
              <div>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  ₹{item.dailyRate} × {selectedDaysCount} {selectedDaysCount === 1 ? 'day' : 'days'}
                </p>
                <p className="font-headline text-headline-sm tabular-nums">
                  ₹{totalCost.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Refundable Deposit
                </p>
                <p className="font-headline text-headline-sm tabular-nums">
                  ₹{depositAmount.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="text-right">
                <p className="font-label text-label-sm text-electric-lime">
                  Saved vs Retail
                </p>
                <p className="font-headline text-headline-sm text-electric-lime tabular-nums">
                  ₹{savings.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Protected by 4-Step Handover Checklist
              </p>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md hover:border-light-primary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-electric-lime text-on-electric-lime border border-electric-lime px-gutter-lg py-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Confirm Demo Booking
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
