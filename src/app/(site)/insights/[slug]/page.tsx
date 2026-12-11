import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBlogBySlug } from "@/lib/blogs";
import { site, waLink } from "@/lib/site";
import BlogBrowser from "@/components/BlogBrowser";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "Market Insight" };
}

async function Article({ params }: { params: PageProps<"/insights/[slug]">["params"] }) {
  const { slug } = await params;
  const { blog, related } = await getBlogBySlug(slug);
  if (!blog) notFound();

  const body = blog.paragraphs.length ? blog.paragraphs : [blog.excerpt];
  return (
    <>
      <section className="border-b border-black/5 bg-[#f1ebdd] text-forest-800">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm text-ink/60">
            <Link href="/" className="hover:text-gold-600">Home</Link> / <Link href="/insights" className="hover:text-gold-600">Insights</Link> / {blog.category}
          </p>
          <span className="mt-6 inline-block rounded-full bg-gold-500/25 px-4 py-1 text-xs font-semibold tracking-wider text-gold-600 uppercase">{blog.category}</span>
          <h1 className="mt-4 text-3xl leading-tight font-bold sm:text-5xl">{blog.title}</h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/60">
            <span>Source: {blog.source}</span>
            {blog.author && <span>By {blog.author}</span>}
            {blog.date && <span>{blog.date}</span>}
            <span>{blog.readTime}</span>
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-forest-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={blog.image} alt="" referrerPolicy="no-referrer" className="aspect-[16/8] w-full object-cover" />
        </div>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink/85">
          {body.map((p, i) => (<p key={i}>{p}</p>))}
        </div>

        {blog.tags.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Topics">
            {blog.tags.map((t) => (<li key={t} className="rounded-full bg-forest-50 px-3 py-1 text-sm text-forest-800">#{t}</li>))}
          </ul>
        )}

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-black/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink/75">This is a summary provided by {blog.source}. Continue reading the complete article on their website.</p>
          <a href={blog.url} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-gold-500 px-6 py-3 text-center font-semibold text-forest-900 transition hover:bg-[#d9b866]">
            Read full article on {blog.source} ↗
          </a>
        </div>

        <aside className="mt-10 rounded-2xl bg-cream p-7">
          <h2 className="text-xl font-bold text-forest-800">What does this mean for your investments?</h2>
          <p className="mt-2 text-ink/75">Market news is only useful in the context of your own goals. Talk to Krishna Prasad Singh for personalised guidance.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={waLink(`Hello KPS Prime Wealth, I read "${blog.title}" and would like to discuss my investments.`)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-forest-900 hover:bg-[#d9b866]">Chat on WhatsApp</a>
            <a href={site.phoneHref} className="rounded-full border-2 border-forest-800 px-6 py-[10px] font-semibold text-forest-800 hover:bg-gold-500 hover:text-forest-900">Call {site.phone}</a>
          </div>
        </aside>

        <p className="mt-6 text-xs text-ink/50">Articles are sourced from third-party publishers for general information only and are not investment advice. Mutual fund investments are subject to market risks, read all scheme related documents carefully.</p>
      </article>

      {related.length > 0 && (
        <section className="bg-cream py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="mb-8 text-2xl font-bold text-forest-800">Related articles</h2>
            <BlogBrowser blogs={related} filters={false} />
          </div>
        </section>
      )}
    </>
  );
}

export default function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-32 text-center text-ink/60">Loading article…</div>}>
      <Article params={params} />
    </Suspense>
  );
}
