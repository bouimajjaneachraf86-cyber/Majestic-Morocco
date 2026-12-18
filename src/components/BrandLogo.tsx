import { useSiteOverrides } from '../context/SiteOverridesContext';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

/**
 * Displays user-uploaded [LOGO FILE] if configured in siteConfig.ts or Site Editor,
 * otherwise renders the Majestic Morocco horseshoe arch, eight-point star,
 * rising sun over dunes, and gold/navy wordmark.
 */
export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const { config } = useSiteOverrides();
  const isCustomLogo =
    config.logoFile && config.logoFile !== '[LOGO FILE]';

  if (isCustomLogo) {
    return (
      <img
        src={config.logoFile}
        alt={config.brandName}
        className="h-10 w-auto object-contain shrink-0"
      />
    );
  }

  const primaryText = variant === 'dark' ? 'text-[#FAF6EC]' : 'text-[#1F3A5F]';
  const goldStroke = variant === 'dark' ? '#D9B35E' : '#8A6414';
  const goldText = variant === 'dark' ? 'text-[#D9B35E]' : 'text-[#8A6414]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width="36"
        height="40"
        viewBox="0 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Moroccan Horseshoe Arch */}
        <path
          d="M7 36V23.5C4.5 20.8 3.5 17 4.4 13.1C5.7 7.6 11.4 3.5 18 3.5C24.6 3.5 30.3 7.6 31.6 13.1C32.5 17 31.5 20.8 29 23.5V36H7Z"
          stroke={goldStroke}
          strokeWidth="1.6"
        />
        {/* Eight-point star (Rub el Hizb) */}
        <rect
          x="14.5"
          y="8.5"
          width="7"
          height="7"
          stroke={goldStroke}
          strokeWidth="1.2"
        />
        <rect
          x="14.5"
          y="8.5"
          width="7"
          height="7"
          transform="rotate(45 18 12)"
          stroke={goldStroke}
          strokeWidth="1.2"
        />
        {/* Rising sun */}
        <path
          d="M12.5 25C12.5 22 15 19.8 18 19.8C21 19.8 23.5 22 23.5 25"
          stroke={goldStroke}
          strokeWidth="1.4"
        />
        {/* Sand dunes */}
        <path
          d="M7.5 28.5C11.2 26.2 15.2 26.2 19 28.5C22.4 30.5 25.8 30.2 28.5 28"
          stroke={goldStroke}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M7.5 32.5C12 31 17 31.4 21.5 32.8C24.5 33.7 26.8 33.2 28.5 32.2"
          stroke={goldStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] text-lg sm:text-xl font-bold tracking-[0.12em] uppercase ${primaryText}`}
        >
          MAJESTIC
        </span>
        <span
          className={`font-[var(--font-sans)] text-[10px] font-semibold tracking-[0.28em] uppercase mt-0.5 ${goldText}`}
        >
          MOROCCO
        </span>
      </span>
    </span>
  );
}
