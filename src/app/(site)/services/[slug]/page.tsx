import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, PageHero, ServiceIcon } from "@/components/ui";
import { disclaimer, services, site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      <PageHero title={s.title} crumb={`Services / ${s.title.replace(/ \(.*\)/, "")}`} subtitle={s.short} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-800"><ServiceIcon name={s.icon} className="h-9 w-9" /></span>
            {s.intro.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-ink/80">{p}</p>
            ))}
            <h2 className="mt-10 text-2xl font-bold text-forest-800">{s.helpTitle}</h2>
            <p className="mt-3 leading-relaxed text-ink/70">{s.helpIntro}</p>
            <ul className="mt-5 space-y-3">
              {s.points.map((p) => (<li key={p} className="flex gap-3 text-ink/80"><Check />{p}</li>))}
            </ul>
            <h2 className="mt-10 text-2xl font-bold text-forest-800">{s.secondTitle}</h2>
            <p className="mt-3 leading-relaxed text-ink/70">{s.secondIntro}</p>
            <ul className="mt-5 space-y-3">
              {s.secondPoints.map((p) => (<li key={p} className="flex gap-3 text-ink/80"><Check />{p}</li>))}
            </ul>
            <p className="mt-10 text-xs text-ink/50">{disclaimer}</p>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl bg-[#f1ebdd] p-7 text-forest-800 ring-1 ring-gold-500/30">
              <h2 className="text-xl font-bold text-gold-600">Talk to an advisor</h2>
              <p className="mt-2 text-sm text-ink/80">Get personalised guidance on {s.title.replace(/ \(.*\)/, "")}.</p>
              <a href={site.phoneHref} className="mt-4 block font-semibold">{site.phone}</a>
              <Link href="/contact" className="mt-4 block rounded-full bg-gold-500 py-3 text-center font-semibold text-forest-900 hover:bg-[#d9b866]">Book Consultation</Link>
            </div>
            <div className="rounded-2xl border border-black/10 p-7">
              <h2 className="text-lg font-bold text-forest-800">Other services</h2>
              <ul className="mt-3 space-y-2">
                {services.filter((x) => x.slug !== s.slug).map((x) => (
                  <li key={x.slug}><Link href={`/services/${x.slug}`} className="text-ink/75 hover:text-gold-600">{x.title}</Link></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
