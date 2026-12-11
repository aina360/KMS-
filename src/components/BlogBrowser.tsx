"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Blog } from "@/lib/blogs";

const PAGE = 9;

export default function BlogBrowser({ blogs, filters }: { blogs: Blog[]; filters: boolean }) {
  const [cat, setCat] = useState("All");
  const [shown, setShown] = useState(PAGE);

  const cats = useMemo(() => ["All", ...Array.from(new Set(blogs.map((b) => b.category)))], [blogs]);
  const list = cat === "All" ? blogs : blogs.filter((b) => b.category === cat);
  const visible = filters ? list.slice(0, shown) : list;

  return (
    <div>
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => { setCat(c); setShown(PAGE); }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-gold-500 text-forest-900" : "bg-forest-50 text-forest-800 hover:bg-forest-100"}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((b) => (
          <article key={b.id} className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:shadow-xl">
            <Link href={`/insights/${b.slug}`} className="block">
              <div className="relative aspect-[16/9] overflow-hidden bg-forest-50">
                {/* Remote feed thumbnails come from many hosts, so a plain <img> is used instead of next/image. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-800">{b.category}</span>
              </div>
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold tracking-wide text-gold-600 uppercase">
                {b.source}{b.date ? ` · ${b.date}` : ""} · {b.readTime}
              </p>
              <h3 className="mt-2 text-lg leading-snug font-bold text-forest-800">
                <Link href={`/insights/${b.slug}`} className="hover:text-gold-600">{b.title}</Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{b.excerpt}</p>
              <Link href={`/insights/${b.slug}`} className="mt-4 font-semibold text-gold-600">Read more →</Link>
            </div>
          </article>
        ))}
      </div>
      {filters && visible.length < list.length && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="rounded-full border-2 border-forest-800 px-7 py-3 font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900">
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
