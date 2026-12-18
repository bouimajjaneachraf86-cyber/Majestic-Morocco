import { EightPointStar } from './EightPointStar';

interface PartnerWidgetSlotProps {
  title: string;
  note: string;
  partnerTag: string;
}

/**
 * Clean mount point for future approved partner search widgets or banners
 * (e.g., Booking.com, DiscoverCars, GetYourGuide, Viator).
 */
export function PartnerWidgetSlot({
  title,
  note,
  partnerTag,
}: PartnerWidgetSlotProps) {
  return (
    <aside
      aria-label={title}
      className="rounded-xl border border-dashed border-[#B8892B]/60 bg-[#F1EAD8]/60 p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8A6414]">
            <EightPointStar className="w-3.5 h-3.5" />
            <span>{partnerTag}</span>
          </div>
          <h3 className="font-[var(--font-display)] text-xl font-bold text-[#14263F]">
            {title}
          </h3>
          <p className="text-sm text-[#424B57] max-w-2xl leading-relaxed">{note}</p>
        </div>
      </div>
    </aside>
  );
}
