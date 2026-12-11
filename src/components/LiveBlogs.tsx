import { Suspense } from "react";
import { fetchLiveBlogs } from "@/lib/blogs";
import { InsightsGrid } from "./sections";
import BlogBrowser from "./BlogBrowser";

function Skeleton({ count }: { count: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading latest articles">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-black/10">
          <div className="aspect-[16/9] bg-forest-50" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-1/3 rounded bg-forest-50" />
            <div className="h-5 w-4/5 rounded bg-forest-50" />
            <div className="h-3 w-full rounded bg-forest-50" />
            <div className="h-3 w-2/3 rounded bg-forest-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function Blogs({ limit }: { limit?: number }) {
  const blogs = await fetchLiveBlogs();
  if (!blogs.length) {
    // API unreachable: fall back to KPS's own articles so the section is never empty.
    return <InsightsGrid limit={limit} />;
  }
  return <BlogBrowser blogs={limit ? blogs.slice(0, limit) : blogs} filters={!limit} />;
}

export default function LiveBlogs({ limit }: { limit?: number }) {
  return (
    <Suspense fallback={<Skeleton count={limit ?? 6} />}>
      <Blogs limit={limit} />
    </Suspense>
  );
}
