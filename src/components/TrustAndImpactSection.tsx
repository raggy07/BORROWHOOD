interface TrustAndImpactSectionProps {
  completedBookingsCount: number;
  extraSavingsRupees: number;
  extraCo2Kg: number;
}

export function TrustAndImpactSection({
  completedBookingsCount,
  extraSavingsRupees,
  extraCo2Kg,
}: TrustAndImpactSectionProps) {
  const totalRentals = 1240 + completedBookingsCount;
  const totalSavingsLakhs = (18.4 + extraSavingsRupees / 100000).toFixed(1);
  const totalCo2 = 4820 + extraCo2Kg;

  return (
    <section
      id="trust"
      className="max-w-7xl mx-auto w-full px-page-margin-mobile md:px-page-margin md:py-section"
    >
      {/* Mobile View matching Home__Mobile_.html */}
      <div className="flex flex-col gap-gutter-md md:hidden">
        <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
          TrustScore &amp; Handover
        </h2>
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-light-on-surface">
              4-Step Handover Checklist
            </span>
            <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
              verified_user
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Verified ID, 4-angle pickup photos, accessory count, and digital sign-off protect every peer rental.
          </p>
        </div>

        <div
          id="impact"
          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm"
        >
          <div>
            <p className="font-label text-label-md text-light-on-surface-variant">
              Illustrative Impact
            </p>
            <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
              {totalRentals.toLocaleString('en-IN')} Demo Rentals
            </p>
          </div>
          <span className="font-label text-label-md bg-electric-lime text-on-electric-lime px-gutter-md py-gutter-xs rounded-full tabular-nums whitespace-nowrap">
            {totalCo2.toLocaleString('en-IN')} kg CO₂e
          </span>
        </div>
      </div>

      {/* Desktop View matching Home__Desktop_.html */}
      <div className="hidden md:grid grid-cols-12 gap-gutter-xl">
        {/* TrustScore & Handover Checklist */}
        <div className="col-span-7 flex flex-col gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              TrustScore &amp; Handover Checklist
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Every peer transaction follows a transparent 4-step verification protocol so gear returns in the exact condition it left.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  1. Verified ID &amp; TrustScore
                </span>
                <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                  badge
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Government ID check plus a 0–100 score built from on-time returns and verified handovers.
              </p>
            </article>

            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  2. Timestamped Photos
                </span>
                <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                  photo_camera
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Both parties log 4-angle condition photos at pickup and return before deposit release.
              </p>
            </article>

            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  3. Accessory Count
                </span>
                <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                  checklist
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Interactive itemization of chargers, batteries, lenses, and cases prevents missing parts.
              </p>
            </article>

            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">
                  4. Digital Sign-off
                </span>
                <span className="material-symbols-outlined text-light-on-surface" aria-hidden="true">
                  task_alt
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                One-tap handover confirmation starts the rental clock and protects both sides.
              </p>
            </article>
          </div>
        </div>

        {/* Impact Tracker */}
        <div
          id="impact-desktop"
          className="col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              ILLUSTRATIVE IMPACT TRACKER
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Shared gear keeps products in use longer.
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Sample demonstration metrics showing how local borrowing offsets new manufacturing demand.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between py-gutter-sm border-b border-light-surface-container-low">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Demo Rentals Completed
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                {totalRentals.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center justify-between py-gutter-sm border-b border-light-surface-container-low">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Illustrative Borrower Savings
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                ₹{totalSavingsLakhs}L
              </span>
            </div>
            <div className="flex items-center justify-between py-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Estimated CO₂e Avoided
              </span>
              <span className="font-headline text-headline-sm bg-electric-lime text-on-electric-lime px-gutter-sm py-gutter-xs rounded-full tabular-nums">
                {totalCo2.toLocaleString('en-IN')} kg
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
