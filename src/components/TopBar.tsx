import { site, waLink } from "@/lib/site";
import FundsIndiaPartner from "./FundsIndiaPartner";

export default function TopBar() {
  return (
    <div className="border-b border-black/10 bg-[#f1ebdd] text-sm text-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold-600">
            <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold-600">
            <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg>
            {site.email}
          </a>
        </div>
        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:gap-5">
          <FundsIndiaPartner compact />
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold-500 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-forest-900 transition hover:bg-[#d9b866] max-[359px]:px-2 max-[359px]:text-[11px] sm:px-4 sm:text-sm"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
