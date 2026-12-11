import Image from "next/image";

/** "FundsIndia Partner" label with the FundsIndia logo, used in the top bar (compact) and the footer. */
export default function FundsIndiaPartner({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <a href="https://www.fundsindia.com/" target="_blank" rel="noopener noreferrer" aria-label="FundsIndia Partner (opens fundsindia.com)" className={`flex items-center gap-2 max-[359px]:gap-1.5 sm:gap-2.5 ${className}`}>
      <span className={`font-bold tracking-wide text-forest-800 uppercase ${compact ? "text-[9px] leading-tight sm:text-xs sm:whitespace-nowrap" : "text-xs whitespace-nowrap"}`}>
        FundsIndia {compact && <br className="sm:hidden" />}Partner
      </span>
      <Image src="/fundsindia-logo.svg" alt="" width={160} height={35} className={`w-auto shrink-0 ${compact ? "h-5 max-[359px]:h-4 sm:h-6" : "h-7"}`} />
    </a>
  );
}
