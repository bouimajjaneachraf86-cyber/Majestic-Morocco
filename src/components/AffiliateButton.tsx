import { MouseEvent, useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useSiteOverrides } from '../context/SiteOverridesContext';
import { Lang } from '../i18n/types';

export type AffiliatePartnerKey = keyof typeof SITE_CONFIG.affiliateLinks;

interface AffiliateButtonProps {
  partner: AffiliatePartnerKey;
  label: string;
  lang: Lang;
  variant?: 'primary' | 'secondary';
  showShortDisclosure?: boolean;
  fullWidth?: boolean;
}

export function AffiliateButton({
  partner,
  label,
  lang,
  variant = 'primary',
  showShortDisclosure = true,
  fullWidth = false,
}: AffiliateButtonProps) {
  const [showPlaceholderHint, setShowPlaceholderHint] = useState(false);
  const { config, getUiStrings } = useSiteOverrides();
  const strings = getUiStrings(lang);
  const url = config.affiliateLinks[partner];
  const isPlaceholder = url.startsWith('[');

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      event.preventDefault();
      setShowPlaceholderHint((prev) => !prev);
    }
  };

  const buttonStyles =
    variant === 'primary'
      ? 'bg-[#1F3A5F] hover:bg-[#14263F] text-[#FAF6EC]'
      : 'bg-[#FAF6EC] hover:bg-[#F1EAD8] text-[#1F3A5F] border border-[#D4C8AA]';

  return (
    <div className={fullWidth ? 'w-full space-y-2' : 'inline-flex flex-col gap-1.5'}>
      <a
        href={url}
        target="_blank"
        rel="sponsored nofollow noopener"
        onClick={handleClick}
        aria-label={`${label} (${strings.affiliate.opensNewTab})`}
        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${buttonStyles} ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        <span>{label}</span>
        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>

      {showShortDisclosure && (
        <p className="text-xs text-[#555B66] leading-snug">
          {strings.affiliate.shortDisclosure}
        </p>
      )}

      {showPlaceholderHint && (
        <div
          role="status"
          className="flex items-start gap-2 p-3 rounded-lg bg-[#F1EAD8] border border-[#D4C8AA] text-xs text-[#14263F] max-w-md"
        >
          <Info className="w-4 h-4 text-[#8A6414] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{strings.affiliate.placeholderNotice(url)}</span>
        </div>
      )}
    </div>
  );
}
