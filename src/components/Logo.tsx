import Image from "next/image";
import Link from "next/link";

/** The KPS Prime Wealth logo (transparent PNG). `tile` puts it on a dark steel rounded tile so it stays legible on light backgrounds. */
export default function Logo({ className = "h-16 w-auto", priority = false, tile = false }: { className?: string; priority?: boolean; tile?: boolean }) {
  return (
    <Link href="/" aria-label="KPS Prime Wealth – home" className={`block shrink-0 ${tile ? "rounded-xl bg-forest-900 px-2.5 py-1 shadow-md ring-1 ring-black/10" : ""}`}>
      <Image src="/images/kps-logo-light.png" alt="KPS Prime Wealth – Wealth, Trust, Growth" width={680} height={512} priority={priority} className={className} />
    </Link>
  );
}
