interface AppStoreBadgesProps {
  href?: string;
  className?: string;
}

export default function AppStoreBadges({
  href = '#top',
  className = '',
}: AppStoreBadgesProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {/* Official App Store Badge */}
      <a
        href={href}
        aria-label="Download on the App Store"
        className="inline-flex h-[38px] min-w-[126px] items-center gap-2 rounded-[5px] border border-[#A6A6A6] bg-black px-2.5 text-white transition-opacity hover:opacity-85"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[20px] w-[17px] shrink-0 fill-current"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <span className="flex flex-col text-left leading-none">
          <span className="text-[8.5px] font-normal tracking-[0.01em] text-white/95">
            Download on the
          </span>
          <span className="mt-0.5 text-[14.5px] font-semibold tracking-[-0.01em] text-white">
            App Store
          </span>
        </span>
      </a>

      {/* Official Google Play Badge */}
      <a
        href={href}
        aria-label="GET IT ON Google Play"
        className="inline-flex h-[38px] min-w-[130px] items-center gap-2 rounded-[5px] border border-[#A6A6A6] bg-black px-2.5 text-white transition-opacity hover:opacity-85"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[19px] w-[17px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M3.61 1.814L13.793 12 3.61 22.186a1.42 1.42 0 0 1-.46-1.06V2.874c0-.417.175-.792.46-1.06z"
            fill="#00D2FF"
          />
          <path
            d="M17.27 8.523L13.793 12 3.61 1.814c.276-.255.662-.348 1.055-.126l12.605 6.835z"
            fill="#00F076"
          />
          <path
            d="M17.27 15.477L4.665 22.312c-.393.222-.779.129-1.055-.126L13.793 12l3.477 3.477z"
            fill="#FF3A44"
          />
          <path
            d="M21.18 10.654l-3.91-2.131L13.793 12l3.477 3.477 3.91-2.131c1.04-.566 1.04-2.126 0-2.692z"
            fill="#FFD500"
          />
        </svg>
        <span className="flex flex-col text-left leading-none">
          <span className="text-[7.5px] font-normal uppercase tracking-[0.06em] text-white/95">
            GET IT ON
          </span>
          <span className="mt-0.5 text-[13.5px] font-semibold tracking-[-0.01em] text-white">
            Google Play
          </span>
        </span>
      </a>
    </div>
  );
}
