interface PaymentStripProps {
  variant?: 'light' | 'dark';
}

export default function PaymentStrip({ variant = 'light' }: PaymentStripProps) {
  const cardSurface =
    variant === 'dark'
      ? 'border border-white/15 bg-white text-[#111111]'
      : 'border border-[#DCDCDC] bg-white text-[#111111]';

  return (
    <div
      aria-label="Accepted payment methods: VISA, MasterCard, VISA Debit, JCB, benefit, PayGCC, Knet, mada, American Express, Apple Pay"
      className="flex flex-wrap items-center gap-1.5"
    >
      {/* VISA */}
      <span
        className={`inline-flex h-7 items-center justify-center rounded-[3px] px-2 text-[10.5px] font-extrabold italic tracking-tight ${cardSurface}`}
      >
        <span className="text-[#1A1F71]">VISA</span>
      </span>

      {/* MasterCard */}
      <span
        title="MasterCard"
        className={`inline-flex h-7 items-center gap-1 rounded-[3px] px-2 text-[9px] font-bold ${cardSurface}`}
      >
        <svg viewBox="0 0 28 18" className="h-3.5 w-5 shrink-0" aria-hidden="true">
          <circle cx="10" cy="9" r="7" fill="#EB001B" />
          <circle cx="18" cy="9" r="7" fill="#F79E1B" fillOpacity="0.88" />
        </svg>
        <span className="hidden tracking-tight sm:inline">MasterCard</span>
      </span>

      {/* VISA Debit */}
      <span
        className={`inline-flex h-7 items-center gap-1 rounded-[3px] px-2 leading-none ${cardSurface}`}
      >
        <span className="text-[10px] font-extrabold italic text-[#1A1F71]">VISA</span>
        <span className="text-[8px] font-semibold text-[#444444]">Debit</span>
      </span>

      {/* JCB */}
      <span
        className={`inline-flex h-7 items-center gap-0.5 rounded-[3px] px-1.5 text-[9px] font-bold tracking-tight text-white ${
          variant === 'dark' ? 'border border-white/15 bg-white' : 'border border-[#DCDCDC] bg-white'
        }`}
      >
        <span className="rounded-[2px] bg-[#0B4EA2] px-1 py-0.5">J</span>
        <span className="rounded-[2px] bg-[#D91B23] px-1 py-0.5">C</span>
        <span className="rounded-[2px] bg-[#007B40] px-1 py-0.5">B</span>
      </span>

      {/* benefit */}
      <span
        className={`inline-flex h-7 items-center rounded-[3px] px-2 text-[10px] font-bold tracking-tight ${cardSurface}`}
      >
        <span className="text-[#C41230]">benefit</span>
      </span>

      {/* PayGCC */}
      <span
        className={`inline-flex h-7 items-center rounded-[3px] px-2 text-[10px] font-bold tracking-tight ${cardSurface}`}
      >
        <span className="text-[#0D8A6B]">Pay</span>
        <span className="text-[#5B4CE6]">GCC</span>
      </span>

      {/* Knet */}
      <span
        className={`inline-flex h-7 items-center rounded-[3px] px-2 text-[10px] font-bold tracking-tight ${cardSurface}`}
      >
        <span className="text-[#0055A5]">Knet</span>
      </span>

      {/* mada */}
      <span
        className={`inline-flex h-7 items-center gap-1 rounded-[3px] px-2 text-[10px] font-bold tracking-tight ${cardSurface}`}
      >
        <span className="h-2.5 w-1.5 rounded-[1px] bg-[#00AEEF]" aria-hidden="true" />
        <span className="text-[#111111]">mada</span>
      </span>

      {/* AMEX */}
      <span
        className={`inline-flex h-7 items-center rounded-[3px] px-2 text-[9px] font-extrabold tracking-tight text-white ${
          variant === 'dark' ? 'border border-white/15 bg-[#006FCF]' : 'border border-[#006FCF] bg-[#006FCF]'
        }`}
      >
        AMEX
      </span>

      {/* Apple Pay */}
      <span
        className={`inline-flex h-7 items-center gap-1 rounded-[3px] px-2 text-[10px] font-semibold tracking-tight ${cardSurface}`}
      >
        <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0 fill-current" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <span>Pay</span>
      </span>
    </div>
  );
}
