import type { Metadata } from "next";
import ContactExperience from "@/components/ContactExperience";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact KPS Prime Wealth — WhatsApp, call back, email or visit our Kolkata office at Mirania Horizon, E.M. Bypass.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Let’s talk about your goals" crumb="Contact Us" subtitle="Send us a message and we’ll take it from there. Let’s build a prosperous future, together." />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ContactExperience />
        </div>
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
          <h2 className="mb-5 text-2xl font-bold text-forest-800">Find us on the map</h2>
          <div className="overflow-hidden rounded-3xl border border-black/10 shadow-sm">
            <iframe
              title="KPS Prime Wealth on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-[460px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
