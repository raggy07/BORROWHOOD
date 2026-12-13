import { FormEvent, useEffect, useState } from 'react';
import { CATEGORIES, INITIAL_ITEMS } from '../data/catalog';
import { GearCategory, GearItem } from '../types';

interface ListItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateItem: (item: GearItem) => void;
}

export function ListItemModal({
  isOpen,
  onClose,
  onCreateItem,
}: ListItemModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GearCategory>('Creator Gear');
  const [dailyRate, setDailyRate] = useState('350');
  const [retailPrice, setRetailPrice] = useState('18000');
  const [neighborhood, setNeighborhood] = useState('Indiranagar · 0.5 km away');
  const [description, setDescription] = useState('');
  const [accessoriesText, setAccessoriesText] = useState('Carry Case, Charging Cable');
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedRate = Number(dailyRate);
    const parsedRetail = Number(retailPrice);

    if (!title.trim()) {
      setErrorMsg('Please enter an item title.');
      return;
    }
    if (!Number.isFinite(parsedRate) || parsedRate < 50) {
      setErrorMsg('Daily rate must be at least ₹50.');
      return;
    }
    if (!Number.isFinite(parsedRetail) || parsedRetail < parsedRate) {
      setErrorMsg('Estimated retail price should be greater than the daily rate.');
      return;
    }

    const preset = INITIAL_ITEMS[selectedPresetIdx] ?? INITIAL_ITEMS[0];
    const accessories = accessoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newItem: GearItem = {
      id: `user-${Date.now()}`,
      title: title.trim(),
      category,
      dailyRate: Math.round(parsedRate),
      retailPrice: Math.round(parsedRetail),
      trustScore: 96,
      co2Kg: Math.max(5, Math.round(parsedRetail / 2500)),
      description:
        description.trim() ||
        'Well-maintained neighborhood gear available for short-term peer rental.',
      imageUrl: preset.imageUrl,
      imageAlt: title.trim(),
      neighborhood: neighborhood.trim() || 'Indiranagar · Local Pickup',
      ownerName: 'You (Demo Host)',
      accessories: accessories.length > 0 ? accessories : ['Standard Kit'],
      bookedDates: [],
      isUserListed: true,
    };

    onCreateItem(newItem);
    setTitle('');
    setDescription('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-charcoal/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="list-item-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-xl my-auto">
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              LEND YOUR IDLE GEAR
            </p>
            <h2
              id="list-item-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              List an Item
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close list item dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md max-h-[82vh] overflow-y-auto">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="list-title" className="font-label text-label-md text-light-on-surface">
              Item Name
            </label>
            <input
              id="list-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., GoPro Hero 12 or Bosch Jigsaw"
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="list-category" className="font-label text-label-md text-light-on-surface">
                Category
              </label>
              <select
                id="list-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as GearCategory)}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="list-photo" className="font-label text-label-md text-light-on-surface">
                Reference Photo
              </label>
              <select
                id="list-photo"
                value={selectedPresetIdx}
                onChange={(e) => setSelectedPresetIdx(Number(e.target.value))}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none cursor-pointer"
              >
                {INITIAL_ITEMS.map((preset, index) => (
                  <option key={preset.id} value={index}>
                    {preset.title} Photo
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="list-rate" className="font-label text-label-md text-light-on-surface">
                Daily Rate (₹/day)
              </label>
              <input
                id="list-rate"
                type="number"
                min={50}
                max={5000}
                required
                value={dailyRate}
                onChange={(e) => setDailyRate(e.target.value)}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-0 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="list-retail" className="font-label text-label-md text-light-on-surface">
                Est. Retail Value (₹)
              </label>
              <input
                id="list-retail"
                type="number"
                min={500}
                required
                value={retailPrice}
                onChange={(e) => setRetailPrice(e.target.value)}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-0 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="list-neighborhood" className="font-label text-label-md text-light-on-surface">
              Pickup Neighborhood
            </label>
            <input
              id="list-neighborhood"
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="list-description" className="font-label text-label-md text-light-on-surface">
              Short Description
            </label>
            <textarea
              id="list-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Condition, specs, and included accessories..."
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="list-accessories" className="font-label text-label-md text-light-on-surface">
              Included Accessories (comma-separated)
            </label>
            <input
              id="list-accessories"
              type="text"
              value={accessoriesText}
              onChange={(e) => setAccessoriesText(e.target.value)}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0 focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="font-body text-body-sm text-error">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-md hover:border-light-primary cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-electric-lime text-on-electric-lime border border-electric-lime px-gutter-lg py-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer"
            >
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
